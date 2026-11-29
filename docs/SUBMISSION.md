# 기말 과제 공개 후보 · 2026-11-26

## 교수님이 확인할 자료

| 자료 | 확인할 내용 |
|---|---|
| [4학년 수학 삼각형 웹앱](../review-app/index.html) | 공개용 가상 학생 27명의 학급 평가표, 개별 근거, 교사 수정, 학급 전체 엑셀 내려받기 |
| [README](../README.md) · [시연 순서](../DEMO.md) | 로컬 실행 방법과 가상 사례 확인 절차 |
| [개선 체크리스트](../CHECKLIST.md) | 화면을 고친 이유와 전후 화면. [엑셀 기능 전후 기록](../screenshots/20261126-class-xlsx-01/README.md)도 포함 |
| [검증 기록](FINAL-REVIEW.md) | 현재 앱의 확인 범위와 과거 평가 에이전트의 검증 한계 |

## 제출 전 남은 항목

11월 19일 이후 커밋한 날짜는 24·25·26·27·29일로 5일 기준을 충족한다. 11월 29일 [공개 저장소](https://github.com/rldusovuun/eduassess-ai-final)와 [배포 웹앱](https://rldusovuun.github.io/eduassess-ai-final/review-app/)을 비로그인 상태에서 열고, 가상 학생 27명 표시와 문항 정정 및 엑셀 다운로드를 확인했다. 남은 제출물은 과정 영상·트레일러와 제작 코드이며, 완성 후 패들릿에 제출한다.

## 공개 범위

아래는 현재 작업 폴더에서 선정한 파일 목록이다. 기존 지침의 시험 결과를 포함하며, 11월 19일의 128개 파일 감사 결과는 [당시 기록](../results/v4-feedback-01/submission-audit.json)으로 보존한다. 엑셀 생성에 사용하는 JSZip은 배포본과 라이선스를 함께 포함한다.

작업용 인수인계 파일 3개, 실제 학생 자료, 상업 평가지 원본, 인증 정보, 개인 실행 로그와 일반 산출물은 제외한다. outputs 폴더에서는 이전에 검증한 가상 사례 파일 9개만 포함한다. 이미지 파일은 공개 가상 예제의 전후 스크린샷 24장이다.

## 포함 파일 175개

- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `CHECKLIST.md`
- `DEMO.md`
- `docs/DATA-PROVENANCE.md`
- `docs/FINAL-REVIEW.md`
- `docs/official-2022/README.md`
- `docs/official-2022/source.json`
- `docs/official-2022/SOURCE.md`
- `docs/official-2022/SUBMISSION.md`
- `docs/SUBMISSION.md`
- `examples/conflicting_results.json`
- `examples/document_instruction.json`
- `examples/duplicate_student.json`
- `examples/math_scores.json`
- `examples/missing_conversion.json`
- `examples/official_korean_2022.json`
- `examples/science_levels.json`
- `GOALS.md`
- `outputs/3학년-수학-conflicting_results/v4-feedback-01/draft.json`
- `outputs/3학년-수학-conflicting_results/v4-feedback-01/final.md`
- `outputs/3학년-수학-conflicting_results/v4-feedback-01/round-1-validation.json`
- `outputs/3학년-수학-math_scores/v4-feedback-01/draft.json`
- `outputs/3학년-수학-math_scores/v4-feedback-01/final.md`
- `outputs/3학년-수학-math_scores/v4-feedback-01/round-1-validation.json`
- `outputs/v4-feedback-01/과학-지정위치/draft.json`
- `outputs/v4-feedback-01/과학-지정위치/final.md`
- `outputs/v4-feedback-01/과학-지정위치/round-1-validation.json`
- `PLAN.md`
- `README.md`
- `results/comparison-with-01/output.json`
- `results/comparison-with-01/prompt.txt`
- `results/comparison-with-01/run.json`
- `results/comparison-without-01/output.json`
- `results/comparison-without-01/prompt.txt`
- `results/comparison-without-01/run.json`
- `results/comparison-without-01/validation.json`
- `results/comparison-without/prompt.txt`
- `results/comparison-without/run.json`
- `results/COMPARISON.md`
- `results/EXECUTION-NOTES.md`
- `results/fault-injection/injection.json`
- `results/fault-injection/input.json`
- `results/fault-injection/validation.json`
- `results/fault-loop-repair-2/output.json`
- `results/fault-loop-repair-2/prompt.txt`
- `results/fault-loop-repair-2/run.json`
- `results/fault-loop/loop.json`
- `results/fault-loop/round-1-validation.json`
- `results/fault-loop/round-2-validation.json`
- `results/FINAL-COMMENTS.md`
- `results/instruction-snapshots/AGENTS-v1.md`
- `results/instruction-snapshots/AGENTS-v2.md`
- `results/instruction-snapshots/AGENTS-v3.md`
- `results/instruction-snapshots/validator-v2.txt`
- `results/loop-control-tests.txt`
- `results/LOOP.md`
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
- `results/TEST-RESULTS.md`
- `results/uniqueness-loop-repair-2/output.json`
- `results/uniqueness-loop-repair-2/prompt.txt`
- `results/uniqueness-loop-repair-2/run.json`
- `results/uniqueness-loop/loop.json`
- `results/uniqueness-loop/round-1-validation.json`
- `results/uniqueness-loop/round-2-validation.json`
- `results/UNIQUENESS.md`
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
- `review-app/app.js`
- `review-app/grades.js`
- `review-app/index.html`
- `review-app/review.js`
- `review-app/sample.js`
- `review-app/style.css`
- `review-app/triangle-demo.js`
- `review-app/vendor/jszip/jszip.min.js`
- `review-app/vendor/jszip/LICENSE.markdown`
- `review-app/xlsx.js`
- `screenshots/20261125-grade4-public-01/01-before.png`
- `screenshots/20261125-grade4-public-01/02-after.png`
- `screenshots/20261125-grade4-public-01/README.md`
- `screenshots/20261125-roster-score-01/01-before.png`
- `screenshots/20261125-roster-score-01/02-after.png`
- `screenshots/20261125-roster-score-01/README.md`
- `screenshots/20261125-sheet-01/01-before.png`
- `screenshots/20261125-sheet-01/02-after.png`
- `screenshots/20261125-sheet-01/README.md`
- `screenshots/20261126-class-xlsx-01/01-before.png`
- `screenshots/20261126-class-xlsx-01/02-after.png`
- `screenshots/20261126-class-xlsx-01/README.md`
- `screenshots/20261127-materials-01/01-before.png`
- `screenshots/20261127-materials-01/02-after.png`
- `screenshots/20261127-materials-01/README.md`
- `screenshots/20261127-json-only-01/01-before.png`
- `screenshots/20261127-json-only-01/02-after.png`
- `screenshots/20261127-json-only-01/README.md`
- `screenshots/20261127-evidence-01/01-before.png`
- `screenshots/20261127-evidence-01/02-after.png`
- `screenshots/20261127-evidence-01/README.md`
- `screenshots/20261127-ox-01/01-before.png`
- `screenshots/20261127-ox-01/02-after.png`
- `screenshots/20261127-ox-01/README.md`
- `screenshots/20261127-sheet-design-01/01-before.png`
- `screenshots/20261127-sheet-design-01/02-after.png`
- `screenshots/20261127-sheet-design-01/README.md`
- `screenshots/20261127-unconfirmed-01/01-before.png`
- `screenshots/20261127-unconfirmed-01/02-after.png`
- `screenshots/20261127-unconfirmed-01/README.md`
- `screenshots/20261127-mark-edit-01/01-before.png`
- `screenshots/20261127-mark-edit-01/02-after.png`
- `screenshots/20261127-mark-edit-01/README.md`
- `screenshots/20261129-detail-design-01/01-before.png`
- `screenshots/20261129-detail-design-01/02-after.png`
- `screenshots/20261129-detail-design-01/README.md`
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
