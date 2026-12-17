/* =========================================================
   대전수소기업협의회 - 공통 스크립트
   ---------------------------------------------------------
   ★ 배포 전 설정 ★
   FORM_ENDPOINT : 회원가입/새 글 알림 신청을 받을 주소
                   (예: Formspree, Google Apps Script, 자체 서버 API)
                   비워두면 메일 프로그램(mailto)으로 대신 전송합니다.
   CONTACT_EMAIL : 신청서를 받을 사무국 이메일
   GA4_ID        : 구글 애널리틱스 측정 ID (예: "G-XXXXXXXXXX")
   NAVER_ANALYTICS_ID : 네이버 애널리틱스 사이트 ID
   KAKAO_CHANNEL_URL  : 카카오톡 채널 주소 — 넣으면 '카카오톡 채널 추가' 버튼이 연결됩니다
                   비워두면 방문자 통계를 수집하지 않습니다.
                   통계를 켜면 개인정보처리방침 제9조(쿠키)를 함께 확인하세요.
   ========================================================= */
const SITE_CONFIG = {
  FORM_ENDPOINT: "",
  CONTACT_EMAIL: "info@your-domain.kr",
  GA4_ID: "",
  NAVER_ANALYTICS_ID: "",
  KAKAO_CHANNEL_URL: ""   // 카카오톡 채널 주소 (예: "https://pf.kakao.com/_xxxxxx")
};

/* ---------- 방문자 통계 (ID를 넣었을 때만 동작) ---------- */
(function () {
  const ga = SITE_CONFIG.GA4_ID;
  if (ga) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", ga);
  }
  const nv = SITE_CONFIG.NAVER_ANALYTICS_ID;
  if (nv) {
    const s = document.createElement("script");
    s.src = "https://wcs.naver.net/wcslog.js";
    s.onload = () => {
      window.wcs_add = window.wcs_add || {};
      window.wcs_add.wa = nv;
      if (window.wcs) window.wcs_do();
    };
    document.head.appendChild(s);
  }
})();

/* ---------- 모바일 메뉴 ---------- */
(function () {
  const btn = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  });
})();

/* ---------- 목록 필터 (활동소식 / 협의안건) ---------- */
document.querySelectorAll("[data-filter-group]").forEach((bar) => {
  const target = document.querySelector(bar.dataset.filterGroup);
  if (!target) return;
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-filter]");
    if (!b) return;
    bar.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    const f = b.dataset.filter;
    target.querySelectorAll("[data-cat]").forEach((item) => {
      item.style.display = f === "all" || item.dataset.cat === f ? "" : "none";
    });
  });
});

/* ---------- 폼 전송 (회원가입 / 참가 신청 / 문의 / 새 글 알림) ---------- */
function showMsg(form, text, ok) {
  const box = form.querySelector(".form-msg");
  if (!box) return;
  box.textContent = text;
  box.className = "form-msg show " + (ok ? "ok" : "err");
}

const FORM_TEXT = {
  join: { ok: "가입 신청이 접수되었습니다. 사무국 검토 후 연락드리겠습니다.", subject: (d) => "[회원가입 신청] " + (d.company || "") },
  apply: { ok: "참가 신청이 접수되었습니다. 사무국이 확인 메일을 보내 드립니다.", subject: (d) => "[참가 신청] " + (d.event || "") + " - " + (d.company || "") },
  contact: { ok: "문의가 접수되었습니다. 확인 후 답변드리겠습니다.", subject: (d) => "[문의] " + (d.type || "") + " - " + (d.subject || "") },
  request: { ok: "접수되었습니다. 사무국이 확인한 뒤 게시하거나 상대 회원사와 연결해 드립니다.", subject: (d) => "[수요·협력] " + (d.mode || "") + " - " + (d.title || "") },
  suggest: { ok: "건의가 접수되었습니다. 정책·제도 분과 검토 후 진행 상황을 알려 드립니다.", subject: (d) => "[건의] " + (d.category || "") + " - " + (d.title || "") },
  subscribe: { ok: "새 글 알림 신청이 완료되었습니다.", subject: () => "[새 글 알림 신청]" }
};

function labelOf(form, name) {
  const el = form.querySelector('[name="' + name + '"]');
  const lb = el && el.id ? form.querySelector('label[for="' + el.id + '"]') : null;
  return lb ? lb.textContent.replace("*", "").trim().split("\n")[0].slice(0, 30) : name;
}

document.querySelectorAll("form[data-form]").forEach((form) => {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const type = form.dataset.form;
    const t = FORM_TEXT[type] || FORM_TEXT.contact;
    const data = Object.fromEntries(new FormData(form).entries());
    // 선택 목록은 화면에 보이는 글자로 기록
    form.querySelectorAll("select[name]").forEach((s) => {
      if (s.selectedIndex > 0) data[s.name] = s.options[s.selectedIndex].text;
    });
    data._type = type;

    if (SITE_CONFIG.FORM_ENDPOINT) {
      try {
        const res = await fetch(SITE_CONFIG.FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        showMsg(form, t.ok, true);
      } catch (err) {
        showMsg(form, "전송 중 오류가 발생했습니다. 잠시 후 다시 시도하거나 사무국(" + SITE_CONFIG.CONTACT_EMAIL + ")으로 연락해 주세요.", false);
      }
      return;
    }

    // 접수 주소 미설정 시: 메일 프로그램으로 전송
    const body = Object.entries(data)
      .filter(([k]) => !k.startsWith("_"))
      .map(([k, v]) => labelOf(form, k) + ": " + v)
      .join("\n");
    window.location.href =
      "mailto:" + SITE_CONFIG.CONTACT_EMAIL + "?subject=" + encodeURIComponent(t.subject(data)) + "&body=" + encodeURIComponent(body);
    showMsg(form, "메일 프로그램이 열리면 내용을 확인한 뒤 전송해 주세요. 열리지 않으면 " + SITE_CONFIG.CONTACT_EMAIL + "로 보내 주세요.", true);
  });
});

