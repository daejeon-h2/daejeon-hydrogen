/* =========================================================
   대전수소기업협의회 - 홈 달력
   ---------------------------------------------------------
   ★ 일정 추가/수정은 아래 목록만 고치면 됩니다 ★
   date  : "YYYY-MM-DD"
   type  : "meeting"(회의) | "event"(행사) | "edu"(교육)
   link  : (선택) 클릭 시 이동할 페이지
   ※ 아래 일정은 예시입니다. 수정하면 calendar.ics(일정 구독 파일)도 함께 고치세요.
   ========================================================= */
const CALENDAR_EVENTS = [
  { date: "2026-12-02", time: "14:00", title: "대전수소기업협의회 창립총회·출범식", place: "대전상공회의소 2층 대회의실", type: "meeting", link: "news-2026-12-founding.html" },
  { date: "2026-12-04", time: "10:00", title: "정책·제도 분과 회의", place: "협의회 회의실", type: "meeting" },
  { date: "2026-12-10", time: "15:00", title: "대전시 수소정책 간담회", place: "대전시청 회의실", type: "meeting" },
  { date: "2026-12-15", time: "13:30", title: "수소 안전관리 실무 교육", place: "(장소 입력)", type: "edu", link: "notice.html#notice-2026-12-safety-edu" },
  { date: "2026-12-17", time: "17:00", title: "연말 회원사 네트워킹 데이", place: "(장소 입력)", type: "event", link: "notice.html#notice-2026-12-networking" },
  { date: "2027-01-14", time: "14:00", title: "모빌리티 분과 신년 회의", place: "협의회 회의실", type: "meeting" },
  { date: "2027-01-21", time: "14:00", title: "2027년 1분기 운영위원회", place: "협의회 회의실", type: "meeting", link: "agenda.html" },
  { date: "2027-02-05", time: "10:00", title: "창립 회원사 오리엔테이션", place: "협의회 회의실", type: "edu", link: "notice.html#notice-2027-orientation" }
];

(function () {
  const root = document.getElementById("calendar");
  if (!root) return;

  const TYPES = {
    meeting: { label: "회의", cls: "ev-meeting" },
    event: { label: "행사", cls: "ev-event" },
    edu: { label: "교육", cls: "ev-edu" }
  };
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

  const titleEl = root.querySelector(".cal-title");
  const grid = root.querySelector(".cal-grid");
  const list = root.querySelector(".cal-list");
  const listTitle = root.querySelector(".cal-list-title");

  const today = new Date();
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  let selected = null;

  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const eventsOn = (k) => CALENDAR_EVENTS.filter((e) => e.date === k);
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function render() {
    const y = view.getFullYear();
    const m = view.getMonth();
    titleEl.textContent = `${y}년 ${m + 1}월`;
    grid.innerHTML = "";

    WEEK.forEach((w, i) => grid.appendChild(el("div", "cal-wd" + (i === 0 ? " sun" : i === 6 ? " sat" : ""), w)));

    const firstDow = new Date(y, m, 1).getDay();
    const days = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < firstDow; i++) grid.appendChild(el("div", "cal-day empty"));

    const todayKey = keyOf(today);
    for (let d = 1; d <= days; d++) {
      const date = new Date(y, m, d);
      const k = keyOf(date);
      const evs = eventsOn(k);
      const b = el("button", "cal-day");
      b.type = "button";
      b.appendChild(el("span", "cal-num", d));

      const dow = date.getDay();
      if (dow === 0) b.classList.add("sun");
      if (dow === 6) b.classList.add("sat");
      if (k === todayKey) b.classList.add("today");
      if (k === selected) b.classList.add("selected");

      if (evs.length) {
        b.classList.add("has-ev");
        const dots = el("span", "cal-dots");
        evs.slice(0, 3).forEach((e) => dots.appendChild(el("i", (TYPES[e.type] || TYPES.event).cls)));
        b.appendChild(dots);
        b.setAttribute("aria-label", `${m + 1}월 ${d}일, 일정 ${evs.length}건`);
      } else {
        b.setAttribute("aria-label", `${m + 1}월 ${d}일`);
      }

      b.addEventListener("click", () => {
        selected = selected === k ? null : k;
        render();
      });
      grid.appendChild(b);
    }
    renderList();
  }

  function renderList() {
    let items;
    if (selected) {
      const [, mm, dd] = selected.split("-");
      listTitle.textContent = `${+mm}월 ${+dd}일 일정`;
      items = eventsOn(selected);
    } else {
      const ym = `${view.getFullYear()}-${pad(view.getMonth() + 1)}`;
      listTitle.textContent = `${view.getMonth() + 1}월 일정`;
      items = CALENDAR_EVENTS.filter((e) => e.date.startsWith(ym));
    }
    items = items.slice().sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

    if (!items.length) {
      list.innerHTML = `<li class="cal-empty">등록된 일정이 없습니다.</li>`;
      return;
    }
    list.innerHTML = items.map((e) => {
      const d = new Date(e.date + "T00:00:00");
      const t = TYPES[e.type] || TYPES.event;
      const title = e.link ? `<a href="${esc(e.link)}">${esc(e.title)}</a>` : esc(e.title);
      return `<li>
        <div class="cal-date"><b>${d.getDate()}</b><small>${WEEK[d.getDay()]}요일</small></div>
        <div class="cal-info">
          <strong>${title}</strong>
          <span><i class="${t.cls}"></i> ${t.label}${e.time ? " · " + esc(e.time) : ""}${e.place ? " · " + esc(e.place) : ""}</span>
        </div>
      </li>`;
    }).join("");
  }

  root.querySelector(".cal-prev").addEventListener("click", () => {
    view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
    selected = null;
    render();
  });
  root.querySelector(".cal-next").addEventListener("click", () => {
    view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
    selected = null;
    render();
  });
  root.querySelector(".cal-today-btn").addEventListener("click", () => {
    view = new Date(today.getFullYear(), today.getMonth(), 1);
    selected = null;
    render();
  });

  render();
})();
