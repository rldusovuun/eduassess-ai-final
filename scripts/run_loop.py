"""최초 출력의 실제 검증 후 필요한 경우 Codex 수정·재검증, 최대 3회."""
import argparse
import json
from pathlib import Path
from run_codex import ROOT, run, stamp, digest
from validate import read, validate

MAX_ROUNDS = 3


def execute(initial_output, case_ids, name):
    loop_dir = ROOT / "results" / name
    loop_dir.mkdir(parents=True, exist_ok=False)
    current = Path(initial_output).resolve()
    records = []
    state = {"started_at_kst": stamp(), "max_rounds": MAX_ROUNDS, "rounds": records,
             "status": "running", "initial_output": str(current.relative_to(ROOT)).replace("\\", "/")}
    ledger = loop_dir / "loop.json"
    for number in range(1, MAX_ROUNDS + 1):
        report = validate(read(current), case_ids)
        report_path = loop_dir / f"round-{number}-validation.json"
        report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
        records.append({"round": number, "output": str(current.relative_to(ROOT)).replace("\\", "/"),
                        "output_sha256": digest(current), "report": str(report_path.relative_to(ROOT)).replace("\\", "/"),
                        "passed": report["passed"], "error_count": report["error_count"], "checked_at_kst": stamp()})
        ledger.write_text(json.dumps(state, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
        print(json.dumps({"loop": name, "round": number, "passed": report["passed"], "errors": report["error_count"]}), flush=True)
        if report["passed"]:
            state["status"] = "초안 검증 통과"
            break
        if number == MAX_ROUNDS:
            state["status"] = "교사 확인 필요"
            break
        repair_name = f"{name}-repair-{number+1}"
        code = run(repair_name, case_ids, with_agents=True, repair_of=current, validation_report=report_path)
        if code != 0:
            state["status"] = "수정 실행 실패 — 교사 확인 필요"
            state["failed_run"] = repair_name
            break
        current = ROOT / "results" / repair_name / "output.json"
    state.update({"finished_at_kst": stamp(), "final_output": str(current.relative_to(ROOT)).replace("\\", "/"),
                  "actual_validation_rounds": len(records)})
    ledger.write_text(json.dumps(state, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print(json.dumps({k:state[k] for k in ["status", "actual_validation_rounds", "final_output"]}, ensure_ascii=False), flush=True)
    return 0 if state["status"] == "초안 검증 통과" else 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("initial_output")
    parser.add_argument("--cases", nargs="+", required=True)
    parser.add_argument("--name", required=True)
    args = parser.parse_args()
    raise SystemExit(execute(args.initial_output, args.cases, args.name))
