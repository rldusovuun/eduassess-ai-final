(() => {
  const get = id => document.getElementById(id);
  const fields = {level:"teacher-level", reason:"teacher-reason", sentence:"teacher-sentence"};
  let data, active, dirty = false, request = 0;
  const record = obj => obj !== null && typeof obj === "object" && !Array.isArray(obj);
  const string = x => typeof x === "string";
  const correctMarks = new Set(["○", "O", "정답"]);
  const wrongMarks = new Set(["×", "X", "오답"]);
  const explicitReview = reason => /교사\s*확인\s*필요/.test(reason);
  get("open-file").onclick = () => get("review-file").click();

  function missingRecord(student, key) {
    return !Object.hasOwn(student.answers,key) || ["", "미기록"].includes(student.answers[key].trim());
  }

  function effectiveMark(student, key) {
    const edits=student.teacher?.markCorrections;
    return edits && Object.hasOwn(edits,key) ? edits[key] : student.answers[key];
  }

  function scoreText(student, {compact = false} = {}) {
    const items = Object.keys(data.mapping);
    if (!items.length) return compact ? "미확인" : "점수 자료 없음";
    const marks = items.map(id => effectiveMark(student,id));
    const correct = marks.filter(mark => correctMarks.has(mark)).length;
    const graded = correct + marks.filter(mark => wrongMarks.has(mark)).length;
    if (compact && graded < items.length) return "미확인";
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
      const edits=s.teacher?.markCorrections;
      if (edits !== undefined && (!record(edits) || !Object.entries(edits).every(([k,v]) =>
        Object.hasOwn(d.mapping,k) && string(s.answers[k] ?? "") && missingRecord(s,k) && ["O","X"].includes(v)))) return false;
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
    get("student-id").textContent = studentName(s);
    get("record-id").textContent = studentName(s) === s.id ? "" : s.id;
    showLevel(get("current-level"),t);
    get("student-score").textContent = scoreText(s);
    get("student-score").classList.toggle("requires-review", get("student-score").textContent.includes("미확인"));
    get("proposal").textContent = s.proposal;
    get("proposal").className = "tag";
    get("proposal").dataset.grade = reviewGrade(s.proposal);
    get("basis").textContent = s.reason;
    get("basis").classList.toggle("requires-review",reviewGrade(s.proposal)==="판정보류" || explicitReview(s.reason));
    get("original-sentence").textContent = s.sentence;
    const refs = new Set((s.sentence_items ?? []).map(String));
    get("source").textContent = s.source;
    get("evidence").replaceChildren(...Object.keys(data.mapping).map(k => {
      const li = document.createElement("li");
      li.append(k+"번 · "+data.mapping[k]+" · ");
      if (missingRecord(s,k)) {
        const label=document.createElement("label");
        label.textContent="원자료 미기록 · 교사 확인 ";
        const control=document.createElement("select");
        control.setAttribute("aria-label",k+"번 문항 정오 정정");
        control.add(new Option("미기록",""));
        control.add(new Option("O · 정답","O"));
        control.add(new Option("X · 오답","X"));
        control.value=s.teacher.markCorrections?.[k] || "";
        control.classList.toggle("requires-review",!control.value);
        control.onchange=()=>{
          const edits={...s.teacher.markCorrections};
          if(control.value) Object.defineProperty(edits,k,{value:control.value,enumerable:true,configurable:true});
          else delete edits[k];
          s.teacher.markCorrections=edits;
          control.classList.toggle("requires-review",!control.value);
          const cell=get("sheet-rows").rows[index].cells[1];
          cell.textContent=scoreText(s,{compact:true});
          cell.classList.toggle("requires-review",cell.textContent==="미확인");
          get("student-score").textContent=scoreText(s);
          get("student-score").classList.toggle("requires-review",get("student-score").textContent.includes("미확인"));
          dirty=true;
          get("file-message").textContent="문항 기록을 반영했습니다. 교사 수정란에서 평가 결과·사유·문장을 확인한 뒤 수정본을 저장하세요.";
          get("mark-note").hidden=!Object.keys(edits).length;
        };
        label.append(control);li.append(label);
      } else {
        const v=s.answers[k];
        const mark=document.createElement("strong");
        mark.textContent=correctMarks.has(v) ? "O" : wrongMarks.has(v) ? "X" : v;
        mark.classList.toggle("requires-review", !correctMarks.has(v) && !wrongMarks.has(v));
        li.append(mark);
      }
      if (refs.has(k)) {
        const label = document.createElement("small");
        label.className = "tag";
        label.textContent = "AI 문장 근거";
        li.append(" ", label);
      }
      return li;
    }));
    for (const [k,id] of Object.entries(fields)) get(id).value = t[k];
    get("teacher-level").dataset.grade = t.level;
    get("mark-note").hidden=!Object.keys(t.markCorrections || {}).length;
    get("sheet").hidden = true;
    get("student-detail").hidden = false;
    get("student-id").focus();
  }

  function studentName(student) {
    return typeof student.name === "string" && student.name.trim() || student.id;
  }

  function showLevel(cell, teacher) {
    const badge = document.createElement("span");
    badge.className = "tag";
    badge.textContent = badge.dataset.grade = teacher.level;
    cell.replaceChildren(badge);
    if (teacher.level !== "판정보류" && explicitReview(teacher.reason)) {
      const note = document.createElement("small");
      note.className = "review-note requires-review";
      note.textContent = "교사 확인 필요";
      cell.append(note);
    }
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
    get("class-count").textContent = "학생 "+data.students.length+"명";
    get("class-count").hidden = get("export-class").hidden = false;
    get("review-standard").textContent = data.standard || "";
    get("rule").textContent = data.rule;
    get("sheet-rows").replaceChildren(...data.students.map((s,i) => {
      const row = document.createElement("tr");
      const name = document.createElement("button");
      name.textContent = studentName(s);
      row.insertCell().append(name);
      const score=row.insertCell();
      score.textContent=scoreText(s, {compact:true});
      score.classList.toggle("requires-review",score.textContent.includes("미확인"));
      showLevel(row.insertCell(),s.teacher);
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
    showLevel(row.cells[2],s.teacher);
    showLevel(get("current-level"),s.teacher);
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
