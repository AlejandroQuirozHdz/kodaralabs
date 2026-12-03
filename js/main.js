/* =========================================================
   KODARA Labs · Interacciones
   ========================================================= */

/* ⚙️ CONFIGURA AQUÍ TUS DATOS DE CONTACTO */
const CONFIG = {
  // Número con código de país, solo dígitos. Ej. México: 52 + 10 dígitos → "5215512345678"
  whatsapp: "525653491725",
  email: "", // ej. "contacto@tudominio.com" (vacío = se ocultan los enlaces de correo)
  mensajeWhatsApp: "¡Hola KODARA Labs! Me interesa cotizar un proyecto.",
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- Enlaces de contacto ---------- */
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
$$(".js-wa").forEach((a) => { a.href = waLink(CONFIG.mensajeWhatsApp); a.target = "_blank"; a.rel = "noopener"; });
$$(".js-mail").forEach((a) => {
  if (!CONFIG.email) { (a.closest("li") || a).remove(); return; }
  a.href = `mailto:${CONFIG.email}`; a.textContent = CONFIG.email;
});
$("#year").textContent = new Date().getFullYear();

/* ---------- Navegación ---------- */
const nav = $("#nav");
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");
const closeMenu = () => { navLinks.classList.remove("is-open"); nav.classList.remove("menu-open"); navToggle.setAttribute("aria-expanded", "false"); };
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  nav.classList.toggle("menu-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});
$$("a", navLinks).forEach((a) => a.addEventListener("click", closeMenu));

// Botones "Cotizar X" preseleccionan el servicio en el formulario
$$("[data-service]").forEach((a) => a.addEventListener("click", () => {
  const sel = $("#fService");
  const opt = [...sel.options].find((o) => o.value === a.dataset.service);
  if (opt) sel.value = opt.value;
}));

/* ---------- Scroll: progreso, nav, timeline ---------- */
const progress = $(".scroll-progress");
const timeline = $("#timeline");
const timelineFill = $("#timelineFill");
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  nav.classList.toggle("is-scrolled", scrollY > 20);
  if (timeline) {
    const r = timeline.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.3)));
    timelineFill.style.transform = `scaleX(${p})`;
  }
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
onScroll();

// Enlace activo según la sección visible
const sections = $$("main section[id]");
const linkFor = (id) => $(`.nav__links a[href="#${id}"]:not(.btn)`);
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    $$(".nav__links a").forEach((a) => a.classList.remove("is-active"));
    const link = linkFor(e.target.id);
    if (link) link.classList.add("is-active");
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((s) => activeObserver.observe(s));

/* ---------- Aparición al hacer scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const siblings = $$(".reveal", e.target.parentElement);
    const delay = Math.max(0, siblings.indexOf(e.target)) * 90;
    setTimeout(() => e.target.classList.add("is-visible"), Math.min(delay, 450));
    revealObserver.unobserve(e.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* ---------- Contadores ---------- */
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.to, dur = 1600, t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    reduceMotion ? (el.textContent = to) : requestAnimationFrame(step);
    countObserver.unobserve(el);
  });
}, { threshold: 0.6 });
$$(".count").forEach((el) => countObserver.observe(el));

/* ---------- Texto rotativo del hero ---------- */
(function typed() {
  const el = $("#typed");
  const words = ["páginas web", "sistemas web", "invitaciones digitales", "software a la medida"];
  if (reduceMotion) return;
  let w = 0, i = words[0].length, deleting = true;
  const tick = () => {
    const word = words[w];
    el.textContent = word.slice(0, i);
    if (deleting) {
      i--;
      if (i < 0) { deleting = false; w = (w + 1) % words.length; i = 0; }
      setTimeout(tick, 45);
    } else {
      i++;
      if (i > words[w].length) { deleting = true; i = words[w].length; setTimeout(tick, 2200); return; }
      setTimeout(tick, 85);
    }
  };
  setTimeout(tick, 2600);
})();

/* ---------- Código que se escribe solo ---------- */
(function codeTyping() {
  const el = $("#codeType");
  const src = [
    ["c", "// Tu proyecto, a la medida ✨"],
    ["k", "const "], ["p", "proyecto"], ["", " = "], ["k", "await "], ["f", "kodara"], ["", ".crear({\n"],
    ["", "  tipo: "], ["s", "'sistema web'"], ["", ",\n"],
    ["", "  diseño: "], ["s", "'moderno'"], ["", ",\n"],
    ["", "  responsivo: "], ["n", "true"], ["", ",\n"],
    ["", "  experiencia: "], ["n", "9"], ["", " + "], ["s", "' años'"], ["", ",\n"],
    ["", "  soporte: "], ["s", "'cercano'"], ["", "\n});\n\n"],
    ["p", "proyecto"], ["", "."], ["f", "lanzar"], ["", "();\n"],
    ["c", "// 🚀 ¡Listo para crecer!"],
  ];
  const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const render = (n) => {
    let left = n, html = "";
    for (const [cls, txt] of src) {
      if (left <= 0) break;
      const part = txt.slice(0, left); left -= txt.length;
      const body = esc(cls === "c" && part === txt ? txt + "\n" : part);
      html += cls ? `<span class="${cls}">${body}</span>` : body;
    }
    return html;
  };
  const total = src.reduce((a, [, t]) => a + t.length, 0);
  if (reduceMotion) { el.innerHTML = render(total); return; }
  let n = 0;
  const loop = () => {
    n++;
    el.innerHTML = render(n) + '<span class="cursor"></span>';
    if (n < total) setTimeout(loop, 28 + Math.random() * 40);
    else setTimeout(() => { n = 0; loop(); }, 4500);
  };
  setTimeout(loop, 800);
})();

