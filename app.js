const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $("#app");
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const byId = id => FRAMEWORKS.find(f => f.id === id);
const typeOf = f => TYPES.find(t => t.id === f.type);
const state = { type: "all", q: "", seen: FRAMEWORKS[0].id, y: 0 };

function home() {
  document.title = "전략 프레임워크 모음";
  app.className = "home";
  app.innerHTML = `
    <header class="top">
      <h1>고민에 맞는 전략 프레임워크를 고르고 <br>스킬로 복사해 바로 쓰세요</h1>
      <p>예시는 모두 같은 가상의 동네 카페를 분석한 결과라서, 프레임워크마다 무엇이 다른지 비교할 수 있습니다.</p>
    </header>
    <div class="tools">
      <div class="types" role="group" aria-label="유형 고르기">${[{ id: "all", name: "전체" }, ...TYPES].map(t =>
        `<button type="button" data-type="${t.id}" aria-pressed="${state.type === t.id}">${t.name}</button>`).join("")}</div>
      <input type="search" id="q" aria-label="프레임워크 검색" placeholder="예: 가격, 단골, 신사업" value="${esc(state.q)}">
    </div>
    <div class="split">
      <div id="list"></div>
      <aside class="peek" aria-label="결과물 예시"><div id="peek"></div></aside>
    </div>`;
  drawList();
  $("#q").oninput = e => { state.q = e.target.value; drawList(); };
}

function drawList() {
  const q = state.q.trim().toLowerCase();
  const hit = f => (state.type === "all" || f.type === state.type) &&
    (!q || [f.name, f.id, f.tag, f.one, f.short, f.output, f.ask, ...f.when, typeOf(f).name].join(" ").toLowerCase().includes(q));
  const found = FRAMEWORKS.filter(hit);
  $("#list").innerHTML = found.length ? TYPES.map(t => {
    const fs = found.filter(f => f.type === t.id);
    return fs.length ? `<section><h2>${t.name}<span>${t.q}</span></h2>${fs.map(f => `
      <article data-id="${f.id}">
        <a class="row" href="#/${f.id}">
          <span class="nm"><b>${f.name}</b><small>${f.tag}</small></span>
          <span class="wh">${f.short}</span>
          <span class="out"><small>결과물</small>${f.output}</span>
        </a>
        <button type="button" class="show" aria-expanded="false" aria-label="${f.name} 예시 보기">예시 보기</button>
        <div class="inline" hidden></div>
      </article>`).join("")}</section>` : "";
  }).join("") : `<div class="none"><p>‘${esc(state.q)}’에 맞는 프레임워크가 없습니다.</p><button type="button" id="reset">전체 보기</button></div>`;
  $(".peek").hidden = !found.length;
  if (found.length) peek(found.some(f => f.id === state.seen) ? state.seen : found[0].id);
}

function peek(id) {
  state.seen = id;
  const f = byId(id);
  $$("#list article").forEach(a => a.classList.toggle("cur", a.dataset.id === id));
  $("#peek").innerHTML = `<h3>${f.name} 결과물 예시</h3>${board(f)}`;
}

