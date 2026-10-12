"""Loop 제어의 경계 테스트. 모형 출력을 대체하는 실제 Codex 성능 시험이 아님."""
import json
import sys
import unittest
import uuid
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import run_loop


class LoopControlTests(unittest.TestCase):
    def exercise(self, results, runtime_code=0):
        private = Path(__file__).resolve().parents[1] / ".private"
        private.mkdir(exist_ok=True)
        # Windows sandbox에서는 tempfile의 0o700 ACL로 자식 접근이 실패할 수 있다.
        # 일반 상속 ACL의 디렉터리를 쓰고 비공개 테스트 흔적을 보존한다.
        root = private / ("loop-control-" + uuid.uuid4().hex)
        root.mkdir()
        self.assertTrue(root.resolve().is_relative_to(private.resolve()))
        initial = root / "initial.json"
        initial.write_text("{}", encoding="utf-8")
        reports = iter(results)

        def fake_validate(*args):
            passed = next(reports)
            return {"passed": passed, "error_count": 0 if passed else 1, "errors": []}

        def fake_run(name, *args, **kwargs):
            dest = root / "results" / name
            dest.mkdir(parents=True)
            (dest / "output.json").write_text("{}", encoding="utf-8")
            return runtime_code

        with patch.object(run_loop, "ROOT", root), patch.object(run_loop, "validate", fake_validate), \
                patch.object(run_loop, "run", side_effect=fake_run) as repairs:
            code = run_loop.execute(initial, ["synthetic-control"], "control")
            ledger = json.loads((root / "results/control/loop.json").read_text(encoding="utf-8"))
            return code, ledger, repairs.call_count

    def test_stop_after_three_failed_validations(self):
        code, ledger, repairs = self.exercise([False, False, False])
        self.assertEqual(code, 1)
        self.assertEqual(ledger["actual_validation_rounds"], 3)
        self.assertEqual(repairs, 2)
        self.assertEqual(ledger["status"], "교사 확인 필요")

    def test_pass_ends_without_extra_generation(self):
        code, ledger, repairs = self.exercise([True])
        self.assertEqual((code, ledger["actual_validation_rounds"], repairs), (0, 1, 0))

    def test_failed_runtime_does_not_claim_reverification(self):
        code, ledger, repairs = self.exercise([False], runtime_code=1)
        self.assertEqual((code, ledger["actual_validation_rounds"], repairs), (1, 1, 1))
        self.assertIn("수정 실행 실패", ledger["status"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
