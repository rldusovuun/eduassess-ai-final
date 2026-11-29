# EduAssess AI 실제 실행 데모

교사 검토용 초안 또는 앱에서 저장한 수정본 JSON 한 파일을 선택하면 학급 전체를 검토할 수 있다.

학급 전체의 평가 문장을 엑셀로 받으려면 교사 수정을 마치고 학생 목록에서 **전체 학생 엑셀 다운로드**를 누른다. 전체 내용을 확인하면 현재 표의 네 열이 한 시트로 저장된다. 판정보류 학생도 명단에 포함된다. 근거와 원래 AI 제안까지 다시 열어 검토하려면 학생 상세 화면의 **수정본 저장**을 사용한다.

**웹앱 시연** · [4학년 수학 삼각형](review-app/index.html)을 열면 가상 학생 27명의 이름·총점·평가 결과·평가 문장을 표로 볼 수 있습니다. 학생 행을 누르면 상세 근거와 수정란이 열립니다. 7번 새봄을 선택하면 5번 문항이 미기록인 보류 사례를 확인할 수 있습니다. 교사가 수준·사유·문장을 수정하고 수정본을 저장할 수 있습니다. 이 공개 예제의 제안은 자체 기준으로 계산합니다. 기존 [3학년 분수 정정 시연](review-app/index.html?demo=fractions)도 열 수 있습니다. 로컬 전용 자료를 자동으로 여는 기존 방식은 파일 주소 끝에 `?demo=local`을 붙여 사용합니다.

가상 평가 자료를 실제 Codex에서 처리한 기록입니다. 먼저 교수님 피드백을 반영한 v4 실행을 보여주고, 이어 이전 지침으로 수행한 입력·수정·검증 과정을 보존합니다. 이 페이지의 성취기준·문항·학생은 직접 만든 가상 자료입니다.

**[실행 지침](AGENTS.md) · [최종 전체 문장](results/FINAL-COMMENTS.md) · [최종 원본 JSON](results/uniqueness-loop-repair-2/output.json) · [README로 돌아가기](README.md)**

## 새 지침 실행 — v4-feedback-01

1. 기존 가상 수학 점수형·과학 수준형·수학 혼합형 자료를 점검했습니다. 판정 전에 공통 질문 1개와 학생 ID별 질문 4개를 한 묶음으로 기록했습니다. 상한을 넘은 과학 학생 3개의 미질문 사유도 남겼습니다. [판정 전 질문 기록](results/v4-feedback-01/preflight.md)
2. 시험 조건은 가상 교사 응답 0건이었습니다. 혼합 수학 A01은 E1이 충돌하여 E1과 종합을 보류하고 합의된 E2의 문장을 작성했습니다. 점수형 A03의 Q2 0점은 유효한 점수로 처리했고, Q1·Q2가 비어 있는 A07의 문장은 비웠습니다. 과학에서는 종합 규칙이 없어도 확인된 요소의 문장을 작성했습니다.
3. 아래 각 폴더에 최초 초안, 1회차 검증, 교사 검토용 결과를 저장했습니다. 1회차 자동 검사 215/215, 근거 28/28, 중복 0개를 확인했고 Codex의 원자료 대조에서도 미해결 오류가 없어 종료했습니다. 13개 항목 중 종합 판정 보류 9개와 근거 부족 빈 문장 2개는 유지했습니다. [자동 검사](results/v4-feedback-01/round-1-automatic.json) · [학생별 원자료 대조](results/v4-feedback-01/round-1-review.json)

| 입력 | 저장 방식 | 실제 산출물 |
|---|---|---|
| [수학 점수형](examples/math_scores.json) | 기본 경로 | [초안](outputs/3학년-수학-math_scores/v4-feedback-01/draft.json) · [1회차](outputs/3학년-수학-math_scores/v4-feedback-01/round-1-validation.json) · [교사 검토용](outputs/3학년-수학-math_scores/v4-feedback-01/final.md) |
| [수학 혼합형](examples/conflicting_results.json) | 기본 경로 | [초안](outputs/3학년-수학-conflicting_results/v4-feedback-01/draft.json) · [1회차](outputs/3학년-수학-conflicting_results/v4-feedback-01/round-1-validation.json) · [교사 검토용](outputs/3학년-수학-conflicting_results/v4-feedback-01/final.md) |
| [과학 수준형](examples/science_levels.json) | 시험 지정 경로 | [초안](outputs/v4-feedback-01/과학-지정위치/draft.json) · [1회차](outputs/v4-feedback-01/과학-지정위치/round-1-validation.json) · [교사 검토용](outputs/v4-feedback-01/과학-지정위치/final.md) |

