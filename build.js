// node build.js : data.js 내용으로 skills/ 폴더, README 표, 소개 문구의 개수를 맞춘다.
const fs = require("fs"), path = require("path");
const { SITE, TYPES, FRAMEWORKS, skillName, skillText } = require("./data.js");
const ids = new Set(FRAMEWORKS.map(f => f.id));
for (const f of FRAMEWORKS) for (const w of f.with) if (!ids.has(w)) throw Error(f.id + " → " + w);
for (const f of FRAMEWORKS) {
  const dir = path.join(__dirname, "skills", skillName(f));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), skillText(f));
}
const edit = (file, fn) => { const p = path.join(__dirname, file); fs.writeFileSync(p, fn(fs.readFileSync(p, "utf8"))); };
const count = s => s.replace(/전략 프레임워크 \d+개/, `전략 프레임워크 ${FRAMEWORKS.length}개`);
const rows = TYPES.flatMap(t => FRAMEWORKS.filter(f => f.type === t.id).map(f =>
  `| ${t.name} | [${f.name}](${SITE}#/${f.id}) | ${f.short} | ${f.output} | [SKILL.md](skills/${skillName(f)}/SKILL.md) |`)).join("\n");
// 파일이 바뀌면 주소도 바뀌게 해서, 브라우저에 남은 예전 파일과 섞이지 않게 한다.
const ver = f => require("crypto").createHash("md5").update(fs.readFileSync(path.join(__dirname, f))).digest("hex").slice(0, 8);
edit("index.html", s => count(s).replace(/"(style\.css|data\.js|boards\.js|app\.js)(\?v=\w+)?"/g, (_, f) => `"${f}?v=${ver(f)}"`));
edit("README.md", s => count(s).replace(/(\|---\|---\|---\|---\|---\|\n)(\|.*\n)+/, (_, h) => h + rows + "\n"));
console.log(FRAMEWORKS.length + "개 스킬을 만들었습니다.");
