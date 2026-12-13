/* Sakornburi — screens: language, menu, stay selector, lightbox.
   Thai by default; the visitor's choice is remembered. Strings live
   in translations.js, image sources and links in assets.js. */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => [...(c || document).querySelectorAll(s)];
  $$("img[data-img]").forEach(img => { img.src = IMAGES[img.dataset.img] || ""; });

  let lang = document.documentElement.dataset.lang;
  if (!I18N[lang]) lang = "th";
  let t = I18N[lang];
  const renderers = [];   /* dynamic sections re-render on switch */

  const burger = $(".burger"), menu = $(".menu");
  if (burger && menu) burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
  });

  /* ---------- lightbox ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("role", "dialog");
  lb.innerHTML = `<button class="lb-btn lb-close" data-lb="close">✕</button>
    <div class="lb-stage"><img alt=""></div>
    <div class="lb-bar"><span class="cap"></span><span class="count"></span>
    <button class="lb-btn" data-d="-1" data-lb="previous">←</button>
    <button class="lb-btn" data-d="1" data-lb="next">→</button></div>`;
  document.body.appendChild(lb);
  const lbImg = $("img", lb), lbCap = $(".cap", lb), lbCount = $(".count", lb);
  let items = [], idx = 0;
  const show = () => {
    lb.classList.remove("zoomed");
    lbImg.src = items[idx].src; lbImg.alt = items[idx].alt || "";
    lbCap.textContent = items[idx].alt || "";
    lbCount.textContent = items.length > 1 ? (idx + 1) + " / " + items.length : "";
    $$("[data-d]", lb).forEach(b => b.style.display = items.length > 1 ? "" : "none");
    $(".lb-stage", lb).scrollTo(0, 0);
  };
  const open = (list, i) => { items = list; idx = i; lb.classList.add("open"); document.body.style.overflow = "hidden"; show(); };
  const close = () => { lb.classList.remove("open", "zoomed"); document.body.style.overflow = ""; };
  const step = d => { idx = (idx + d + items.length) % items.length; show(); };
  $(".lb-close", lb).addEventListener("click", close);
  $$("[data-d]", lb).forEach(b => b.addEventListener("click", () => step(+b.dataset.d)));
  lbImg.addEventListener("click", () => lb.classList.toggle("zoomed"));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-stage")) close(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", e => touchX = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null || lb.classList.contains("zoomed")) return;
    const d = e.changedTouches[0].clientX - touchX;
    if (Math.abs(d) > 55) step(d < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });
  const bindGroup = sel => {
    const els = $$(sel); if (!els.length) return;
    els.forEach((el, i) => el.addEventListener("click", () =>
      open(els.map(e => { const j = $("img", e); return { src: j.src, alt: j.alt }; }), i)));
  };

  /* ---------- accommodation selector: all 7 stays, one screen ---------- */
  const tabs = $("#stay-tabs"), detail = $("#stay-detail");
  if (tabs && detail) {
    let current = Math.max(0, STAYS.findIndex(s => location.hash === "#stay-" + s.id));
    const renderStays = () => {
      tabs.innerHTML = STAYS.map((s, i) => `
        <button class="stay-tab" role="tab" id="tab-${s.id}" aria-controls="stay-detail"
          aria-selected="${i === current}" tabindex="${i === current ? 0 : -1}" data-i="${i}">
          <img src="${IMAGES[s.img]}" alt="" loading="lazy">
          <span><b>${t.stays[s.id].tab[0]}</b><small>${t.stays[s.id].tab[1]}</small></span>
        </button>`).join("");
      $$(".stay-tab", tabs).forEach((b, i) => b.addEventListener("click", () => select(i)));
      select(current);
    };
    const select = (i, focus) => {
      current = i;
      const s = STAYS[i], c = t.stays[s.id], btns = $$(".stay-tab", tabs);
      btns.forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
      if (focus) btns[i].focus();
      /* keep the tab visible without scrolling the page */
      tabs.scrollLeft = Math.max(0, btns[i].offsetLeft - tabs.offsetLeft - 16);
      history.replaceState(null, "", "#stay-" + s.id);
      detail.setAttribute("role", "tabpanel");
      detail.setAttribute("aria-labelledby", "tab-" + s.id);
      detail.innerHTML = `
        <article class="stay-detail" id="stay-${s.id}">
          <figure class="stay-photo"><img src="${s.id === "01" ? IMAGES.mansionLg : IMAGES[s.img]}" alt="${c.alt}"></figure>
          <div class="stay-tx">
            <h2>${c.name}</h2>
            <p class="facts-line">${c.facts.join('<span aria-hidden="true"> · </span>')}</p>
            <p>${c.text}</p>
            <div class="stay-ctas">
              <a class="btn btn-ivory" href="${LINE_URL}" target="_blank" rel="noopener">${t.ui.bookLine}</a>
              ${s.airbnb ? `<a class="btn btn-outline" href="${s.airbnb}" target="_blank" rel="noopener">${t.ui.viewAirbnb}</a>` : ""}
            </div>
          </div>
        </article>`;
      const ph = $(".stay-photo", detail), img = $("img", ph);
      ph.addEventListener("click", () => open([{ src: img.src, alt: img.alt }], 0));
    };
    addEventListener("hashchange", () => {
      const i = STAYS.findIndex(s => location.hash === "#stay-" + s.id);
      if (i >= 0 && i !== current) select(i);
    });
    tabs.addEventListener("keydown", e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); select((current + d + STAYS.length) % STAYS.length, true); }
    });
    renderers.push(renderStays);
  }

  /* ---------- gallery ---------- */
  const gal = $("#masonry");
  if (gal) {
    gal.innerHTML = GALLERY.map(g =>
      `<figure class="${g.size || "std"}"><img src="${g.src || IMAGES[g.key]}" alt="" loading="lazy"><figcaption></figcaption></figure>`).join("");
    bindGroup("#masonry figure");
    renderers.push(() => $$("#masonry figure").forEach((f, i) => { $("img", f).alt = t.galleryAlts[i] || ""; $("figcaption", f).textContent = t.galleryAlts[i] || ""; }));
  }
  /* ---------- cafe menu: native text, switches with language ---------- */
  const cafeMenu = $("#cafe-menu");
  if (cafeMenu && typeof MENU !== "undefined") {
    let menuTab = location.hash === "#kitchen" ? 1 : 0;
    const renderMenu = () => {
      const li = { th: 0, en: 1, zh: 2 }[lang] ?? 0;
      const m = MENU[menuTab];
      cafeMenu.innerHTML = `
        <div class="menu-tabs" role="tablist">
          ${MENU.map((x, i) => `<button type="button" role="tab" data-menu-tab="${i}"
            aria-selected="${i === menuTab}">${x.title[lang] || x.title.th}</button>`).join("")}
        </div>
        <div class="menu-cols" role="tabpanel">
          ${m.cats.map(c => `
          <section class="menu-cat">
            <h3>${c.name[lang] || c.name.th}</h3>
            <ul>${c.items.map(it => `
              <li><span class="mi-name">${it[li]}</span><span class="mi-dots" aria-hidden="true"></span><span class="mi-price">${it[3]}</span></li>`).join("")}
            </ul>
          </section>`).join("")}
        </div>`;
      $$("[data-menu-tab]", cafeMenu).forEach(b => b.addEventListener("click", () => {
        menuTab = +b.dataset.menuTab;
        history.replaceState(null, "", menuTab ? "#kitchen" : "#drinks");
        renderMenu();
      }));
    };
    renderers.push(renderMenu);
  }

  /* ---------- language: Thai first, choice remembered ---------- */
  const apply = code => {
    lang = I18N[code] ? code : "th"; t = I18N[lang];
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = t.htmlLang;
    $$("[data-i18n]").forEach(el => el.textContent = t.ui[el.dataset.i18n] ?? "");
    $$("[data-i18n-html]").forEach(el => el.innerHTML = t.ui[el.dataset.i18nHtml] ?? "");
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t.ui[el.dataset.i18nAria] ?? ""));
    $$("[data-i18n-alt]").forEach(el => el.alt = t.ui[el.dataset.i18nAlt] ?? "");
    $$("[data-i18n-title]").forEach(el => el.title = t.ui[el.dataset.i18nTitle] ?? "");
    const meta = t.meta[document.body.dataset.page];
    if (meta) {
      document.title = meta[0];
      const set = (sel, v) => { const el = $(sel); if (el) el.setAttribute("content", v); };
      set('meta[name="description"]', meta[1]);
      set('meta[property="og:title"]', meta[0]);
      set('meta[property="og:description"]', meta[1]);
      set('meta[property="og:site_name"]', t.ui.brand);
    }
    lb.setAttribute("aria-label", t.ui.viewer);
    $$("[data-lb]", lb).forEach(b => b.setAttribute("aria-label", t.ui[b.dataset.lb]));
    $$("[data-set-lang]").forEach(b => {
      const on = b.dataset.setLang === lang;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
    renderers.forEach(fn => fn());
    document.documentElement.classList.remove("i18n-pending");
  };
  $$("[data-set-lang]").forEach(b => b.addEventListener("click", () => {
    try { localStorage.setItem("sakornburi-lang", b.dataset.setLang); } catch (e) {}
    apply(b.dataset.setLang);
  }));
  apply(lang);
})();
