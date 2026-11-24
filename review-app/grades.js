const reviewGrades = new Map([
  ["상","상"], ["모범","상"], ["충분","상"],
  ["중","중"], ["성취","중"], ["부분","중"],
  ["하","하"], ["발전","하"], ["기초","하"],
  ["판정보류","판정보류"], ["판정 보류","판정보류"]
]);
function reviewGrade(value) {
  return reviewGrades.get(value) ?? "판정보류";
}
