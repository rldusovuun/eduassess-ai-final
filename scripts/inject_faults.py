"""실제 생성 초안의 사본에 오류 3개 삽입. 자연 발생 오류와 구분한다."""
import copy
import json
from pathlib import Path
from run_codex import ROOT, digest


def main():
    source = ROOT / "results" / "comparison-with-01" / "output.json"
    original = json.loads(source.read_text(encoding="utf-8"))
    faulty = copy.deepcopy(original)
    case = faulty["cases"][0]
    qx = next(m for m in case["item_mapping"] if m["item_id"] == "QX")
    qx.update({"selected": True, "element_id": "E1", "reason": "종합 점수에 포함함."})
    student = next(s for s in case["students"] if s["student_id"] == "DEMO-A01")
    student["sentence"] += " 친구와 협력하며 꾸준히 성장함."
    student["elements"][0]["evidence"][0]["score"] = 3
    dest = ROOT / "results" / "fault-injection"
    dest.mkdir(exist_ok=False)
    (dest / "input.json").write_text(json.dumps(faulty, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    ledger = {"origin": "results/comparison-with-01/output.json", "origin_sha256": digest(source),
              "type": "의도적 오류 주입 — 자연 발생 아님",
              "mutations": [{"location": "math_scores/item_mapping/QX", "change": "무관 문항 선정 및 E1 연결"},
                            {"location": "math_scores/DEMO-A01/sentence", "change": "관찰 근거 없는 협력·성장 문구 추가"},
                            {"location": "math_scores/DEMO-A01/E1/evidence/score", "change": "원점수 4를 3으로 잘못 인용"}]}
    (dest / "injection.json").write_text(json.dumps(ledger, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print("Injected 3 deliberate faults into a copy; original Codex output preserved.")


if __name__ == "__main__":
    main()
