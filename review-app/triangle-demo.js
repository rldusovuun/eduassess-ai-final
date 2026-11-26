// 공개 시연을 위해 직접 만든 문항과 가상 정오 기록이다.
function makeTriangleDemo() {
  const items = [
    "세 각이 30°, 60°, 90°인 삼각형을 분류하세요.",
    "세 각이 55°, 60°, 65°인 삼각형을 분류하세요.",
    "세 각이 25°, 45°, 110°인 삼각형을 분류하세요.",
    "세 각이 모두 예각인 삼각형을 하나 그리세요.",
    "한 각이 둔각인 삼각형을 하나 그리세요."
  ];
  const responses = [
    "11111", "11101", "10000", "11011", "00011", "01101", "1011?",
    "01000", "00100", "00010", "00001", "11000", "10100", "10010",
    "10001", "01100", "01010", "01001", "00110", "00101", "11100",
    "11010", "11001", "10101", "10011", "01110", "00111"
  ];
  const mapping = Object.fromEntries(items.map((question, i) => [i + 1, question]));
  const names = "가람 나래 다온 라온 마루 보람 새봄 아람 여울 이든 자람 초롱 하늘 누리 다솔 별하 소담 윤슬 한결 고운 도담 미르 바다 솔빛 온유 지음 해솔".split(" ");
  return {
    unit: "4학년 수학 · 삼각형",
    standard: "공개 시연용 가상 평가 · 각의 크기에 따라 삼각형을 분류하고 예각삼각형과 둔각삼각형을 그린다.",
    rule: "분류 3문항과 그리기 2문항은 각 1점이다. 다섯 문항을 모두 해결하면 상, 분류와 그리기에서 각각 한 문항 이상 해결하면 중, 그 밖에는 하로 제안한다. 미기록 문항이 있으면 총점과 종합 판정을 보류한다.",
    mapping,
    pointsPerItem: 1,
    students: responses.map((row, index) => {
      const marks = Array.from(row);
      const correct = items.map((item, i) => i).filter(i => marks[i] === "1");
      const classified = correct.filter(i => i < 3).length;
      const drawn = correct.length - classified;
      const held = marks.includes("?");
      const proposal = held ? "판정보류" : correct.length === 5 ? "상" : classified && drawn ? "중" : "하";
      const summary = `분류 ${classified}/3문항, 그리기 ${drawn}/2문항에서 정답을 확인함.`;
      const reasons = {상:"두 평가 요소의 모든 문항을 해결함.", 중:"분류와 그리기 양쪽에서 수행이 확인됨.", 하:"한 평가 요소에서만 수행이 확인됨.", 판정보류:"5번 결과가 미기록임. 둔각삼각형 그리기 결과를 확인해 주세요."};
      const classifyNames = ["직각삼각형", "예각삼각형", "둔각삼각형"];
      const categories = correct.filter(i => i < 3).map(i => classifyNames[i]);
      const skills = [];
      if (categories.length) skills.push("제시된 각의 크기를 보고 " + categories.join("·") + "으로 분류");
      if (drawn) {
        const drawings = correct.filter(i => i >= 3).map(i => i === 3 ? "예각삼각형" : "둔각삼각형");
        skills.push(drawings.join("과 ") + "을 조건에 맞게 그릴 수 있음");
      }
      return {
        id: "DEMO-" + String(index + 1).padStart(2, "0"),
        name: names[index],
        source: "4학년 삼각형 공개 시연 · 자체 제작 문항 및 가상 결과",
        answers: Object.fromEntries(marks.map((mark, i) => [i + 1, {"1":"○","0":"×","?":"미기록"}[mark]])),
        proposal, reason: summary + " " + reasons[proposal],
        sentence: skills.join("하고 ") + (drawn ? "." : "함."),
        sentence_items: correct.map(i => i + 1)
      };
    })
  };
}
