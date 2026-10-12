# 공식 교육과정 사례 추가 제출 점검

전체 공개 후보 110개: 기존 87개 + 새 파일 23개. 기존 파일 중 README.md만 새 사례 안내와 가상 자료 범위 설명을 보완했다. AGENTS.md와 기존 테스트·결과를 포함한 나머지 86개 파일은 작업 전 SHA-256과 일치한다.

## 추가 파일

- docs/official-2022/README.md
- docs/official-2022/SOURCE.md
- docs/official-2022/SUBMISSION.md
- docs/official-2022/source.json
- examples/official_korean_2022.json
- results/official-korean-2022-01/output.json
- results/official-korean-2022-01/prompt.txt
- results/official-korean-2022-01/run.json
- results/official-korean-2022-loop/loop.json
- results/official-korean-2022-loop/preservation.json
- results/official-korean-2022-loop/round-1-feedback.json
- results/official-korean-2022-loop/round-1-semantic-review.json
- results/official-korean-2022-loop/round-1-validation.json
- results/official-korean-2022-loop/round-2-semantic-review.json
- results/official-korean-2022-loop/round-2-validation.json
- results/official-korean-2022-loop/submission.json
- results/official-korean-2022-repair-2/attempt.json
- results/official-korean-2022-repair-2/prompt.txt
- results/official-korean-2022-repair-2b/output.json
- results/official-korean-2022-repair-2b/prompt.txt
- results/official-korean-2022-repair-2b/run.json
- scripts/check_official_2022.py
- tests/official_korean_2022.expected.json

## 보존·제외

- 기존 제출 감사와 테스트 결과는 당시의 기록으로 보존했다. 새 후보 집합에 대한 감사는 이번 submission.json을 확인한다.
- 공식 원문 PDF·페이지 이미지·원시 실행 로그·로컬 경로가 있는 실패 출력·보존 기준 스냅샷은 .private/에 두고 공개하지 않는다.
- 독립 실행 폴더 .runs/, 인증 파일, 캐시, 실제 학생 자료는 제외한다.
- 공개 자료는 성취기준의 짧은 인용과 출처 정보, 직접 만든 문항·기준·가상 점수, 실제 실행 결과다.

이번 감사에서 개인정보·비밀정보 패턴 발견 없음과 제외 규칙을 확인했다. 패턴 검사는 보조 수단이며 자료 출처·본문 검토를 함께 수행했다. 보존·실행 증거는 ../../results/official-korean-2022-loop/preservation.json, 파일별 해시와 공개 후보는 ../../results/official-korean-2022-loop/submission.json에 있다.

GitHub 업로드는 수행하지 않았다.
