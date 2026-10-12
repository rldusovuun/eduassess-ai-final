"""새 고유성 기준에 따른 실제 수정 전후 결과 집계."""
import json
from run_codex import ROOT
from validate import read, duplicate_comments

ledger = read(ROOT / "results/uniqueness-loop/loop.json")
if ledger["status"] != "초안 검증 통과":
    raise RuntimeError("Uniqueness loop has not passed; cannot publish a passing report.")
before = read(ROOT / "results/uniqueness/input.json")
after = read(ROOT / ledger["final_output"])


def rows(document):
    return {c["case_id"]+"/"+s["student_id"]:s for c in document["cases"] for s in c["students"]}


def core(student):
    return {"overall": student["overall_level"], "status": student["status"],
            "elements": [{"id":e["element_id"], "level":e["level"], "status":e["status"],
                          "values": [(v["item_id"], v["score"], v["provided_level"]) for v in e["evidence"]]}
                         for e in student["elements"]]}


old, new = rows(before), rows(after)
changes = [{"record":k, "before":old[k]["sentence"], "after":new[k]["sentence"]}
           for k in old.keys() & new.keys() if old[k]["sentence"] != new[k]["sentence"]]
core_changes = [k for k in old.keys() & new.keys() if core(old[k]) != core(new[k])]
report = {"final_output":ledger["final_output"], "validation_rounds":len(ledger["rounds"]),
          "before_duplicate_groups":duplicate_comments(before), "after_duplicate_groups":duplicate_comments(after),
          "total_records":len(new), "nonempty_comments":sum(bool(s["sentence"].strip()) for s in new.values()),
          "held_empty_comments":sum(not s["sentence"].strip() for s in new.values()),
          "record_set_preserved":old.keys() == new.keys(), "core_data_changes":core_changes,
          "rewritten_comments":sorted(changes, key=lambda x:x["record"])}
assert report["record_set_preserved"] and not report["after_duplicate_groups"] and not core_changes
(ROOT / "results/uniqueness/summary.json").write_text(json.dumps(report, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
lines = ["# 학생별 평가 문장 고유성 추가 검증", "", "사용자의 추가 요구에 따라 학생별 완성 평가 문장을 모두 다르게 작성하도록 AGENTS.md v3와 외부 검증기를 보완했다. 이전 기준에는 중복 검사가 없었다.",
         "", f"실제 수정 Loop {len(ledger['rounds'])}회 검증 후 통과. 제출 전체 {len(new)}개 항목 중 평가 문장 {report['nonempty_comments']}개는 모두 다르며, 근거 부족으로 비워 둔 {report['held_empty_comments']}개 항목은 보류를 유지했다.",
         f"정규화된 중복 문장 그룹: {len(report['before_duplicate_groups'])} → {len(report['after_duplicate_groups'])}. 전체 문장과 그 안의 완결 문장을 함께 검사하고 공백·문장부호·학생 ID만 다른 문장을 동일하게 본다.",
         "", "원본 비교 조건의 재검증은 기존 실제 출력에 새 검증기만 적용했다. 새 비교 생성 실행을 추가하거나 과거 출력·결과를 덮어쓰지 않았다. 미적용은 기존 빈 문장 규칙 위반과 중복 검사 실패, 적용도 중복 검사 실패가 있었다. 두 조건 모두 A01/A06 및 A04/A05에서 문장 재사용이 발견되었다.",
         "", "## 실제 문장 수정", "", "| 사례/학생 | 수정 전 | 수정 후 |", "|---|---|---|"]
for change in report["rewritten_comments"]:
    lines.append("| " + " | ".join(change[k].replace("|", "\\|").replace("\n", " ") for k in ["record", "before", "after"]) + " |")
lines += ["", "자동 대조에서 학생 항목 집합, 요소별·종합 수준과 상태, 근거 문항·점수·제공 수준의 변경은 없었다. 표현 변경이 학생의 새로운 수행이나 우열을 뜻하지 않는다.",
          "", "문장의 의미·평가 강도·평가 요소 보존 여부에 관한 별도 검토는 manual-review.md의 v3 추가 검토에 기록한다. 고유성 검사는 표현상의 중복을 탐지하며 학생 능력의 차이를 증명하지 않는다.",
          "", "## 실제 증거", "", "- uniqueness/before.json: 실제 원본 두 파일의 결합과 해시·중복 기록",
          "- uniqueness/without-recheck.json, with-recheck.json: 과거 비교 출력에 새 기준을 적용한 결과",
          "- uniqueness-loop/loop.json, round-N-validation.json: 실제 검증 회차",
          "- " + ledger["final_output"] + ": 실제 Codex 수정 출력",
          "- uniqueness/summary.json: 수정 전후와 근거 값 보존 확인",
          "- uniqueness/unit-tests.txt: 고유성 5개와 기존 Loop 제어 3개 시험 실행 결과"]
(ROOT / "results/UNIQUENESS.md").write_text("\n".join(lines)+"\n", encoding="utf-8")
print(json.dumps(report, ensure_ascii=False, indent=2))
