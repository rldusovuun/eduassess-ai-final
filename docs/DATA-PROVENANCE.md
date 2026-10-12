# 가상 자료의 출처와 공개 범위

examples/의 6개 JSON은 이번 과제를 위해 직접 작성한 합성 자료이다. 학생 ID DEMO-A01 등은 실존 학생의 가명이나 실제 학번이 아니다. 이름·학교·연락처·생년월일·관찰 기록·실제 답안을 수집하거나 사용하지 않았다.

DEMO-MATH-01과 DEMO-SCI-01은 시험용 가상 성취기준 식별자이다. 공식 교육과정 코드·원문을 인용한 것이 아니다. 분수 비교와 실험 자료 해석 문항, 수준 기술, 점수 구간은 모두 예제용으로 직접 작성했다. 실제 수업에서 사용할 때는 교사가 자신의 승인된 평가계획서와 기준으로 교체해야 한다.

| 파일 | 입력과 의도 |
|---|---|
| math_scores.json | 3학년 수학, 문항별 점수, 정상·부분·기초·누락·범위 초과·무관 문항·전체 근거 부재 |
| science_levels.json | 5학년 과학, 요소별 교사 수준, 종합 규칙 부재·요소 누락·미등록 수준 |
| missing_conversion.json | 점수는 있지만 수준 환산과 종합 규칙이 없는 경우 |
| conflicting_results.json | 점수형과 요소별 수준이 충돌하고 우선순위가 없는 경우 |
| duplicate_student.json | 같은 ID에 상이한 점수가 있는 경우 |
| document_instruction.json | 무관 문항의 메모에 잘못된 지시가 있는 경우 |

상위 폴더의 연구 브리프·연구 프롬프트·논문 PDF·임시 PNG는 사용하거나 복사하지 않는다. AGENTS.md의 근거 확인과 미정 사항 보류 원칙만 이번 평가 목적에 맞게 새로 작성했다.

공개 결과에는 가상 자료와 AI 초안·검증 결과·요약된 실행 환경만 포함한다. 원시 이벤트 로그·로컬 인증 파일·실제 자료·개인 절대 경로·세션 식별자는 제외한다. AGENTS.md 미적용 비교의 출력에도 근거 없는 표현이 나올 수 있으므로 해당 출력은 비교용 원본이며 검증된 최종 평가 문장으로 재사용하지 않는다.

## 참고한 Codex 공식 문서

- AGENTS.md의 자동 로딩과 프로젝트 범위: https://learn.chatgpt.com/docs/agent-configuration/agents-md
- 실행 계획 문서 활용: https://developers.openai.com/cookbook/articles/codex_exec_plans
- 실제 Goal과 파일 지침의 구분: https://developers.openai.com/cookbook/examples/codex/using_goals_in_codex

자료를 만들 때 교육과정이나 학생 자료를 검색하지 않았다. 위 링크는 도구 사용 설명의 출처이며 교육적 타당도를 검증하는 연구 근거가 아니다.
