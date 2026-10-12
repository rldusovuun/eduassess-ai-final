# GitHub 업로드 직전 제출 목록

현재 후보 87개 파일. 개인정보·비밀정보 패턴 및 실행 증거 해시 점검: 통과. 실제 파일별 결과는 results/submission-audit.json에 있다.

## 포함할 파일

지침·목표·Plan·사용법, 직접 만든 가상 자료, 실행·검증 스크립트, 원본/수정 출력·비교·Loop 기록·출처 문서를 포함한다. 실패 메타데이터도 남기며 원시 개인 환경 로그는 제외한다.

- .gitattributes
- .gitignore
- AGENTS.md
- DEMO.md
- GOALS.md
- PLAN.md
- README.md
- docs/DATA-PROVENANCE.md
- docs/FINAL-REVIEW.md
- docs/SUBMISSION.md
- examples/conflicting_results.json
- examples/document_instruction.json
- examples/duplicate_student.json
- examples/math_scores.json
- examples/missing_conversion.json
- examples/science_levels.json
- results/COMPARISON.md
- results/EXECUTION-NOTES.md
- results/FINAL-COMMENTS.md
- results/LOOP.md
- results/TEST-RESULTS.md
- results/UNIQUENESS.md
- results/comparison-with-01/output.json
- results/comparison-with-01/prompt.txt
- results/comparison-with-01/run.json
- results/comparison-without-01/output.json
- results/comparison-without-01/prompt.txt
- results/comparison-without-01/run.json
- results/comparison-without-01/validation.json
- results/comparison-without/prompt.txt
- results/comparison-without/run.json
- results/fault-injection/injection.json
- results/fault-injection/input.json
- results/fault-injection/validation.json
- results/fault-loop-repair-2/output.json
- results/fault-loop-repair-2/prompt.txt
- results/fault-loop-repair-2/run.json
- results/fault-loop/loop.json
- results/fault-loop/round-1-validation.json
- results/fault-loop/round-2-validation.json
- results/instruction-snapshots/AGENTS-v1.md
- results/instruction-snapshots/AGENTS-v2.md
- results/instruction-snapshots/validator-v2.txt
- results/loop-control-tests.txt
- results/manual-review.md
- results/math-loop/loop.json
- results/math-loop/round-1-validation.json
- results/metrics.json
- results/submission-audit.json
- results/suite-01/output.json
- results/suite-01/prompt.txt
- results/suite-01/run.json
- results/suite-loop-final-repair-2/output.json
- results/suite-loop-final-repair-2/prompt.txt
- results/suite-loop-final-repair-2/run.json
- results/suite-loop-final/loop.json
- results/suite-loop-final/round-1-validation.json
- results/suite-loop-final/round-2-validation.json
- results/suite-loop-repair-2/prompt.txt
- results/suite-loop-repair-2/run.json
- results/suite-loop/loop.json
- results/suite-loop/round-1-validation.json
- results/uniqueness-loop-repair-2/output.json
- results/uniqueness-loop-repair-2/prompt.txt
- results/uniqueness-loop-repair-2/run.json
- results/uniqueness-loop/loop.json
- results/uniqueness-loop/round-1-validation.json
- results/uniqueness-loop/round-2-validation.json
- results/uniqueness/before.json
- results/uniqueness/input.json
- results/uniqueness/summary.json
- results/uniqueness/unit-tests.txt
- results/uniqueness/with-recheck.json
- results/uniqueness/without-recheck.json
- scripts/audit_submission.py
- scripts/build_reports.py
- scripts/create_fixtures.py
- scripts/inject_faults.py
- scripts/prepare_uniqueness.py
- scripts/report_uniqueness.py
- scripts/run_codex.py
- scripts/run_loop.py
- scripts/validate.py
- tests/expected.json
- tests/output.schema.json
- tests/test_loop_control.py
- tests/test_uniqueness.py

## 제외할 파일

- .private/: 원시 CLI 이벤트·stderr, 세션 식별자·로컬 개인 경로가 있는 실패 로그·제어 시험 임시 파일
- .runs/: 로컬 독립 Git 실행 폴더 및 복사된 지침·스키마
- __pycache__/, *.pyc: 실행 캐시
- .env*, auth.json: 인증·환경 정보
- real-data/: 실제 학생 자료
- PDF·PNG·JPG·DOCX·XLSX: 공개 후보에 추가되지 않도록 기본 제외
- 상위 작업공간의 기존 연구 브리프·연구 프롬프트·논문 PDF·임시 PNG: 이 저장소 밖에 있으며 제출하지 않음
- .git/: 로컬 Git 관리 데이터

## 업로드 상태

아직 원격 저장소가 지정되지 않았으며 GitHub 업로드를 수행하지 않았다. 사용자에게 포함·제외 목록을 알린 뒤 대상 저장소 URL 또는 새 저장소의 소유자·이름·공개 범위를 확인한다.

검사 한계: 개인정보 패턴 검사만으로 모든 식별정보의 부재를 보장하지 않는다. 이번 자료가 직접 작성한 합성 자료라는 출처 기록과 실제 파일 검토를 함께 확인했다.
