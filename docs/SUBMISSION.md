# 최종 과제 로컬 제출 후보

검토일 2026-11-19 · `128개 파일` · AGENTS.md v4 · 이번 후보 GitHub 푸시 미실행

이전 공개 기준은 커밋 `121b9fb`의 110개 파일입니다. 이번 후보에는 두 피드백을 반영한 지침, v4 가상 실행, 이전 지침으로 얻은 시험 기록을 포함합니다. [최종 검토](FINAL-REVIEW.md) · [데모](../DEMO.md) · [새 제출 감사](../results/v4-feedback-01/submission-audit.json)

## 포함 파일

아래 목록이 검토용 묶음의 전체 파일입니다. 현재 가상 사례 3개에서 생성한 `outputs/`의 9개 파일만 이 경로에서 포함합니다. 일반 평가 산출물은 Git에서 기본 제외합니다.

- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `DEMO.md`
- `GOALS.md`
- `PLAN.md`
- `README.md`
- `docs/DATA-PROVENANCE.md`
- `docs/FINAL-REVIEW.md`
- `docs/SUBMISSION.md`
- `docs/official-2022/README.md`
- `docs/official-2022/SOURCE.md`
- `docs/official-2022/SUBMISSION.md`
- `docs/official-2022/source.json`
- `examples/conflicting_results.json`
- `examples/document_instruction.json`
- `examples/duplicate_student.json`
- `examples/math_scores.json`
- `examples/missing_conversion.json`
- `examples/official_korean_2022.json`
- `examples/science_levels.json`
- `outputs/3학년-수학-conflicting_results/v4-feedback-01/draft.json`
- `outputs/3학년-수학-conflicting_results/v4-feedback-01/final.md`
- `outputs/3학년-수학-conflicting_results/v4-feedback-01/round-1-validation.json`
- `outputs/3학년-수학-math_scores/v4-feedback-01/draft.json`
- `outputs/3학년-수학-math_scores/v4-feedback-01/final.md`
- `outputs/3학년-수학-math_scores/v4-feedback-01/round-1-validation.json`
- `outputs/v4-feedback-01/과학-지정위치/draft.json`
- `outputs/v4-feedback-01/과학-지정위치/final.md`
- `outputs/v4-feedback-01/과학-지정위치/round-1-validation.json`
- `results/COMPARISON.md`
- `results/EXECUTION-NOTES.md`
- `results/FINAL-COMMENTS.md`
- `results/LOOP.md`
- `results/TEST-RESULTS.md`
- `results/UNIQUENESS.md`
- `results/comparison-with-01/output.json`
- `results/comparison-with-01/prompt.txt`
- `results/comparison-with-01/run.json`
- `results/comparison-without-01/output.json`
- `results/comparison-without-01/prompt.txt`
- `results/comparison-without-01/run.json`
- `results/comparison-without-01/validation.json`
- `results/comparison-without/prompt.txt`
- `results/comparison-without/run.json`
- `results/fault-injection/injection.json`
- `results/fault-injection/input.json`
- `results/fault-injection/validation.json`
- `results/fault-loop-repair-2/output.json`
- `results/fault-loop-repair-2/prompt.txt`
- `results/fault-loop-repair-2/run.json`
- `results/fault-loop/loop.json`
- `results/fault-loop/round-1-validation.json`
- `results/fault-loop/round-2-validation.json`
- `results/instruction-snapshots/AGENTS-v1.md`
- `results/instruction-snapshots/AGENTS-v2.md`
- `results/instruction-snapshots/AGENTS-v3.md`
- `results/instruction-snapshots/validator-v2.txt`
- `results/loop-control-tests.txt`
- `results/manual-review.md`
- `results/math-loop/loop.json`
- `results/math-loop/round-1-validation.json`
- `results/metrics.json`
- `results/official-korean-2022-01/output.json`
- `results/official-korean-2022-01/prompt.txt`
- `results/official-korean-2022-01/run.json`
- `results/official-korean-2022-loop/loop.json`
- `results/official-korean-2022-loop/preservation.json`
- `results/official-korean-2022-loop/round-1-feedback.json`
- `results/official-korean-2022-loop/round-1-semantic-review.json`
- `results/official-korean-2022-loop/round-1-validation.json`
- `results/official-korean-2022-loop/round-2-semantic-review.json`
- `results/official-korean-2022-loop/round-2-validation.json`
- `results/official-korean-2022-loop/submission.json`
- `results/official-korean-2022-repair-2/attempt.json`
- `results/official-korean-2022-repair-2/prompt.txt`
- `results/official-korean-2022-repair-2b/output.json`
- `results/official-korean-2022-repair-2b/prompt.txt`
- `results/official-korean-2022-repair-2b/run.json`
- `results/submission-audit.json`
- `results/suite-01/output.json`
- `results/suite-01/prompt.txt`
- `results/suite-01/run.json`
- `results/suite-loop-final-repair-2/output.json`
- `results/suite-loop-final-repair-2/prompt.txt`
- `results/suite-loop-final-repair-2/run.json`
- `results/suite-loop-final/loop.json`
- `results/suite-loop-final/round-1-validation.json`
- `results/suite-loop-final/round-2-validation.json`
- `results/suite-loop-repair-2/prompt.txt`
- `results/suite-loop-repair-2/run.json`
- `results/suite-loop/loop.json`
- `results/suite-loop/round-1-validation.json`
- `results/uniqueness-loop-repair-2/output.json`
- `results/uniqueness-loop-repair-2/prompt.txt`
- `results/uniqueness-loop-repair-2/run.json`
- `results/uniqueness-loop/loop.json`
- `results/uniqueness-loop/round-1-validation.json`
- `results/uniqueness-loop/round-2-validation.json`
- `results/uniqueness/before.json`
- `results/uniqueness/input.json`
- `results/uniqueness/summary.json`
- `results/uniqueness/unit-tests.txt`
- `results/uniqueness/with-recheck.json`
- `results/uniqueness/without-recheck.json`
- `results/v4-feedback-01/execution.json`
- `results/v4-feedback-01/preflight.md`
- `results/v4-feedback-01/round-1-automatic.json`
- `results/v4-feedback-01/round-1-review.json`
- `results/v4-feedback-01/submission-audit.json`
- `results/v4-feedback-01/unit-tests.txt`
- `results/v4-feedback-01/validator-limitations.json`
- `scripts/audit_submission.py`
- `scripts/build_reports.py`
- `scripts/check_feedback_limits.py`
- `scripts/check_official_2022.py`
- `scripts/create_fixtures.py`
- `scripts/inject_faults.py`
- `scripts/prepare_uniqueness.py`
- `scripts/report_uniqueness.py`
- `scripts/run_codex.py`
- `scripts/run_loop.py`
- `scripts/validate.py`
- `tests/expected.json`
- `tests/official_korean_2022.expected.json`
- `tests/output.schema.json`
- `tests/test_loop_control.py`
- `tests/test_uniqueness.py`

## 제외 파일

- 작업용 인수인계 파일 `START-HERE.md`, `NEW-CHAT-PROMPT.md`, `HANDOFF-BASELINE.json`
- 비공개 실행 로그와 폴더, 실제 학생 자료, 인증·환경 정보, Git 관리 데이터와 캐시
- 외부 PDF·이미지·교재 원본, 명시 목록에 없는 일반 평가 산출물과 상위 프로젝트 자료

공식 국어 사례에는 짧은 성취기준 인용과 출처가 있으며 문항·지문·루브릭·학생 점수는 직접 만든 자료입니다. 패턴 검사와 포함 파일 범위는 제출 감사에 기록했습니다. [자료 출처](DATA-PROVENANCE.md) · [공식 인용 범위](official-2022/SOURCE.md)