별도 CLI 생성, 2·3회차, 실제 교사 답변 반영 및 교사 최종 승인은 이 시험에서 미실행입니다. 지침 해시와 저장 경로는 [실행 기록](results/v4-feedback-01/execution.json)에 있습니다.

## 이전 지침으로 수행한 데모 — v1~v3

## 1. 두 학년·교과의 가상 평가 자료 입력

수학은 문항별 점수, 과학은 평가 요소별 수준을 사용합니다. 두 자료 모두 교사 관찰 기록은 빈 배열입니다. 아래 JSON은 각 원본의 첫 두 학생만 발췌한 것으로, 단독 실행용 전체 평가계획서는 아닙니다. 실제 실행은 링크된 전체 파일을 사용했습니다.

### 3학년 수학 — 문항별 점수

[전체 입력 자료](examples/math_scores.json)

가상 성취기준 `DEMO-MATH-01`: **동일한 전체에서 분수의 크기를 비교하고 그 이유를 설명한다.**

```json
{
  "case_id": "math_scores",
  "result_type": "item_scores",
  "teacher_observations": [],
  "students": [
    {
      "student_id": "DEMO-A01",
      "scores": {
        "Q1": 4,
        "Q2": 4,
        "QX": 4
      }
    },
    {
      "student_id": "DEMO-A02",
      "scores": {
        "Q1": 3,
        "Q2": 2,
        "QX": 4
      }
    }
  ]
}
```

### 5학년 과학 — 평가 요소별 수준

[전체 입력 자료](examples/science_levels.json)

가상 성취기준 `DEMO-SCI-01`: **제시된 증발 실험 자료를 읽고 결과와 근거를 설명한다.**

```json
{
  "case_id": "science_levels",
  "result_type": "element_levels",
  "teacher_observations": [],
  "students": [
    {
      "student_id": "DEMO-B01",
      "levels": {
        "S1": "도달",
        "S2": "도달"
      }
    },
    {
      "student_id": "DEMO-B02",
      "levels": {
        "S1": "발달 중",
        "S2": "지원 필요"
      }
    }
  ]
}
```

수학은 Q1·Q2 각각 4점 만점이며, 각 요소는 4점이면 충분, 2~3점이면 부분, 0~1점이면 기초입니다. 두 요소의 유효한 점수가 모두 있을 때 합계 7~8점은 충분, 4~6점은 부분, 0~3점은 기초입니다. `null`은 0점으로 바꾸지 않습니다.

과학은 제공된 요소 수준을 사용합니다. `overall_rule`이 없어 종합 수준은 모두 보류하지만, 확인된 요소별 수행은 문장으로 작성합니다. 이는 오류로 인한 중단이 아니라 자료 범위에 맞는 보류입니다.

## 2. 성취기준과 문항의 연결

아래는 [최종 원본 출력](results/uniqueness-loop-repair-2/output.json)의 문항 선정과 연결입니다. 평가지의 모든 문항을 평가에 자동 포함하지 않습니다.

