"""Git 공개 후보를 점검하고 포함·제외 목록 생성. 외부 업로드는 수행하지 않음."""
import hashlib
import json
import re
import subprocess
from pathlib import Path
from run_codex import ROOT, digest, stamp

PATTERNS = {
    "secret_key": re.compile(r"sk-[A-Za-z0-9_-]{24,}"),
    "private_user_path": re.compile(r"[A-Za-z]:[\\/]Users[\\/]", re.I),
    "email": re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"),
    "phone": re.compile(r"(?<!\d)01[016789]-?\d{3,4}-?\d{4}(?!\d)"),
    "account_or_session_id": re.compile(r'"(?:accountId|thread_id|session_id)"\s*:')
}
ROOT_FILES = {"AGENTS.md", "GOALS.md", "PLAN.md", "README.md", "DEMO.md", ".gitignore", ".gitattributes"}
TOP_DIRS = {"examples", "tests", "scripts", "results", "docs"}
GENERATED = {"docs/SUBMISSION.md", "results/submission-audit.json"}


def candidates():
    tracked = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True, check=True).stdout
    new = subprocess.run(["git", "ls-files", "--others", "--exclude-standard", "-z"], cwd=ROOT, capture_output=True, check=True).stdout
    return sorted(set((tracked + new).decode("utf-8").strip("\0").split("\0")) - {""})


def main():
    public = sorted(set(candidates()) | GENERATED)
    findings = []
    records = []
    for relative in public:
        path = ROOT / relative
        top = relative.split("/")[0]
        if not (relative in ROOT_FILES or top in TOP_DIRS):
            findings.append({"file": relative, "kind": "unexpected_file"})
        if path.suffix.lower() in {".pdf", ".png", ".jpg", ".docx", ".xlsx", ".sqlite"}:
            findings.append({"file": relative, "kind": "binary_or_external_artifact"})
        if relative in GENERATED:
            records.append({"file": relative, "sha256": None, "note": "감사 보고서 자체는 자기 참조 해시에서 제외"})
            continue
        text = path.read_text(encoding="utf-8-sig")
        for kind, pattern in PATTERNS.items():
            if pattern.search(text):
                findings.append({"file": relative, "kind": kind})
        records.append({"file": relative, "sha256": digest(path), "bytes": path.stat().st_size})

    evidence_errors = []
    v1 = digest(ROOT / "results/instruction-snapshots/AGENTS-v1.md")
    v2 = digest(ROOT / "AGENTS.md")
    instruction_hashes = {digest(p) for p in (ROOT / "results/instruction-snapshots").glob("AGENTS-*.md")} | {v2}
    for path in sorted((ROOT / "results").glob("*/run.json")):
        run = json.loads(path.read_text(encoding="utf-8"))
        for filename, expected_hash in run["input_sha256"].items():
            if digest(ROOT / "examples" / filename) != expected_hash:
                evidence_errors.append({"run": run["name"], "kind": "input_changed", "file": filename})
        # 실제 stdin은 LF, Windows 텍스트 파일에는 CRLF가 저장될 수 있다.
        # read_text의 universal newline으로 실제 전달 문자열과 같은 LF를 비교한다.
        prompt_text = (path.parent / "prompt.txt").read_text(encoding="utf-8")
        if hashlib.sha256(prompt_text.encode("utf-8")).hexdigest() != run["prompt_sha256"]:
            evidence_errors.append({"run": run["name"], "kind": "prompt_changed"})
        if run.get("output_present") and digest(path.parent / "output.json") != run["output_sha256"]:
            evidence_errors.append({"run": run["name"], "kind": "output_changed"})
        if run["with_project_agents"] and run["agents_sha256"] not in instruction_hashes:
            evidence_errors.append({"run": run["name"], "kind": "instruction_snapshot_missing"})
        if run["status"] not in {"completed", "failed"}:
            evidence_errors.append({"run": run["name"], "kind": "execution_not_terminal"})
    ignores = {}
    for target in [".private/probe.log", ".runs/probe/AGENTS.md", "real-data/probe.json", ".env", "auth.json", "paper.pdf", "image.png", "__pycache__/probe.pyc"]:
        checked = subprocess.run(["git", "check-ignore", "--no-index", target], cwd=ROOT, capture_output=True)
        ignores[target] = checked.returncode == 0
    status = not findings and not evidence_errors and all(ignores.values())
    result = {"checked_at_kst": stamp(), "passed": status, "public_file_count": len(public),
              "findings": findings, "evidence_integrity_errors": evidence_errors,
              "ignore_checks": ignores, "files": records,
              "limits": "형식·패턴 검사는 보조 수단이다. 직접 생성한 가상 자료의 출처 문서와 원문 검토를 함께 근거로 사용한다.",
              "github_uploaded": False}
    (ROOT / "results/submission-audit.json").write_text(json.dumps(result, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    lines = ["# GitHub 업로드 직전 제출 목록", "", f"현재 후보 {len(public)}개 파일. 개인정보·비밀정보 패턴 및 실행 증거 해시 점검: {'통과' if status else '문제 있음'}. 실제 파일별 결과는 results/submission-audit.json에 있다.",
             "", "## 포함할 파일", "", "지침·목표·Plan·사용법, 직접 만든 가상 자료, 실행·검증 스크립트, 원본/수정 출력·비교·Loop 기록·출처 문서를 포함한다. 실패 메타데이터도 남기며 원시 개인 환경 로그는 제외한다.", ""]
    lines += ["- " + relative for relative in public]
    lines += ["", "## 제외할 파일", "", "- .private/: 원시 CLI 이벤트·stderr, 세션 식별자·로컬 개인 경로가 있는 실패 로그·제어 시험 임시 파일",
              "- .runs/: 로컬 독립 Git 실행 폴더 및 복사된 지침·스키마",
              "- __pycache__/, *.pyc: 실행 캐시",
              "- .env*, auth.json: 인증·환경 정보",
              "- real-data/: 실제 학생 자료",
              "- PDF·PNG·JPG·DOCX·XLSX: 공개 후보에 추가되지 않도록 기본 제외",
              "- 상위 작업공간의 기존 연구 브리프·연구 프롬프트·논문 PDF·임시 PNG: 이 저장소 밖에 있으며 제출하지 않음",
              "- .git/: 로컬 Git 관리 데이터", "", "## 업로드 상태", "", "아직 원격 저장소가 지정되지 않았으며 GitHub 업로드를 수행하지 않았다. 사용자에게 포함·제외 목록을 알린 뒤 대상 저장소 URL 또는 새 저장소의 소유자·이름·공개 범위를 확인한다.",
              "", "검사 한계: 개인정보 패턴 검사만으로 모든 식별정보의 부재를 보장하지 않는다. 이번 자료가 직접 작성한 합성 자료라는 출처 기록과 실제 파일 검토를 함께 확인했다."]
    (ROOT / "docs/SUBMISSION.md").write_text("\n".join(lines)+"\n", encoding="utf-8")
    print(json.dumps({k:result[k] for k in ["passed", "public_file_count", "findings", "evidence_integrity_errors", "ignore_checks"]}, ensure_ascii=False))
    return 0 if status else 1


if __name__ == "__main__":
    raise SystemExit(main())
