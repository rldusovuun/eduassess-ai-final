"""문장 중복 검사 경계 시험. 학생의 서로 다른 능력을 추정하는 검사가 아님."""
import sys
import unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from validate import duplicate_comments


def output(*texts):
    return {"cases": [{"case_id": "demo", "students": [
        {"student_id": f"DEMO-{i}", "sentence": text} for i, text in enumerate(texts, 1)]}]}


class UniquenessTests(unittest.TestCase):
    def test_detect_exact_copy(self):
        self.assertTrue(duplicate_comments(output("크기를 비교함.", "크기를 비교함.")))

    def test_ignore_spacing_punctuation_and_id(self):
        self.assertTrue(duplicate_comments(output("DEMO-1: 크기를 비교함.", "DEMO-2: 크기를  비교함!")))

    def test_detect_reused_sentence_inside_different_comments(self):
        self.assertTrue(duplicate_comments(output("크기를 비교함. 이유를 설명함.", "자료를 읽음. 이유를 설명함.")))

    def test_empty_holds_are_not_comments(self):
        self.assertFalse(duplicate_comments(output("", "", "크기를 비교함.")))

    def test_equivalent_rephrasing_is_allowed(self):
        self.assertFalse(duplicate_comments(output("크기를 비교함.", "어느 쪽이 큰지 비교할 수 있음.")))


if __name__ == "__main__":
    unittest.main(verbosity=2)
