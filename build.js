// node build.js : data.js 내용으로 skills/ 폴더를 다시 만든다.
const fs = require("fs"), path = require("path");
const { FRAMEWORKS, skillName, skillText } = require("./data.js");
for (const f of FRAMEWORKS) {
  const dir = path.join(__dirname, "skills", skillName(f));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), skillText(f));
}
const ids = new Set(FRAMEWORKS.map(f => f.id));
for (const f of FRAMEWORKS) for (const w of f.with) if (!ids.has(w)) throw Error(f.id + " → " + w);
console.log(FRAMEWORKS.length + "개 스킬을 만들었습니다.");
