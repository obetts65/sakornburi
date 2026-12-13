/* Sakornburi — glass screens: menu, stay selector, lightbox.
   Image sources and listings live in assets.js. */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => [...(c || document).querySelectorAll(s)];
  $$("img[data-img]").forEach(img => { img.src = IMAGES[img.dataset.img] || ""; });

  const burger = $(".burger"), menu = $(".menu");
  if (burger && menu) burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
  });

  /* ---------- lightbox ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Photograph viewer");
  lb.innerHTML = `<button class="lb-btn lb-close" aria-label="Close">✕</button>
    <div class="lb-stage"><img alt=""></div>
    <div class="lb-bar"><span class="cap"></span><span class="count"></span>
    <button class="lb-btn" data-d="-1" aria-label="Previous">←</button>
    <button class="lb-btn" data-d="1" aria-label="Next">→</button></div>`;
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
    const list = els.map(el => { const i = $("img", el); return { src: i.src, alt: i.alt }; });
    els.forEach((el, i) => el.addEventListener("click", () => open(list, i)));
  };

  /* ---------- accommodation selector: all 7 stays, one screen ---------- */
  const tabs = $("#stay-tabs"), detail = $("#stay-detail");
  if (tabs && detail) {
    const SHORT = { "01": ["The Villa", "4 bedrooms"], "02": ["Villa Room", "Ground floor"],
      "03": ["Villa Room", "Second floor"], "04": ["Villa Room", "Third floor"],
      "05": ["Villa Room", "Up to 3 guests"], "06": ["Dormitory A", "Shared"],
      "07": ["Dormitory B", "Shared"] };
    tabs.innerHTML = STAYS.map((s, i) => `
      <button class="stay-tab" role="tab" id="tab-${s.id}" aria-controls="stay-detail"
        aria-selected="false" tabindex="${i ? -1 : 0}" data-i="${i}">
        <img src="${IMAGES[s.img]}" alt="" loading="lazy">
        <span><b>${SHORT[s.id][0]}</b><small>${SHORT[s.id][1]}</small></span>
      </button>`).join("");
    const btns = $$(".stay-tab", tabs);
    const select = (i, focus) => {
      const s = STAYS[i];
      btns.forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
      if (focus) btns[i].focus();
      btns[i].scrollIntoView({ block: "nearest", inline: "nearest" });
      history.replaceState(null, "", "#stay-" + s.id);
      detail.setAttribute("role", "tabpanel");
      detail.setAttribute("aria-labelledby", "tab-" + s.id);
      detail.innerHTML = `
        <article class="stay-detail" id="stay-${s.id}">
          <figure class="stay-photo"><img src="${s.id === "01" ? IMAGES.mansionLg : IMAGES[s.img]}" alt="${s.alt}"></figure>
          <div class="stay-tx">
            <span class="num">— ${s.id} / 07</span>
            <h2>${s.name}</h2>
            <p class="facts-line">${s.facts.join('<span aria-hidden="true"> · </span>')}</p>
            <p>${s.text}</p>
            <div class="stay-ctas">
              <a class="btn btn-ivory" href="${LINE_URL}" target="_blank" rel="noopener">Book on LINE</a>
              ${s.airbnb ? `<a class="btn btn-glass" href="${s.airbnb}" target="_blank" rel="noopener">View on Airbnb</a>` : ""}
            </div>
          </div>
        </article>`;
      const ph = $(".stay-photo", detail), img = $("img", ph);
      ph.addEventListener("click", () => open([{ src: img.src, alt: img.alt }], 0));
    };
    btns.forEach((b, i) => b.addEventListener("click", () => select(i)));
    tabs.addEventListener("keydown", e => {
      const cur = btns.findIndex(b => b.getAttribute("aria-selected") === "true");
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); select((cur + d + btns.length) % btns.length, true); }
    });
    const fromHash = STAYS.findIndex(s => location.hash === "#stay-" + s.id);
    select(fromHash >= 0 ? fromHash : 0);
  }

  /* ---------- gallery ---------- */
  const gal = $("#masonry");
  if (gal) {
    gal.innerHTML = GALLERY.map(g =>
      `<figure class="${g.size || "std"}"><img src="${g.src || IMAGES[g.key]}" alt="${g.alt}" loading="lazy"></figure>`).join("");
    bindGroup("#masonry figure");
  }
  bindGroup(".menu-card");
})();
