"""인수인계에서 보고한 기존 자동 검증의 한계를 가상 자료 사본으로 재현한다."""
import argparse
import copy
import json
import uuid
from pathlib import Path
from unittest.mock import patch

import validate


def run():
    source = validate.ROOT / "results/uniqueness-loop-repair-2/output.json"
    baseline = validate.read(source)
    baseline["cases"] = [case for case in baseline["cases"] if case["case_id"] == "math_scores"]
    case_ids = ["math_scores"]
    assert validate.validate(baseline, case_ids)["passed"], "변조 전 대조군이 먼저 통과해야 함"

    opposite = copy.deepcopy(baseline)
    opposite["cases"][0]["students"][0]["sentence"] = "제시된 분수의 크기를 전혀 비교하지 못함."
    meaning_report = validate.validate(opposite, case_ids)

    bogus_ref = copy.deepcopy(baseline)
    ev = bogus_ref["cases"][0]["students"][0]["elements"][0]["evidence"][0]
    ev["source"] = "math_scores#DEMO-A01/Q999"
    reference_report = validate.validate(bogus_ref, case_ids)

    numbered = copy.deepcopy(baseline)
    rows = numbered["cases"][0]["students"]
    sentence = rows[0]["sentence"]
    rows[0]["sentence"] = "① " + sentence
    rows[5]["sentence"] = "② " + sentence
    number_report = validate.validate(numbered, case_ids)
    rows[5]["sentence"] = rows[0]["sentence"]
    exact_copy = validate.validate(numbered, case_ids)
    assert exact_copy["duplicate_groups"], "번호까지 같은 대조군은 중복으로 검출되어야 함"

    new_case = copy.deepcopy(baseline)
    new_id = "feedback_probe_new_case"
    new_case["cases"][0]["case_id"] = new_id
    fixture = validate.read(validate.ROOT / "examples/math_scores.json")
    fixture["case_id"] = new_id
    missing_fixture = False
    missing_oracle = False
    # Windows 샌드박스에서 접근 가능한 상속 ACL을 사용한다.
    root = validate.ROOT / ".private" / ("feedback-probe-" + uuid.uuid4().hex)
    (root / "tests").mkdir(parents=True)
    (root / "examples").mkdir()
    (root / "tests/expected.json").write_bytes((validate.ROOT / "tests/expected.json").read_bytes())
    with patch.object(validate, "ROOT", root):
        try:
            validate.validate(new_case, [new_id])
        except FileNotFoundError:
            missing_fixture = True
        (root / f"examples/{new_id}.json").write_text(json.dumps(fixture), encoding="utf-8")
        try:
            validate.validate(new_case, [new_id])
        except KeyError as exc:
            if exc.args != (new_id,):
                raise
            missing_oracle = True

    return {
        "baseline": "기존 v3 수정 출력 중 가상 math_scores만 사용, 변조 전 자동 검사 통과",
        "probes": [
            {"id": "opposite_meaning", "mutation": opposite["cases"][0]["students"][0]["sentence"],
             "automatic_passed": meaning_report["passed"], "limitation_reproduced": meaning_report["passed"]},
            {"id": "bad_source_suffix", "mutation": ev["source"], "item_id_kept": ev["item_id"],
             "automatic_passed": reference_report["passed"], "limitation_reproduced": reference_report["passed"]},
            {"id": "circled_number_duplicate", "prefixes": ["①", "②"],
             "automatic_passed": number_report["passed"], "duplicate_groups": len(number_report["duplicate_groups"]),
             "exact_copy_control_groups": len(exact_copy["duplicate_groups"]),
             "limitation_reproduced": not number_report["duplicate_groups"]},
            {"id": "unknown_case", "without_fixture_raised_file_not_found": missing_fixture,
             "with_fixture_raised_key_error": missing_oracle, "limitation_reproduced": missing_fixture and missing_oracle},
        ],
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--report", required=True, type=Path)
    args = parser.parse_args()
    report = run()
    with args.report.open("x", encoding="utf-8") as output:
        json.dump(report, output, ensure_ascii=False, indent=2)
        output.write("\n")
    print(json.dumps({"reproduced": sum(probe["limitation_reproduced"] for probe in report["probes"]),
                      "probes": len(report["probes"])}, ensure_ascii=False))