/* ---------- Partículas conectadas (hero) ---------- */
(function particles() {
  const canvas = $("#particles");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  let w, h, pts, dpr;
  const mouse = { x: -9999, y: -9999 };
  const resize = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.floor((w * h) / 16000));
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  };
  const hero = canvas.parentElement;
  hero.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) requestAnimationFrame(draw); }).observe(hero);
  function draw() {
    if (!visible) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120) { p.x += dx / d; p.y += dy / d; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(180, 190, 255, .7)"; ctx.fill();
    }
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(124, 92, 255, ${0.28 * (1 - d / 130)})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
})();

/* ---------- Brillo del cursor + spotlight en tarjetas ---------- */
const glow = $(".cursor-glow");
addEventListener("pointermove", (e) => {
  if (glow) { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }
}, { passive: true });
$$(".card").forEach((card) => card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
}));

/* ---------- Inclinación 3D de la ventana de código ---------- */
const tilt = $(".tilt");
if (tilt && !reduceMotion && matchMedia("(hover: hover)").matches) {
  const area = tilt.parentElement;
  area.addEventListener("pointermove", (e) => {
    const r = area.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    tilt.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });
  area.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
}

/* ---------- Botones magnéticos ---------- */
$$(".magnetic").forEach((btn) => {
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  });
  btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
});

/* ---------- Demo de invitación ---------- */
(function invitation() {
  const phone = $("#phone");
  const nextDate = (month, day) => {
    const now = new Date();
    let d = new Date(now.getFullYear(), month, day, 18, 0, 0);
    if (d < now) d = new Date(now.getFullYear() + 1, month, day, 18, 0, 0);
    return d;
  };
  const fmt = (d) => d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" }).replace(/^./, (c) => c.toUpperCase());
  const themes = {
    boda: { kicker: "Nos casamos", names: "Ana & Luis", date: nextDate(1, 14), place: "Hacienda Los Olivos", time: "6:00 p.m.", dress: "Formal · Etiqueta" },
    xv: { kicker: "Mis XV años", names: "Valentina", date: nextDate(4, 20), place: "Salón Cristal", time: "8:00 p.m.", dress: "Gala · Rosa palo prohibido" },
    bautizo: { kicker: "Mi bautizo", names: "Mateo", date: nextDate(2, 8), place: "Parroquia San José", time: "12:00 p.m.", dress: "Casual elegante" },
    corp: { kicker: "Evento corporativo", names: "Summit 2027", date: nextDate(8, 25), place: "Centro de Convenciones", time: "9:00 a.m.", dress: "Business casual" },
  };
  let target = themes.boda.date;
  const apply = (key) => {
    const t = themes[key];
    phone.dataset.theme = key;
    $("#invKicker").textContent = t.kicker;
    $("#invNames").textContent = t.names;
    $("#invDate").textContent = fmt(t.date);
    $("#invPlace").textContent = t.place;
    $("#invTime").textContent = t.time;
    $("#invDress").textContent = t.dress;
    target = t.date;
    $("#invToast").classList.remove("show");
    phone.classList.remove("swap"); void phone.offsetWidth; phone.classList.add("swap");
  };
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => { t.classList.remove("is-active"); t.setAttribute("aria-selected", "false"); });
    tab.classList.add("is-active"); tab.setAttribute("aria-selected", "true");
    apply(tab.dataset.theme);
  }));
  const cd = Object.fromEntries($$("[data-cd]").map((b) => [b.dataset.cd, b]));
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    let s = Math.max(0, Math.floor((target - new Date()) / 1000));
    cd.d.textContent = pad(Math.floor(s / 86400)); s %= 86400;
    cd.h.textContent = pad(Math.floor(s / 3600)); s %= 3600;
    cd.m.textContent = pad(Math.floor(s / 60));
    cd.s.textContent = pad(s % 60);
  };
  setInterval(tick, 1000);
  apply("boda"); tick();
  $("#invBtn").addEventListener("click", () => $("#invToast").classList.add("show"));

  // Pétalos cayendo
  if (!reduceMotion) {
    const petals = $(".inv__petals");
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "%";
      p.style.animationDuration = 6 + Math.random() * 8 + "s";
      p.style.animationDelay = -Math.random() * 12 + "s";
      p.style.transform = `scale(${0.5 + Math.random()})`;
      petals.appendChild(p);
    }
  }
})();

/* ---------- Formulario → WhatsApp ---------- */
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  let ok = true;
  ["nombre", "mensaje"].forEach((name) => {
    const field = form.elements[name];
    const bad = !field.value.trim();
    field.closest(".field").classList.toggle("has-error", bad);
    if (bad) ok = false;
  });
  const note = $("#formNote");
  if (!ok) { note.textContent = "Por favor completa tu nombre y tu idea 🙏"; return; }
  const text = `¡Hola KODARA Labs! 👋\n\n*Nombre:* ${form.elements.nombre.value.trim()}\n*Servicio:* ${form.elements.servicio.value}\n*Idea:* ${form.elements.mensaje.value.trim()}`;
  window.open(waLink(text), "_blank", "noopener");
  note.textContent = "¡Listo! Abrimos WhatsApp con tu mensaje ✨";
  form.reset();
});