function detail(f) {
  document.title = f.name + " | 전략 프레임워크 모음";
  const i = FRAMEWORKS.indexOf(f), next = FRAMEWORKS[(i + 1) % FRAMEWORKS.length], n = skillName(f);
  const cmd = `mkdir -p ~/.claude/skills/${n} && curl -fsSL ${SITE}skills/${n}/SKILL.md -o ~/.claude/skills/${n}/SKILL.md`;
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`;
  app.className = "detail";
  app.innerHTML = `
    <a class="back" href="#/">← 전체 프레임워크</a>
    <header class="top"><h1>${f.name}</h1><p>${f.one}</p><p class="meta">${typeOf(f).name} <span aria-hidden="true">/</span> ${f.tag}</p></header>
    <div class="cols">
      <aside class="use">
        <h2>내 일에 바로 쓰기</h2>
        <button type="button" class="main" data-copy="skill">스킬 복사</button>
        <p>복사한 내용을 Claude나 ChatGPT 대화창에 붙여 넣고, 이어서 내 상황을 적으세요.</p>
        <h3>이렇게 말해 보세요</h3>
        <blockquote>${f.ask}</blockquote>
        <button type="button" data-copy="ask">예시 문장 복사</button>
        <h3>Claude Code에 설치해 두기</h3>
        <p>한 번 설치하면 매번 붙여 넣지 않아도 됩니다. 맥과 리눅스 터미널에서 실행하세요.</p>
        <button type="button" data-copy="cmd">설치 명령어 복사</button>
        <a class="dl" href="skills/${n}/SKILL.md" download="SKILL.md">파일로 내려받기</a>
      </aside>
      <div class="body">
        <section><h2>이런 결과물이 나옵니다</h2><p>${f.output}</p>${board(f)}<p class="muted">가상의 동네 카페를 분석한 예시이며, 숫자도 모두 지어낸 것입니다.</p></section>
        <section><h2>이럴 때 쓰세요</h2>${list(f.when)}<p class="not"><b>맞지 않을 때</b>${f.not}</p></section>
        <section><h2>미리 준비하세요</h2>${list(f.inputs)}</section>
        <section><h2>이 순서로 진행합니다</h2><ol>${f.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></section>
        <section><h2>복사되는 스킬 전체</h2><pre tabindex="0" aria-label="스킬 내용">${esc(skillText(f))}</pre></section>
        <section><h2>함께 쓰면 좋은 프레임워크</h2><div class="with">${f.with.map(byId).map(w => `<a href="#/${w.id}"><b>${w.name}</b><span>${w.short}</span></a>`).join("")}</div></section>
        <a class="next" href="#/${next.id}">다음: ${next.name} →</a>
      </div>
    </div>`;
  const text = { skill: skillText(f), ask: f.ask, cmd };
  $$("[data-copy]").forEach(b => (b.onclick = () => copy(b, text[b.dataset.copy])));
}

async function copy(btn, text) {
  const label = (btn.dataset.label ||= btn.textContent);
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch {
    const t = Object.assign(document.createElement("textarea"), { value: text });
    t.style.cssText = "position:fixed;opacity:0"; document.body.append(t); t.select();
    ok = document.execCommand("copy"); t.remove(); btn.focus();
  }
  btn.textContent = ok ? "복사했습니다" : "복사하지 못했습니다. 아래 내용을 직접 선택하세요";
  $("#live").textContent = btn.textContent;
  clearTimeout(btn.timer);
  btn.timer = setTimeout(() => { btn.textContent = label; $("#live").textContent = ""; }, 2000);
}

app.addEventListener("click", e => {
  const type = e.target.closest("[data-type]"), show = e.target.closest(".show");
  if (type) {
    state.type = type.dataset.type;
    $$("[data-type]").forEach(b => b.setAttribute("aria-pressed", b === type));
    drawList();
  } else if (show) {
    const art = show.closest("article"), box = $(".inline", art), open = box.hidden;
    if (open && !box.innerHTML) box.innerHTML = board(byId(art.dataset.id));
    box.hidden = !open;
    show.setAttribute("aria-expanded", open);
    show.textContent = open ? "예시 닫기" : "예시 보기";
  } else if (e.target.id === "reset") { state.type = "all"; state.q = ""; home(); $("#q").focus(); }
});
const onRow = e => { const a = e.target.closest?.("#list article"); if (a && a.dataset.id !== state.seen) peek(a.dataset.id); };
app.addEventListener("mouseover", onRow);
app.addEventListener("focusin", onRow);

let first = true, wasHome = false;
addEventListener("scroll", () => { if (wasHome && !location.hash.slice(2)) state.y = scrollY; }, { passive: true });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function route() {
  const f = byId(location.hash.replace(/^#\/?/, ""));
  f ? detail(f) : home();
  wasHome = !f;
  scrollTo(0, f ? 0 : state.y);
  if (!first) app.focus({ preventScroll: true });
  first = false;
}
$(".skip").onclick = e => { e.preventDefault(); app.focus(); };
addEventListener("hashchange", route);
route();
