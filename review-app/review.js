(() => {
  const get = id => document.getElementById(id);
  const fields = {level:"teacher-level", reason:"teacher-reason", sentence:"teacher-sentence"};
  let data, active, dirty = false, request = 0;
  const record = obj => obj !== null && typeof obj === "object" && !Array.isArray(obj);
  const string = x => typeof x === "string";

  function scoreText(student) {
    const items = Object.keys(data.mapping);
    if (!items.length) return "점수 자료 없음";
    const marks = items.map(id => student.answers[id]);
    const correct = marks.filter(mark => mark === "○").length;
    const graded = correct + marks.filter(mark => mark === "×").length;
    if (!graded) return "점수 미확인";
    if (graded < items.length) return `정답 ${correct}개 · ${items.length - graded}개 미확인`;
    if (Number.isFinite(data.pointsPerItem) && data.pointsPerItem > 0) {
      return `${correct * data.pointsPerItem} / ${items.length * data.pointsPerItem}점`;
    }
    return `정답 ${correct}/${items.length}개`;
  }

  function valid(d) {
    if (!record(d) || !record(d.mapping) || !string(d.rule) ||
        !Array.isArray(d.students) || !d.students.length) return false;
    const ids = new Set();
    return d.students.every(s => {
      if (!record(s) || ![s.id,s.source,s.proposal,s.reason,s.sentence].every(string) ||
          !s.id.trim() || ids.has(s.id) || !record(s.answers)) return false;
      ids.add(s.id);
      const refs = s.sentence_items;
      if (refs !== undefined && (!Array.isArray(refs) || !refs.every(k =>
        (string(k) || Number.isInteger(k)) && Object.hasOwn(s.answers,k)))) return false;
      return Object.entries(s.answers).every(([k,v]) => Object.hasOwn(d.mapping,k) && string(d.mapping[k]) && string(v)) &&
        (s.teacher === undefined || (record(s.teacher) && Object.keys(fields).every(k => string(s.teacher[k]))));
    });
  }

  function select(index) {
    active = index;
    const s = data.students[index];
    const t = s.teacher ?? {level:s.proposal,reason:s.reason,sentence:s.sentence};
    get("student-id").textContent = studentName(s) === s.id ? s.id : studentName(s)+" · "+s.id;
    get("student-score").textContent = scoreText(s);
    get("proposal").textContent = s.proposal;
    get("proposal").className = "tag";
    get("proposal").dataset.grade = reviewGrade(s.proposal);
    get("basis").textContent = s.reason;
    get("original-sentence").textContent = s.sentence;
    const refs = [...new Set((s.sentence_items ?? []).map(String))];
    get("sentence-support").hidden = !refs.length;
    get("sentence-items").replaceChildren(...refs.map(k => {
      const item = document.createElement("li");
      const mark = s.answers[k];
      const result = mark === "○" ? "정답" : mark === "×" ? "오답" : mark;
      item.textContent = k+"번 · "+data.mapping[k]+" · "+result;
      return item;
    }));
    get("source").textContent = s.source;
    get("evidence").replaceChildren(...Object.entries(s.answers).map(([k,v]) => {
      const li = document.createElement("li");
      li.textContent = k+"번 · "+data.mapping[k]+" · "+v;
      return li;
    }));
    for (const [k,id] of Object.entries(fields)) get(id).value = t[k];
    get("teacher-level").dataset.grade = t.level;
    get("sheet").hidden = true;
    get("student-detail").hidden = false;
    get("student-id").focus();
  }

  function studentName(student) {
    return typeof student.name === "string" && student.name.trim() || student.id;
  }

  get("back-sheet").onclick = () => {
    get("student-detail").hidden = true;
    get("sheet").hidden = false;
    get("sheet-rows").rows[active].querySelector("button").focus();
  };

  function openReview(next) {
    if (!valid(next)) throw Error();
    if (dirty && !confirm("저장하지 않은 수정이 있습니다. 다른 자료를 여시겠습니까?")) return;
    for (const student of next.students) {
      const teacher = student.teacher ?? {level:student.proposal,reason:student.reason,sentence:student.sentence};
      if (student.teacher && teacher.level !== reviewGrade(teacher.level)) teacher.originalLevel ??= teacher.level;
      teacher.level = reviewGrade(teacher.level);
      student.teacher = teacher;
    }
    data = next; dirty = false;
    get("unit").textContent = data.unit || "학생별 평가 검토";
    get("review-standard").textContent = data.standard || "";
    get("rule").textContent = data.rule;
    get("sheet-rows").replaceChildren(...data.students.map((s,i) => {
      const row = document.createElement("tr");
      const name = document.createElement("button");
      name.textContent = studentName(s);
      row.insertCell().append(name);
      row.insertCell().textContent = scoreText(s);
      const badge = document.createElement("span");
      badge.className = "tag";
      badge.textContent = badge.dataset.grade = s.teacher.level;
      row.insertCell().append(badge);
      row.insertCell().textContent = s.teacher.sentence;
      row.onclick = () => select(i);
      return row;
    }));
    get("student-detail").hidden = true;
    get("sheet").hidden = false;
    get("sample-view").hidden=true; get("review-view").hidden=false;
    get("file-message").textContent="";
  }

  get("review-file").onchange = async event => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const ticket = ++request;
    try {
      const next = JSON.parse((await file.text()).replace(/^\uFEFF/,""));
      if (ticket !== request) return;
      openReview(next);
    } catch {
      if (ticket===request) get("file-message").textContent="학생별 제안·근거가 있는 교사 검토용 JSON인지 확인해 주세요.";
    }
  };
  for (const id of Object.values(fields)) get(id).oninput=()=>{
    const s=data.students[active];
    for (const [k,field] of Object.entries(fields)) s.teacher[k]=get(field).value;
    const row=get("sheet-rows").rows[active];
    row.cells[3].textContent=s.teacher.sentence;
    const badge=row.querySelector(".tag");
    badge.textContent=badge.dataset.grade=s.teacher.level;
    get("teacher-level").dataset.grade=s.teacher.level;
    dirty=true; get("file-message").textContent="저장할 변경 사항이 있습니다.";
  };
  get("save-review").onclick=()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
    const a=document.createElement("a"); a.href=url; a.download="교사검토-"+Date.now()+".json"; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),2000); dirty=false;
    get("file-message").textContent="수정본 다운로드를 요청했습니다. 저장한 JSON을 다시 열어 계속 검토할 수 있습니다.";
  };
  get("export-class").onclick = async event => {
    const button = event.currentTarget;
    if (!confirm(`전체 ${data.students.length}명의 현재 평가 결과와 문장을 확인하셨나요? 확인을 누르면 학급 전체를 엑셀 한 파일로 저장합니다. 판정보류와 빈 문장도 그대로 포함됩니다.`)) return;
    button.disabled = true;
    try {
      const rows = data.students.map(s => [studentName(s), scoreText(s), s.teacher.level, s.teacher.sentence]);
      const unit = (data.unit || "학급").replace(/[<>:"/\\|?*]/g, "-");
      const blob = await classWorkbook([["학생 이름", "총점", "평가 결과", "평가 문장"], ...rows]);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = unit + "-전체학생-" + Date.now() + ".xlsx";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 2000);
      get("file-message").textContent = `${rows.length}명의 평가가 담긴 엑셀 파일 다운로드를 요청했습니다.`;
    } catch {
      get("file-message").textContent = "엑셀 파일을 만들지 못했습니다. 다시 시도해 주세요.";
    } finally {
      button.disabled = false;
    }
  };
  const mode = new URLSearchParams(location.search).get("demo");
  if (mode !== "fractions") openReview(makeTriangleDemo());
  if (location.protocol === "file:" && mode === "local") {
    const localScript = document.createElement("script");
    localScript.src = "../.private/local-review.js";
    localScript.onload = () => {
      const preset = window.eduAssessLocalReview;
      delete window.eduAssessLocalReview;
      if (!request && preset && valid(preset.data)) openReview(preset.data);
    };
    document.head.append(localScript);
  }
  window.addEventListener("beforeunload",event=>{if(dirty){event.preventDefault();event.returnValue="";}});
})();
