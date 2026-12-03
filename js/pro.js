/* =========================================================
   KODARA Labs · v2 · Interacciones profesionales
   Usa CONFIG, $, $$ y reduceMotion definidos en main.js
   ========================================================= */

/* Oculta la barra de scroll dentro de las pantallas de demo (mismo dominio) */
function hideScrollbars(frame) {
  try {
    const d = frame.contentDocument;
    if (!d || !d.head) return;
    const st = d.createElement("style");
    st.textContent = "html{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar{display:none}";
    d.head.appendChild(st);
  } catch (e) { /* otro dominio: no se puede, no pasa nada */ }
}

/* ---------- Número de WhatsApp visible ---------- */
(function showNumber() {
  const n = CONFIG.whatsapp; // 525653491725
  const pretty = `+${n.slice(0, 2)} ${n.slice(2, 4)} ${n.slice(4, 8)} ${n.slice(8)}`;
  $$(".js-wa-num").forEach((el) => (el.textContent = pretty));
})();

/* ---------- Pantalla de carga ---------- */
(function preloader() {
  const el = $("#preloader");
  if (!el) return;
  const t0 = performance.now();
  const done = () => {
    const wait = Math.max(0, 700 - (performance.now() - t0));
    setTimeout(() => { el.classList.add("is-done"); document.body.classList.add("is-ready"); }, wait);
  };
  if (document.readyState === "complete") done();
  else addEventListener("load", done, { once: true });
  setTimeout(done, 3500); // por si alguna fuente tarda demasiado
})();

/* ---------- Cursor personalizado ---------- */
(function cursor() {
  const c = $(".cursor");
  if (!c || reduceMotion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const ring = $(".cursor__ring", c), dot = $(".cursor__dot", c), label = $(".cursor__label", c);
  let x = -100, y = -100, rx = -100, ry = -100;
  addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; c.classList.add("is-on"); }, { passive: true });
  document.addEventListener("pointerleave", () => c.classList.remove("is-on"));
  const interactive = "a, button, input, select, textarea, summary, label, .card";
  document.addEventListener("pointerover", (e) => {
    const view = e.target.closest("[data-cursor]");
    c.classList.toggle("is-view", !!view);
    if (view) label.textContent = view.dataset.cursor;
    c.classList.toggle("is-hover", !view && !!e.target.closest(interactive));
    // Dentro de las pantallas de demo el cursor del sistema toma el control
    if (e.target.closest(".screen")) c.classList.remove("is-on");
  });
  (function loop() {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    label.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
})();

/* ---------- Títulos palabra por palabra ---------- */
(function splitHeadings() {
  if (reduceMotion) return;
  $$(".section__head h2, .invite__copy h2, .contact__copy h2").forEach((el) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span"); w.className = "w";
            const s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.appendChild(s); frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    };
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    walk(el);
    el.classList.add("split");
  });
})();

/* ---------- Portafolio con demos en vivo ---------- */
(function portfolio() {
  const stage = $("#pfStage");
  if (!stage) return;
  const DEMOS = {
    restaurante: {
      url: "demos/restaurante.html", tag: "Landing publicitaria · Restaurante", title: "Brasa & Leña", service: "Página web",
      desc: "Una página que abre el apetito y llena mesas: menú interactivo, galería y reservaciones directas por WhatsApp.",
      feats: ["Menú con filtros animados", "Reservaciones directo a WhatsApp", "Horarios y ubicación siempre a la mano", "Diseño de alto impacto para campañas"],
    },
    pos: {
      url: "demos/punto-de-venta.html", frame: "demos/punto-de-venta.html?demo=1", tag: "Sistema web · Punto de venta", title: "KODARA POS · Café Aurora", service: "Sistema web",
      desc: "Un sistema completo para vender y controlar tu negocio: cobra en segundos y revisa tus números en tiempo real.",
      feats: ["Cobro con cálculo de cambio y ticket", "Inventario con alertas de stock", "Reportes y gráficas de ventas", "Funciona en computadora, tablet y celular"],
    },
    invitacion: {
      url: "demos/invitacion.html", frame: "demos/invitacion.html?abierta=1", tag: "Invitación digital · Boda", title: "Sofía & Alejandro", service: "Invitación digital",
      desc: "Una invitación con verdadero señorío: sobre animado, música, cuenta regresiva y todo lo que tus invitados necesitan.",
      feats: ["Sobre con sello que se abre", "Música y cuenta regresiva en vivo", "Itinerario con mapas y mesa de regalos", "Confirmación de asistencia por WhatsApp"],
    },
    tienda: {
      url: "demos/tienda.html", tag: "Tienda en línea · E-commerce", title: "NOVA Concept Store", service: "Página web",
      desc: "Una tienda elegante que vende sola: búsqueda, carrito, envío gratis progresivo y pedidos por WhatsApp.",
      feats: ["Catálogo con búsqueda y filtros", "Carrito con vista rápida de productos", "Checkout sencillo en pocos pasos", "Pedido directo a tu WhatsApp"],
    },
  };

  const screens = $$(".screen", stage);
  const tabs = $$(".pf-tab");
  const glider = $(".pf-tabs__glider");
  const info = $(".pf__info");
  let current = "restaurante", started = false;

  // Escala cada iframe para que la página se vea a tamaño real dentro del dispositivo
  const fit = (screen) => {
    const frame = $("iframe", screen), w = +screen.dataset.w, h = +screen.dataset.h;
    const s = screen.clientWidth / w;
    frame.style.width = w + "px"; frame.style.height = h + "px";
    frame.style.transform = `scale(${s})`;
  };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target)));
  screens.forEach((s) => {
    ro.observe(s);
    const frame = $("iframe", s);
    frame.addEventListener("load", () => { s.classList.add("is-loaded"); hideScrollbars(frame); });
  });

  const load = () => {
    const d = DEMOS[current], src = d.frame || d.url;
    screens.forEach((s) => {
      const frame = $("iframe", s);
      if (frame.getAttribute("src") === src) return;
      s.classList.remove("is-loaded");
      frame.src = src;
    });
  };

  const moveGlider = () => {
    const active = $(".pf-tab.is-active");
    if (!active || !glider) return;
    glider.style.width = active.offsetWidth + "px";
    glider.style.transform = `translateX(${active.offsetLeft}px)`;
  };

  const render = (key, animate = true) => {
    current = key;
    const d = DEMOS[key];
    $("#pfTag").textContent = d.tag;
    $("#pfTitle").textContent = d.title;
    $("#pfDesc").textContent = d.desc;
    $("#pfFeats").innerHTML = d.feats.map((f, i) => `<li style="--i:${i}">${f}</li>`).join("");
    $("#pfOpen").href = d.url;
    $("#pfWant").dataset.service = d.service;
    if (animate) { info.classList.remove("is-swapping"); void info.offsetWidth; info.classList.add("is-swapping"); }
    if (started) load();
  };

  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((t) => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
    tab.classList.add("is-active"); tab.setAttribute("aria-selected", "true");
    moveGlider();
    render(tab.dataset.demo);
  }));

  // Vista: ambos / escritorio / celular
  const views = $$(".pf__view");
  const setView = (v) => {
    stage.dataset.view = v;
    views.forEach((b) => { const on = b.dataset.view === v; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    setTimeout(() => screens.forEach(fit), 720);
  };
  views.forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
  if (innerWidth < 600) setView("mobile");

  // Cargar las demos solo cuando la sección esté cerca (ahorra datos)
  new IntersectionObserver(([e], obs) => {
    if (!e.isIntersecting) return;
    started = true; load(); obs.disconnect();
  }, { rootMargin: "400px" }).observe(stage);

  addEventListener("resize", moveGlider);
  document.fonts?.ready.then(moveGlider);
  render("restaurante", false);
  moveGlider();
  $("#pfOpen").dataset.cursor = "Abrir";
})();

