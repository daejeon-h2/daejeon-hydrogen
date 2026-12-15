/* =========================================================
   대전수소기업협의회 - 사이트 검색
   ---------------------------------------------------------
   각 페이지를 직접 읽어 검색하므로 따로 색인을 관리할 필요가 없습니다.
   새 페이지를 만들면 아래 PAGES에 파일명만 추가하세요.
   (활동소식 news-*.html, 회원사 member-*.html 상세 페이지는 목록 링크를 따라 자동으로 포함됩니다)
   ========================================================= */
(function () {
  const PAGES = ["index.html", "about.html", "committees.html", "members.html", "status.html", "notice.html",
    "news.html", "press.html", "gallery.html", "agenda.html", "plan.html", "resources.html", "join.html",
    "apply.html", "contact.html", "matching.html", "suggest.html", "annual-report-2026.html", "en.html",
    "privacy.html", "terms.html"];
  const SECTION = {
    "index.html": "홈", "about.html": "협의회 소개", "committees.html": "분과위원회", "members.html": "회원사",
    "status.html": "수소산업 현황", "notice.html": "공지사항", "news.html": "활동소식", "press.html": "보도자료",
    "gallery.html": "포토갤러리", "agenda.html": "협의안건", "plan.html": "추진계획", "resources.html": "자료실",
    "join.html": "회원가입", "apply.html": "참가 신청", "contact.html": "문의하기",
    "matching.html": "수요·협력 요청", "suggest.html": "회원사 건의함", "annual-report-2026.html": "연간 보고서", "en.html": "English",
    "privacy.html": "개인정보처리방침", "terms.html": "이용약관"
  };

  const form = document.getElementById("search-form");
  if (!form) return;
  const input = document.getElementById("q");
  const status = document.getElementById("search-status");
  const out = document.getElementById("search-results");

  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  async function getDoc(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(r.status);
    return new DOMParser().parseFromString(await r.text(), "text/html");
  }

  let ready = null;
  function build() {
    if (ready) return ready;
    ready = (async () => {
      const docs = {};
      await Promise.allSettled(PAGES.map((u) => getDoc(u).then((d) => (docs[u] = d))));
      if (docs["news.html"] || docs["members.html"]) {
        const links = [...(docs["news.html"] ? docs["news.html"].querySelectorAll('a[href^="news-"]') : []),
          ...(docs["members.html"] ? docs["members.html"].querySelectorAll('a[href^="member-"]') : [])];
        const extra = [...new Set(links.map((a) => a.getAttribute("href").split("#")[0]))];
        await Promise.allSettled(extra.map((u) => getDoc(u).then((d) => (docs[u] = d))));
      }
      if (!Object.keys(docs).length) throw new Error("no pages");
      const items = [];
      for (const [url, d] of Object.entries(docs)) {
        const main = d.querySelector("main");
        if (!main) continue;
        main.querySelectorAll("nav, script, form, .filter-bar").forEach((n) => n.remove());
        const h1 = clean(main.querySelector("h1") && main.querySelector("h1").textContent);
        const sec = SECTION[url] || (url.startsWith("news-") ? "활동소식" : url.startsWith("member-") ? "회원사" : h1);
        main.querySelectorAll("[data-search-item]").forEach((u) => {
          const tEl = u.querySelector("[data-search-title]") || u.querySelector("h2, h3, strong");
          const tm = u.querySelector("time");
          items.push({
            sec, url: url + (u.id ? "#" + u.id : ""),
            title: clean(tEl && tEl.textContent) || h1,
            text: clean(u.textContent),
            date: tm ? tm.getAttribute("datetime") : ""
          });
          u.remove();
        });
        const rest = clean(main.textContent);
        if (rest.length > 30) {
          const tm = main.querySelector("time");
          items.push({ sec, url, title: h1 || sec, text: rest, date: url.startsWith("news-") && tm ? tm.getAttribute("datetime") : "" });
        }
      }
      return items;
    })();
    return ready;
  }

  function snippet(text, terms) {
    const low = text.toLowerCase();
    let pos = -1;
    for (const t of terms) { const p = low.indexOf(t); if (p >= 0 && (pos < 0 || p < pos)) pos = p; }
    const start = Math.max(0, pos - 45);
    let s = (start > 0 ? "…" : "") + text.slice(start, start + 140) + (start + 140 < text.length ? "…" : "");
    s = esc(s);
    const re = new RegExp("(" + terms.map((t) => reEsc(esc(t))).join("|") + ")", "gi");
    return s.replace(re, "<mark>$1</mark>");
  }

  async function run() {
    const q = clean(input.value);
    out.innerHTML = "";
    if (!q) { status.textContent = "검색어를 입력해 주세요."; return; }
    status.textContent = "검색 중…";
    let items;
    try { items = await build(); }
    catch (e) {
      status.textContent = "검색 자료를 불러오지 못했습니다. 홈페이지를 웹 서버에 올린 상태에서 이용해 주세요.";
      return;
    }
    const terms = q.toLowerCase().split(" ").filter(Boolean);
    const hits = items.map((it) => {
      const hay = (it.title + " " + it.text).toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      let score = 0;
      for (const t of terms) {
        if (it.title.toLowerCase().includes(t)) score += 10;
        score += Math.min(hay.split(t).length - 1, 5);
      }
      return { it, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score || (b.it.date || "").localeCompare(a.it.date || ""));

    status.textContent = hits.length ? `‘${q}’ 검색 결과 ${hits.length}건` : `‘${q}’에 대한 검색 결과가 없습니다. 다른 검색어로 찾아보세요.`;
    out.innerHTML = hits.slice(0, 40).map(({ it }) => `<li>
      <a href="${esc(it.url)}"><span class="tag gray">${esc(it.sec)}</span>${esc(it.title)}</a>
      <p>${snippet(it.text, terms)}</p>
    </li>`).join("");
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); run(); });
  document.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => { input.value = b.dataset.q; run(); }));

  const q0 = new URLSearchParams(location.search).get("q");
  if (q0) { input.value = q0; run(); }
  build().catch(() => {});
  input.focus();
})();