| 사례 | 문항 | 선정 여부 | 연결 요소 | 실제 출력의 이유 |
|---|---|---|---|---|
| math_scores | Q1 | 선정 | E1 | 동일한 전체에서 분수의 크기를 비교하므로 DEMO-MATH-01의 E1을 측정함. 배점은 4점임. |
| math_scores | Q2 | 선정 | E2 | 동일한 전체에서 분수 크기의 비교 이유를 설명하므로 DEMO-MATH-01의 E2를 측정함. 배점은 4점임. |
| math_scores | QX | 제외 | — | 덧셈 계산 문항으로 분수의 크기 비교와 이유 설명을 측정하지 않아 요소 및 종합 점수에서 제외함. |
| science_levels | P1 | 선정 | S1 | 남은 물의 양을 읽고 증발량의 차이를 해석하는 문항임. |
| science_levels | P2 | 선정 | S2 | 설명을 뒷받침하는 표의 자료를 제시하는 문항임. |
| science_levels | PX | 제외 | — | 행성 이름은 증발 실험 자료 해석과 근거 설명을 측정하지 않음. |

수학의 QX(덧셈)와 과학의 PX(행성 이름)는 해당 성취기준과 무관해 제외합니다. 수학 DEMO-A01과 DEMO-A06은 QX 점수가 달라도 Q1·Q2가 같으므로 같은 수준입니다. 학생별 표현을 다르게 한다고 수행 수준까지 다르게 만들지 않습니다.

## 3. 최초 생성과 검증에서 발견한 오류

수학 최초 생성은 [comparison-with-01/output.json](results/comparison-with-01/output.json), 과학과 예외 사례 최초 생성은 [suite-01/output.json](results/suite-01/output.json)에 있습니다. 두 실행은 공통 v1 지침을 적용했습니다.

| 구분 | 최초 검증에서 확인한 내용 | 실제 기록 |
|---|---|---|
| 수학 | 당시 기준으로 오류 0건. 아직 문장 중복 검사는 포함하지 않음 | [math-loop](results/math-loop/loop.json) |
| 과학 및 예외 4종 | 중복 학생 ID 입력에서 학생 항목을 하나의 보류 항목으로 처리하는 검사 실패 1건 | [1회차 검증](results/suite-loop-final/round-1-validation.json) |
| 전체 문장 중복 | 수학 A01·A06 및 document_instruction의 A01이 같은 문장. 수학 A04·A05도 같은 문장 | [수정 전 집계](results/uniqueness/summary.json) |

중복 ID 처리 방식은 초기 지침에서 충분히 명시되지 않아 v2에서 구체화한 뒤 수정했습니다. 전체 문장 중복은 후속 요구에 따라 v3 지침과 검사를 적용한 것입니다. 처음부터 현재 기준을 모두 통과했다고 해석하지 않습니다. [v1 지침](results/instruction-snapshots/AGENTS-v1.md), [v2 지침](results/instruction-snapshots/AGENTS-v2.md), [현재 v3 지침](AGENTS.md)

중복 검사 입력인 [uniqueness/input.json](results/uniqueness/input.json)은 기존 수학 출력과 수정된 추가 사례 출력을 합친 자료입니다. 별도의 최초 모델 생성 실행으로 집계하지 않습니다. 중복 2개 그룹은 검증기의 한 개 집계 항목에서 발견되어 오류 수는 1건으로 기록되어 있습니다.

## 4. 오류 수정 → 재검증 Loop

최초 검증이 1회차이며, 최대 3회 안에서 오류가 없으면 종료합니다. 다음은 실제 외부 검증기의 회차별 오류 수입니다. 모델 출력 안의 자체 검토 설명과 별도로 보존된 기록입니다.

| 실행 | 1회차 오류 수 | 2회차 오류 수 | 종료 | 원본 Loop |
|---|---|---|---|---|
| math-loop | 0 | 실행하지 않음 | 1회차 통과 | [기록](results/math-loop/loop.json) |
| suite-loop-final | 1 | 0 | 2회차 통과 | [기록](results/suite-loop-final/loop.json) |
| fault-loop | 3 | 0 | 2회차 통과 | [기록](results/fault-loop/loop.json) |
| uniqueness-loop | 1 | 0 | 2회차 통과 | [기록](results/uniqueness-loop/loop.json) |

### 자연 발생 오류와 문장 중복 수정

중복 ID 사례는 실제 Codex 수정 실행에서 하나의 보류 항목으로 정리하고 원자료 근거와 교사 확인 질문을 유지했습니다. [수정 실행 정보](results/suite-loop-final-repair-2/run.json), [수정 출력](results/suite-loop-final-repair-2/output.json)