/* ---------- Anillos de calidad ---------- */
(function rings() {
  const C = 326.7;
  const obs = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const ring = e.target, v = +ring.dataset.value, num = $(".ring__num", ring);
    $(".ring__fg", ring).style.strokeDashoffset = C * (1 - v / 100);
    const t0 = performance.now(), dur = 1800;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      num.textContent = Math.round(v * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    reduceMotion ? (num.textContent = v) : requestAnimationFrame(step);
    obs.unobserve(ring);
  }), { threshold: 0.5 });
  $$(".ring").forEach((r) => obs.observe(r));
})();

/* ---------- Banda de texto que se mueve con el scroll ---------- */
(function band() {
  const track = $("#bandTrack");
  if (!track || reduceMotion) return;
  const band = track.parentElement;
  let ticking = false;
  const update = () => {
    const r = band.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const half = track.scrollWidth / 2;
      const offset = ((innerHeight - r.top) * 0.45) % half;
      track.style.transform = `translateX(${-offset}px)`;
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  update();
})();

/* ---------- Tarjetas con inclinación 3D ---------- */
(function tiltCards() {
  if (reduceMotion || !matchMedia("(hover: hover)").matches) return;
  $$(".service, .plan, .bento__item, .ring").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
})();

/* ---------- Botones magnéticos extra ---------- */
$$(".pf__actions .btn, .contact .btn--primary").forEach((btn) => {
  if (reduceMotion) return;
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
  });
  btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
});

/* ---------- Orbes del hero siguen al mouse ---------- */
(function heroParallax() {
  const hero = $(".hero");
  if (!hero || reduceMotion || !matchMedia("(hover: hover)").matches) return;
  const orbs = $$(".orb", hero);
  hero.addEventListener("pointermove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    orbs.forEach((o, i) => { o.style.translate = `${x * (i ? -60 : 60)}px ${y * (i ? -40 : 40)}px`; });
  });
})();

/* ---------- Pantallas con carga diferida (trabajos reales y videos) ---------- */
(function lazyScreens() {
  const fit = (screen) => {
    const frame = $("iframe", screen), w = +screen.dataset.w, h = +screen.dataset.h;
    if (!w) return; // las pantallas de video llenan su marco sin escalar
    frame.style.width = w + "px"; frame.style.height = h + "px";
    frame.style.transform = `scale(${screen.clientWidth / w})`;
  };
  const ro = new ResizeObserver((entries) => entries.forEach((e) => fit(e.target)));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const frame = $("iframe", e.target);
    if (frame.dataset.src && !frame.getAttribute("src")) frame.src = frame.dataset.src;
    io.unobserve(e.target);
  }), { rootMargin: "300px" });
  $$(".screen--auto, .screen--video").forEach((s) => {
    const frame = $("iframe", s);
    frame.addEventListener("load", () => { s.classList.add("is-loaded"); hideScrollbars(frame); });
    if (s.classList.contains("screen--auto")) ro.observe(s);
    io.observe(s);
  });
})();

/* ---------- Selector de videos de ejemplo ---------- */
(function spots() {
  const frame = $("#spotFrame");
  if (!frame) return;
  const screen = frame.closest(".screen");
  $$(".spot-tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".spot-tab").forEach((t) => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
    tab.classList.add("is-active"); tab.setAttribute("aria-selected", "true");
    const url = `videos/index.html?embed=1&spot=${tab.dataset.spot}&format=vertical&autoplay=1`;
    frame.dataset.src = url;
    screen.classList.remove("is-loaded");
    frame.src = url;
  }));
})();
