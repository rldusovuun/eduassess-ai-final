"""공식 교육과정 추가 사례만 검사. 기존 검증기·기대값·결과를 수정하지 않는다."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from unittest.mock import patch
import validate as legacy

ROOT = Path(__file__).resolve().parents[1]
CASE = 'official_korean_2022'

def read(path):
    return json.loads(Path(path).read_text(encoding='utf-8-sig'))

def validate(output):
    original_read = legacy.read
    expected_path = ROOT / 'tests/expected.json'
    def augmented_read(path):
        value = original_read(path)
        if Path(path).resolve() == expected_path.resolve():
            value.update(read(ROOT / 'tests/official_korean_2022.expected.json'))
        return value
    with patch.object(legacy, 'read', augmented_read):
        report = legacy.validate(output, [CASE])
    additions = []
    for case in output.get('cases', []):
        for student in case.get('students', []):
            sid = student['student_id']
            for element in student.get('elements', []):
                for evidence in element.get('evidence', []):
                    target = evidence.get('item_id') or element['element_id']
                    pattern = re.escape(CASE) + r'(?:\.json)?#' + re.escape(sid) + '/' + re.escape(target)
                    additions.append({'category':'source_exact','location':f'{CASE}/{sid}/{element["element_id"]}',
                                      'passed':bool(re.fullmatch(pattern,evidence.get('source',''))),
                                      'detail':'출처 전체와 해당 근거의 문항/요소 ID 일치'})
    report['all_checks'].extend(additions)
    report['errors']=[c for c in report['all_checks'] if not c['passed']]
    report.update(checks=len(report['all_checks']),error_count=len(report['errors']),passed=not report['errors'])
    report['passed_checks']=report['checks']-report['error_count']
    report['limits']='기존 고정 사례 검증에 이번 사전 기대값을 메모리에서 추가하고 출처 전체를 추가 검사함. 일반 자료용 검증기 아님. 문장 의미·공식 인용 구분은 해당 출력 해시를 명시한 별도 Codex 검토 기록을 함께 확인해야 함.'
    return report

if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('output')
    parser.add_argument('--report',required=True)
    args=parser.parse_args()
    result=validate(read(args.output))
    result['output_sha256']=hashlib.sha256(Path(args.output).read_bytes()).hexdigest()
    result['expected_sha256']=hashlib.sha256((ROOT/'tests/official_korean_2022.expected.json').read_bytes()).hexdigest()
    dest=Path(args.report)
    if dest.exists():raise FileExistsError('기존 검증 결과는 덮어쓰지 않음')
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(json.dumps({k:result[k] for k in ['passed','checks','error_count','evidence_valid','evidence_checked','duplicate_groups','errors']},ensure_ascii=False))
    raise SystemExit(0 if result['passed'] else 1)
