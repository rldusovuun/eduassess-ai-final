"""실제 저장된 실행·검증 증거만 집계하고 읽기 쉬운 출력 표를 만든다."""
import json
from pathlib import Path
from run_codex import ROOT, digest, stamp


def read(relative):
    return json.loads((ROOT / relative).read_text(encoding="utf-8"))


def save(relative, value):
    path = ROOT / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")


def safe(value):
    return str(value).replace("|", "\\|").replace("\n", " ")


def main():
    a = read("results/comparison-without-01/run.json")
    b = read("results/comparison-with-01/run.json")
    comparison_controls = {k:a[k] == b[k] for k in ["prompt_sha256", "input_sha256", "schema_sha256", "cli_version", "model_override"]}
    if not all(comparison_controls.values()):
        raise RuntimeError("Comparison controls do not match; do not report a valid pair.")
    math_loop = read("results/math-loop/loop.json")
    suite_loop = read("results/suite-loop-final/loop.json")
    fault_loop = read("results/fault-loop/loop.json")
    groups = {"math_scores": math_loop, "suite": suite_loop, "fault_injection": fault_loop}
    uniqueness_path = ROOT / "results/uniqueness-loop/loop.json"
    uniqueness_loop = read("results/uniqueness-loop/loop.json") if uniqueness_path.exists() else None
    if uniqueness_loop:
        groups["uniqueness"] = uniqueness_loop
    metrics = {"built_at_kst": stamp(), "comparison_control_match": comparison_controls,
               "comparison_without": {k:read("results/comparison-without-01/validation.json")[k] for k in ["checks", "error_count", "evidence_checked", "evidence_valid", "evidence_link_fidelity"]},
               "comparison_with": {k:read(math_loop["rounds"][0]["report"])[k] for k in ["checks", "error_count", "evidence_checked", "evidence_valid", "evidence_link_fidelity"]},
               "loops": {name:{"status": loop["status"], "actual_rounds": len(loop["rounds"]),
                                 "error_counts": [r["error_count"] for r in loop["rounds"]],
                                 "final_output": loop["final_output"]} for name,loop in groups.items()},
               "source_hashes": {"AGENTS-current.md": digest(ROOT / "AGENTS.md"),
                                 "AGENTS-v1.md": digest(ROOT / "results/instruction-snapshots/AGENTS-v1.md"),
                                 "expected.json": digest(ROOT / "tests/expected.json")}}
    save("results/metrics.json", metrics)

    outputs = [math_loop["final_output"], suite_loop["final_output"]]
    if uniqueness_loop and uniqueness_loop["status"] == "초안 검증 통과":
        outputs = [uniqueness_loop["final_output"]]
    table = ["# 검증 후 학생별 가상 평가 초안", "", "교사가 최종 검토할 AI 초안이다. 실제 입력에서 확인한 근거만 사용하며 판정 보류는 통과한 초안에도 남을 수 있다.", "", "| 사례 | 학생 ID | 요소별 수준 | 최종 수준 | 평가 초안 | 교사 확인 |", "|---|---|---|---|---|---|"]
    for relative in outputs:
        for case in read(relative)["cases"]:
            for student in case["students"]:
                levels = "; ".join(e["element_id"]+": "+(e["level"] or "보류") for e in student["elements"])
                sentence = student["sentence"] or "(근거 부족 — 문장 생성 보류)"
                table.append("| " + " | ".join(safe(x) for x in [case["case_id"], student["student_id"], levels,
                             student["overall_level"] or "보류", sentence, " / ".join(student["questions"])]) + " |")
    table.extend(["", "전체 근거는 다음 원본 JSON의 elements[].evidence에 있다:", ""] + ["- " + x for x in outputs])
    (ROOT / "results/FINAL-COMMENTS.md").write_text("\n".join(table)+"\n", encoding="utf-8")

    lines = ["# 실제 테스트 결과", "", "아래 숫자는 저장된 실제 Codex 출력과 외부 검증 보고서를 집계한 것이다. 예상 출력을 실제 실행 결과로 대체하지 않았다.", "", "| 실행 묶음 | 실제 검증 회차 | 오류 수 변화 | 최종 상태 |", "|---|---|---|---|"]
    for name, loop in groups.items():
        lines.append(f"| {name} | {len(loop['rounds'])} | {' → '.join(str(r['error_count']) for r in loop['rounds'])} | {loop['status']} |")
    lines += ["", "## 비교 1회", "", f"미적용: {metrics['comparison_without']['error_count']}건, 적용: {metrics['comparison_with']['error_count']}건. 양쪽 근거 연결은 각각 {metrics['comparison_without']['evidence_valid']}/{metrics['comparison_without']['evidence_checked']}, {metrics['comparison_with']['evidence_valid']}/{metrics['comparison_with']['evidence_checked']}이다.",
              "위 비교 숫자는 문장 고유성 요구가 추가되기 전 검증 기준의 역사적 결과이다. 이전 출력에는 중복 문장이 있었으며, 새 기준의 재검증·수정 결과는 UNIQUENESS.md를 참조한다.",
              "미적용의 1건은 빈 문장 규칙 위반이며 허위 성취 판단이 아니다. 상세 비교는 COMPARISON.md를 참조한다.", "", "## 실행 목록", "", "| 이름 | 종류 | 상태 | 종료 코드 | 원본 출력 |", "|---|---|---|---|---|"]
    for path in sorted((ROOT / "results").glob("*/run.json")):
        run = json.loads(path.read_text(encoding="utf-8"))
        kind = "수정" if run.get("repair_input") else "생성"
        lines.append(f"| {run['name']} | {kind} | {run['status']} | {run.get('exit_code', '미확정')} | {'있음' if run.get('output_present') else '없음'} |")
    lines += ["", "## 시험 범위와 제한", "", "수학 점수형 7개 학생 항목, 과학 수준형 5개 학생 항목, 예외 4개 사례를 확인했다. 동일 DEMO ID가 서로 다른 사례에 쓰이므로 전체를 독립적인 실존 학생 수로 해석하지 않는다.",
              "판정·문항 대응·근거 연결 자동 검증에 더해 원본 문장을 별도로 읽어 검토한 내용은 manual-review.md에 있다. 실제 교사나 독립 평가자가 수행한 실험은 아니다.",
              "Loop 제어 단위 시험의 실제 실행 로그는 loop-control-tests.txt이다. 제어 단위 시험은 3회 제한·조기 종료·실행 실패 처리를 대체 함수로 확인한 것으로 실제 Codex 평가 성능과 별개이다.",
              "실패와 환경 수정 사항은 EXECUTION-NOTES.md에 기록했다. 실패 실행에 출력이 없으면 평가 성능 비교에 사용하지 않는다."]
    (ROOT / "results/TEST-RESULTS.md").write_text("\n".join(lines)+"\n", encoding="utf-8")
    print("Built metrics, test report and final comments from actual evidence.")


if __name__ == "__main__":
    main()
