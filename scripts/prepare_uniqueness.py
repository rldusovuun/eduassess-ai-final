"""기존 실제 출력 두 개를 보존하고 전체 제출 문장 중복 수정의 입력을 조립."""
import json
from run_codex import ROOT, digest
from validate import read, duplicate_comments

sources = ["results/comparison-with-01/output.json", "results/suite-loop-final-repair-2/output.json"]
documents = [read(ROOT / p) for p in sources]
combined = {"instruction_sources": ["AGENTS.md"], "plan": ["기존 실제 출력 전체를 결합하여 새 중복 금지 기준으로 재검증"],
            "cases": [case for d in documents for case in d["cases"]],
            "validation": {"rounds": 1, "errors": [], "corrections": [],
                           "summary": "두 실제 출력에서 cases를 그대로 모은 수정 입력. 새로운 Codex 생성 출력이 아님."}}
dest = ROOT / "results/uniqueness"
dest.mkdir(exist_ok=False)
(dest / "input.json").write_text(json.dumps(combined, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
manifest = {"type": "기존 실제 출력의 결합 — 새로운 모델 생성 아님",
            "sources": {p:digest(ROOT / p) for p in sources}, "duplicate_groups": duplicate_comments(combined)}
(dest / "before.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
print(json.dumps(manifest["duplicate_groups"], ensure_ascii=False))