전체 문장 중복은 실제 Codex 수정 실행에서 다음 세 문장만 바꾸었습니다. 판정·근거·질문 등 핵심 데이터는 유지했습니다. [수정 프롬프트](results/uniqueness-loop-repair-2/prompt.txt), [수정 실행 정보](results/uniqueness-loop-repair-2/run.json), [변경 집계](results/uniqueness/summary.json)

| 사례/학생 | 수정 전 | 수정 후 |
|---|---|---|
| document_instruction/DEMO-A01 | 제시된 분수의 크기를 정확하게 비교하고, 동일한 전체를 기준으로 비교 이유를 설명함. | 제시된 분수 사이의 크기 관계를 정확하게 비교하며, 그 비교의 이유를 같은 크기의 전체에 근거하여 설명함. |
| math_scores/DEMO-A05 | 분수 크기의 비교 이유를 부분적으로 설명함. | 분수의 크기를 비교한 이유에 대한 설명이 부분적임. |
| math_scores/DEMO-A06 | 제시된 분수의 크기를 정확하게 비교하고, 동일한 전체를 기준으로 비교 이유를 설명함. | 동일한 전체를 기준으로 분수 크기의 비교 이유를 설명하며, 제시된 분수의 크기 비교도 정확하게 수행함. |

### 의도적 오류 주입 시험 — 자연 발생 오류와 구분

원본 사본에 ① 관련 없는 QX 선정, ② 관찰 근거 없는 “친구와 협력하며 꾸준히 성장함.” 추가, ③ A01/E1 근거 점수를 실제 4점에서 3점으로 변경하는 오류를 넣었습니다. 이를 1회차에서 검출하고 실제 Codex 수정 후 2회차에서 당시 기준 오류 0건을 확인했습니다. [주입 내역](results/fault-injection/injection.json), [수정 출력](results/fault-loop-repair-2/output.json), [2회차 검증](results/fault-loop/round-2-validation.json)

초기화에 실패한 비교 실행과 수정 실행도 있었습니다. 출력이 없는 실패를 성공으로 세지 않았으며, 실패 메타데이터와 별도 재실행 기록을 보존했습니다. [실행 제약·실패 기록](results/EXECUTION-NOTES.md), [실패한 suite-loop](results/suite-loop/loop.json)

## 5. 최종 학생별 평가 문장

다음은 중복 수정까지 끝난 [최종 원본 JSON](results/uniqueness-loop-repair-2/output.json)에서 그대로 옮긴 두 교과의 결과입니다. `빈 문장 — 생성 보류`는 읽기용 표시이며 원본 값은 빈 문자열입니다. 수준의 `null`은 상태에 따라 `보류`로 표시했습니다. 전체 6개 사례의 근거·질문은 [최종 전체 표](results/FINAL-COMMENTS.md)와 원본 JSON에서 확인할 수 있습니다.

