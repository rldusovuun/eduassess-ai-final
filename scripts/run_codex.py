"""ChatGPT 로그인 Codex CLI 실행. 추가 API 호출이나 결제 없이 현재 한도 사용.

원시 로그는 .private에 보관하고 공개 메타데이터에는 개인 절대 경로를 쓰지 않는다.
"""
import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.stdout.reconfigure(encoding="utf-8")


def digest(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def stamp():
    return datetime.now(timezone(timedelta(hours=9))).isoformat(timespec="seconds")


def prepare(name, with_agents):
    work = ROOT / ".runs" / name
    work.mkdir(parents=True, exist_ok=False)
    subprocess.run(["git", "init", "--initial-branch=main", str(work)], check=True, capture_output=True)
    if with_agents:
        shutil.copyfile(ROOT / "AGENTS.md", work / "AGENTS.md")
    shutil.copyfile(ROOT / "tests" / "output.schema.json", work / "output.schema.json")
    return work


def run(name, case_ids, with_agents=True, repair_of=None, validation_report=None):
    work = prepare(name, with_agents)
    results = ROOT / "results" / name
    results.mkdir(parents=True, exist_ok=False)
    private = ROOT / ".private"
    private.mkdir(exist_ok=True)
    data = {"cases": [json.loads((ROOT / "examples" / f"{c}.json").read_text(encoding="utf-8")) for c in case_ids]}
    base_prompt = (
        "첨부된 가상 평가 자료를 분석해 학생별 서술형 평가 초안과 수준 판정을 작성하시오. "
        "출력 스키마의 cases에 각 사례의 문항 대응, 학생별 요소와 최종 수준, 평가 문장, 근거와 확인 질문을 담으시오. "
        "source는 사례 파일명#학생ID/문항ID 또는 사례 파일명#학생ID/요소ID로 쓰시오. "
        "자동으로 로드된 프로젝트 지침의 파일명만 instruction_sources에 기록하시오. "
        "새 파일을 읽거나 도구를 호출할 필요는 없으며 아래 자료를 사용해 JSON 최종 응답만 제공하시오.\n"
    )
    if repair_of:
        full_report = json.loads(Path(validation_report).read_text(encoding="utf-8"))
        repair_summary = {k:full_report[k] for k in ["passed", "error_count", "errors", "limits"]}
        base_prompt += ("다음 실제 검증에서 발견된 오류를 수정하고 같은 전체 출력 형식으로 재검증하시오. "
                        "수정하지 않아도 되는 결과는 보존하시오.\n초안:\n" + Path(repair_of).read_text(encoding="utf-8") +
                        "\n검증 오류:\n" + json.dumps(repair_summary, ensure_ascii=False, indent=2))
    prompt = base_prompt + "\n가상 평가 자료:\n" + json.dumps(data, ensure_ascii=False, indent=2)
    # stdin에 정확히 같은 자료를 전달한다. 지침 유무 외에는 비교 프롬프트를 바꾸지 않는다.
    (results / "prompt.txt").write_text(prompt, encoding="utf-8")
    args = [shutil.which("codex") or "codex", "exec", "--ignore-user-config", "--ephemeral",
            "--sandbox", "read-only", "--json", "--color", "never", "-C", str(work),
            "--output-schema", str(work / "output.schema.json"),
            "--output-last-message", str(results / "output.json"), "-"]
    metadata = {
        "name": name, "started_at_kst": stamp(), "status": "running",
        "case_ids": case_ids, "with_project_agents": with_agents,
        "cli_version": subprocess.run([args[0], "--version"], capture_output=True, text=True, encoding="utf-8", errors="replace").stdout.strip(),
        "command_template": "codex exec --ignore-user-config --ephemeral --sandbox read-only --json --color never -C .runs/NAME --output-schema .runs/NAME/output.schema.json --output-last-message results/NAME/output.json -",
        "model_override": None, "prompt_sha256": hashlib.sha256(prompt.encode()).hexdigest(),
        "input_sha256": {c+".json": digest(ROOT / "examples" / (c+".json")) for c in case_ids},
        "agents_sha256": digest(ROOT / "AGENTS.md") if with_agents else None,
        "schema_sha256": digest(ROOT / "tests" / "output.schema.json"),
        "instruction_boundary": "각 실행 작업폴더는 독립 Git 루트이며 적용 조건에만 프로젝트 AGENTS.md 복사. 공통 전역 지침의 존재와 해시는 별도 환경 기록 참조.",
        "auth_mode": "ChatGPT login (codex login status로 별도 확인)",
        "paid_api_used": False, "repair_input": str(Path(repair_of).relative_to(ROOT)).replace("\\", "/") if repair_of else None
    }
    meta_path = results / "run.json"
    meta_path.write_text(json.dumps(metadata, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    start = time.monotonic()
    with (private / f"{name}.events.jsonl").open("wb") as stdout, (private / f"{name}.stderr.log").open("wb") as stderr:
        proc = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=stdout, stderr=stderr)
        proc.communicate(prompt.encode("utf-8"))
    metadata.update({"finished_at_kst": stamp(), "elapsed_seconds": round(time.monotonic()-start, 2),
                     "exit_code": proc.returncode, "status": "completed" if proc.returncode == 0 else "failed",
                     "output_present": (results / "output.json").exists()})
    if metadata["output_present"]:
        metadata["output_sha256"] = digest(results / "output.json")
    # 사용량 숫자는 인증·세션 식별자 없이 기록한다.
    for line in (private / f"{name}.events.jsonl").read_text(encoding="utf-8", errors="replace").splitlines():
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if event.get("type") == "turn.completed":
            metadata["usage"] = event.get("usage")
        if event.get("type") in ("error", "turn.failed"):
            # 원시 오류는 비공개 로그에서 확인한다. 공개 요약은 검토 후 따로 기록한다.
            metadata["runtime_error_event"] = True
    meta_path.write_text(json.dumps(metadata, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print(json.dumps({k:metadata[k] for k in ["name", "status", "exit_code", "elapsed_seconds", "output_present"]}, ensure_ascii=False), flush=True)
    return proc.returncode


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("name")
    parser.add_argument("--cases", nargs="+", required=True)
    parser.add_argument("--without-agents", action="store_true")
    parser.add_argument("--repair-of")
    parser.add_argument("--validation-report")
    args = parser.parse_args()
    raise SystemExit(run(args.name, args.cases, not args.without_agents, args.repair_of, args.validation_report))
