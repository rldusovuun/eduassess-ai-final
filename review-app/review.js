(() => {
  const get = id => document.getElementById(id);
  const fields = {level:"teacher-level", reason:"teacher-reason", sentence:"teacher-sentence"};
  let data, active, dirty = false, request = 0;
  const record = obj => obj !== null && typeof obj === "object" && !Array.isArray(obj);
  const string = x => typeof x === "string";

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
    get("student-id").textContent = s.id;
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
    Array.from(get("roster").children).forEach((button,i) => button.setAttribute("aria-pressed",String(i===index)));
  }

  function openReview(next, initialId) {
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
    get("roster-title").textContent = "학생 "+data.students.length+"명";
    get("roster").replaceChildren(...data.students.map((s,i) => {
      const b=document.createElement("button"); b.className="student";
      const name=document.createElement("span"); name.textContent=s.id;
      const badge=document.createElement("span"); badge.className="tag";
      badge.textContent=badge.dataset.grade=s.teacher.level;
      b.append(name,badge);
      b.onclick=()=>select(i); return b;
    }));
    select(Math.max(0, next.students.findIndex(s => s.id === initialId))); get("sample-view").hidden=true; get("review-view").hidden=false;
    get("file-message").textContent="이 브라우저에서 자료를 열었습니다. 수정 후 파일로 저장하세요.";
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
    const badge=get("roster").children[active].querySelector(".tag");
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
  if (location.protocol === "file:") {
    const localScript = document.createElement("script");
    localScript.src = "../.private/local-review.js";
    localScript.onload = () => {
      const preset = window.eduAssessLocalReview;
      delete window.eduAssessLocalReview;
      if (!request && preset && valid(preset.data)) openReview(preset.data, preset.studentId);
    };
    document.head.append(localScript);
  }
  window.addEventListener("beforeunload",event=>{if(dirty){event.preventDefault();event.returnValue="";}});
})();
