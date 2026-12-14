/* Sakornburi — glass screens: language, menu, stay carousel, lightbox.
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

  /* transparent over the photograph at the top; a light frosted
     ground only once a bone sheet scrolls beneath the header */
  const paintHeader = () =>
    document.body.classList.toggle("header-scrolled", scrollY > 24);
  addEventListener("scroll", paintHeader, { passive: true });
  paintHeader();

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

  /* ---------- accommodation: all 7 stays, swipe left to right ----------
     Native horizontal scroll-snap, so a swipe on the listing itself
     moves one stay at a time and never fights vertical page scroll.
     The next stay peeks in at the edge; dots and arrows say the rest. */
  const track = $("#stay-track"), dots = $("#stay-dots");
  if (track && dots) {
    /* cards carry no id, or the browser anchor-scrolls the page to
       them on load; #stay-02 and friends are handled here */
    let current = Math.max(0, STAYS.findIndex(s => location.hash === "#stay-" + s.id));
    const prev = $("#stay-prev"), next = $("#stay-next");
    const step = () => { const c = track.firstElementChild; return c ? c.offsetWidth + 14 : track.clientWidth; };
    const paint = () => {
      $$(".stay-dot", dots).forEach((d, j) => {
        d.classList.toggle("on", j === current);
        if (j === current) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      prev.disabled = current === 0; next.disabled = current === STAYS.length - 1;
    };
    const goTo = (i, smooth) => {
      current = Math.max(0, Math.min(STAYS.length - 1, i));
      track.scrollTo({ left: current * step(), behavior: smooth ? "smooth" : "instant" });
      history.replaceState(null, "", "#stay-" + STAYS[current].id);
      paint();
    };
    const renderStays = () => {
      track.innerHTML = STAYS.map(s => { const c = t.stays[s.id]; return `
        <article class="stay-detail" data-stay="${s.id}">
          <figure class="stay-photo"><img draggable="false" src="${s.id === "01" ? IMAGES.mansionLg : IMAGES[s.img]}" alt="${c.alt}"></figure>
          <div class="stay-tx">
            <span class="num">— ${s.id} / 07</span>
            <h2>${c.name}</h2>
            <ul class="facts-line">${c.facts.map(f => `<li>${f}</li>`).join("")}</ul>
            <p>${c.text}</p>
            <div class="stay-ctas">
              <a class="btn btn-ivory" href="${LINE_URL}" target="_blank" rel="noopener">${t.ui.bookLine}</a>
              ${s.airbnb ? `<a class="btn btn-glass" href="${s.airbnb}" target="_blank" rel="noopener">${t.ui.viewAirbnb}</a>` : ""}
            </div>
          </div>
        </article>`; }).join("");
      dots.innerHTML = STAYS.map((s, i) =>
        `<button type="button" class="stay-dot" data-i="${i}" aria-label="${s.id} · ${t.stays[s.id].tab.join(" ")}"><span></span></button>`).join("");
      $$(".stay-dot", dots).forEach(d => d.addEventListener("click", () => goTo(+d.dataset.i, true)));
      $$(".stay-photo", track).forEach(ph => { const img = $("img", ph);
        ph.addEventListener("click", () => open([{ src: img.src, alt: img.alt }], 0)); });
      prev.setAttribute("aria-label", t.ui.prevStay);
      next.setAttribute("aria-label", t.ui.nextStay);
      goTo(current);   /* language switch keeps the stay you were on */
    };
    let ticking = false;
    track.addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const i = Math.max(0, Math.min(STAYS.length - 1, Math.round(track.scrollLeft / step())));
        if (i !== current) { current = i; history.replaceState(null, "", "#stay-" + STAYS[i].id); paint(); }
      });
    }, { passive: true });
    prev.addEventListener("click", () => goTo(current - 1, true));
    next.addEventListener("click", () => goTo(current + 1, true));
    track.addEventListener("keydown", e => {
      const to = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: STAYS.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); goTo(to, true); }
    });
    addEventListener("hashchange", () => {
      const i = STAYS.findIndex(s => location.hash === "#stay-" + s.id);
      if (i >= 0 && i !== current) goTo(i, true);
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
