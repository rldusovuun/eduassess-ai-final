# 실제 테스트 결과

아래 숫자는 저장된 실제 Codex 출력과 외부 검증 보고서를 집계한 것이다. 예상 출력을 실제 실행 결과로 대체하지 않았다.

| 실행 묶음 | 실제 검증 회차 | 오류 수 변화 | 최종 상태 |
|---|---|---|---|
| math_scores | 1 | 0 | 초안 검증 통과 |
| suite | 2 | 1 → 0 | 초안 검증 통과 |
| fault_injection | 2 | 3 → 0 | 초안 검증 통과 |
| uniqueness | 2 | 1 → 0 | 초안 검증 통과 |

## 비교 1회

미적용: 1건, 적용: 0건. 양쪽 근거 연결은 각각 14/14, 14/14이다.
위 비교 숫자는 문장 고유성 요구가 추가되기 전 검증 기준의 역사적 결과이다. 이전 출력에는 중복 문장이 있었으며, 새 기준의 재검증·수정 결과는 UNIQUENESS.md를 참조한다.
미적용의 1건은 빈 문장 규칙 위반이며 허위 성취 판단이 아니다. 상세 비교는 COMPARISON.md를 참조한다.

## 실행 목록

| 이름 | 종류 | 상태 | 종료 코드 | 원본 출력 |
|---|---|---|---|---|
| comparison-with-01 | 생성 | completed | 0 | 있음 |
| comparison-without | 생성 | failed | 1 | 없음 |
| comparison-without-01 | 생성 | completed | 0 | 있음 |
| fault-loop-repair-2 | 수정 | completed | 0 | 있음 |
| suite-01 | 생성 | completed | 0 | 있음 |
| suite-loop-final-repair-2 | 수정 | completed | 0 | 있음 |
| suite-loop-repair-2 | 수정 | failed | 1 | 없음 |
| uniqueness-loop-repair-2 | 수정 | completed | 0 | 있음 |

## 시험 범위와 제한

수학 점수형 7개 학생 항목, 과학 수준형 5개 학생 항목, 예외 4개 사례를 확인했다. 동일 DEMO ID가 서로 다른 사례에 쓰이므로 전체를 독립적인 실존 학생 수로 해석하지 않는다.
판정·문항 대응·근거 연결 자동 검증에 더해 원본 문장을 별도로 읽어 검토한 내용은 manual-review.md에 있다. 실제 교사나 독립 평가자가 수행한 실험은 아니다.
Loop 제어 단위 시험의 실제 실행 로그는 loop-control-tests.txt이다. 제어 단위 시험은 3회 제한·조기 종료·실행 실패 처리를 대체 함수로 확인한 것으로 실제 Codex 평가 성능과 별개이다.
실패와 환경 수정 사항은 EXECUTION-NOTES.md에 기록했다. 실패 실행에 출력이 없으면 평가 성능 비교에 사용하지 않는다.
