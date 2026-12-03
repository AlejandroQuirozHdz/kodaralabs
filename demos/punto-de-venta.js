/* KODARA POS · Café Aurora — demo funcional (estado en memoria) · KODARA Labs */
(function () {
  "use strict";

  /* ---------------- Datos ---------------- */
  var CATS = [
    { id: "cafe", name: "Café", color: "#5146E8" },
    { id: "frias", name: "Bebidas frías", color: "#12A3B4" },
    { id: "pan", name: "Panadería", color: "#E8A33B" },
    { id: "postres", name: "Postres", color: "#E0607E" },
    { id: "extras", name: "Extras", color: "#8E95A6" }
  ];
  var LOW = 8;
  var IVA = 0.16;

  function P(id, name, cat, price, stock, icon, g1, g2, desc) {
    return { id: id, name: name, cat: cat, price: price, stock: stock, icon: icon, g: "linear-gradient(140deg," + g1 + "," + g2 + ")", desc: desc };
  }
  var SEED_PRODUCTS = [
    P("esp", "Espresso doble", "cafe", 38, 64, "g-espresso", "#B07A4F", "#5E3A22", "Grano de Chiapas"),
    P("ame", "Americano", "cafe", 45, 58, "g-cup", "#A8724A", "#4E2F1C", "12 oz"),
    P("cap", "Capuchino", "cafe", 58, 42, "g-latte", "#D3A27A", "#8A5634", "Espuma sedosa"),
    P("lat", "Latte de vainilla", "cafe", 62, 37, "g-latte", "#E2B98F", "#A4693F", "Vainilla de Papantla"),
    P("flw", "Flat white", "cafe", 64, 26, "g-latte", "#C9946A", "#6F4428", "Doble ristretto"),
    P("mok", "Moka oaxaqueño", "cafe", 68, 21, "g-cup", "#8C5A3C", "#3B2216", "Chocolate de metate"),
    P("cbr", "Cold brew", "frias", 65, 30, "g-iced", "#4E7FA0", "#1E3A52", "Infusión 18 h"),
    P("frp", "Frappé de cajeta", "frias", 78, 19, "g-frappe", "#E2A867", "#A7612B", "Con crema batida"),
    P("mat", "Matcha latte helado", "frias", 74, 7, "g-leaf", "#9CC47A", "#4C7A3A", "Matcha ceremonial"),
    P("lim", "Limonada de pepino", "frias", 48, 24, "g-lemon", "#9EDC9A", "#3F9B6B", "Con chía"),
    P("cha", "Chai helado", "frias", 70, 0, "g-iced", "#D99A6C", "#8B4A2B", "Especias de la casa"),
    P("cro", "Croissant de mantequilla", "pan", 42, 16, "g-croissant", "#F2C27B", "#C07A2C", "Horneado hoy"),
    P("con", "Concha de vainilla", "pan", 28, 22, "g-concha", "#F1D3A6", "#C99257", "Receta tradicional"),
    P("elo", "Pan de elote", "pan", 45, 6, "g-bread", "#F5D66E", "#C99A1E", "Rebanada"),
    P("rol", "Rol de canela", "pan", 48, 12, "g-roll", "#E0A672", "#9A5A2E", "Glaseado de queso"),
    P("chs", "Cheesecake de frutos rojos", "postres", 85, 9, "g-cake", "#F08BA4", "#B23A5E", "Rebanada"),
    P("brw", "Brownie con nuez", "postres", 52, 14, "g-brownie", "#8A5A44", "#3A2018", "Chocolate 70%"),
    P("tar", "Tarta de limón", "postres", 72, 4, "g-tart", "#F7DE7A", "#D2A21E", "Merengue tostado"),
    P("sht", "Shot extra de espresso", "extras", 15, 120, "g-shot", "#9B7B66", "#4A3528", "Agregar a bebida"),
    P("avn", "Leche de avena", "extras", 12, 7, "g-bottle", "#C9CCD6", "#7D8394", "Sustituto vegetal"),
    P("jar", "Jarabe de vainilla", "extras", 10, 40, "g-drop", "#C7B3F0", "#7B61C9", "Sin azúcar disponible")
  ];

  var SEED_CUSTOMERS = [
    { id: "gen", name: "Público general" },
    { id: "c1", name: "Daniela Ortega", visits: 46, spent: 4870, fav: "Flat white", tier: "Oro", last: "Hoy, 08:12", g: "linear-gradient(135deg,#F59E6B,#E0607E)" },
    { id: "c2", name: "Rodrigo Méndez", visits: 31, spent: 3120, fav: "Americano", tier: "Plata", last: "Ayer", g: "linear-gradient(135deg,#5EC2A8,#2F80ED)" },
    { id: "c3", name: "Valeria Campos", visits: 58, spent: 6240, fav: "Matcha latte helado", tier: "Oro", last: "Hoy, 09:40", g: "linear-gradient(135deg,#A58BFF,#5146E8)" },
    { id: "c4", name: "Andrés Salinas", visits: 12, spent: 980, fav: "Cold brew", tier: "Bronce", last: "Hace 3 días", g: "linear-gradient(135deg,#F7C65C,#E8743B)" },
    { id: "c5", name: "Lucía Herrera", visits: 24, spent: 2210, fav: "Rol de canela", tier: "Plata", last: "Hace 2 días", g: "linear-gradient(135deg,#F08BA4,#9B4DCA)" },
    { id: "c6", name: "Emilio Navarro", visits: 9, spent: 712, fav: "Espresso doble", tier: "Bronce", last: "Hace 1 semana", g: "linear-gradient(135deg,#7BD3EA,#3F6FD8)" },
    { id: "c7", name: "Regina Fuentes", visits: 37, spent: 3985, fav: "Capuchino", tier: "Plata", last: "Hoy, 07:55", g: "linear-gradient(135deg,#9CC47A,#2E8B6E)" },
    { id: "c8", name: "Tomás Ibarra", visits: 18, spent: 1540, fav: "Croissant de mantequilla", tier: "Bronce", last: "Ayer", g: "linear-gradient(135deg,#C9946A,#6F4428)" }
  ];

  var state;
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* Ventas de ejemplo del día (deterministas) */
  function seededSales(products) {
    var s = 20271;
    function rnd() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
    var weights = { 7: 6, 8: 9, 9: 8, 10: 5, 11: 4, 12: 6, 13: 7 };
    var pool = products.filter(function (p) { return p.id !== "cha"; });
    var pop = { esp: 3, ame: 4, cap: 5, lat: 5, flw: 3, mok: 2, cbr: 3, frp: 2, mat: 3, lim: 2, cro: 4, con: 3, elo: 2, rol: 3, chs: 2, brw: 2, tar: 1, sht: 2, avn: 2, jar: 1 };
    var bag = [];
    pool.forEach(function (p) { for (var i = 0; i < (pop[p.id] || 1); i++) bag.push(p); });
    var methods = ["Tarjeta", "Tarjeta", "Efectivo", "Efectivo", "Transferencia"];
    var out = [], folio = 1200;
    Object.keys(weights).forEach(function (h) {
      for (var t = 0; t < weights[h]; t++) {
        var n = 1 + Math.floor(rnd() * 3), items = {};
        for (var k = 0; k < n; k++) {
          var p = bag[Math.floor(rnd() * bag.length)];
          items[p.id] = (items[p.id] || 0) + (rnd() > .8 ? 2 : 1);
        }
        var list = Object.keys(items).map(function (id) {
          var pr = products.filter(function (x) { return x.id === id; })[0];
          return { id: id, name: pr.name, price: pr.price, qty: items[id], cat: pr.cat };
        });
        var sub = list.reduce(function (a, i) { return a + i.price * i.qty; }, 0);
        var total = r2(sub * (1 + IVA));
        var min = Math.floor(rnd() * 60);
        out.push({ folio: "A-0" + (folio++), hour: +h, time: pad(h) + ":" + pad(min), items: list, total: total, method: methods[Math.floor(rnd() * methods.length)], seed: true });
      }
    });
    return out;
  }

  function freshState() {
    var products = clone(SEED_PRODUCTS);
    return {
      products: products,
      customers: clone(SEED_CUSTOMERS),
      sales: seededSales(products),
      cart: [],
      discount: 0,
      method: "Efectivo",
      received: "",
      customer: "gen",
      cat: "all",
      query: "",
      view: "venta",
      invFilter: "all",
      invQuery: "",
      cliQuery: "",
      folio: 1248
    };
  }
  state = freshState();

  /* ---------------- Utilidades ---------------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fmt = (function () {
    try { var f = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }); return function (n) { return f.format(n).replace("MX", ""); }; }
    catch (e) { return function (n) { return "$" + n.toFixed(2); }; }
  })();
  var fmt0 = function (n) { return "$" + Math.round(n).toLocaleString("es-MX"); };
  function r2(n) { return Math.round(n * 100) / 100; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function prod(id) { for (var i = 0; i < state.products.length; i++) if (state.products[i].id === id) return state.products[i]; }
  function catName(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].name; return ""; }
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function initials(n) { return n.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join(""); }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function isMobile() { return window.matchMedia("(max-width: 820px)").matches; }

  var toastT;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------------- Reloj ---------------- */
  function tick() {
    var d = new Date();
    var time, date;
    try {
      time = d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      date = d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });
    } catch (e) { time = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds()); date = ""; }
    $("#clockTime").textContent = time;
    $("#clockDate").textContent = date.charAt(0).toUpperCase() + date.slice(1);
  }

  /* ---------------- Navegación ---------------- */
  function setView(v) {
    state.view = v;
    $$(".nav-btn, .tabbar button").forEach(function (b) { b.classList.toggle("is-active", b.dataset.view === v); });
    $$(".view").forEach(function (s) { s.classList.toggle("is-active", s.id === "view-" + v); });
    var q = $("#search");
    q.value = v === "inventario" ? state.invQuery : v === "clientes" ? state.cliQuery : state.query;
    q.placeholder = v === "inventario" ? "Buscar en inventario…" : v === "clientes" ? "Buscar clientes…" : "Buscar productos, clientes…";
    if (v === "inventario") renderInventory();
    if (v === "reportes") renderReports();
    if (v === "clientes") renderClients();
    closeSheet();
    updateFab();
  }

  /* ---------------- Catálogo ---------------- */
  function renderTabs() {
    var all = [{ id: "all", name: "Todos" }].concat(CATS);
    $("#catTabs").innerHTML = all.map(function (c) {
      var n = c.id === "all" ? state.products.length : state.products.filter(function (p) { return p.cat === c.id; }).length;
      return '<button class="tab' + (state.cat === c.id ? " is-on" : "") + '" data-cat="' + c.id + '" role="tab" aria-selected="' + (state.cat === c.id) + '">' + c.name + ' <span class="count">' + n + "</span></button>";
    }).join("");
  }

  function visibleProducts() {
    var q = norm(state.query.trim());
    return state.products.filter(function (p) {
      if (q) return norm(p.name + " " + catName(p.cat) + " " + p.desc).indexOf(q) > -1;
      return state.cat === "all" || p.cat === state.cat;
    });
  }

  function renderGrid() {
    var list = visibleProducts();
    $("#productGrid").innerHTML = list.map(function (p, i) {
      return '<button class="product" data-id="' + p.id + '" style="--g:' + p.g + ";animation-delay:" + Math.min(i * 25, 350) + 'ms">' +
        '<div class="art">' + icon(p.icon) + '</div><span class="in-cart"></span>' +
        '<div class="p-name">' + esc(p.name) + "</div>" +
        '<div class="p-row"><span class="p-price">' + fmt(p.price) + '</span><span class="stock"></span></div></button>';
    }).join("");
    $("#emptySearch").hidden = list.length > 0;
    $("#emptyQ").textContent = state.query;
    $("#catalogCount").textContent = state.query ? list.length + " resultado" + (list.length === 1 ? "" : "s") : list.length + " productos · " + (state.cat === "all" ? "todo el menú" : catName(state.cat));
    updateGridState();
  }

  function cartQty(id) { var it = state.cart.filter(function (c) { return c.id === id; })[0]; return it ? it.qty : 0; }

  function updateGridState() {
    $$("#productGrid .product").forEach(function (el) {
      var p = prod(el.dataset.id), q = cartQty(p.id), left = p.stock - q;
      var st = $(".stock", el);
      st.className = "stock" + (left <= 0 ? " out" : left <= LOW ? " low" : "");
      st.textContent = p.stock <= 0 ? "Agotado" : left <= 0 ? "Sin más" : left + " disp.";
      var b = $(".in-cart", el);
      b.textContent = q;
      b.classList.toggle("show", q > 0);
      el.classList.toggle("is-out", p.stock <= 0);
      el.setAttribute("aria-label", p.name + ", " + fmt(p.price) + (p.stock <= 0 ? ", agotado" : ""));
    });
  }

  function addToCart(id, el, ev) {
    var p = prod(id);
    var q = cartQty(id);
    if (q + 1 > p.stock) {
      if (el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
      toast(p.stock <= 0 ? p.name + " está agotado" : "Solo hay " + p.stock + " en existencia");
      return;
    }
    var it = state.cart.filter(function (c) { return c.id === id; })[0];
    if (it) it.qty++;
    else state.cart.push({ id: id, qty: 1, note: "", noteOpen: false });
    if (el) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); }
    if (el && ev) fly(el, ev);
    renderTicket();
    updateGridState();
    var fab = $("#fabTicket");
    fab.classList.remove("pulse"); void fab.offsetWidth; fab.classList.add("pulse");
  }

  function fly(el, ev) {
    if (reduceMotion || !el.animate) return;
    var target = isMobile() ? $("#fabTicket") : $("#ticketItems");
    var tr = target.getBoundingClientRect();
    if (!tr.width) return;
    var art = $(".art", el).getBoundingClientRect();
    var dot = document.createElement("div");
    var p = prod(el.dataset.id);
    dot.style.cssText = "position:fixed;z-index:70;width:22px;height:22px;border-radius:50%;pointer-events:none;box-shadow:0 6px 14px rgba(0,0,0,.25);background:" + p.g + ";left:" + (art.left + art.width / 2 - 11) + "px;top:" + (art.top + art.height / 2 - 11) + "px";
    document.body.appendChild(dot);
    var dx = tr.left + tr.width / 2 - (art.left + art.width / 2);
    var dy = (isMobile() ? tr.top + tr.height / 2 : tr.top + 40) - (art.top + art.height / 2);
    var a = dot.animate([
      { transform: "translate(0,0) scale(1)", opacity: 1 },
      { transform: "translate(" + dx * .5 + "px," + (dy * .5 - 60) + "px) scale(1.1)", opacity: 1, offset: .5 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(.4)", opacity: .2 }
    ], { duration: 620, easing: "cubic-bezier(.5,0,.3,1)" });
    a.onfinish = function () { dot.remove(); };
  }

  /* ---------------- Ticket ---------------- */
  function totals() {
    var sub = state.cart.reduce(function (a, c) { return a + prod(c.id).price * c.qty; }, 0);
    var disc = r2(sub * state.discount / 100);
    var base = sub - disc;
    var iva = r2(base * IVA);
    var total = r2(base + iva);
    var count = state.cart.reduce(function (a, c) { return a + c.qty; }, 0);
    return { sub: sub, disc: disc, iva: iva, total: total, count: count };
  }

  function renderTicket() {
    var box = $("#ticketItems");
    if (!state.cart.length) {
      box.innerHTML = '<div class="t-empty"><div class="ill">' + icon("i-ticket") + '</div><b>El ticket está vacío</b><span class="small">Toca un producto para agregarlo.<br>Atajo: presiona <b>/</b> para buscar.</span></div>';
    } else {
      box.innerHTML = state.cart.map(function (c) {
        var p = prod(c.id);
        return '<div class="t-item" data-id="' + c.id + '">' +
          '<div class="mini" style="--g:' + p.g + '">' + icon(p.icon) + "</div>" +
          '<div class="t-info"><div class="t-name">' + esc(p.name) + "</div>" +
          '<div class="t-meta"><span>' + fmt(p.price) + "</span>" +
          '<button data-act="note" aria-label="Agregar nota">' + icon("i-note") + (c.note ? "Editar" : "Nota") + "</button>" +
          '<button class="del" data-act="del" aria-label="Quitar">' + icon("i-trash") + "Quitar</button></div></div>" +
          '<div class="t-right"><span class="t-line">' + fmt(p.price * c.qty) + "</span>" +
          '<div class="qty"><button data-act="dec" aria-label="Menos">' + icon("i-minus") + "</button><span>" + c.qty + '</span><button data-act="inc" aria-label="Más">' + icon("i-plus") + "</button></div></div>" +
          (c.noteOpen ? '<div class="t-note"><input data-act="noteinput" maxlength="60" placeholder="Ej. sin azúcar, leche deslactosada…" value="' + esc(c.note) + '"></div>'
            : c.note ? '<div class="t-note"><span class="t-note-txt">“' + esc(c.note) + '”</span></div>' : "") +
          "</div>";
      }).join("");
    }
    updateTotals();
  }

  function updateTotals() {
    var t = totals();
    $("#tSub").textContent = fmt(t.sub);
    $("#tDiscRow").hidden = !t.disc;
    $("#tDisc").textContent = "−" + fmt(t.disc) + " (" + state.discount + "%)";
    $("#tIva").textContent = fmt(t.iva);
    $("#tTotal").textContent = fmt(t.total);
    $("#payBtnAmt").textContent = fmt(t.total);
    var cash = state.method === "Efectivo";
    $("#cashBox").classList.toggle("is-hidden", !cash);
    var rec = parseFloat(state.received);
    var ch = $("#changeBox");
    ch.classList.remove("ok", "bad");
    if (cash && !isNaN(rec) && t.total > 0) {
      var diff = r2(rec - t.total);
      $("#changeVal").textContent = diff >= 0 ? fmt(diff) : "Faltan " + fmt(-diff);
      ch.classList.add(diff >= 0 ? "ok" : "bad");
      $("#changeBox span").textContent = diff >= 0 ? "Cambio" : "Pendiente";
    } else {
      $("#changeVal").textContent = fmt(0);
      $("#changeBox span").textContent = "Cambio";
    }
    var ok = t.count > 0 && (!cash || (!isNaN(rec) && rec >= t.total));
    $("#payBtn").disabled = !ok;
    $("#payBtn span").textContent = t.count && cash && (isNaN(rec) || rec < t.total) ? "Captura el efectivo" : "Cobrar";
    updateFab();
  }

  function updateFab() {
    var t = totals();
    var fab = $("#fabTicket");
    var show = t.count > 0 && state.view === "venta";
    fab.classList.toggle("is-hidden", !show);
    document.body.classList.toggle("has-fab", show);
    $("#fabCount").textContent = t.count;
    $("#fabTotal").textContent = fmt(t.total);
  }

  function openSheet() {
    if (!isMobile()) return;
    $("#ticket").classList.add("is-open");
    $("#sheetBackdrop").classList.add("show");
    document.body.classList.add("sheet-open");
  }
  function closeSheet() {
    $("#ticket").classList.remove("is-open");
    $("#ticket").style.transform = "";
    $("#sheetBackdrop").classList.remove("show");
    document.body.classList.remove("sheet-open");
  }

  /* ---------------- Cobro ---------------- */
  function charge() {
    var t = totals();
    if (!t.count) return;
    var now = new Date();
    var cust = state.customers.filter(function (c) { return c.id === state.customer; })[0];
    var sale = {
      folio: "A-0" + state.folio,
      hour: now.getHours(),
      time: pad(now.getHours()) + ":" + pad(now.getMinutes()),
      date: now,
      items: state.cart.map(function (c) { var p = prod(c.id); return { id: p.id, name: p.name, price: p.price, qty: c.qty, note: c.note, cat: p.cat }; }),
      sub: t.sub, disc: t.disc, discPct: state.discount, iva: t.iva, total: t.total,
      method: state.method,
      received: state.method === "Efectivo" ? parseFloat(state.received) : null,
      customer: cust && cust.id !== "gen" ? cust.name : null
    };
    sale.change = sale.received != null ? r2(sale.received - t.total) : null;
    state.cart.forEach(function (c) { prod(c.id).stock -= c.qty; });
    if (cust && cust.id !== "gen") { cust.visits++; cust.spent += t.total; cust.last = "Hoy, " + sale.time; }
    state.sales.push(sale);
    state.folio++;
    showReceipt(sale);
  }

  function showReceipt(s) {
    var d = s.date;
    var dateStr;
    try { dateStr = d.toLocaleDateString("es-MX", { day: "2-digit", month: "2-digit", year: "numeric" }) + " " + d.toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", hour12: false }); }
    catch (e) { dateStr = s.time; }
    var html = '<div class="rc-head"><b>CAFÉ AURORA</b><span>Roma Norte, Ciudad de México</span><span>RFC CAU-210315-XX0</span></div>' +
      '<hr class="rc-hr"><div class="rc-row"><span>Folio</span><span>' + s.folio + '</span></div><div class="rc-row"><span>Fecha</span><span>' + dateStr + '</span></div>' +
      '<div class="rc-row"><span>Atendió</span><span>Mariana R.</span></div>' + (s.customer ? '<div class="rc-row"><span>Cliente</span><span>' + esc(s.customer) + "</span></div>" : "") +
      '<hr class="rc-hr">' +
      s.items.map(function (i) {
        return '<div class="rc-row rc-item"><span>' + i.qty + " × " + esc(i.name) + (i.note ? "<small>↳ " + esc(i.note) + "</small>" : "") + "</span><span>" + fmt(i.price * i.qty) + "</span></div>";
      }).join("") +
      '<hr class="rc-hr"><div class="rc-row"><span>Subtotal</span><span>' + fmt(s.sub) + "</span></div>" +
      (s.disc ? '<div class="rc-row"><span>Descuento ' + s.discPct + '%</span><span>−' + fmt(s.disc) + "</span></div>" : "") +
      '<div class="rc-row"><span>IVA 16%</span><span>' + fmt(s.iva) + "</span></div>" +
      '<div class="rc-row rc-total"><span>TOTAL</span><span>' + fmt(s.total) + "</span></div>" +
      '<hr class="rc-hr"><div class="rc-row"><span>' + s.method + "</span><span>" + (s.received != null ? fmt(s.received) : fmt(s.total)) + "</span></div>" +
      (s.change != null ? '<div class="rc-row"><span>Cambio</span><span>' + fmt(s.change) + "</span></div>" : "") +
      '<div class="rc-bar"></div><div class="rc-foot">¡Gracias por tu visita!<br>Factura en aurora.cafe/facturar</div>';
    $("#receipt").innerHTML = html;
    $("#modalSub").textContent = "Pago con " + s.method.toLowerCase() + " · " + fmt(s.total);
    closeSheet();
    var m = $("#modal");
    m.hidden = false;
    document.body.classList.add("modal-open");
    setTimeout(function () { $("#newSaleBtn").focus(); }, 50);
  }

  function newSale() {
    $("#modal").hidden = true;
    document.body.classList.remove("modal-open");
    state.cart = [];
    state.discount = 0;
    state.received = "";
    state.customer = "gen";
    $("#received").value = "";
    $("#discInput").value = 0;
    $("#customerSel").value = "gen";
    $$("#discChips .chip").forEach(function (c) { c.classList.toggle("is-on", c.dataset.d === "0"); });
    $("#folioNow").textContent = "A-0" + state.folio;
    renderTicket();
    updateGridState();
    toast("Venta registrada · inventario actualizado");
  }

  /* ---------------- Inventario ---------------- */
  function stockState(p) { return p.stock <= 0 ? "out" : p.stock <= LOW ? "low" : "ok"; }

  function renderInventory() {
    var low = state.products.filter(function (p) { return stockState(p) === "low"; }).length;
    var out = state.products.filter(function (p) { return stockState(p) === "out"; }).length;
    var value = state.products.reduce(function (a, p) { return a + p.price * Math.max(p.stock, 0); }, 0);
    $("#invKpis").innerHTML =
      kpi("Productos activos", state.products.length, CATS.length + " categorías", "#5146E8") +
      kpi("Stock bajo / agotado", low + " / " + out, "Umbral: " + LOW + " piezas", "#E8A33B") +
      kpi("Valor del inventario", fmt0(value), "A precio de venta", "#0F9F5A");
    var q = norm(state.invQuery.trim());
    var rows = state.products.filter(function (p) {
      var s = stockState(p);
      if (state.invFilter === "low" && s !== "low") return false;
      if (state.invFilter === "out" && s !== "out") return false;
      return !q || norm(p.name + " " + catName(p.cat)).indexOf(q) > -1;
    });
    $("#invCount").textContent = rows.length + " de " + state.products.length + " productos";
    $("#invTable tbody").innerHTML = rows.length ? rows.map(invRow).join("") :
      '<tr><td colspan="6" style="text-align:center;padding:36px;color:var(--muted)">Sin resultados para este filtro.</td></tr>';
  }
  function invRow(p) {
    var s = stockState(p);
    var pct = Math.min(100, p.stock / 60 * 100);
    var badge = s === "out" ? '<span class="pill pill-bad">Agotado</span>' : s === "low" ? '<span class="pill pill-warn">Stock bajo</span>' : '<span class="pill pill-ok">Disponible</span>';
    return '<tr data-id="' + p.id + '"><td><div class="cell-prod"><div class="mini" style="--g:' + p.g + '">' + icon(p.icon) + "</div><div>" + esc(p.name) + '<small class="st-' + s + '">' + catName(p.cat) + " · " + (s === "out" ? "Agotado" : p.stock + " pzas" + (s === "low" ? " · stock bajo" : "")) + "</small></div></div></td>" +
      "<td>" + catName(p.cat) + '</td><td class="num">' + fmt(p.price) + "</td>" +
      '<td><div class="lvl"><div class="lvl-bar"><i class="' + (s === "ok" ? "" : s) + '" style="width:' + Math.max(pct, s === "out" ? 0 : 3) + '%"></i></div><b>' + p.stock + "</b></div></td>" +
      "<td>" + badge + '</td><td class="num"><div class="restock"><button data-add="1">+1</button><button data-add="10">+10 pzas</button></div></td></tr>';
  }
  function kpi(label, val, sub, color) {
    return '<div class="kpi" style="--c:' + color + '"><div class="kpi-label"><i></i>' + label + '</div><div class="kpi-val">' + val + '</div><div class="kpi-sub">' + sub + "</div></div>";
  }

  /* ---------------- Reportes ---------------- */
  function renderReports() {
    var sales = state.sales;
    var total = sales.reduce(function (a, s) { return a + s.total; }, 0);
    var n = sales.length;
    var byProd = {}, byCat = {}, byHour = {};
    sales.forEach(function (s) {
      var h = Math.min(21, Math.max(7, s.hour));
      byHour[h] = (byHour[h] || 0) + s.total;
      s.items.forEach(function (i) {
        byProd[i.id] = (byProd[i.id] || 0) + i.qty;
        byCat[i.cat] = (byCat[i.cat] || 0) + i.price * i.qty * (1 + IVA) * (s.discPct ? 1 - s.discPct / 100 : 1);
      });
    });
    var top = Object.keys(byProd).sort(function (a, b) { return byProd[b] - byProd[a]; });
    var topP = prod(top[0]);
    var sessionN = sales.filter(function (s) { return !s.seed; }).length;
    var d = new Date();
    try { $("#repDate").textContent = "Resumen del " + d.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" }) + " · Caja 01"; } catch (e) { }
    $("#repKpis").innerHTML =
      kpi("Ventas del día", fmt(total), '<span class="up">' + icon("i-up") + "12.4%</span> vs. ayer", "#5146E8") +
      kpi("Tickets", n, sessionN ? '<span class="up">+' + sessionN + "</span> en esta sesión" : "Desde las 07:00", "#12A3B4") +
      kpi("Ticket promedio", fmt(n ? total / n : 0), "IVA incluido", "#E8A33B") +
      kpi("Producto top", topP ? esc(topP.name) : "—", topP ? byProd[top[0]] + " piezas vendidas" : "", "#E0607E");

    drawBars(byHour);
    drawDonut(byCat);

    var max = byProd[top[0]] || 1;
    $("#topList").innerHTML = top.slice(0, 5).map(function (id, i) {
      var p = prod(id);
      return '<li><span class="rk">' + (i + 1) + '</span><div class="mini" style="--g:' + p.g + '">' + icon(p.icon) + '</div><div><div class="nm">' + esc(p.name) + '</div><div class="bar"><i style="width:' + (byProd[id] / max * 100) + "%;animation-delay:" + i * 80 + 'ms"></i></div></div><div class="qt">' + byProd[id] + " pzas<small>" + fmt0(byProd[id] * p.price * (1 + IVA)) + "</small></div></li>";
    }).join("");

    var last = sales.slice(-6).reverse();
    $("#lastCount").textContent = n + " hoy";
    $("#ticketsList").innerHTML = last.map(function (s) {
      var items = s.items.reduce(function (a, i) { return a + i.qty; }, 0);
      var ic = s.method === "Tarjeta" ? "i-card" : s.method === "Efectivo" ? "i-cash" : "i-transfer";
      return '<li class="' + (s.seed ? "" : "new") + '"><span class="tk-ic">' + icon(ic) + "</span><div><b>" + s.folio + "</b>" + (s.seed ? "" : ' <span class="pill" style="margin-left:4px">Nuevo</span>') + "<small>" + s.time + " · " + items + " artículo" + (items === 1 ? "" : "s") + " · " + s.method + '</small></div><span class="amt">' + fmt(s.total) + "</span></li>";
    }).join("");
  }

  function drawBars(byHour) {
    var host = $("#barChart");
    var W = Math.max(280, host.clientWidth || 600), H = Math.max(200, host.clientHeight || 220);
    var padL = 40, padB = 24, padT = 22, padR = 4;
    var hours = []; for (var h = 7; h <= 21; h++) hours.push(h);
    var max = Math.max.apply(null, hours.map(function (h) { return byHour[h] || 0; })) || 1;
    var step = max > 3000 ? 1000 : max > 1200 ? 500 : 250;
    var top = Math.ceil(max / step) * step;
    var cw = (W - padL - padR) / hours.length, bw = Math.min(26, cw * .62);
    var nowH = new Date().getHours();
    var peak = hours.reduce(function (a, h) { return (byHour[h] || 0) > (byHour[a] || 0) ? h : a; }, 7);
    $("#peakPill").textContent = "Hora pico: " + pad(peak) + ":00";
    var g = "";
    for (var i = 0; i <= 4; i++) {
      var y = padT + (H - padT - padB) * (1 - i / 4);
      g += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y + '" y2="' + y + '" stroke="#EEF0F3" ' + (i ? 'stroke-dasharray="3 4"' : "") + "/>";
      g += '<text class="axis-t" x="' + (padL - 8) + '" y="' + (y + 3.5) + '" text-anchor="end">' + (top * i / 4 >= 1000 ? (top * i / 4 / 1000).toFixed(top * i / 4 % 1000 ? 1 : 0) + "k" : top * i / 4) + "</text>";
    }
    var bars = hours.map(function (h, i) {
      var v = byHour[h] || 0;
      var bh = (H - padT - padB) * v / top;
      var x = padL + cw * i + (cw - bw) / 2, y = H - padB - bh;
      var isNow = h === nowH;
      var fill = h === peak ? "url(#bgPeak)" : isNow ? "url(#bgNow)" : "url(#bg)";
      var lbl = (i % (cw < 34 ? 2 : 1) === 0) ? '<text class="axis-t" x="' + (x + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + h + "</text>" : "";
      return '<g class="bar-g">' + (v ? '<rect class="bar" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="5" fill="' + fill + '" style="animation-delay:' + i * 40 + 'ms"/>' +
        '<g class="tip"><rect x="' + (x + bw / 2 - 34) + '" y="' + (y - 26) + '" width="68" height="20" rx="6" fill="#0E1116"/><text x="' + (x + bw / 2) + '" y="' + (y - 12) + '" text-anchor="middle" fill="#fff" font-size="11" font-weight="600" font-family="Inter,sans-serif">' + fmt0(v) + "</text></g>"
        : '<rect x="' + x + '" y="' + (H - padB - 3) + '" width="' + bw + '" height="3" rx="1.5" fill="#EEF0F3"/>') + lbl + "</g>";
    }).join("");
    host.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Ventas por hora"><defs>' +
      '<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8F87F7"/><stop offset="1" stop-color="#C9C5FA"/></linearGradient>' +
      '<linearGradient id="bgPeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5146E8"/><stop offset="1" stop-color="#7A71F2"/></linearGradient>' +
      '<linearGradient id="bgNow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12A3B4"/><stop offset="1" stop-color="#6FD0DA"/></linearGradient>' +
      "</defs>" + g + bars + "</svg>";
  }

  function drawDonut(byCat) {
    var total = CATS.reduce(function (a, c) { return a + (byCat[c.id] || 0); }, 0) || 1;
    var r = 62, C = 2 * Math.PI * r, acc = 0;
    var segs = CATS.map(function (c) {
      var v = byCat[c.id] || 0, len = C * v / total;
      var gap = len > 4 ? 2.5 : 0;
      var s = '<circle class="donut-seg" cx="85" cy="85" r="' + r + '" fill="none" stroke="' + c.color + '" stroke-width="18" stroke-dasharray="' + Math.max(len - gap, 0) + " " + C + '" stroke-dashoffset="' + C + '" data-off="' + (-acc) + '" transform="rotate(-90 85 85)"><title>' + c.name + ": " + fmt0(v) + "</title></circle>";
      acc += len;
      return s;
    }).join("");
    var legend = CATS.map(function (c) {
      var v = byCat[c.id] || 0;
      return '<li><i style="background:' + c.color + '"></i><span>' + c.name + "</span><b>" + Math.round(v / total * 100) + "%</b></li>";
    }).join("");
    $("#donut").innerHTML = '<svg viewBox="0 0 170 170" role="img" aria-label="Ventas por categoría"><circle cx="85" cy="85" r="' + r + '" fill="none" stroke="#F0F1F4" stroke-width="18"/>' + segs +
      '<text class="donut-c1" x="85" y="88" text-anchor="middle">' + fmt0(total) + '</text><text class="donut-c2" x="85" y="106" text-anchor="middle">Total</text></svg><ul class="legend">' + legend + "</ul>";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        $$("#donut .donut-seg").forEach(function (s) { s.setAttribute("stroke-dashoffset", s.getAttribute("data-off")); s.style.strokeDashoffset = s.getAttribute("data-off"); });
      });
    });
  }

  /* ---------------- Clientes ---------------- */
  function renderClients() {
    var list = state.customers.filter(function (c) { return c.id !== "gen"; });
    var tot = list.reduce(function (a, c) { return a + c.visits; }, 0);
    $("#cliKpis").innerHTML =
      kpi("Clientes registrados", list.length, "Programa Amigos de Aurora", "#5146E8") +
      kpi("Visitas acumuladas", tot.toLocaleString("es-MX"), "Promedio " + Math.round(tot / list.length) + " por cliente", "#12A3B4") +
      kpi("Puntos en circulación", list.reduce(function (a, c) { return a + Math.floor(c.spent / 10); }, 0).toLocaleString("es-MX"), "1 punto = $0.50 en compras", "#E8A33B");
    var q = norm(state.cliQuery.trim());
    var rows = list.filter(function (c) { return !q || norm(c.name + " " + c.fav).indexOf(q) > -1; });
    $("#cliGrid").innerHTML = rows.length ? rows.map(function (c, i) {
      var pts = Math.floor(c.spent / 10), goal = 750, pct = Math.min(100, (pts % goal) / goal * 100);
      var pill = c.tier === "Oro" ? "pill-warn" : c.tier === "Plata" ? "pill-neutral" : "pill";
      return '<div class="cli" style="animation-delay:' + i * 40 + 'ms"><div class="cli-top"><div class="avatar" style="background:' + c.g + '">' + initials(c.name) + "</div><div><b>" + esc(c.name) + "</b><span>Última visita: " + c.last + '</span></div><span class="pill ' + pill + '">' + c.tier + "</span></div>" +
        '<div class="cli-stats"><div><small>Visitas</small><b>' + c.visits + "</b></div><div><small>Consumo</small><b>" + fmt0(c.spent) + "</b></div><div><small>Puntos</small><b>" + pts + "</b></div></div>" +
        '<div class="cli-fav">' + icon("i-star") + "Favorito: " + esc(c.fav) + "</div>" +
        '<div class="pts"><i style="width:' + pct + '%"></i></div><div class="pts-row"><span>Bebida de cortesía</span><span>' + (pts % goal) + " / " + goal + "</span></div></div>";
    }).join("") : '<p class="muted">No hay clientes que coincidan.</p>';
  }

  function renderCustomerSelect() {
    $("#customerSel").innerHTML = state.customers.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + "</option>"; }).join("");
    $("#customerSel").value = state.customer;
  }

  /* ---------------- Eventos ---------------- */
  function bind() {
    $$(".nav-btn, .tabbar button").forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.view); }); });

    $("#catTabs").addEventListener("click", function (e) {
      var b = e.target.closest(".tab"); if (!b) return;
      state.cat = b.dataset.cat;
      if (state.query) { state.query = ""; $("#search").value = ""; }
      renderTabs(); renderGrid();
      b = $('#catTabs [data-cat="' + state.cat + '"]');
      if (b && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });
    });

    $("#productGrid").addEventListener("click", function (e) {
      var b = e.target.closest(".product"); if (!b) return;
      addToCart(b.dataset.id, b, e);
    });

    $("#search").addEventListener("input", function (e) {
      var v = e.target.value;
      if (state.view === "inventario") { state.invQuery = v; $("#invSearch").value = v; renderInventory(); }
      else if (state.view === "clientes") { state.cliQuery = v; $("#cliSearch").value = v; renderClients(); }
      else { if (state.view !== "venta") setView("venta"); state.query = v; renderGrid(); }
    });
    $("#search").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && state.view === "venta") {
        var first = $("#productGrid .product:not(.is-out)");
        if (first) addToCart(first.dataset.id, first);
      }
      if (e.key === "Escape") { e.target.value = ""; e.target.dispatchEvent(new Event("input")); e.target.blur(); }
    });
    $("#invSearch").addEventListener("input", function (e) { state.invQuery = e.target.value; renderInventory(); });
    $("#cliSearch").addEventListener("input", function (e) { state.cliQuery = e.target.value; renderClients(); });

    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
      if (e.key === "/" && !typing) { e.preventDefault(); var s = $("#search"); s.focus(); s.select(); }
      if (e.key === "Escape") {
        if (!$("#modal").hidden) newSale();
        else closeSheet();
      }
    });

    $("#ticketItems").addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b) return;
      var row = b.closest(".t-item"), id = row.dataset.id;
      var it = state.cart.filter(function (c) { return c.id === id; })[0];
      var act = b.dataset.act;
      if (act === "inc") { addToCart(id); return; }
      if (act === "dec") { it.qty--; if (it.qty <= 0) state.cart.splice(state.cart.indexOf(it), 1); }
      if (act === "del") { state.cart.splice(state.cart.indexOf(it), 1); }
      if (act === "note") { it.noteOpen = !it.noteOpen; }
      if (act === "noteinput") return;
      renderTicket(); updateGridState();
      if (act === "note" && it.noteOpen) { var inp = $('.t-item[data-id="' + id + '"] input'); if (inp) inp.focus(); }
    });
    $("#ticketItems").addEventListener("input", function (e) {
      if (e.target.dataset.act !== "noteinput") return;
      var id = e.target.closest(".t-item").dataset.id;
      state.cart.filter(function (c) { return c.id === id; })[0].note = e.target.value;
    });
    $("#ticketItems").addEventListener("keydown", function (e) {
      if (e.target.dataset.act === "noteinput" && e.key === "Enter") e.target.blur();
    });
    $("#ticketItems").addEventListener("focusout", function (e) {
      if (e.target.dataset.act !== "noteinput") return;
      var id = e.target.closest(".t-item").dataset.id;
      var it = state.cart.filter(function (c) { return c.id === id; })[0];
      if (it) { it.noteOpen = false; setTimeout(renderTicket, 0); }
    });

    $("#discChips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      state.discount = +b.dataset.d;
      $("#discInput").value = state.discount;
      $$("#discChips .chip").forEach(function (c) { c.classList.toggle("is-on", c === b); });
      updateTotals();
    });
    $("#discInput").addEventListener("input", function (e) {
      var v = Math.max(0, Math.min(100, parseFloat(e.target.value) || 0));
      state.discount = v;
      $$("#discChips .chip").forEach(function (c) { c.classList.toggle("is-on", +c.dataset.d === v); });
      updateTotals();
    });

    $("#payMethods").addEventListener("click", function (e) {
      var b = e.target.closest(".pay-btn"); if (!b) return;
      state.method = b.dataset.m;
      $$("#payMethods .pay-btn").forEach(function (x) { x.classList.toggle("is-on", x === b); x.setAttribute("aria-checked", x === b); });
      updateTotals();
    });
    $("#received").addEventListener("input", function (e) { state.received = e.target.value; updateTotals(); });
    $("#bills").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var t = totals();
      var cur = parseFloat(state.received) || 0;
      var v = b.dataset.b === "exact" ? t.total : cur + +b.dataset.b;
      state.received = String(r2(v));
      $("#received").value = state.received;
      updateTotals();
    });
    $("#customerSel").addEventListener("change", function (e) { state.customer = e.target.value; });

    $("#payBtn").addEventListener("click", charge);
    $("#newSaleBtn").addEventListener("click", newSale);
    $("#printBtn").addEventListener("click", function () { try { window.print(); } catch (e) { } });
    $("#modal").addEventListener("click", function (e) { if (e.target.id === "modal") newSale(); });

    $("#fabTicket").addEventListener("click", openSheet);
    $("#sheetBackdrop").addEventListener("click", closeSheet);
    $("#sheetClose").addEventListener("click", closeSheet);

    // arrastrar para cerrar el ticket (móvil)
    var startY = null, dy = 0, sheet = $("#ticket");
    $("#sheetHandle").addEventListener("touchstart", function (e) { startY = e.touches[0].clientY; dy = 0; sheet.style.transition = "none"; }, { passive: true });
    $("#sheetHandle").addEventListener("touchmove", function (e) { if (startY == null) return; dy = Math.max(0, e.touches[0].clientY - startY); sheet.style.transform = "translateY(" + dy + "px)"; }, { passive: true });
    $("#sheetHandle").addEventListener("touchend", function () { sheet.style.transition = ""; sheet.style.transform = ""; if (dy > 90) closeSheet(); startY = null; });
    $("#sheetHandle").addEventListener("click", closeSheet);

    $("#invFilter").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      state.invFilter = b.dataset.f;
      $$("#invFilter button").forEach(function (x) { x.classList.toggle("is-on", x === b); });
      renderInventory();
    });
    $("#invTable").addEventListener("click", function (e) {
      var b = e.target.closest("[data-add]"); if (!b) return;
      var id = b.closest("tr").dataset.id, p = prod(id);
      p.stock += +b.dataset.add;
      renderInventory();
      var tr = $('#invTable tr[data-id="' + id + '"]');
      if (tr) tr.classList.add("flash");
      toast("+" + b.dataset.add + " " + p.name + " · existencias: " + p.stock);
      updateGridState();
    });

    $$(".switch").forEach(function (s) {
      s.addEventListener("click", function () { var on = !s.classList.contains("is-on"); s.classList.toggle("is-on", on); s.setAttribute("aria-checked", on); toast("Preferencia guardada"); });
    });
    $("#resetDemo").addEventListener("click", function () {
      var v = state.view;
      state = freshState(); state.view = v;
      $("#received").value = ""; $("#discInput").value = 0;
      $$("#discChips .chip").forEach(function (c) { c.classList.toggle("is-on", c.dataset.d === "0"); });
      $$("#payMethods .pay-btn").forEach(function (x) { x.classList.toggle("is-on", x.dataset.m === "Efectivo"); });
      $("#folioNow").textContent = "A-0" + state.folio;
      renderCustomerSelect(); renderTabs(); renderGrid(); renderTicket();
      toast("Demo restablecida");
    });

    $("#bellBtn").addEventListener("click", function () {
      var low = state.products.filter(function (p) { return stockState(p) !== "ok"; }).map(function (p) { return p.name; });
      toast(low.length ? "Revisa existencias: " + low.slice(0, 3).join(", ") + (low.length > 3 ? "…" : "") : "Todo en orden");
    });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (state.view === "reportes") renderReports();
        if (!isMobile()) closeSheet();
      }, 150);
    });
  }

  /* ---------------- Init ---------------- */
  function init() {
    renderCustomerSelect();
    renderTabs();
    renderGrid();
    renderTicket();
    bind();
    tick();
    setInterval(tick, 1000);
    var params = new URLSearchParams(location.search);
    var v = params.get("vista");
    if (v && ["venta", "inventario", "reportes", "clientes", "ajustes"].indexOf(v) > -1) setView(v);
    if (params.get("demo") === "1") { ["cap", "cro", "lat", "cap"].forEach(function (id) { addToCart(id); }); }
    if (params.get("ticket") === "1") openSheet();
    if (params.get("cobrar") === "1") { state.method = "Tarjeta"; updateTotals(); charge(); }
  }
  init();
})();