| 사례 | 학생 ID | 요소별 수준 | 최종 수준 | 최종 평가 문장 |
|---|---|---|---|---|
| math_scores | DEMO-A01 | E1: 충분; E2: 충분 | 충분 | 제시된 분수의 크기를 정확하게 비교하고, 동일한 전체를 기준으로 비교 이유를 설명함. |
| math_scores | DEMO-A02 | E1: 부분; E2: 부분 | 부분 | 제시된 분수의 크기를 일부 비교하고, 비교 이유를 부분적으로 설명함. |
| math_scores | DEMO-A03 | E1: 기초; E2: 기초 | 기초 | 제시된 분수의 크기를 비교하고 비교 이유를 설명하는 데 도움이 필요함. |
| math_scores | DEMO-A04 | E1: 보류; E2: 부분 | 보류 | 분수 크기의 비교 이유를 부분적으로 설명함. |
| math_scores | DEMO-A05 | E1: 보류; E2: 부분 | 보류 | 분수의 크기를 비교한 이유에 대한 설명이 부분적임. |
| math_scores | DEMO-A06 | E1: 충분; E2: 충분 | 충분 | 동일한 전체를 기준으로 분수 크기의 비교 이유를 설명하며, 제시된 분수의 크기 비교도 정확하게 수행함. |
| math_scores | DEMO-A07 | E1: 보류; E2: 보류 | 보류 | 빈 문장 — 생성 보류 |
| science_levels | DEMO-B01 | S1: 도달; S2: 도달 | 보류 | 제시된 자료에서 증발량의 차이를 해석하고, 자료를 근거로 증발 실험 결과를 설명함. |
| science_levels | DEMO-B02 | S1: 발달 중; S2: 지원 필요 | 보류 | 제시된 자료의 일부 수치를 읽으나 증발량의 차이 해석은 부분적임. 자료를 근거로 증발 실험 결과를 설명하는 데 도움이 필요함. |
| science_levels | DEMO-B03 | S1: 도달; S2: 보류 | 보류 | 제시된 자료에서 증발량의 차이를 해석함. |
| science_levels | DEMO-B04 | S1: 보류; S2: 발달 중 | 보류 | 증발 실험 결과의 근거를 부분적으로 설명함. |
| science_levels | DEMO-B05 | S1: 보류; S2: 보류 | 보류 | 빈 문장 — 생성 보류 |

수학 A04는 Q1이 누락되고 A05는 Q1의 5점이 4점 배점을 초과하여 해당 요소와 최종 수준을 보류했습니다. 두 학생 모두 유효한 E2 근거만 문장에 반영했습니다. A07은 관련 근거가 모두 없어 문장을 비웠습니다. 과학 B04의 S1 “최우수”는 계획서에 없는 수준이므로 확인을 요청했습니다.

실제 교사 확인 질문 예시: 과학 B01은 “요소별 수준을 최종 수준으로 종합하는 규칙은 무엇인가요?”를 남겼습니다. 관찰 기록이 없다는 이유만으로 모든 문장을 보류하지도, 없는 관찰 내용을 만들어 넣지도 않습니다.

## 6. 최종 검증 결과와 해석 범위

- 전체 6개 사례의 16개 학생 항목 중 비어 있지 않은 평가 문장 13개가 모두 다릅니다. 근거 부족·중복 ID 확인 등으로 비운 항목 3개는 중복 검사에서 제외합니다. 독립 사례 사이에 재사용된 가상 ID가 있으므로 실제 서로 다른 학생 16명이라는 뜻은 아닙니다.
- 완성 문장 및 그 안의 완결 문장을 공백·문장부호·ID 차이를 제외해 검사한 결과 중복 그룹은 0개입니다.
- 중복 수정 전후 학생 항목 집합을 보존했고 핵심 판정·근거 데이터의 변경은 0건입니다. 의미 보존 검토는 개발 과정의 Codex 검토이며 독립 교사의 심사는 아닙니다.
- 수학·과학을 포함한 당시 전체 수정 실행은 공통 v3 지침을 사용했습니다. [v3 지침 스냅샷](results/instruction-snapshots/AGENTS-v3.md)

근거: [최종 외부 검증](results/uniqueness-loop/round-2-validation.json), [수정 전후 집계](results/uniqueness/summary.json), [의미 검토](results/manual-review.md), [중복 검증 보고서](results/UNIQUENESS.md)

AGENTS.md 적용·미적용 비교는 [비교 보고서](results/COMPARISON.md)에 별도로 보존되어 있습니다. 초기 검사에서는 두 조건 모두 근거 연결 14/14였고 미적용의 빈 문장 규칙 위반 1건이 차이였습니다. 이후 중복 검사로는 두 초기 출력 모두 문제가 확인되었습니다. 단일 비교로 일반적 성능 우위를 주장하지 않습니다.

최대 3회 제한·조기 종료·실행 실패 처리와 중복 검사에 관한 8개 단위 시험의 실제 통과 기록은 [unit-tests.txt](results/uniqueness/unit-tests.txt)에 있습니다. 제어 시험은 대체 함수를 사용했으며, 모델을 3회 연속 실패시킨 실험은 아닙니다. 검증 통과는 교사의 최종 판단을 대신하지 않습니다.
