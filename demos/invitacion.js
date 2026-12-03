/* Invitación digital · Sofía & Alejandro — demo por KODARA Labs */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var WA = "525653491725";
  var EVENT_UTC = Date.UTC(2027, 3, 17, 23, 0, 0); // 17 abr 2027, 5:00 p.m. CDMX (UTC-6)

  /* ---------------- Toast ---------------- */
  var tt;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(tt);
    tt = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------------- Ornamentos florales (SVG generado) ---------------- */
  function bez(p, t) {
    var u = 1 - t;
    return {
      x: u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
      y: u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]
    };
  }
  function bezAngle(p, t) {
    var a = bez(p, Math.max(0, t - .01)), b = bez(p, Math.min(1, t + .01));
    return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  }
  function bezLen(p) {
    var L = 0, prev = bez(p, 0);
    for (var i = 1; i <= 40; i++) { var q = bez(p, i / 40); L += Math.hypot(q.x - prev.x, q.y - prev.y); prev = q; }
    return Math.ceil(L);
  }
  var LEAF = "M0 0C10-12 34-14 50 0 34 14 10 12 0 0z";
  function leaf(x, y, ang, s, delay) {
    return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ang.toFixed(1) + ") scale(" + s.toFixed(2) + ')"><g class="lf" style="animation-delay:' + delay.toFixed(2) + 's">' +
      '<path d="' + LEAF + '" fill="rgba(157,175,148,.22)" stroke="currentColor" stroke-width="' + (1 / s).toFixed(2) + '"/>' +
      '<path d="M3 0h40" fill="none" stroke="currentColor" stroke-width="' + (.7 / s).toFixed(2) + '" opacity=".7"/></g></g>';
  }
  function flower(x, y, r, rot, delay) {
    var s = '<g transform="translate(' + x + " " + y + ") rotate(" + rot + ')"><g class="lf" style="animation-delay:' + delay + 's;transform-origin:50% 50%">';
    for (var i = 0; i < 5; i++) {
      s += '<ellipse cx="0" cy="' + (-r * .62) + '" rx="' + (r * .42) + '" ry="' + (r * .62) + '" transform="rotate(' + (i * 72) + ')" fill="rgba(232,217,188,.55)" stroke="currentColor" stroke-width=".9"/>';
    }
    s += '<circle r="' + (r * .22) + '" fill="currentColor" opacity=".8"/>';
    for (var j = 0; j < 5; j++) {
      var a = (j * 72 + 36) * Math.PI / 180;
      s += '<circle cx="' + (Math.sin(a) * r * .42).toFixed(1) + '" cy="' + (-Math.cos(a) * r * .42).toFixed(1) + '" r=".9" fill="currentColor"/>';
    }
    return s + "</g></g>";
  }
  function sprig(p, n, size, d0) {
    var len = bezLen(p);
    var out = '<path class="draw" style="--len:' + len + '" d="M' + p[0].join(" ") + "C" + p[1].join(" ") + " " + p[2].join(" ") + " " + p[3].join(" ") + '" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/>';
    for (var i = 1; i <= n; i++) {
      var t = i / (n + 1);
      var pt = bez(p, t), a = bezAngle(p, t), side = i % 2 ? 1 : -1;
      var s = size * (1.05 - t * .55);
      out += leaf(pt.x, pt.y, a + side * 48, s, d0 + t * 2.2);
    }
    var tip = bez(p, 1), ta = bezAngle(p, 1);
    out += leaf(tip.x, tip.y, ta, size * .45, d0 + 2.3);
    return out;
  }
  function cornerSVG() {
    var g = "";
    g += sprig([[-6, 34], [80, 58], [170, -6], [292, 22]], 9, .62, .2);
    g += sprig([[30, -6], [62, 84], [-8, 170], [22, 292]], 9, .62, .35);
    g += sprig([[14, 14], [64, 40], [96, 84], [168, 120]], 5, .5, .6);
    g += sprig([[40, 30], [110, 110], [60, 150], [120, 205]], 4, .42, .9);
    g += flower(44, 44, 22, 10, 1.2) + flower(92, 30, 12, 40, 1.6) + flower(28, 96, 13, -20, 1.8) + flower(150, 112, 9, 15, 2.4);
    g += '<circle cx="118" cy="62" r="2.2" fill="currentColor" opacity=".7"/><circle cx="126" cy="56" r="1.6" fill="currentColor" opacity=".6"/><circle cx="62" cy="122" r="2" fill="currentColor" opacity=".7"/>';
    return '<svg viewBox="0 0 300 300" aria-hidden="true">' + g + "</svg>";
  }
  function laurel() {
    var s = "";
    for (var side = -1; side <= 1; side += 2) {
      for (var k = 0; k < 9; k++) {
        var deg = 112 + k * 15; // de abajo-izquierda hacia arriba
        var a = (side < 0 ? deg : 180 - deg) * Math.PI / 180;
        var x = 80 + Math.cos(a) * 60, y = 80 + Math.sin(a) * 60;
        var tang = (side < 0 ? deg + 90 : 90 - deg) + 180;
        var sc = .32 - k * .012;
        s += '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (tang + side * -38).toFixed(1) + ") scale(" + sc.toFixed(2) + ')"><path d="' + LEAF + '" fill="rgba(157,175,148,.25)" stroke="#B08D57" stroke-width="3"/></g>';
      }
    }
    return s;
  }

  /* ---------------- Escenas de galería (SVG) ---------------- */
  var CAPS = ["Coyoacán, 2019", "Mazunte, 2021", "Nuestro hogar, 2023", "Roma Norte, 2024", "Valle de Bravo, 2026", "¡Dijo que sí!"];
  function scene(i, u) {
    var id = function (n) { return n + u; };
    var S = '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + CAPS[i] + '"><defs>';
    switch (i) {
      case 0: // librería-café
        S += '<linearGradient id="' + id("a") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9C9A2"/><stop offset="1" stop-color="#A9714B"/></linearGradient><radialGradient id="' + id("b") + '" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#FFF4DE" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4DE" stop-opacity="0"/></radialGradient></defs>' +
          '<rect width="400" height="500" fill="url(#' + id("a") + ')"/><circle cx="200" cy="220" r="210" fill="url(#' + id("b") + ')"/>' +
          '<path d="M128 340V182a72 72 0 0 1 144 0v158z" fill="#FCEBCB" opacity=".9"/><path d="M200 112v228M128 236h144" stroke="#C99A6E" stroke-width="5"/>' +
          books(18, 70, 6) + books(300, 70, 7) + books(18, 200, 5) + books(300, 200, 6) +
          '<rect x="0" y="372" width="400" height="128" fill="#6B4530"/><rect x="0" y="366" width="400" height="10" fill="#7E5439"/>' +
          cup(150, 330) + cup(232, 334) +
          '<path d="M162 300c-8-12 8-16 0-28M244 304c-8-12 8-16 0-28" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
          '<rect x="286" y="344" width="70" height="14" rx="2" fill="#2F5245"/><rect x="290" y="332" width="62" height="12" rx="2" fill="#B5574B"/>';
        break;
      case 1: // atardecer en la playa
        S += '<linearGradient id="' + id("a") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E7BB4"/><stop offset=".45" stop-color="#EE9B88"/><stop offset=".68" stop-color="#F8D3A0"/></linearGradient><linearGradient id="' + id("s") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6F8DB6"/><stop offset="1" stop-color="#2E4D78"/></linearGradient><radialGradient id="' + id("g") + '"><stop offset="0" stop-color="#FFE8B8"/><stop offset="1" stop-color="#FFE8B8" stop-opacity="0"/></radialGradient></defs>' +
          '<rect width="400" height="500" fill="url(#' + id("a") + ')"/><circle cx="200" cy="318" r="130" fill="url(#' + id("g") + ')" opacity=".8"/><circle cx="200" cy="318" r="56" fill="#FFE6B5"/>' +
          '<rect y="318" width="400" height="182" fill="url(#' + id("s") + ')"/>' +
          '<g stroke="#FFE6B5" stroke-linecap="round" opacity=".75"><path d="M160 336h80" stroke-width="4"/><path d="M172 352h56" stroke-width="3.5"/><path d="M182 368h36" stroke-width="3"/><path d="M190 384h20" stroke-width="2.5"/></g>' +
          '<path d="M0 440c60-14 120-10 200 2s150 10 200-4v62H0z" fill="#E7C9A0"/><path d="M0 456c70-10 140-4 210 6s130 6 190-6" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>' +
          '<path d="M96 150q8-8 16 0q8-8 16 0M260 118q6-6 12 0q6-6 12 0M300 168q5-5 10 0q5-5 10 0" fill="none" stroke="#4B3E5E" stroke-width="2.2" stroke-linecap="round"/>';
        break;
      case 2: // hogar, planta y gata
        S += '<linearGradient id="' + id("a") + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D5DDCB"/><stop offset="1" stop-color="#A7B79E"/></linearGradient></defs>' +
          '<rect width="400" height="500" fill="url(#' + id("a") + ')"/>' +
          '<rect x="70" y="60" width="260" height="230" rx="4" fill="#F4F1E6" opacity=".85"/><path d="M200 60v230M70 175h260" stroke="#B9A88A" stroke-width="6"/><rect x="70" y="60" width="260" height="230" rx="4" fill="none" stroke="#B9A88A" stroke-width="8"/>' +
          '<rect x="0" y="330" width="400" height="170" fill="#C8A27C"/><rect x="0" y="322" width="400" height="12" fill="#B48C64"/>' +
          '<g fill="#4F7A5A"><ellipse cx="96" cy="240" rx="26" ry="54" transform="rotate(-28 96 240)"/><ellipse cx="140" cy="222" rx="24" ry="58" transform="rotate(12 140 222)"/><ellipse cx="72" cy="290" rx="22" ry="42" transform="rotate(-62 72 290)"/></g>' +
          '<g fill="#3E654A"><ellipse cx="118" cy="250" rx="20" ry="50" transform="rotate(-6 118 250)"/></g>' +
          '<path d="M84 300h76l-10 52h-56z" fill="#C46A4A"/><rect x="80" y="294" width="84" height="12" rx="3" fill="#D27B5A"/>' +
          '<g fill="#3A3634"><ellipse cx="282" cy="318" rx="44" ry="34"/><circle cx="300" cy="268" r="26"/><path d="M280 254l4-24 14 16zM306 246l14-14 2 24z"/><path d="M240 330c-24 4-30-18-18-26" fill="none" stroke="#3A3634" stroke-width="9" stroke-linecap="round"/></g>' +
          '<circle cx="292" cy="266" r="3" fill="#E7D27A"/><circle cx="310" cy="266" r="3" fill="#E7D27A"/>';
        break;
      case 3: // ciudad de noche, bokeh
        S += '<linearGradient id="' + id("a") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2540"/><stop offset="1" stop-color="#44324F"/></linearGradient><filter id="' + id("f") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs>' +
          '<rect width="400" height="500" fill="url(#' + id("a") + ')"/>' +
          '<g filter="url(#' + id("f") + ')">' + bokeh() + "</g>" +
          '<path d="M0 410h40v-60h30v40h24v-90h36v70h22v-40h30v60h30v-110h40v90h26v-50h34v60h30v-30h38v120H0z" fill="#121A2C" opacity=".92"/>' +
          '<g fill="#F4D58D" opacity=".75"><rect x="104" y="330" width="5" height="7"/><rect x="116" y="346" width="5" height="7"/><rect x="226" y="312" width="5" height="7"/><rect x="238" y="330" width="5" height="7"/><rect x="226" y="352" width="5" height="7"/></g>' +
          '<path d="M0 470h400v30H0z" fill="#0E1422"/>';
        break;
      case 4: // lago y montañas
        S += '<linearGradient id="' + id("a") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9A6BC"/><stop offset=".6" stop-color="#F5DDB8"/></linearGradient><linearGradient id="' + id("l") + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C4C9C6"/><stop offset="1" stop-color="#6F8E8C"/></linearGradient></defs>' +
          '<rect width="400" height="500" fill="url(#' + id("a") + ')"/><circle cx="270" cy="230" r="34" fill="#FFF1D2" opacity=".9"/>' +
          '<path d="M0 270l70-70 50 40 70-90 80 90 40-30 90 80v60H0z" fill="#9BAE97"/><path d="M0 300l60-40 70 30 90-70 80 60 50-20 50 30v60H0z" fill="#728D78"/><path d="M0 320l90-30 80 20 100-40 130 50v40H0z" fill="#536F5E"/>' +
          '<rect y="340" width="400" height="160" fill="url(#' + id("l") + ')"/>' +
          '<g stroke="#FFF1D2" stroke-linecap="round" opacity=".6"><path d="M246 356h48" stroke-width="3"/><path d="M256 372h28" stroke-width="2.5"/></g>' +
          '<path d="M140 372l14-34v34z" fill="#FFFDF8"/><path d="M128 374h34l-5 6h-24z" fill="#6E4A3A"/>' +
          '<path d="M0 460c80-12 160-6 240 4s120 4 160-6v42H0z" fill="#3F5A4B"/>';
        break;
      case 5: // el anillo
        S += '<radialGradient id="' + id("a") + '" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#FBEDE6"/><stop offset="1" stop-color="#DDAFA4"/></radialGradient><linearGradient id="' + id("r") + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3DFA9"/><stop offset=".5" stop-color="#C9A050"/><stop offset="1" stop-color="#F0D592"/></linearGradient><linearGradient id="' + id("d") + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#CFE3EA"/></linearGradient></defs>' +
          '<rect width="400" height="500" fill="url(#' + id("a") + ')"/>' +
          '<ellipse cx="200" cy="400" rx="120" ry="16" fill="#B98378" opacity=".35"/>' +
          '<ellipse cx="200" cy="300" rx="84" ry="88" fill="none" stroke="url(#' + id("r") + ')" stroke-width="15"/>' +
          '<path d="M172 214l28-34 28 34-28 26z" fill="url(#' + id("d") + ')" stroke="#B9C9D0" stroke-width="2"/><path d="M172 214h56M186 214l14-34 14 34-14 26z" fill="none" stroke="#AFC3CB" stroke-width="1.5"/>' +
          sparkle(120, 170, 14) + sparkle(290, 150, 18) + sparkle(300, 330, 10) + sparkle(104, 360, 9);
        break;
    }
    return S + "</svg>";
  }
  function books(x, y, n) {
    var cols = ["#2F5245", "#B5574B", "#D9B36C", "#6F5A8E", "#47627A", "#C47E58", "#8A9A6B"], s = "", cx = x;
    for (var i = 0; i < n; i++) {
      var w = 9 + (i * 7) % 6, h = 70 + (i * 13) % 26;
      s += '<rect x="' + cx + '" y="' + (y + 100 - h) + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + cols[(i + x) % cols.length] + '"/>';
      cx += w + 2;
    }
    return s + '<rect x="' + (x - 6) + '" y="' + (y + 100) + '" width="' + (cx - x + 10) + '" height="6" fill="#7A5038"/>';
  }
  function cup(x, y) {
    return '<path d="M' + x + " " + y + "h40v22a20 20 0 0 1-40 0z" + '" fill="#FFFDF6"/><path d="M' + (x + 40) + " " + (y + 6) + "h6a8 8 0 0 1 0 16h-8" + '" fill="none" stroke="#FFFDF6" stroke-width="4"/><ellipse cx="' + (x + 20) + '" cy="' + (y + 44) + '" rx="30" ry="5" fill="#FFFDF6" opacity=".85"/><ellipse cx="' + (x + 20) + '" cy="' + y + '" rx="20" ry="4" fill="#7A4B2F"/>';
  }
  function bokeh() {
    var s = "", seed = 7, cols = ["#F4D58D", "#F2A97B", "#E07A8F", "#9FB7F2", "#FFE8C2"];
    function r() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i < 26; i++) s += '<circle cx="' + (r() * 400).toFixed(0) + '" cy="' + (40 + r() * 300).toFixed(0) + '" r="' + (8 + r() * 26).toFixed(0) + '" fill="' + cols[i % cols.length] + '" opacity="' + (.25 + r() * .45).toFixed(2) + '"/>';
    return s;
  }
  function sparkle(x, y, r) {
    return '<path d="M' + x + " " + (y - r) + "Q" + x + " " + y + " " + (x + r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y + r) + "Q" + x + " " + y + " " + (x - r) + " " + y + "Q" + x + " " + y + " " + x + " " + (y - r) + 'z" fill="#fff" opacity=".9"/>';
  }

  function polaroid(i, u, rot) {
    return '<figure class="polaroid" style="--r:' + rot + 'deg;margin:0"><div class="ph">' + scene(i, u) + '</div><figcaption>' + CAPS[i] + "</figcaption></figure>";
  }

  /* ---------------- Galería + lightbox ---------------- */
  var ORDER = [0, 1, 2, 3, 4, 5];
  var ROTS = [-2.2, 1.6, -1.2, 2, -1.6, 1.2];
  var lbIndex = 0;
  function buildGallery() {
    $("#gallery").innerHTML = ORDER.map(function (s, k) {
      return '<button class="g-item reveal" data-k="' + k + '" aria-label="Ver foto: ' + CAPS[s] + '" style="transition-delay:' + (k % 3) * 0.12 + 's">' + polaroid(s, "g" + k, ROTS[k]) + "</button>";
    }).join("");
    $("#lbTrack").innerHTML = ORDER.map(function (s, k) { return '<div class="lb-slide">' + polaroid(s, "l" + k, 0) + "</div>"; }).join("");
    $("#gallery").addEventListener("click", function (e) {
      var b = e.target.closest(".g-item"); if (b) openLB(+b.dataset.k);
    });
  }
  var lastFocus;
  function openLB(k) {
    lastFocus = document.activeElement;
    lbIndex = k;
    $("#lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    setLB(false);
    $("#lbClose").focus();
  }
  function closeLB() {
    $("#lightbox").hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function setLB(anim) {
    var tr = $("#lbTrack");
    tr.classList.toggle("drag", anim === false);
    tr.style.transform = "translateX(" + (-lbIndex * 100) + "%)";
    $("#lbCount").textContent = (lbIndex + 1) + " / " + ORDER.length;
  }
  function go(d) { lbIndex = (lbIndex + d + ORDER.length) % ORDER.length; setLB(true); }
  function bindLB() {
    $("#lbClose").addEventListener("click", closeLB);
    $("#lbPrev").addEventListener("click", function () { go(-1); });
    $("#lbNext").addEventListener("click", function () { go(1); });
    $("#lightbox").addEventListener("click", function (e) { if (e.target.id === "lightbox") closeLB(); });
    document.addEventListener("keydown", function (e) {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    });
    var stage = $("#lbStage"), tr = $("#lbTrack"), x0 = null, dx = 0, w = 1;
    function down(x) { x0 = x; dx = 0; w = stage.clientWidth || 1; tr.classList.add("drag"); }
    function move(x) {
      if (x0 == null) return;
      dx = x - x0;
      tr.style.transform = "translateX(calc(" + (-lbIndex * 100) + "% + " + dx + "px))";
    }
    function up() {
      if (x0 == null) return;
      tr.classList.remove("drag");
      if (Math.abs(dx) > Math.min(70, w * .18)) go(dx < 0 ? 1 : -1); else setLB(true);
      x0 = null;
    }
    stage.addEventListener("touchstart", function (e) { down(e.touches[0].clientX); }, { passive: true });
    stage.addEventListener("touchmove", function (e) { move(e.touches[0].clientX); }, { passive: true });
    stage.addEventListener("touchend", up);
    stage.addEventListener("mousedown", function (e) { e.preventDefault(); down(e.clientX); });
    window.addEventListener("mousemove", function (e) { move(e.clientX); });
    window.addEventListener("mouseup", up);
  }

  /* ---------------- Música (Web Audio) ---------------- */
  var Music = (function () {
    var AC = window.AudioContext || window.webkitAudioContext;
    var ctx, master, bus, timer, next = 0, step = 0, playing = false;
    var EIGHTH = 0.42;
    // Fa mayor: Fmaj7 – Rem7 – Si♭maj7 – Do(add9)
    var CH = [
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 174.61, 220.0, 261.63],
      [116.54, 146.83, 174.61, 220.0],
      [130.81, 196.0, 261.63, 293.66]
    ];
    var PAT = [0, 1, 2, 3, 2, 1, 3, 2];
    function build() {
      ctx = new AC();
      var comp = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;
      master = ctx.createGain(); master.gain.value = 0;
      bus = ctx.createGain(); bus.gain.value = 1;
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600; lp.Q.value = .3;
      // "reverb" de pobre: dos líneas de retardo con realimentación filtrada
      function echo(time, fbv, cut, wet) {
        var d = ctx.createDelay(2); d.delayTime.value = time;
        var fb = ctx.createGain(); fb.gain.value = fbv;
        var f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = cut;
        var w = ctx.createGain(); w.gain.value = wet;
        bus.connect(d); d.connect(f); f.connect(fb); fb.connect(d); f.connect(w); w.connect(master);
      }
      bus.connect(lp); lp.connect(master);
      echo(EIGHTH * 1.5, .38, 2000, .38);
      echo(0.137, .45, 1500, .22);
      if (comp) { master.connect(comp); comp.connect(ctx.destination); } else master.connect(ctx.destination);
      next = ctx.currentTime + .15;
    }
    function voice(f, t, dur, type, vol, att) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + att);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(bus);
      o.start(t); o.stop(t + dur + .05);
    }
    function schedule() {
      if (!ctx) return;
      while (next < ctx.currentTime + 1.4) {
        var bar = Math.floor(step / 8) % 4, i = step % 8, ch = CH[bar];
        if (i === 0) {
          voice(ch[0] / 2, next, EIGHTH * 8.5, "sine", .16, .05);
          for (var k = 1; k < 4; k++) voice(ch[k], next, EIGHTH * 8.4, "triangle", .018, 1.2);
        }
        var f = ch[PAT[i]] * 2;
        voice(f, next, 1.8, "sine", i === 0 ? .1 : .075, .012);
        voice(f * 2, next, .9, "triangle", .008, .01);
        if (i === 6 && bar % 2 === 1) voice(ch[3] * 4, next + EIGHTH * .5, 1.4, "sine", .022, .01);
        next += EIGHTH; step++;
      }
    }
    function play() {
      if (!AC) return false;
      try {
        if (!ctx) build();
        if (ctx.state === "suspended" && ctx.resume) ctx.resume();
        if (next < ctx.currentTime) next = ctx.currentTime + .1;
        var now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(.55, now + 2.2);
        schedule();
        if (!timer) timer = setInterval(schedule, 250);
        playing = true;
        return true;
      } catch (e) { return false; }
    }
    function pause() {
      if (!ctx) return;
      playing = false;
      try {
        var now = ctx.currentTime;
        master.gain.cancelScheduledValues(now);
        master.gain.setValueAtTime(master.gain.value, now);
        master.gain.linearRampToValueAtTime(0, now + .6);
        setTimeout(function () { if (!playing) { clearInterval(timer); timer = null; if (ctx.suspend) ctx.suspend(); } }, 700);
      } catch (e) { }
    }
    return { play: play, pause: pause, isPlaying: function () { return playing; }, supported: !!AC };
  })();

  function setMusicUI(on) {
    var b = $("#musicBtn");
    b.classList.toggle("playing", on);
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
  }
  function tip(text, ms) {
    var t = $("#musicTip");
    t.textContent = text;
    t.classList.add("show");
    setTimeout(function () { t.classList.remove("show"); }, ms || 2600);
  }
  $("#musicBtn").addEventListener("click", function () {
    if (Music.isPlaying()) { Music.pause(); setMusicUI(false); tip("Música en pausa", 1600); }
    else {
      var ok = Music.play();
      setMusicUI(ok);
      if (!ok) toast("Tu navegador no permite reproducir audio aquí");
    }
  });

  /* ---------------- Sobre ---------------- */
  function openInvitation() {
    var scr = $("#envScreen");
    if (scr.classList.contains("opening")) return;
    var ok = Music.play();
    setMusicUI(ok);
    scr.classList.add("opening", "s1");
    var T = reduce ? [0, 0, 0, 50, 300] : [380, 820, 1100, 2450, 3500];
    setTimeout(function () { scr.classList.add("s2"); }, T[0]);
    setTimeout(function () { scr.classList.add("s2b"); }, T[1]);
    setTimeout(function () { scr.classList.add("s3"); }, T[2]);
    setTimeout(function () {
      window.scrollTo(0, 0);
      scr.classList.add("s4");
      root.classList.add("is-open");
    }, T[3]);
    setTimeout(function () {
      scr.hidden = true;
      tip(ok ? "♪ Música activada" : "Toca para música", 2800);
    }, T[4]);
  }
  $("#openBtn").addEventListener("click", openInvitation);

  /* ---------------- Pétalos ---------------- */
  function petals() {
    var host = $("#petals");
    if (!host || reduce) return;
    var n = window.innerWidth < 700 ? 11 : 18, html = "";
    for (var i = 0; i < n; i++) {
      var s = 8 + Math.random() * 10;
      html += '<span class="petal ' + ["", "p2", "p3"][i % 3] + '" style="left:' + (Math.random() * 100).toFixed(1) + "%;--s:" + s.toFixed(1) + "px;--d:" + (11 + Math.random() * 10).toFixed(1) + "s;--dl:" + (-Math.random() * 18).toFixed(1) + "s;--x:" + ((Math.random() * 2 - 1) * 90).toFixed(0) + 'px"></span>';
    }
    host.innerHTML = html;
  }

  /* ---------------- Cuenta regresiva ---------------- */
  function setDigits(el, str) {
    var cur = $$(".dg", el);
    if (cur.length !== str.length) {
      el.innerHTML = str.split("").map(function (c) { return '<span class="dg"><span>' + c + "</span></span>"; }).join("");
      return;
    }
    cur.forEach(function (dg, i) {
      var live = dg.querySelector("span:not(.out)");
      if (live && live.textContent === str[i]) return;
      if (live) { live.className = "out"; setTimeout(function () { if (live.parentNode) live.parentNode.removeChild(live); }, 720); }
      var n = document.createElement("span");
      n.className = "in"; n.textContent = str[i];
      dg.appendChild(n);
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var diff = Math.max(0, EVENT_UTC - Date.now());
    var s = Math.floor(diff / 1000);
    var d = Math.floor(s / 86400); s -= d * 86400;
    var h = Math.floor(s / 3600); s -= h * 3600;
    var m = Math.floor(s / 60); s -= m * 60;
    setDigits($('[data-u="d"]'), pad(d));
    setDigits($('[data-u="h"]'), pad(h));
    setDigits($('[data-u="m"]'), pad(m));
    setDigits($('[data-u="s"]'), pad(s));
    if (diff === 0) $("#cdDone").hidden = false;
  }

  /* ---------------- Calendario (.ics) ---------------- */
  function downloadICS() {
    var now = new Date();
    var stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    var lines = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//KODARA Labs//Invitacion Sofia y Alejandro//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:boda-sofia-alejandro-20270417@kodaralabs.demo",
      "DTSTAMP:" + stamp,
      "DTSTART:20270417T230000Z",
      "DTEND:20270418T090000Z",
      "SUMMARY:Boda de Sofía & Alejandro",
      "LOCATION:Parroquia de San José del Bosque\\, Cuernavaca\\, Morelos",
      "DESCRIPTION:Ceremonia religiosa 5:00 p.m. · Recepción 7:00 p.m. en Hacienda Los Almendros\\, Cuernavaca. Código de vestimenta: formal de jardín.",
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Mañana es la boda de Sofía & Alejandro", "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"
    ];
    try {
      var blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "Boda-Sofia-y-Alejandro.ics";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast("Evento descargado · ábrelo para agregarlo a tu calendario");
    } catch (e) { toast("No se pudo generar el archivo de calendario"); }
  }
  $("#calBtn").addEventListener("click", downloadICS);
  $("#calBtn2").addEventListener("click", downloadICS);

  /* ---------------- Copiar ---------------- */
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0;top:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); }
      ta.remove();
    });
  }
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      copy(b.dataset.copy).then(function () { toast(b.dataset.msg); }, function () { toast("Número: " + b.dataset.copy); });
    });
  });

  /* ---------------- RSVP ---------------- */
  var rsvp = { yes: true, pax: 2 };
  function paxUI() {
    $("#paxVal").textContent = rsvp.pax;
    $$("#paxDots i").forEach(function (d, i) { d.classList.toggle("on", i < rsvp.pax); });
    $("#paxMinus").disabled = rsvp.pax <= 1;
    $("#paxPlus").disabled = rsvp.pax >= 4;
  }
  $("#paxMinus").addEventListener("click", function () { rsvp.pax = Math.max(1, rsvp.pax - 1); paxUI(); });
  $("#paxPlus").addEventListener("click", function () {
    if (rsvp.pax >= 4) { toast("Tu invitación incluye hasta 4 pases"); return; }
    rsvp.pax++; paxUI();
  });
  $$(".yn-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      rsvp.yes = b.dataset.v === "si";
      $$(".yn-btn").forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", x === b); });
      $(".yn").classList.toggle("no", !rsvp.yes);
      $("#paxFld").classList.toggle("off", !rsvp.yes);
    });
  });
  $("#fName").addEventListener("input", function () { this.closest(".fld").classList.remove("invalid"); });
  $("#rsvpForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#fName").value.trim();
    if (!name) {
      var f = $("#fName").closest(".fld");
      f.classList.remove("invalid"); void f.offsetWidth; f.classList.add("invalid");
      $("#fName").focus();
      return;
    }
    var msg = $("#fMsg").value.trim();
    var text = rsvp.yes
      ? "¡Hola, Sofía y Alejandro! 💍\nCon mucho gusto confirmo mi asistencia a su boda el sábado 17 de abril de 2027.\n\n• Nombre: " + name + "\n• Asistentes: " + rsvp.pax + (rsvp.pax === 1 ? " pase" : " pases") + "\n• Respuesta: Sí, ahí estaré ✨"
      : "¡Hola, Sofía y Alejandro! 💍\nLamentablemente no podré acompañarlos en su boda el sábado 17 de abril de 2027, pero les envío todo mi cariño.\n\n• Nombre: " + name + "\n• Respuesta: No podré asistir";
    if (msg) text += "\n\nMensaje para los novios:\n“" + msg + "”";
    var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
    try { window.open(url, "_blank", "noopener"); } catch (err) { }
    $("#waAgain").href = url;
    var first = name.split(" ")[0];
    $("#thanksTitle").textContent = rsvp.yes ? "¡Gracias, " + first + "!" : "Gracias, " + first;
    $("#thanksText").textContent = rsvp.yes
      ? "Nos hace muy felices contar contigo" + (rsvp.pax > 1 ? " y los tuyos" : "") + ". Tu confirmación por " + rsvp.pax + (rsvp.pax === 1 ? " pase" : " pases") + " está lista en WhatsApp; solo presiona enviar."
      : "Te extrañaremos ese día. Tu mensaje está listo en WhatsApp; gracias por avisarnos con cariño.";
    $("#rsvpForm").hidden = true;
    $("#thanks").hidden = false;
    if (rsvp.yes) burst();
  });
  $("#editRsvp").addEventListener("click", function () {
    $("#thanks").hidden = true;
    $("#rsvpForm").hidden = false;
  });
  function burst() {
    if (reduce) return;
    var host = $("#burst");
    var cls = ["", "p2", "p3"];
    for (var i = 0; i < 42; i++) {
      var p = document.createElement("span");
      p.className = "petal " + cls[i % 3];
      var s = 8 + Math.random() * 10;
      p.style.setProperty("--s", s + "px");
      host.appendChild(p);
      if (!p.animate) { p.remove(); continue; }
      var ang = Math.random() * Math.PI * 2, dist = 120 + Math.random() * 200;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist * .7 - 120;
      var rot = (Math.random() * 2 - 1) * 540;
      var a = p.animate([
        { transform: "translate(-50%,-50%) translate(0,0) rotate(0) scale(.4)", opacity: 0 },
        { transform: "translate(-50%,-50%) translate(" + dx * .8 + "px," + dy * .8 + "px) rotate(" + rot * .5 + "deg) scale(1)", opacity: 1, offset: .3 },
        { transform: "translate(-50%,-50%) translate(" + dx + "px," + (dy + 320) + "px) rotate(" + rot + "deg) scale(.9)", opacity: 0 }
      ], { duration: 1800 + Math.random() * 1400, easing: "cubic-bezier(.2,.7,.4,1)", delay: Math.random() * 160 });
      a.onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }

  /* ---------------- Revelado al hacer scroll ---------------- */
  function reveals() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduce) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------------- Init ---------------- */
  function init() {
    var orn = cornerSVG();
    $$(".ornament").forEach(function (o) { o.innerHTML = orn; });
    var lg = $(".laurel"); if (lg) lg.innerHTML = laurel();
    buildGallery();
    bindLB();
    petals();
    paxUI();
    tick();
    setInterval(tick, 1000);
    reveals();
    if (root.classList.contains("skip-env")) {
      var s = $("#envScreen"); if (s) s.hidden = true;
      setTimeout(function () { tip("Toca para música", 3000); }, 1800);
    }
  }
  init();
})();
