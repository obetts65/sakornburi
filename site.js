/* Sakornburi — nav, reveals, parallax, lightbox, data-driven sections.
   Image sources live in assets.js; markup references them by key. */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => [...(c || document).querySelectorAll(s)];

  /* images by key */
  $$("img[data-img]").forEach(img => { img.src = IMAGES[img.dataset.img] || ""; });

  /* nav state + mobile menu */
  const nav = $(".nav");
  const fab = $(".line-fab");
  const onScrollNav = () => { if (nav) nav.classList.toggle("scrolled", scrollY > 40); if (fab) fab.classList.toggle("show", scrollY > innerHeight * 0.75); };
  addEventListener("scroll", onScrollNav, { passive: true }); onScrollNav();
  const burger = $(".burger"), menu = $(".menu");
  if (burger && menu) burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  /* scroll reveals */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  const watch = root => $$(".reveal:not(.in)", root).forEach(el => io.observe(el));

  /* gentle parallax on full-bleed bands (hero keeps its Ken Burns) */
  const px = $$(".band .bg");
  if (px.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let tick = false;
    const move = () => { tick = false; px.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `translateY(${(-p * 5).toFixed(2)}%)`;
    }); };
    addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }

  /* ---------- lightbox (gallery, menus, stay photos) ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Photograph viewer");
  lb.innerHTML = `<button class="lb-btn lb-close" aria-label="Close">✕</button>
    <div class="lb-stage"><img alt=""></div>
    <div class="lb-bar"><span class="cap"></span><span class="count"></span>
    <button class="lb-btn" data-d="-1" aria-label="Previous photograph">←</button>
    <button class="lb-btn" data-d="1" aria-label="Next photograph">→</button></div>`;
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
  window.SakornburiLightbox = open;

  /* clickable photo groups declared in markup */
  const bindGroup = sel => {
    const els = $$(sel); if (!els.length) return;
    const list = els.map(el => { const i = $("img", el); return { src: i.src, alt: i.alt }; });
    els.forEach((el, i) => el.addEventListener("click", () => open(list, i)));
  };

  /* ---------- accommodation, from STAYS ---------- */
  const stayList = $("#stay-list");
  if (stayList) {
    const tall = new Set(["02", "03", "05"]);
    const dorm = new Set(["06", "07"]);
    stayList.innerHTML = STAYS.map((s, i) => `
      <article class="stay-item ${s.id === "01" ? "featured" : dorm.has(s.id) ? "dorm" : i % 2 ? "flip" : ""} ${tall.has(s.id) ? "tall" : ""}" id="stay-${s.id}">
        <figure class="ph reveal"><img src="${s.id === "01" ? IMAGES.mansionLg : IMAGES[s.img]}" alt="${s.alt}" loading="lazy"></figure>
        <div class="reveal d1">
          <span class="num">— ${s.id}</span>
          <h2>${s.name}</h2>
          <p class="facts-line">${s.facts.join('<span aria-hidden="true"> · </span>')}</p>
          <p>${s.text}</p>
          <div class="stay-ctas">
            <a class="btn line-btn" href="${LINE_URL}" target="_blank" rel="noopener">Book on LINE</a>
            ${s.airbnb ? `<a class="btn airbnb-btn" href="${s.airbnb}" target="_blank" rel="noopener">View on Airbnb</a>` : ""}
          </div>
        </div>
      </article>`).join("");
    /* each stay opens its own photograph only — no cycling into other listings */
    $$("#stay-list .ph").forEach(el => { const i = $("img", el);
      el.addEventListener("click", () => open([{ src: i.src, alt: i.alt }], 0)); });
  }

  /* ---------- gallery, from GALLERY ---------- */
  const gal = $("#masonry");
  if (gal) {
    gal.innerHTML = GALLERY.map(g =>
      `<figure class="reveal ${g.size || "std"}"><img src="${g.src || IMAGES[g.key]}" alt="${g.alt}" loading="lazy"></figure>`).join("");
    bindGroup("#masonry figure");
  }

  bindGroup(".menu-card");
  watch(document);
})();