/* ---------- 탭 (활동소식 / 공지사항 / 보도자료) ---------- */
document.querySelectorAll("[data-tabs]").forEach((group) => {
  const tabs = group.querySelectorAll('[role="tab"]');
  const more = group.closest(".board-head") && group.closest(".board-head").querySelector(".board-more");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      if (more && tab.dataset.more) more.href = tab.dataset.more;
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("active", on);
        t.setAttribute("aria-selected", String(on));
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
    });
  });
});

/* ---------- 포토갤러리 크게 보기 ---------- */
(function () {
  const photos = document.querySelectorAll(".photo");
  if (!photos.length) return;

  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="닫기">×</button>' +
    '<div class="lightbox-inner"><div class="lightbox-media"></div><p class="lightbox-cap"></p></div>';
  document.body.appendChild(box);

  const media = box.querySelector(".lightbox-media");
  const cap = box.querySelector(".lightbox-cap");
  const closeBtn = box.querySelector(".lightbox-close");
  let lastFocus = null;

  function open(photo) {
    lastFocus = photo;
    media.innerHTML = "";
    const img = photo.querySelector("img");
    media.appendChild(img ? img.cloneNode() : Object.assign(document.createElement("div"), { className: "ph", textContent: "📷" }));
    cap.textContent = photo.dataset.caption || "";
    box.classList.add("open");
    closeBtn.focus();
  }
  function close() {
    box.classList.remove("open");
    if (lastFocus) lastFocus.focus();
  }

  photos.forEach((p) => p.addEventListener("click", () => open(p)));
  closeBtn.addEventListener("click", close);
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.classList.contains("open")) close(); });
})();

/* ---------- 푸터 연도 ---------- */
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ---------- 주소의 #id로 공지 펼치기 ---------- */
function openFromHash() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id) return;
  const el = document.getElementById(id);
  if (el && el.tagName === "DETAILS") {
    el.open = true;
    el.scrollIntoView({ block: "start" });
  }
}
window.addEventListener("hashchange", openFromHash);
openFromHash();

/* ---------- 링크 복사 ---------- */
document.querySelectorAll("[data-copy-link]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(location.href.split("#")[0]);
      btn.textContent = "링크를 복사했습니다";
    } catch (e) {
      btn.textContent = "주소창의 링크를 복사해 주세요";
    }
    setTimeout(() => (btn.textContent = label), 2000);
  });
});

/* ---------- 아직 연결하지 않은 링크(href="#")는 화면 이동 막기 ---------- */
document.querySelectorAll('a[href="#"]').forEach((a) => {
  a.addEventListener("click", (e) => e.preventDefault());
  a.title = a.title || "링크 연결 전";
});

/* ---------- 카카오톡 채널 연결 ---------- */
document.querySelectorAll("[data-kakao]").forEach((a) => {
  if (SITE_CONFIG.KAKAO_CHANNEL_URL) {
    a.href = SITE_CONFIG.KAKAO_CHANNEL_URL;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.title = "카카오톡 채널 주소 입력 전";
    a.addEventListener("click", (e) => e.preventDefault());
  }
});

/* ---------- 주소 #값으로 선택 목록 미리 고르기 (참가 신청 · 문의) ---------- */
(function () {
  const key = decodeURIComponent(location.hash.slice(1));
  if (!key) return;
  document.querySelectorAll("select[data-hash-select]").forEach((s) => {
    const o = [...s.options].find((x) => x.dataset.key === key);
    if (o) s.value = o.value;
  });
})();

/* ---------- 글자 복사 (일정 구독 주소 등) ---------- */
document.querySelectorAll("[data-copy-text]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copyText);
      btn.textContent = "복사했습니다";
    } catch (e) {
      btn.textContent = "직접 복사해 주세요";
    }
    setTimeout(() => (btn.textContent = label), 2000);
  });
});

/* ---------- 요청 목록에서 '연결 신청' 누르면 양식 자동 입력 ---------- */
document.querySelectorAll("[data-fill]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = document.getElementById("r-mode");
    const ref = document.getElementById("r-ref");
    if (mode) mode.value = "connect";
    if (ref) ref.value = btn.dataset.fill;
  });
});

/* ---------- 인쇄 · PDF 저장 ---------- */
document.querySelectorAll("[data-print]").forEach((btn) => {
  btn.addEventListener("click", () => {
    try { window.print(); } catch (e) { /* 인쇄가 막힌 화면에서는 브라우저 메뉴의 인쇄를 이용 */ }
  });
});

/* 소개 영상: 가운데 재생 버튼 */
document.querySelectorAll('.video-frame').forEach(function (box) {
  var v = box.querySelector('video'), btn = box.querySelector('.video-play');
  if (!v || !btn) return;
  btn.addEventListener('click', function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); });
  v.addEventListener('play', function () { box.classList.add('playing'); });
  v.addEventListener('ended', function () { box.classList.remove('playing'); });
});
