/* Brasa & Leña · interacciones */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var WA = '525653491725';

  /* ---------- Nav sólida al hacer scroll ---------- */
  var nav = $('#nav');
  function onScrollNav() { nav.classList.toggle('is-solid', window.scrollY > 30); }
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  /* ---------- Menú móvil ---------- */
  var burger = $('#burger'), overlay = $('#overlay');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    overlay.setAttribute('aria-hidden', String(!open));
  }
  burger.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
  $$('#overlay a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) setMenu(false); });

  /* ---------- Brasas (canvas) ---------- */
  (function embers() {
    var cv = $('#embers'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var parts = [], running = true, raf = 0;
    function count() { return w < 640 ? 34 : 70; }
    function size() {
      var r = cv.getBoundingClientRect(); w = r.width; h = r.height;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(p, initial) {
      p = p || {};
      p.x = Math.random() * w;
      p.y = initial ? Math.random() * h : h + Math.random() * 40;
      p.r = Math.random() * 1.8 + .5;
      p.vy = -(Math.random() * .7 + .25);
      p.vx = (Math.random() - .5) * .3;
      p.phase = Math.random() * Math.PI * 2;
      p.life = 0; p.max = 260 + Math.random() * 320;
      p.hue = 18 + Math.random() * 22;
      return p;
    }
    function init() { parts = []; for (var i = 0; i < count(); i++) parts.push(spawn(null, true)); }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (!reduce) {
          p.life++; p.phase += .02;
          p.x += p.vx + Math.sin(p.phase) * .35;
          p.y += p.vy;
          if (p.y < -20 || p.life > p.max) spawn(p);
        }
        var t = p.life / p.max, a = Math.sin(Math.min(1, t) * Math.PI) * (.55 + .45 * Math.sin(p.phase * 3));
        if (reduce) a = .5;
        ctx.fillStyle = 'hsla(' + p.hue + ',95%,60%,' + (a * .16).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'hsla(' + (p.hue + 15) + ',100%,75%,' + (a * .95).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    function loop() { draw(); if (running && !reduce) raf = requestAnimationFrame(loop); }
    size(); init(); loop();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); init(); if (reduce) draw(); }, 150); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var vis = en[0].isIntersecting;
        if (vis && !running) { running = true; loop(); }
        if (!vis) { running = false; cancelAnimationFrame(raf); }
      }).observe(cv);
    }
  })();

  /* ---------- Revelado al hacer scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Contadores ---------- */
  function countUp(el) {
    var target = +el.getAttribute('data-count');
    if (reduce) { el.textContent = target; return; }
    var t0 = null, dur = 1700;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(target * e);
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = $$('[data-count]');
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); } });
    }, { threshold: .4 });
    counters.forEach(function (c) { cio.observe(c); });
  } else counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });

  /* ---------- Parallax de formas ---------- */
  var shapes = $$('[data-speed]');
  if (shapes.length && !reduce) {
    var exp = $('#experiencia'), ticking = false;
    function para() {
      var r = exp.getBoundingClientRect(), off = r.top + r.height / 2 - window.innerHeight / 2;
      shapes.forEach(function (s) { s.style.transform = 'translate3d(0,' + (off * +s.getAttribute('data-speed')).toFixed(1) + 'px,0)'; });
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(para); } }, { passive: true });
    para();
  }

  /* ---------- Tabs del menú ---------- */
  var tabs = $$('.tab'), pill = $('.tabs__pill'), grid = $('#dishes'), dishes = $$('.dish');
  function movePill() {
    var a = $('.tab.is-active'); if (!a) return;
    pill.style.width = a.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + a.offsetLeft + 'px)';
  }
  function showCat(cat, animate) {
    var i = 0;
    dishes.forEach(function (d) {
      var on = d.getAttribute('data-cat') === cat;
      d.hidden = !on;
      d.classList.remove('is-in');
      if (on && animate) { d.style.setProperty('--i', i++); void d.offsetWidth; d.classList.add('is-in'); }
    });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      if (t.classList.contains('is-active')) return;
      tabs.forEach(function (x) { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', String(x === t)); });
      movePill();
      t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
      var cat = t.getAttribute('data-cat');
      if (reduce) { showCat(cat, false); return; }
      grid.classList.add('is-out');
      setTimeout(function () { showCat(cat, true); grid.classList.remove('is-out'); }, 230);
    });
  });
  movePill();
  window.addEventListener('resize', movePill);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(movePill);
  window.addEventListener('load', movePill);

  /* ---------- Link activo en la nav ---------- */
  var navLinks = $$('.nav__links a');
  if ('IntersectionObserver' in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.toggle('is-current', l.getAttribute('href') === '#' + e.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['menu', 'experiencia', 'galeria', 'reservar', 'visitanos'].forEach(function (id) { var s = document.getElementById(id); if (s) sio.observe(s); });
  }

  /* ---------- Horario + hoy ---------- */
  // [apertura, cierre] en minutos desde 00:00; cierre > 1440 = después de medianoche
  var HOURS = { 0: [780, 1140], 1: null, 2: [780, 1380], 3: [780, 1380], 4: [780, 1380], 5: [780, 1470], 6: [780, 1470] };
  (function today() {
    var now = new Date(), d = now.getDay(), m = now.getHours() * 60 + now.getMinutes();
    var row = $('.hours tr[data-day="' + d + '"]'); if (row) row.classList.add('is-today');
    var open = false, h = HOURS[d], prev = HOURS[(d + 6) % 7];
    if (h && m >= h[0] && m < h[1]) open = true;
    if (prev && prev[1] > 1440 && m < prev[1] - 1440) open = true;
    var st = $('#openStatus');
    st.classList.add(open ? 'is-open' : 'is-closed');
    $('.status__txt', st).textContent = open ? 'Abierto ahora' : (h ? 'Cerrado ahora · abrimos a las 13:00' : 'Hoy descansamos · abrimos mañana 13:00');
  })();

  /* ---------- Reservación ---------- */
  var form = $('#reserveForm'), ok = $('#reserveOk');
  var fName = $('#rName'), fDate = $('#rDate'), fTime = $('#rTime'), fNotes = $('#rNotes'), out = $('#rPeople');
  var people = 2, MIN = 1, MAX = 10;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoLocal(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseISO(v) { var p = v.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }

  var t0 = new Date(); fDate.min = isoLocal(t0);
  var max = new Date(); max.setDate(max.getDate() + 90); fDate.max = isoLocal(max);
  // fecha por defecto: próximo día abierto
  var def = new Date(); if (def.getHours() >= 21) def.setDate(def.getDate() + 1);
  while (!HOURS[def.getDay()]) def.setDate(def.getDate() + 1);
  fDate.value = isoLocal(def);

  function fillTimes() {
    var prevVal = fTime.value;
    var day = fDate.value ? parseISO(fDate.value).getDay() : 2, h = HOURS[day] || [780, 1380];
    var last = Math.min(h[1] - 60, 1350); // última reserva 1 h antes del cierre
    var html = '<option value="">Elige un horario</option>';
    for (var m = h[0]; m <= last; m += 30) {
      var v = pad(Math.floor(m / 60)) + ':' + pad(m % 60);
      html += '<option value="' + v + '">' + v + ' h</option>';
    }
    fTime.innerHTML = html;
    if (prevVal && fTime.querySelector('option[value="' + prevVal + '"]')) fTime.value = prevVal;
  }
  fillTimes();
  fDate.addEventListener('change', function () { fillTimes(); validate(fDate); });

  function stepTo(n) {
    people = Math.max(MIN, Math.min(MAX, n));
    out.textContent = people;
    out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump');
    $$('.stepper__btn').forEach(function (b) {
      var s = +b.getAttribute('data-step');
      b.disabled = (s < 0 && people <= MIN) || (s > 0 && people >= MAX);
    });
  }
  $$('.stepper__btn').forEach(function (b) { b.addEventListener('click', function () { stepTo(people + +b.getAttribute('data-step')); }); });
  stepTo(2);

  function setErr(input, msg) {
    var f = input.closest('.field'), e = $('.field__err', f);
    f.classList.toggle('has-error', !!msg);
    if (e) e.textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  function validate(input) {
    if (input === fName) {
      var v = fName.value.trim();
      return setErr(fName, v.length < 2 ? 'Escribe tu nombre para la reservación.' : '');
    }
    if (input === fDate) {
      if (!fDate.value) return setErr(fDate, 'Elige una fecha.');
      var d = parseISO(fDate.value), today = parseISO(isoLocal(new Date()));
      if (d < today) return setErr(fDate, 'La fecha ya pasó.');
      if (d > parseISO(fDate.max)) return setErr(fDate, 'Reservamos con hasta 90 días.');
      if (!HOURS[d.getDay()]) return setErr(fDate, 'Los lunes descansamos. Elige otro día.');
      return setErr(fDate, '');
    }
    if (input === fTime) return setErr(fTime, fTime.value ? '' : 'Elige un horario.');
    return true;
  }
  [fName, fTime].forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value) validate(i); });
    i.addEventListener('input', function () { if (i.closest('.field').classList.contains('has-error')) validate(i); });
    i.addEventListener('change', function () { if (i.closest('.field').classList.contains('has-error')) validate(i); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = [fName, fDate, fTime], valid = true, first = null;
    fields.forEach(function (f) { var ok1 = validate(f); if (!ok1 && !first) first = f; valid = valid && ok1; });
    if (!valid) { first.focus(); return; }
    var d = parseISO(fDate.value);
    var fecha = d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
    fecha = fecha.charAt(0).toUpperCase() + fecha.slice(1);
    var name = fName.value.trim(), notes = fNotes.value.trim();
    var msg = '🔥 *Nueva reservación · Brasa & Leña*\n\n' +
      '👤 Nombre: ' + name + '\n' +
      '👥 Personas: ' + people + '\n' +
      '📅 Fecha: ' + fecha + '\n' +
      '🕐 Hora: ' + fTime.value + ' h' +
      (notes ? '\n📝 Comentarios: ' + notes : '') +
      '\n\n¿Me confirman disponibilidad? ¡Gracias!';
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener');
    $('#reserveLink').href = url;
    var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    $('#reserveSummary').innerHTML = 'Mesa para <strong>' + people + (people === 1 ? ' persona' : ' personas') + '</strong> a nombre de <strong>' + esc(name) + '</strong>, el <strong>' + fecha.toLowerCase() + '</strong> a las <strong>' + fTime.value + ' h</strong>. Te confirmaremos por WhatsApp.';
    form.hidden = true; ok.hidden = false;
  });
  $('#reserveAgain').addEventListener('click', function () {
    form.reset(); fDate.value = isoLocal(def); fillTimes(); stepTo(2);
    ok.hidden = true; form.hidden = false; fName.focus();
  });
})();
