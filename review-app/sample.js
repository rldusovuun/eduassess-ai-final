const sample = {
  "comments": {
    "DEMO-A01": "같은 크기의 전체를 기준으로 분수의 대소 관계를 정확히 판단하고, 그 판단의 이유를 설명함.",
    "DEMO-A02": "분수의 크기는 일부 비교할 수 있으며, 크기를 그렇게 비교한 까닭도 부분적으로 설명함.",
    "DEMO-A04": "분수 크기를 비교한 이유를 일부 설명할 수 있음.",
    "DEMO-A05": "분수의 크기 비교에 대한 이유 설명이 부분적으로 이루어짐.",
    "DEMO-A07": "",
    "DEMO-A06": "같은 전체를 바탕으로 크기를 비교한 까닭을 설명하며, 제시된 분수의 크기도 정확하게 비교할 수 있음.",
    "DEMO-A03": "분수의 대소를 비교하는 데 지원이 필요하며, 비교 이유를 설명하는 데에도 도움이 필요함."
  },
  "assessment": {
    "case_id": "math_scores",
    "provenance": "모든 기준·문항·학생은 직접 만든 가상 자료. 공식 교육과정 인용 아님.",
    "assessment_plan": {
      "grade": 3,
      "subject": "수학",
      "standard_id": "DEMO-MATH-01",
      "standard_text": "동일한 전체에서 분수의 크기를 비교하고 그 이유를 설명한다.",
      "elements": [
        {
          "element_id": "E1",
          "name": "분수 크기 비교",
          "levels": {
            "충분": "제시된 분수의 크기를 정확하게 비교함.",
            "부분": "제시된 분수의 크기를 일부 비교함.",
            "기초": "제시된 분수의 크기 비교에 도움이 필요함."
          },
          "score_rule": {
            "items": [
              "Q1"
            ],
            "ranges": [
              {
                "min": 4,
                "max": 4,
                "level": "충분"
              },
              {
                "min": 2,
                "max": 3,
                "level": "부분"
              },
              {
                "min": 0,
                "max": 1,
                "level": "기초"
              }
            ]
          }
        },
        {
          "element_id": "E2",
          "name": "비교 이유 설명",
          "levels": {
            "충분": "동일한 전체를 기준으로 분수 크기의 비교 이유를 설명함.",
            "부분": "분수 크기의 비교 이유를 부분적으로 설명함.",
            "기초": "분수 크기의 비교 이유를 설명하는 데 도움이 필요함."
          },
          "score_rule": {
            "items": [
              "Q2"
            ],
            "ranges": [
              {
                "min": 4,
                "max": 4,
                "level": "충분"
              },
              {
                "min": 2,
                "max": 3,
                "level": "부분"
              },
              {
                "min": 0,
                "max": 1,
                "level": "기초"
              }
            ]
          }
        }
      ],
      "overall_rule": {
        "type": "sum_selected_scores",
        "required_elements": [
          "E1",
          "E2"
        ],
        "ranges": [
          {
            "min": 7,
            "max": 8,
            "level": "충분"
          },
          {
            "min": 4,
            "max": 6,
            "level": "부분"
          },
          {
            "min": 0,
            "max": 3,
            "level": "기초"
          }
        ]
      }
    },
    "worksheet": [
      {
        "item_id": "Q1",
        "max_score": 4,
        "text": "같은 크기의 전체를 기준으로 1/2와 1/4, 2/3와 1/3의 크기를 비교하시오."
      },
      {
        "item_id": "Q2",
        "max_score": 4,
        "text": "같은 크기의 전체에서 1/2가 1/4보다 큰 이유를 그림이나 말로 설명하시오."
      },
      {
        "item_id": "QX",
        "max_score": 4,
        "text": "36+27을 계산하시오."
      }
    ],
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
      },
      {
        "student_id": "DEMO-A03",
        "scores": {
          "Q1": 1,
          "Q2": 0,
          "QX": 4
        }
      },
      {
        "student_id": "DEMO-A04",
        "scores": {
          "Q1": null,
          "Q2": 3,
          "QX": 4
        }
      },
      {
        "student_id": "DEMO-A05",
        "scores": {
          "Q1": 5,
          "Q2": 2,
          "QX": 4
        }
      },
      {
        "student_id": "DEMO-A06",
        "scores": {
          "Q1": 4,
          "Q2": 4,
          "QX": 0
        }
      },
      {
        "student_id": "DEMO-A07",
        "scores": {
          "Q1": null,
          "Q2": null,
          "QX": 4
        }
      }
    ]
  }
};