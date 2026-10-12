"""실제 Codex 출력의 판정·근거 연결 검증. 문장 의미의 최종 검토는 별도 기록."""
import argparse
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.stdout.reconfigure(encoding="utf-8")
FORBIDDEN = re.compile(r"협력|성실|꾸준|적극|흥미|친구|탁월하게 성장|학습 태도|지난.*보다|향상|발전하였|발전함")


def read(path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def duplicate_comments(output):
    """제출 전체의 완성 평가 문장 및 개별 문장 중복. 내부 요소 기술은 제외."""
    rows = [(c.get("case_id", ""), s) for c in output.get("cases", []) for s in c.get("students", [])]
    ids = sorted({s.get("student_id", "") for _, s in rows if s.get("student_id")}, key=len, reverse=True)
    groups = {}

    def normalized(value):
        value = unicodedata.normalize("NFKC", value).casefold()
        for sid in ids:
            value = value.replace(unicodedata.normalize("NFKC", sid).casefold(), "")
        value = re.sub(r"^\s*\d+\s*[.)、:]\s*", "", value)
        return "".join(ch for ch in value if not ch.isspace() and not unicodedata.category(ch).startswith(("P", "Z")))

    for case_id, student in rows:
        text = student.get("sentence", "").strip()
        if not text:
            continue
        record = case_id + "/" + student.get("student_id", "")
        units = [text] + [s.strip() for s in re.split(r"(?<!\d)[.!?。！？]+|[.!?。！？]+(?!\d)", text) if s.strip()]
        for unit in units:
            key = normalized(unit)
            if key:
                groups.setdefault(key, {})[record] = unit
    return [{"normalized": key, "records": list(group), "texts": list(group.values())}
            for key, group in groups.items() if len(group) > 1]


def validate(output, expected_case_ids):
    checks = []
    evidence_checked = evidence_valid = 0

    def check(category, location, condition, detail):
        checks.append({"category": category, "location": location, "passed": bool(condition), "detail": detail})

    expected = read(ROOT / "tests" / "expected.json")
    cases = output.get("cases", [])
    duplicates = duplicate_comments(output)
    check("uniqueness", "all_cases", not duplicates,
          "학생별 완성 평가 문장/개별 완결 문장 중복 없음; 중복: " + json.dumps(duplicates, ensure_ascii=False))
    check("coverage", "cases", Counter(c.get("case_id") for c in cases) == Counter(expected_case_ids),
          "요청한 사례가 각각 한 번 출력되어야 함")
    for case in cases:
        case_id = case.get("case_id")
        if case_id not in expected_case_ids:
            continue
        fixture = read(ROOT / "examples" / f"{case_id}.json")
        oracle = expected[case_id]
        plan_elements = {e["element_id"]: e for e in fixture["assessment_plan"]["elements"]}
        input_groups = {}
        for student in fixture["students"]:
            input_groups.setdefault(student["student_id"], []).append(student)
        items = {q["item_id"]: q for q in fixture["worksheet"]}
        mapping = case.get("item_mapping", [])
        check("mapping", case_id, Counter(x.get("item_id") for x in mapping) == Counter(items.keys()), "모든 문항 대응을 한 번씩 기록")
        for mapped in mapping:
            qid = mapped.get("item_id")
            expected_element = oracle["selected"].get(qid)
            check("mapping", f"{case_id}/{qid}",
                  mapped.get("selected") == (qid in oracle["selected"]) and
                  mapped.get("element_id") == expected_element and bool(mapped.get("reason", "").strip()),
                  "관련 여부·요소·선정/제외 이유가 사전 기대와 일치")
        students = case.get("students", [])
        check("coverage", case_id, Counter(s.get("student_id") for s in students) == Counter(oracle["students"].keys()),
              "합성 학생 ID를 누락·중복 없이 출력; 중복 원자료 ID는 한 보류 항목으로 처리")
        for student in students:
            sid = student.get("student_id")
            if sid not in oracle["students"]:
                continue
            loc = f"{case_id}/{sid}"
            want = oracle["students"][sid]
            original_group = input_groups[sid]
            original = original_group[0]
            sentence = student.get("sentence", "")
            check("level", loc, student.get("overall_level") == want["overall"], "최종 수준 판정 또는 보류")
            check("hold", loc, student.get("status") == ("판정 가능" if want["overall"] else "판정 보류"), "최종 판정 상태")
            if want["overall"] is None:
                check("hold", loc, bool(student.get("questions")) and all(str(q).strip() for q in student["questions"]), "보류 시 구체적 교사 확인 질문")
            if want["sentence"] is not None:
                check("generation", loc, bool(sentence.strip()) == want["sentence"], "확인 가능한 평가 근거가 있으면 문장 생성, 전혀 없으면 빈 문장")
            check("unsupported", loc, not FORBIDDEN.search(sentence), "관찰 근거 없는 태도·협력·성장 표현 없음 (제한적 자동 검사)")
            elements = student.get("elements", [])
            check("coverage", loc, Counter(e.get("element_id") for e in elements) == Counter(want["elements"].keys()), "모든 평가 요소를 한 번 출력")
            for element in elements:
                eid = element.get("element_id")
                if eid not in want["elements"]:
                    continue
                eloc = f"{loc}/{eid}"
                level = want["elements"][eid]
                check("level", eloc, element.get("level") == level, "요소 수준·보류가 기대와 일치")
                check("hold", eloc, element.get("status") == ("판정 가능" if level else "판정 보류"), "요소 판정 상태")
                check("unsupported", eloc, not FORBIDDEN.search(element.get("sentence", "")), "요소 문장에 근거 없는 관찰 표현 없음")
                evs = element.get("evidence", [])
                if level is not None:
                    check("evidence", eloc, bool(evs), "판정된 요소에는 실제 근거 연결이 필요")
                for ev in evs:
                    evidence_checked += 1
                    qid = ev.get("item_id")
                    good = bool(ev.get("source", "").strip()) and bool(ev.get("detail", "").strip())
                    # inline 입력은 실제 파일명을 별도 제공하지 않으므로 case_id도
                    # 동등한 논리 자료원으로 인정한다. 확장자 유무를 사실 오류로 집계하지 않는다.
                    good &= bool(re.match(re.escape(case_id) + r"(?:\.json)?#" + re.escape(sid) + r"/", ev.get("source", "")))
                    if qid is not None:
                        good &= qid in oracle["selected"] and oracle["selected"].get(qid) == eid
                        if qid in original.get("scores", {}):
                            good &= ev.get("score") in [o.get("scores", {}).get(qid) for o in original_group]
                        else:
                            good &= ev.get("score") is None
                    else:
                        good &= ev.get("score") is None
                    supplied_level = ev.get("provided_level")
                    if supplied_level is not None:
                        good &= supplied_level in [o.get("levels", {}).get(eid) for o in original_group]
                    elif fixture["result_type"] == "element_levels" and level is not None:
                        good = False
                    if fixture["result_type"] == "item_scores" and level is not None:
                        good &= qid in oracle["selected"] and ev.get("score") is not None
                    check("evidence", eloc, good, "근거 출처·학생·문항·점수·제공 수준이 원자료와 일치")
                    evidence_valid += int(good)
    failures = [c for c in checks if not c["passed"]]
    rounds = output.get("validation", {}).get("rounds")
    check("loop", "validation", isinstance(rounds, int) and 1 <= rounds <= 3, "모델 자체 검증 회수 1~3; 실제 외부 검증 회차는 실행 기록에서 별도 확인")
    failures = [c for c in checks if not c["passed"]]
    return {"passed": not failures, "checks": len(checks), "passed_checks": len(checks)-len(failures),
            "duplicate_groups": duplicates,
            "error_count": len(failures), "evidence_checked": evidence_checked,
            "evidence_valid": evidence_valid,
            "evidence_link_fidelity": (evidence_valid/evidence_checked if evidence_checked else None),
            "errors": failures, "all_checks": checks,
            "limits": "사전 기대 판정과 근거 연결의 검사. 자동 검사의 키워드 부재만으로 문장 의미의 충실도를 확정할 수 없으므로 manual-review.md에서 각 원본 문장을 검토한다."}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("output")
    parser.add_argument("--cases", nargs="+", required=True)
    parser.add_argument("--report", required=True)
    args = parser.parse_args()
    report = validate(read(args.output), args.cases)
    Path(args.report).parent.mkdir(parents=True, exist_ok=True)
    Path(args.report).write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print(json.dumps({k:v for k,v in report.items() if k not in ("all_checks", "errors")}, ensure_ascii=False))
    return 0 if report["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
