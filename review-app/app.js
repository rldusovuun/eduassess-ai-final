const {assessment, comments} = sample;
const plan = assessment.assessment_plan;
const byId = id => document.getElementById(id);
let selected = "DEMO-A05";
const corrections = new Map();
const levelOf = (score,ranges) => ranges.find(r => score >= r.min && score <= r.max)?.level;
function assess(student) {
  const elements = plan.elements.map(element => {
    const id = element.score_rule.items[0];
    const question = assessment.worksheet.find(q => q.item_id === id);
    const score = corrections.get(student.student_id)?.[id] ?? student.scores[id];
    const level = Number.isInteger(score) && score >= 0 && score <= question.max_score ? levelOf(score,element.score_rule.ranges) : null;
    return {element,question,id,score,level};
  });
  const total = elements.every(e => e.level) ? elements.reduce((sum,e) => sum+e.score,0) : null;
  return {elements,total,overall: total === null ? null : levelOf(total,plan.overall_rule.ranges)};
}
function render() {
  const student = assessment.students.find(s=>s.student_id===selected);
  const {elements,total,overall} = assess(student);
  byId("standard").textContent = plan.standard_text;
  byId("held").textContent = assessment.students.filter(s=>!assess(s).overall).length;
  byId("students").innerHTML = assessment.students.map(s=>{
    const level=assess(s).overall;
    return `<button class="student" data-id="${s.student_id}" aria-pressed="${selected===s.student_id}"><span>${s.student_id}</span><span class="tag" data-grade="${reviewGrade(level)}">${reviewGrade(level)}</span></button>`;
  }).join("");
  const invalid = elements.filter(e=>!e.level);
  const issue = invalid.map(e=> e.score===null ? e.id+" 점수가 비어 있습니다. 미평가·자료 누락·무응답 여부를 확인해 주세요." : `${e.id}의 기록은 ${e.score}점입니다. 배점 ${e.question.max_score}점을 초과해 원점수 확인이 필요합니다.`).join(" ");
  let sentence=comments[selected];
  if(corrections.has(selected)){
    const first={"충분":"제시된 분수의 크기를 정확히 비교하며","부분":"제시된 분수의 크기를 일부 비교하며","기초":"제시된 분수의 크기를 비교할 때 도움이 필요하며"};
    if (selected === "DEMO-A04") {
      const comparison = {"충분":"제시된 분수의 크기를 정확히 비교함.","부분":"제시된 분수의 크기를 일부 비교함.","기초":"분수의 크기를 비교하는 데 도움이 필요함."};
      sentence = "분수 크기를 비교한 이유를 일부 설명할 수 있으며, "+comparison[elements[0].level];
    } else if (selected === "DEMO-A07") {
      const comparison = {"충분":"제시된 분수 사이의 대소 관계를 정확하게 판단함.","부분":"제시된 분수 사이의 대소 관계를 일부 판단함.","기초":"제시된 분수의 대소 관계를 판단하는 데 지원이 필요함."};
      const reasoning = {"충분":"동일한 전체를 기준으로 삼아 분수 비교의 까닭을 설명함.","부분":"분수 비교의 까닭을 일부 설명함.","기초":"분수 비교의 까닭을 설명하는 데 지원이 필요함."};
      sentence = [comparison[elements[0].level], reasoning[elements[1].level]].filter(Boolean).join(" ");
    } else {
      sentence=first[elements[0].level]+", 비교 이유를 부분적으로 설명함.";
    }
  }
  byId("detail").innerHTML=`<div class="student-title"><h2>${selected}</h2><span class="tag" data-grade="${reviewGrade(overall)}">종합 ${reviewGrade(overall)}</span></div>
  ${issue?`<div class="issue"><b>원자료 확인 필요</b><p>${issue}</p></div>`:""}
  ${elements.filter(e=>!Number.isInteger(student.scores[e.id]) || student.scores[e.id]<0 || student.scores[e.id]>e.question.max_score).map(e=>`<form class="section" data-adjust="${e.id}"><h3>교사 확인 · ${e.id}</h3><p class="meta">최초 기록 ${student.scores[e.id]??"미기록"} · 배점 ${e.question.max_score}점 · 이번 화면에서만 정정</p><div class="controls"><label for="score-${e.id}">${e.id} 확정 점수</label><input id="score-${e.id}" type="number" min="0" max="${e.question.max_score}" step="1" required value="${corrections.get(selected)?.[e.id]??''}"><button>정정 반영</button></div></form>`).join("")}
  <h3 class="section">요소별 평가 근거</h3><div class="elements">${elements.map(e=>`<section class="element"><span class="meta">${e.element.element_id} · ${e.id}</span><h3>${e.element.name}</h3><b>${e.score??'미기록'}${e.score===null?'':' / '+e.question.max_score+'점'} · ${e.level||'판정 보류'}</b><p>${e.element.levels[e.level]||'확정된 점수가 필요함.'}</p><details><summary>문항과 출처</summary><p>${e.question.text}</p><span class="source">math_scores.json#${selected}/${e.id}</span></details></section>`).join("")}</div>
  <p class="meta">종합 산출 · Q1 + Q2 ${total===null?'(필수 점수 확인 중)':'= '+total+' / 8점'} · 덧셈 문항 QX 제외</p><h3 class="section">교사 검토용 평가 문장</h3><div class="comment">${sentence||'근거 부족 · 평가 문장 보류'}</div>`;
  byId("detail").querySelectorAll("[data-adjust]").forEach(form=>form.addEventListener("submit",event=>{
    event.preventDefault();
    const id=form.dataset.adjust;
    const input=byId("score-"+id);
    if (!input.validity.valid) return;
    const pending = Array.from(byId("detail").querySelectorAll("input"),field=>[field.id,field.value]);
    corrections.set(selected,{...corrections.get(selected),[id]:input.valueAsNumber});
    render();
    for(const [field,value] of pending) byId(field).value=value;
    byId("notice").textContent=id+" 확정 점수를 반영했습니다."; byId("score-"+id).focus();
  }));
}
byId("students").addEventListener("click",event=>{
  const button=event.target.closest("[data-id]");
  if(!button)return;
  selected=button.dataset.id; byId("notice").textContent=""; render(); byId("students").querySelector('[aria-pressed="true"]').focus();
});
render();
