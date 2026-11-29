# EduAssess AI

**[공개 웹앱 열기](https://rldusovuun.github.io/eduassess-ai-final/review-app/)** · 학생을 선택해 근거와 문장을 검토하고, 학급 전체 문장을 엑셀로 받을 수 있습니다. [개선 전후 체크리스트](CHECKLIST.md) · [공개 파일과 남은 제출 항목](docs/SUBMISSION.md)

[4학년 수학 ‘삼각형’ 공개 시연용 웹앱](review-app/index.html)은 직접 만든 5문항과 가상 학생 27명의 결과로 교사의 검토 과정을 보여 줍니다. 파일을 선택하지 않아도 열립니다.

**초등학교 교사의 평가 자료를 읽고, 성취기준에 근거한 학생별 서술형 평가 초안을 작성하는 Codex용 AI 에이전트**입니다. 평가계획서·평가지·학생 결과를 일일이 대조하고 문장을 작성하는 업무를 지원합니다. 핵심 구현은 저장소 최상위의 [AGENTS.md](AGENTS.md)에 정의한 역할·판정·근거·예외 처리·검증 절차입니다.

처음 검토한다면 **[실행 데모](DEMO.md) → [에이전트 지침](AGENTS.md) → [최종 검토](docs/FINAL-REVIEW.md) → [제출 후보 목록](docs/SUBMISSION.md)** 순서로 확인할 수 있습니다.

## 무엇을 하는가

- 평가계획서의 성취기준·평가 요소·수준별 기준을 분석하고 관련 문항을 선별합니다.
- 문항별 점수와 평가 요소별 성취 수준을 모두 입력으로 받습니다.
- 교사 관찰 기록이 없어도 확인된 평가 근거로 문장을 작성합니다.
- 입력 점검 직후, 판정·생성 전에 누락·충돌 질문을 학생 ID별로 묶어 한 번에 최대 5개까지 묻습니다. 공통 규칙은 평가 전체 항목으로 묶습니다. 미응답·미질문 항목의 영향 범위는 보류하고 가능한 학생·요소를 처리합니다.
- 학생별 평가 문장과 그 안의 완결 문장 중복을 검사합니다. 공백·문장부호·학생 ID만 바꾸지 않으며, 표현을 달리할 때도 평가 의미와 강도를 유지합니다.
- 최초 검증을 포함해 최대 3회 검증하고, 통과하면 조기 종료합니다. 미해결 오류는 교사 확인 필요로 종료합니다.

학년·교과·성취기준·수준 명칭은 입력 자료에서 읽으므로 같은 지침을 재사용합니다. 실제 사례는 **3학년 수학의 점수형 자료**와 **5학년 과학의 요소별 수준 자료**입니다. 모든 학년·교과에 대한 성능을 검증한 것은 아닙니다.

## Codex에서 실행하기

1. 이 저장소 폴더를 Codex 프로젝트로 열고 해당 폴더에서 새 채팅을 시작합니다. 최상위 [AGENTS.md](AGENTS.md)가 프로젝트 지침으로 적용되는 위치에서 실행합니다.
2. 사용할 평가 자료를 지정합니다. 다음은 실행을 요청할 때 사용할 예시 프롬프트입니다.

```text
EduAssess AI를 실행해 줘.
examples/math_scores.json의 평가계획서·평가지·학생 결과를 사용해 줘.
문항 대응표, 학생별 평가 문장, 요소별 수준, 최종 수준 또는 보류 이유,
평가 근거와 교사 확인 질문을 작성해 줘.
학생별 문장 중복과 근거 정확성을 검사하고, 최초 검증을 포함해
최대 3회 검증하며 오류·수정·재검증 결과를 기록해 줘.
```

3. 확인 질문이 있으면 가능한 항목에 답합니다. 모르는 항목은 보류할 수 있습니다. 과학 사례는 입력 경로를 [examples/science_levels.json](examples/science_levels.json)으로 바꾸어 실행합니다.
4. 기본 산출물은 `outputs/<학년-교과-평가명>/<실행명>/`의 `draft.json`, 실제 회차별 `round-N-validation.json`, `final.md`입니다. 평가명이 없으면 사례 ID를 사용합니다. 저장 위치를 지정하면 지정한 경로를 우선합니다. 교사가 결과를 확인한 뒤 최종 기록을 확정합니다.

별도 웹앱이나 API 키는 필요하지 않습니다. 기존 Codex 이용 권한과 사용량 한도 안에서 실행하며, 이 프로젝트는 추가 유료 API를 호출하지 않습니다. 위 프롬프트는 사용 예시이며, 과거 실제 실행에 사용한 프롬프트는 [수학 실행 기록](results/comparison-with-01/prompt.txt)과 [추가 사례 실행 기록](results/suite-01/prompt.txt)에 보존되어 있습니다.

## 작동 흐름

**평가 자료 입력 → 기준·문항·누락 및 충돌 점검 → 교사 확인 질문 → 학생별 근거와 수준 확인 → 평가 문장 생성 → 검증 → 필요 시 수정·재검증 → 교사 검토**

검증은 원자료와의 일치, 근거 없는 서술, 보류 처리, 문장 중복을 확인합니다. 처음부터 근거가 없으면 문장을 생성하지 않고 빈칸과 확인 질문을 남깁니다. 이 빈칸은 문장 중복 검사에서 제외합니다. 검증 통과 후에도 근거 부족에 따른 수준 판정 보류는 남을 수 있습니다.

## 최종 보완 실행 — v4-feedback-01

Codex 데스크톱에서 가상 평가 3개를 새로 처리했습니다. 판정 전 질문 5개를 기록하고 응답 0건을 시험 조건으로 두었습니다. 질문 상한을 넘은 3개 항목도 해당 요소의 보류 사유에 남겼습니다. 13개 학생 항목 중 종합 수준은 4개를 산출하고 9개를 보류했습니다. 평가 문장 11개와 근거 부족 빈칸 2개를 저장했습니다. 1회차 자동 검사 215/215, 근거 연결 28/28, 문장 중복 0개를 확인하고 Codex의 원자료 대조를 통과해 종료했습니다. 수학 두 사례는 기본 경로, 과학 사례는 시험에서 지정한 경로에 저장했습니다. [질문 기록](results/v4-feedback-01/preflight.md) · [실행 증거](results/v4-feedback-01/execution.json) · [최종 보완 점검](docs/FINAL-REVIEW.md)

이 실행은 데스크톱에서 지침을 따라 질문과 파일을 작성한 시험입니다. 아래 CLI 스크립트는 기존 비대화형 생성·검증을 재현하며 사전 질문 대화와 기본 출력 폴더 저장은 데스크톱 작업 흐름이 담당합니다.

## 보존된 이전 실행 — v1~v3

아래 표는 교수님 피드백 반영 전의 Codex 실행과 자동 검증 기록입니다.

| 검증 대상 | 실제 결과 | 확인 자료 |
|---|---|---|
| 3학년 수학 점수형 | 초기 기준으로 1회차 오류 0건 | [수학 Loop](results/math-loop/loop.json) |
| 5학년 과학 및 예외 4종 | 중복 학생 ID 처리 오류 1건 → 수정 후 2회차 0건 | [추가 사례 Loop](results/suite-loop-final/loop.json) |
| 의도적으로 삽입한 오류 | 문항 선정·무근거 서술·점수 오류 3건 → 2회차 0건 | [오류 주입 Loop](results/fault-loop/loop.json) |
| 전체 학생 문장 중복 | 중복 2개 그룹 → 표현 수정 후 2회차 중복 없음 | [중복 검증](results/UNIQUENESS.md), [실제 Loop](results/uniqueness-loop/loop.json) |
| 최종 전체 출력 | 6개 사례의 16개 학생 항목 중 생성 문장 13개 모두 다름, 근거 부족 등으로 빈 문장 3개 | [최종 문장](results/FINAL-COMMENTS.md), [집계 원본](results/uniqueness/summary.json) |

초기 검증 이후 전체 출력 중복 검사를 추가해 당시의 최종 초안을 만들었습니다. 최초 수학·과학 실행은 공통 v1 지침, 최종 전체 수정 실행은 공통 v3 지침을 사용했습니다. [과거 데모](DEMO.md#1-두-학년교과의-가상-평가-자료-입력) · [v3 지침 스냅샷](results/instruction-snapshots/AGENTS-v3.md)

AGENTS.md 적용·미적용 비교 1회에서는 동일한 가상 수학 자료를 사용했습니다. 초기 검사에서 미적용은 110/111, 적용은 111/111이었으며 두 조건의 근거 연결은 모두 14/14였습니다. 차이는 근거가 없는 학생의 문장을 비우는 규칙 1건이었습니다. **두 초기 출력 모두 중복 문장이 있었으며**, 중복 기준을 추가한 재검사에서는 각각 오류 2건·1건이 확인되었습니다. 이 한 번의 비교로 일반적인 성능 우위를 주장하지 않습니다. [비교 보고서](results/COMPARISON.md), [미적용 재검사](results/uniqueness/without-recheck.json), [적용 재검사](results/uniqueness/with-recheck.json)

## 저장소 안내

| 확인할 내용 | 파일 |
|---|---|
| 에이전트 역할·규칙·종료 조건 | [AGENTS.md](AGENTS.md) |
| 목표·완료 조건 / 승인된 단계별 계획 | [GOALS.md](GOALS.md), [PLAN.md](PLAN.md) |
| 입력·분석·수정·최종 결과 시연 | [DEMO.md](DEMO.md) |
| 가상 입력 자료 | [수학](examples/math_scores.json), [과학](examples/science_levels.json) |
| 테스트 결과 / 실제 실행의 실패·제약 | [TEST-RESULTS.md](results/TEST-RESULTS.md), [EXECUTION-NOTES.md](results/EXECUTION-NOTES.md) |
| Loop / 중복 / 의미 검토 | [LOOP.md](results/LOOP.md), [UNIQUENESS.md](results/UNIQUENESS.md), [manual-review.md](results/manual-review.md) |
| 자료 출처 / 제출 대상·제외 목록 | [DATA-PROVENANCE.md](docs/DATA-PROVENANCE.md), [SUBMISSION.md](docs/SUBMISSION.md) |
| 이번 문서 보완의 최종 점검 | [FINAL-REVIEW.md](docs/FINAL-REVIEW.md) |

## 입력 자료와 범위

각 예제 JSON에는 `assessment_plan`, `worksheet`, `result_type`, `students`, 선택적인 `teacher_observations`가 들어갑니다. 문항은 `item_id`, 평가 요소는 `element_id`로 연결합니다. 0점과 `null`(자료 없음)은 다르며, `overall_rule`이 없으면 최종 수준을 임의로 산출하지 않습니다.

기존 6개 사례의 학생·문항·성취기준은 직접 만든 가상 자료로, 공식 교육과정 코드나 실제 학생 자료가 아닙니다. 추가한 공식 교육과정 사례는 성취기준만 출처를 확인해 인용하며, 나머지 평가 자료와 학생은 직접 만든 가상 자료입니다. JSON·텍스트 자료가 실행 예제이며, PDF·문서·표의 자동 추출 성능까지 검증한 것은 아닙니다. 읽을 수 없거나 추출이 불확실하면 확인된 텍스트 자료를 요청합니다.

## 테스트 재현 — Codex CLI

ChatGPT로 로그인된 Codex CLI, Git, Python 3.10 이상이 필요하다. Python 표준 라이브러리만 사용하고 유료 API나 API 키를 요구하지 않는다. Codex 실행은 기존 계정의 구독 한도를 사용한다.

```powershell
codex login status
python scripts/run_codex.py comparison-without-new --cases math_scores --without-agents
python scripts/run_codex.py comparison-with-new --cases math_scores
python scripts/validate.py results/comparison-without-new/output.json --cases math_scores --report results/comparison-without-new/validation.json
python scripts/validate.py results/comparison-with-new/output.json --cases math_scores --report results/comparison-with-new/validation.json
python scripts/run_codex.py suite-new --cases science_levels missing_conversion conflicting_results duplicate_student document_instruction
python scripts/validate.py results/suite-new/output.json --cases science_levels missing_conversion conflicting_results duplicate_student document_instruction --report results/suite-new/validation.json
```

실행 이름은 기존 폴더와 중복되면 안 된다. CLI가 초기화 권한이나 네트워크·사용량 한도로 실패하면 실패 상태를 보존하고 원인을 해결한 다음 새 이름으로 실행한다. 출력이 없는 실행은 평가 성능의 성공이나 실패로 집계하지 않는다.

비교 실행은 동일한 프롬프트·자료·출력 스키마·CLI 설정을 쓰며 독립 Git 루트에 프로젝트 AGENTS.md가 있는지 여부만 바꾼다. 스크립트는 사용자 모델 설정을 불러오지 않고 CLI 기본 모델을 두 조건에 동일하게 사용한다. `--ephemeral`로 세션 저장을 줄이고 읽기 전용 실행을 사용한다. 원시 로그는 .private/, 실행 폴더는 .runs/에 남으며 공개 대상에서 제외한다.

등록된 예제의 검증기는 기대 수준, 보류 여부, 문항 선정, 학생·점수·수준과 출처의 일부 형식, 제한적인 관찰 표현을 검사합니다. 문장의 의미와 출처 끝의 문항·요소 ID는 원자료와 별도로 대조합니다. 일반 자동 검사에서 재현된 한계와 개선 범위는 [최종 검토](docs/FINAL-REVIEW.md)에 정리했습니다.

## 수정 Loop 재현과 해석

기존 계정의 사용량을 사용하는 새 Codex 실행입니다. 아래 실행 이름도 기존 폴더와 중복되지 않아야 합니다.

```powershell
python scripts/run_loop.py results/uniqueness/input.json --cases math_scores science_levels missing_conversion conflicting_results duplicate_student document_instruction --name uniqueness-loop-new
python scripts/run_loop.py results/fault-injection/input.json --cases math_scores --name fault-loop-new
python -m unittest discover -s tests -p "test_*.py" -v
```

[오류 주입 입력](results/fault-injection/input.json)은 실제 원본의 사본에 오류 3개를 넣은 시험 자료입니다. Loop 제어 단위 시험은 대체 함수로 3회 제한·조기 종료·실행 실패를 검사합니다. 실제 모델이 3회 연속 실패했다는 기록과는 구분합니다. [실제 단위 시험 기록](results/uniqueness/unit-tests.txt)

단일 비교와 소수 가상 사례는 기능 시연입니다. 재실행 시 출력이 달라질 수 있으며, 의미 검토도 개발 과정의 Codex 검토로 독립 교사의 평가가 아닙니다. 자동 검사만으로 교육적 타당도나 모든 오류의 부재를 보장하지 않습니다. 최종 판단은 교사가 수행합니다.

이전 버전의 110개 파일은 기준 커밋 `121b9fb`에 공개된 이력이 있습니다. 이번 기말 과제는 [별도 공개 저장소](https://github.com/rldusovuun/eduassess-ai-final)에서 관리합니다. [제출 대상과 제외 목록](docs/SUBMISSION.md)

문서 구성은 [참고 저장소](https://github.com/angelboymo3/research-proposal-agent)의 목적·사용법·파일 안내·결과물 연결 방식을 참고했습니다. 지침과 실행 결과는 이 프로젝트의 기존 자료를 사용했습니다.

## 추가 검증: 공식 2022 개정 교육과정

기존 결과를 보존하고, 공식 국어 성취기준 [4국02-02]에 기반한 4학년 가상 평가 사례 1개를 추가했습니다. [공식 출처·인용 범위](docs/official-2022/SOURCE.md), [입력·실제 실행·Loop 결과](docs/official-2022/README.md)를 확인할 수 있습니다. 이는 실제 학생이나 현장 교사를 대상으로 한 타당화 시험이 아닙니다. 기존 제출 감사는 당시의 기록으로 보존하며, 추가분과 보존 여부는 [추가 제출 점검](docs/official-2022/SUBMISSION.md)에 기록합니다.
