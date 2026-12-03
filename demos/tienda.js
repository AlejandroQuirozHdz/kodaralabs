/* NOVA · Concept Store — lógica de la tienda (demo) */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var WA = '525653491725', FREE = 1500, SHIP = 149, STORE_KEY = 'nova-demo-cart-v1';
  var money = function (n) { return '$' + Math.round(n).toLocaleString('es-MX'); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };

  /* =====================================================
     Catálogo (ficticio)
     ===================================================== */
  var CATS = { audio: 'Audio', accesorios: 'Accesorios', hogar: 'Hogar' };
  var P = [
    { id: 'pods', r: 'pods', name: 'NOVA Pods Pro', sub: 'Audífonos inalámbricos', cat: 'audio', price: 3499, badge: 'Nuevo', rating: 4.8, n: 214, bg: '#E6E2DA',
      desc: 'Cancelación activa de ruido, audio espacial y hasta 30 horas con el estuche. Ligeros, cómodos y resistentes al sudor.',
      colors: [{ n: 'Blanco nube', c: '#EEEDE8' }, { n: 'Grafito', c: '#3A3B3F' }, { n: 'Salvia', c: '#9DB0A0' }] },
    { id: 'studio', r: 'studio', name: 'Studio One', sub: 'Audífonos over-ear', cat: 'audio', price: 5592, old: 6990, rating: 4.9, n: 98, bg: '#EDE1D3',
      desc: 'Drivers de 40 mm, cancelación de ruido adaptativa y 40 horas de batería. Almohadillas de espuma viscoelástica.',
      colors: [{ n: 'Arena', c: '#D8CBB6' }, { n: 'Medianoche', c: '#2A2D35' }, { n: 'Óxido', c: '#C2593A' }] },
    { id: 'pulse', r: 'pulse', name: 'Pulse Mini', sub: 'Bocina portátil', cat: 'audio', price: 1890, rating: 4.7, n: 301, bg: '#F0E3D8',
      desc: 'Sonido de 360°, resistente al agua IP67 y 16 horas de reproducción. Cabe en la palma de tu mano.',
      colors: [{ n: 'Naranja', c: '#FF5A1F' }, { n: 'Niebla', c: '#B9C0C7' }, { n: 'Tinta', c: '#26272B' }] },
    { id: 'halo', r: 'halo', name: 'Halo Lamp', sub: 'Lámpara de mesa', cat: 'hogar', price: 2450, badge: 'Nuevo', rating: 4.8, n: 57, bg: '#2A2723',
      desc: 'Luz cálida regulable con un toque, batería recargable de 12 horas y base de aluminio cepillado.',
      colors: [{ n: 'Marfil', c: '#EFE6D4' }, { n: 'Terracota', c: '#C46A45' }, { n: 'Carbón', c: '#4A4A4D' }] },
    { id: 'terra', r: 'terra', name: 'Terra Set', sub: 'Juego de 2 tazas', cat: 'hogar', price: 690, rating: 4.6, n: 143, bg: '#EAE4D8',
      desc: 'Cerámica de alta temperatura hecha a mano en Jalisco. 350 ml, aptas para microondas y lavavajillas.',
      colors: [{ n: 'Barro', c: '#B9744E' }, { n: 'Hueso', c: '#E2D9C6' }, { n: 'Musgo', c: '#6F7B5A' }] },
    { id: 'ritual', r: 'ritual', name: 'Ritual', sub: 'Difusor de aromas', cat: 'hogar', price: 1192, old: 1490, rating: 4.5, n: 88, bg: '#E2E6E0',
      desc: 'Difusor ultrasónico silencioso con luz ambiental y apagado automático. Incluye aceite de lavanda.',
      colors: [{ n: 'Piedra', c: '#CFC8BC' }, { n: 'Ónix', c: '#34343A' }] },
    { id: 'orbit', r: 'orbit', name: 'Orbit Watch', sub: 'Reloj minimalista', cat: 'accesorios', price: 4290, rating: 4.8, n: 65, bg: '#E8E4DE',
      desc: 'Caja de acero de 38 mm, cristal de zafiro y maquinaria japonesa. Correa intercambiable sin herramientas.',
      colors: [{ n: 'Cuero miel', c: '#A8683A' }, { n: 'Negro', c: '#2A2A2A' }, { n: 'Verde bosque', c: '#3F5546' }] },
    { id: 'fold', r: 'fold', name: 'Fold Wallet', sub: 'Cartera de piel', cat: 'accesorios', price: 990, rating: 4.7, n: 190, bg: '#EFE7DD',
      desc: 'Piel curtida al vegetal, seis ranuras y protección RFID. Se vuelve más bonita con el uso.',
      colors: [{ n: 'Coñac', c: '#8E4E2B' }, { n: 'Negro', c: '#262626' }, { n: 'Arena', c: '#CDB794' }] },
    { id: 'arc', r: 'arc', name: 'Arc Backpack', sub: 'Mochila 20 L', cat: 'accesorios', price: 2790, badge: 'Nuevo', rating: 4.9, n: 72, bg: '#E5E3DC',
      desc: 'Tela técnica impermeable, compartimento acolchado para laptop de 16" y cierres sellados.',
      colors: [{ n: 'Grafito', c: '#3B3D42' }, { n: 'Oliva', c: '#6B7152' }, { n: 'Arena', c: '#CDBFA4' }] },
    { id: 'loop', r: 'loop', name: 'Loop 3 en 1', sub: 'Cargador inalámbrico', cat: 'accesorios', price: 1099, old: 1290, rating: 4.6, n: 156, bg: '#E4E6E9',
      desc: 'Carga tu teléfono, reloj y audífonos al mismo tiempo. 15 W de carga rápida y base antideslizante.',
      colors: [{ n: 'Blanco', c: '#EEEDE8' }, { n: 'Grafito', c: '#38393D' }] },
    { id: 'spin', r: 'spin', name: 'Spin', sub: 'Tornamesa con Bluetooth', cat: 'audio', price: 8900, rating: 4.9, n: 41, bg: '#E8E0D5',
      desc: 'Tracción por banda, preamplificador integrado y salida Bluetooth. Base de madera de nogal maciza.',
      colors: [{ n: 'Nogal', c: '#7A5134' }, { n: 'Blanco', c: '#E8E6E1' }] },
    { id: 'manta', r: 'manta', name: 'Lino Manta', sub: 'Manta de lino lavado', cat: 'hogar', price: 1350, rating: 4.7, n: 84, bg: '#EDE8E0',
      desc: 'Lino europeo prelavado de 130 × 170 cm. Fresca en verano, abrigadora en invierno.',
      colors: [{ n: 'Avena', c: '#D9CDB8' }, { n: 'Arcilla', c: '#B5654A' }, { n: 'Salvia', c: '#9AAA8F' }] }
  ];
  var byId = {}; P.forEach(function (p, i) { p.order = i; byId[p.id] = p; });

  /* =====================================================
     Renders SVG de producto
     ===================================================== */
  var uid = 0;
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function lg(id, a, b, x2, y2) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 == null ? 1 : x2) + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>';
  }
  function render(type, c) {
    var k = 'r' + (++uid), m = k + 'm', d = k + 'd', s = k + 's';
    var defs = lg(m, shade(c, .3), shade(c, -.2)) + lg(d, shade(c, -.05), shade(c, -.42)) +
      '<radialGradient id="' + s + '"><stop offset="0" stop-color="#000" stop-opacity=".26"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>';
    var M = 'url(#' + m + ')', D = 'url(#' + d + ')';
    var sh = function (cx, cy, rx, ry) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (ry || 12) + '" fill="url(#' + s + ')"/>'; };
    var hl = function (x, y, w, h, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(w, h) / 2 + '" fill="#fff" opacity="' + (o || .28) + '"/>'; };
    var g = '';
    switch (type) {
      case 'pods':
        g = sh(150, 240, 92) +
          '<rect x="88" y="128" width="124" height="104" rx="46" fill="' + M + '"/>' +
          '<path d="M90 166H210" stroke="' + shade(c, -.28) + '" stroke-width="1.6" opacity=".8"/>' + hl(104, 137, 62, 14) +
          '<circle cx="150" cy="200" r="3.2" fill="#3DDC84"/>' +
          '<g transform="rotate(-18 120 80)"><rect x="113" y="80" width="15" height="42" rx="7.5" fill="' + M + '"/><circle cx="120" cy="76" r="20" fill="' + M + '"/><circle cx="120" cy="76" r="8.5" fill="' + shade(c, -.45) + '"/><circle cx="113" cy="69" r="4" fill="#fff" opacity=".4"/></g>' +
          '<g transform="rotate(18 180 80)"><rect x="172" y="80" width="15" height="42" rx="7.5" fill="' + M + '"/><circle cx="180" cy="76" r="20" fill="' + M + '"/><circle cx="180" cy="76" r="8.5" fill="' + shade(c, -.45) + '"/><circle cx="173" cy="69" r="4" fill="#fff" opacity=".4"/></g>';
        break;
      case 'studio':
        g = sh(150, 252, 104) +
          '<path d="M78 172C78 66 222 66 222 172" fill="none" stroke="' + D + '" stroke-width="18" stroke-linecap="round"/>' +
          '<path d="M90 150C92 90 208 90 210 150" fill="none" stroke="' + shade(c, .4) + '" stroke-width="2.5" opacity=".55" stroke-linecap="round"/>' +
          '<rect x="73" y="128" width="12" height="30" rx="5" fill="#C9C9C6"/><rect x="215" y="128" width="12" height="30" rx="5" fill="#C9C9C6"/>' +
          '<rect x="96" y="158" width="20" height="78" rx="10" fill="' + shade(c, -.55) + '"/><rect x="184" y="158" width="20" height="78" rx="10" fill="' + shade(c, -.55) + '"/>' +
          '<rect x="52" y="148" width="54" height="96" rx="25" fill="' + M + '"/><rect x="194" y="148" width="54" height="96" rx="25" fill="' + M + '"/>' +
          hl(61, 160, 10, 52, .3) + hl(203, 160, 10, 52, .3);
        break;
      case 'pulse':
        g = sh(150, 250, 74) +
          '<defs><pattern id="' + k + 'p" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.7" fill="' + shade(c, -.38) + '"/></pattern></defs>' +
          '<path d="M196 112c24 0 24 50 0 50" stroke="' + shade(c, -.5) + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
          '<rect x="104" y="60" width="92" height="186" rx="46" fill="' + M + '"/>' +
          '<rect x="114" y="92" width="72" height="126" rx="36" fill="url(#' + k + 'p)"/>' +
          '<rect x="132" y="70" width="36" height="6" rx="3" fill="' + shade(c, -.32) + '"/>' + hl(112, 78, 12, 130, .22);
        break;
      case 'halo':
        g = '<defs><radialGradient id="' + k + 'g" cx="150" cy="150" r="150" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFD99A" stop-opacity=".6"/><stop offset="1" stop-color="#FFD99A" stop-opacity="0"/></radialGradient></defs>' +
          '<circle cx="150" cy="150" r="150" fill="url(#' + k + 'g)"/>' +
          '<ellipse cx="150" cy="236" rx="90" ry="12" fill="#FFD99A" opacity=".18"/>' +
          '<rect x="146" y="140" width="8" height="88" rx="4" fill="' + shade(c, -.25) + '"/>' +
          '<path d="M104 226v8a46 11 0 0 0 92 0v-8" fill="' + shade(c, -.35) + '"/><ellipse cx="150" cy="226" rx="46" ry="11" fill="' + M + '"/>' +
          '<path d="M86 142a64 62 0 0 1 128 0z" fill="' + M + '"/>' +
          '<ellipse cx="150" cy="142" rx="64" ry="9" fill="#FFE9BE"/>' +
          '<path d="M104 124a48 46 0 0 1 30-36" stroke="#fff" stroke-width="4" opacity=".35" fill="none" stroke-linecap="round"/>';
        break;
      case 'terra':
        var c2 = shade(c, .45), m2 = k + 'm2';
        g = '<defs>' + lg(m2, shade(c2, .25), shade(c2, -.18)) + '</defs>' + sh(150, 240, 106) +
          '<path d="M234 162c24 0 24 42 0 42" stroke="url(#' + m2 + ')" stroke-width="10" fill="none"/>' +
          '<rect x="160" y="140" width="76" height="94" rx="16" fill="url(#' + m2 + ')"/><ellipse cx="198" cy="142" rx="38" ry="7" fill="' + shade(c2, -.28) + '"/>' +
          '<path d="M76 146c-28 0-28 50 0 50" stroke="' + M + '" stroke-width="11" fill="none"/>' +
          '<rect x="74" y="120" width="94" height="116" rx="18" fill="' + M + '"/><ellipse cx="121" cy="122" rx="47" ry="8.5" fill="' + shade(c, -.38) + '"/><ellipse cx="121" cy="123" rx="40" ry="6" fill="#3B2416"/>' +
          hl(84, 136, 10, 82, .25) +
          '<g fill="' + shade(c, -.35) + '" opacity=".35"><circle cx="110" cy="170" r="1.4"/><circle cx="140" cy="190" r="1.2"/><circle cx="125" cy="210" r="1.5"/><circle cx="150" cy="160" r="1.1"/><circle cx="98" cy="200" r="1.2"/></g>';
        break;
      case 'ritual':
        g = sh(150, 244, 80) +
          '<path d="M150 92c-12-14 10-22 0-36s6-20 2-30" stroke="#fff" stroke-width="5" fill="none" opacity=".8" stroke-linecap="round"/>' +
          '<path d="M162 96c-6-10 8-16 2-26" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>' +
          '<rect x="133" y="98" width="34" height="20" rx="7" fill="#B88A5E"/>' +
          '<path d="M150 112C190 112 208 150 208 188S184 242 150 242 92 224 92 188 110 112 150 112z" fill="' + M + '"/>' +
          '<ellipse cx="150" cy="216" rx="32" ry="4" fill="#FFC98A" opacity=".85"/>' +
          '<path d="M112 160a46 46 0 0 1 22-32" stroke="#fff" stroke-width="5" opacity=".3" fill="none" stroke-linecap="round"/>';
        break;
      case 'orbit':
        var sv = k + 'sv', ticks = '';
        for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6, r1 = i % 3 ? 44 : 40; ticks += '<line x1="' + (150 + Math.sin(a) * r1).toFixed(1) + '" y1="' + (150 - Math.cos(a) * r1).toFixed(1) + '" x2="' + (150 + Math.sin(a) * 48).toFixed(1) + '" y2="' + (150 - Math.cos(a) * 48).toFixed(1) + '"/>'; }
        g = '<defs>' + lg(sv, '#FAFAF8', '#9E9E9A') + '</defs>' + sh(150, 272, 50, 8) +
          '<rect x="122" y="24" width="56" height="112" rx="14" fill="' + D + '"/><rect x="122" y="164" width="56" height="112" rx="14" fill="' + D + '"/>' +
          '<g fill="' + shade(c, -.55) + '"><circle cx="150" cy="226" r="3"/><circle cx="150" cy="242" r="3"/><circle cx="150" cy="258" r="3"/></g>' +
          '<rect x="210" y="142" width="12" height="16" rx="3" fill="#BDBDBA"/>' +
          '<circle cx="150" cy="150" r="64" fill="url(#' + sv + ')"/><circle cx="150" cy="150" r="55" fill="#1B1B1B"/><circle cx="150" cy="150" r="51" fill="#F7F5F0"/>' +
          '<g stroke="#222" stroke-width="2" stroke-linecap="round">' + ticks + '</g>' +
          '<path d="M150 150V114" stroke="#111" stroke-width="4" stroke-linecap="round"/><path d="M150 150l26 13" stroke="#111" stroke-width="4" stroke-linecap="round"/>' +
          '<path d="M150 160V106" stroke="#FF5A1F" stroke-width="1.6" stroke-linecap="round"/><circle cx="150" cy="150" r="4" fill="#111"/>';
        break;
      case 'fold':
        g = sh(150, 238, 96) +
          '<rect x="112" y="80" width="96" height="62" rx="8" fill="#1F1F1F" transform="rotate(8 160 110)"/>' +
          '<rect x="92" y="84" width="96" height="62" rx="8" fill="#F3F0EA"/><rect x="102" y="96" width="30" height="6" rx="3" fill="#FF5A1F"/><rect x="102" y="108" width="50" height="4" rx="2" fill="#D6D2CA"/>' +
          '<rect x="72" y="108" width="156" height="120" rx="18" fill="' + M + '"/>' +
          '<path d="M150 110V226" stroke="' + shade(c, -.32) + '" stroke-width="2"/>' +
          '<rect x="82" y="118" width="136" height="100" rx="12" fill="none" stroke="' + shade(c, .38) + '" stroke-width="1.5" stroke-dasharray="4 5" opacity=".7"/>' +
          '<circle cx="190" cy="192" r="8" fill="none" stroke="' + shade(c, -.3) + '" stroke-width="2"/>' + hl(82, 124, 56, 8, .2);
        break;
      case 'arc':
        g = sh(150, 250, 86) +
          '<path d="M128 80c0-28 44-28 44 0" stroke="' + shade(c, -.38) + '" stroke-width="9" fill="none" stroke-linecap="round"/>' +
          '<path d="M86 120c-16 22-16 74 0 100M214 120c16 22 16 74 0 100" stroke="' + shade(c, -.35) + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
          '<rect x="86" y="70" width="128" height="178" rx="42" fill="' + M + '"/>' +
          '<path d="M96 124Q150 104 204 124" stroke="' + shade(c, -.32) + '" stroke-width="3" fill="none"/>' +
          '<rect x="106" y="160" width="88" height="72" rx="22" fill="' + shade(c, -.12) + '"/>' +
          '<path d="M120 177H180" stroke="' + shade(c, -.38) + '" stroke-width="2.5" stroke-linecap="round"/><rect x="174" y="172" width="7" height="18" rx="3.5" fill="#FF5A1F"/>' +
          hl(98, 86, 10, 62, .22);
        break;
      case 'loop':
        g = sh(150, 240, 100) +
          '<rect x="62" y="204" width="176" height="32" rx="16" fill="' + M + '"/>' +
          '<ellipse cx="96" cy="212" rx="20" ry="5" fill="' + shade(c, -.28) + '"/><ellipse cx="208" cy="212" rx="18" ry="5" fill="' + shade(c, -.28) + '"/>' +
          '<g transform="rotate(-8 160 140)"><rect x="124" y="54" width="72" height="152" rx="18" fill="' + M + '"/><circle cx="160" cy="110" r="20" fill="none" stroke="' + shade(c, -.25) + '" stroke-width="3"/><circle cx="160" cy="110" r="4" fill="#3DDC84"/>' + hl(132, 64, 8, 120, .25) + '</g>';
        break;
      case 'spin':
        g = sh(150, 256, 112, 10) +
          '<rect x="46" y="60" width="208" height="190" rx="16" fill="' + M + '"/>' +
          '<circle cx="134" cy="155" r="76" fill="#1C1C1C"/>' +
          '<g fill="none" stroke="#2F2F2F" stroke-width="1"><circle cx="134" cy="155" r="68"/><circle cx="134" cy="155" r="60"/><circle cx="134" cy="155" r="52"/><circle cx="134" cy="155" r="44"/><circle cx="134" cy="155" r="36"/></g>' +
          '<path d="M82 118a64 64 0 0 1 42-30" stroke="#fff" stroke-width="6" opacity=".14" fill="none" stroke-linecap="round"/>' +
          '<circle cx="134" cy="155" r="22" fill="#FF5A1F"/><circle cx="134" cy="155" r="3" fill="#EEE"/>' +
          '<circle cx="226" cy="88" r="12" fill="#D8D8D5"/><circle cx="226" cy="88" r="5" fill="#9A9A97"/>' +
          '<path d="M226 88L222 180 196 202" stroke="#CFCFCB" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="186" y="196" width="18" height="12" rx="3" fill="#8F8F8C" transform="rotate(40 195 202)"/>' +
          '<circle cx="68" cy="230" r="7" fill="' + shade(c, -.38) + '"/>';
        break;
      case 'manta':
        var fr = function (y) { var o = ''; for (var j = 0; j < 6; j++) o += '<path d="M236 ' + (y + 6 + j * 5.5) + 'h9"/>'; return o; };
        g = sh(150, 244, 104) +
          '<rect x="64" y="196" width="172" height="42" rx="14" fill="' + M + '"/>' +
          '<rect x="72" y="156" width="162" height="42" rx="14" fill="' + shade(c, .22) + '"/>' +
          '<rect x="66" y="116" width="170" height="42" rx="14" fill="' + M + '"/>' +
          '<g stroke="' + shade(c, -.22) + '" stroke-width="2" stroke-dasharray="2 6" fill="none"><path d="M78 137H226"/><path d="M78 217H226"/></g>' +
          '<g stroke="' + shade(c, -.15) + '" stroke-width="2" stroke-linecap="round">' + fr(116) + fr(196) + '</g>' +
          hl(78, 122, 90, 7, .25);
        break;
    }
    return '<svg viewBox="0 0 300 300" aria-hidden="true" focusable="false"><defs>' + defs + '</defs>' + g + '</svg>';
  }

  function starSVG(rating) {
    var k = 's' + (++uid), pct = (rating / 5 * 100).toFixed(1), path = '';
    for (var i = 0; i < 5; i++) {
      var cx = 7 + i * 16, pts = [];
      for (var j = 0; j < 10; j++) { var a = Math.PI / 5 * j - Math.PI / 2, r = j % 2 ? 2.9 : 6.8; pts.push((cx + Math.cos(a) * r).toFixed(2) + ' ' + (7.4 + Math.sin(a) * r).toFixed(2)); }
      path += 'M' + pts.join('L') + 'Z';
    }
    return '<svg viewBox="0 0 78 14" aria-hidden="true"><defs><linearGradient id="' + k + '"><stop offset="' + pct + '%" stop-color="#111"/><stop offset="' + pct + '%" stop-color="#D6D3CD"/></linearGradient></defs><path d="' + path + '" fill="url(#' + k + ')"/></svg>';
  }
  function off(p) { return p.old ? Math.round((1 - p.price / p.old) * 100) : 0; }
  function priceHTML(p) { return (p.old ? '<s>' + money(p.old) + '</s>' : '') + money(p.price); }

  /* =====================================================
     Estado + persistencia
     ===================================================== */
  var state = { cat: 'todo', q: '', max: 9000, sort: 'rel' };
  var cart = [];
  try { var saved = JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); if (Array.isArray(saved)) cart = saved.filter(function (l) { return byId[l.id] && byId[l.id].colors[l.ci] && l.qty > 0; }); } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) { /* sin almacenamiento */ } }

  /* =====================================================
     Header
     ===================================================== */
  var header = $('#header');
  function stuck() { header.classList.toggle('is-stuck', window.scrollY > 40); }
  stuck(); window.addEventListener('scroll', stuck, { passive: true });
  $('#searchToggle').addEventListener('click', function () {
    var open = !header.classList.contains('search-open');
    header.classList.toggle('search-open', open);
    this.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(function () { $('#q').focus(); }, 50);
  });

  /* =====================================================
     Slider
     ===================================================== */
  (function slider() {
    var root = $('#slider'), track = $('#sliderTrack'), slides = $$('.slide', track), dotsEl = $('#dots'), idx = 0, n = slides.length;
    $$('[data-render]', root).forEach(function (el) {
      var p = byId[el.getAttribute('data-render')]; el.innerHTML = render(p.r, p.colors[+el.getAttribute('data-color') || 0].c);
    });
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.className = 'dot'; b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Promoción ' + (i + 1));
      b.innerHTML = '<i></i>';
      b.addEventListener('click', function () { go(i); });
      dotsEl.appendChild(b);
    });
    var dots = $$('.dot', dotsEl);
    dotsEl.addEventListener('animationend', function (e) { if (e.target.parentNode.classList.contains('is-active')) go(idx + 1); });
    function go(i) {
      idx = (i + n) % n;
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      slides.forEach(function (s, j) { s.classList.toggle('is-active', j === idx); s.setAttribute('aria-hidden', String(j !== idx)); });
      dots.forEach(function (d, j) {
        d.classList.remove('is-active'); d.setAttribute('aria-selected', String(j === idx));
        if (j === idx) { void d.offsetWidth; if (!reduce) d.classList.add('is-active'); else d.classList.add('is-active'); }
      });
      root.classList.toggle('is-dark', slides[idx].classList.contains('slide--2'));
    }
    $('#prevSlide').addEventListener('click', function () { go(idx - 1); });
    $('#nextSlide').addEventListener('click', function () { go(idx + 1); });
    root.addEventListener('mouseenter', function () { root.classList.add('is-paused'); });
    root.addEventListener('mouseleave', function () { root.classList.remove('is-paused'); });
    root.addEventListener('focusin', function () { root.classList.add('is-paused'); });
    root.addEventListener('focusout', function () { root.classList.remove('is-paused'); });
    if (reduce) root.classList.add('is-paused');
    document.addEventListener('visibilitychange', function () { root.classList.toggle('is-paused', document.hidden || reduce); });
    // swipe
    var x0 = null, y0 = 0, dx = 0, drag = false, w = 1;
    root.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (e.target.closest('button, a')) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; drag = false; w = root.offsetWidth;
    });
    root.addEventListener('pointermove', function (e) {
      if (x0 === null) return;
      dx = e.clientX - x0;
      if (!drag && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) { drag = true; root.classList.add('is-dragging', 'is-paused'); try { root.setPointerCapture(e.pointerId); } catch (er) {} }
      if (drag) track.style.transform = 'translateX(calc(' + (-idx * 100) + '% + ' + dx + 'px))';
    });
    function end() {
      if (x0 === null) return;
      x0 = null; root.classList.remove('is-dragging');
      if (drag) { root.classList.remove('is-paused'); if (dx < -w * .12) go(idx + 1); else if (dx > w * .12) go(idx - 1); else go(idx); }
      drag = false;
    }
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    root.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(idx - 1); if (e.key === 'ArrowRight') go(idx + 1); });
    go(0);
  })();
  $$('[data-quick]').forEach(function (b) { b.addEventListener('click', function () { openQV(b.getAttribute('data-quick'), b); }); });

  /* =====================================================
     Catálogo: filtros, orden y grid
     ===================================================== */
  var grid = $('#grid'), results = $('#results'), empty = $('#empty'), favs = {};
  function filtered() {
    var q = norm(state.q.trim());
    var list = P.filter(function (p) {
      if (state.cat !== 'todo' && p.cat !== state.cat) return false;
      if (p.price > state.max) return false;
      if (q && norm(p.name + ' ' + p.sub + ' ' + CATS[p.cat] + ' ' + p.desc + ' ' + p.colors.map(function (c) { return c.n; }).join(' ')).indexOf(q) < 0) return false;
      return true;
    });
    if (state.sort === 'asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === 'desc') list.sort(function (a, b) { return b.price - a.price; });
    else list.sort(function (a, b) { return a.order - b.order; });
    return list;
  }
  function cardHTML(p, i) {
    var badges = (p.badge ? '<span class="badge badge--new">' + p.badge + '</span>' : '') + (p.old ? '<span class="badge badge--off">−' + off(p) + '%</span>' : '');
    return '<article class="card in" style="--i:' + i + '" data-id="' + p.id + '">' +
      '<div class="card__media" style="--tint:' + p.bg + '">' + render(p.r, p.colors[0].c) +
        '<button class="card__hit" data-qv aria-label="Vista rápida de ' + esc(p.name) + '"></button>' +
        (badges ? '<div class="badges">' + badges + '</div>' : '') +
        '<button class="fav' + (favs[p.id] ? ' is-on' : '') + '" aria-pressed="' + !!favs[p.id] + '" aria-label="Guardar ' + esc(p.name) + ' en favoritos"><svg class="ico"><use href="#i-heart"/></svg></button>' +
        '<button class="add" aria-label="Agregar ' + esc(p.name) + ' al carrito"><svg class="ico"><use href="#i-plus"/></svg><span>Agregar</span></button>' +
      '</div>' +
      '<div class="card__info">' +
        '<div class="card__row"><h3 class="card__name" data-qv>' + esc(p.name) + '</h3><span class="card__price">' + priceHTML(p) + '</span></div>' +
        '<div class="card__sub"><span>' + esc(p.sub) + '</span><span class="stars">' + starSVG(p.rating) + '<b>' + p.rating.toFixed(1) + '</b></span></div>' +
      '</div></article>';
  }
  function draw() {
    var list = filtered();
    grid.innerHTML = list.map(cardHTML).join('');
    empty.hidden = list.length > 0;
    var label = list.length === 1 ? '1 producto' : list.length + ' productos';
    var extra = [];
    if (state.cat !== 'todo') extra.push('en ' + CATS[state.cat]);
    if (state.q.trim()) extra.push('para “' + esc(state.q.trim()) + '”');
    results.innerHTML = label + (extra.length ? ' ' + extra.join(' ') : '');
    if (!list.length) $('#emptyTxt').innerHTML = state.q.trim() ? 'No encontramos nada para “' + esc(state.q.trim()) + '”. Prueba con otra palabra o ajusta los filtros.' : 'No hay productos con estos filtros.';
  }
  function setCat(cat) {
    state.cat = cat;
    $$('.chip').forEach(function (c) { var on = c.getAttribute('data-cat') === cat; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', String(on)); });
    draw();
  }
  function toCatalog() {
    var r = $('#catalogo').getBoundingClientRect();
    if (r.top > window.innerHeight * .6 || r.bottom < 0) $('#catalogo').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  $$('.chip').forEach(function (c) { c.addEventListener('click', function () { setCat(c.getAttribute('data-cat')); toCatalog(); }); });
  $$('[data-cat-link]').forEach(function (a) { a.addEventListener('click', function () { setCat(a.getAttribute('data-cat-link')); }); });

  var q = $('#q'), qClear = $('#qClear'), qt, scrolledForSearch = false;
  q.addEventListener('input', function () {
    qClear.hidden = !q.value;
    clearTimeout(qt);
    qt = setTimeout(function () { state.q = q.value; draw(); if (!scrolledForSearch && q.value) { scrolledForSearch = true; toCatalog(); } }, 120);
  });
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); toCatalog(); } });
  qClear.addEventListener('click', function () { q.value = ''; state.q = ''; qClear.hidden = true; scrolledForSearch = false; draw(); q.focus(); });

  var price = $('#price'), priceOut = $('#priceOut');
  function priceUI() { priceOut.textContent = money(+price.value); price.style.setProperty('--p', ((price.value - price.min) / (price.max - price.min) * 100) + '%'); }
  price.addEventListener('input', function () { state.max = +price.value; priceUI(); draw(); });
  priceUI();
  $('#sort').addEventListener('change', function () { state.sort = this.value; draw(); });
  $('#resetFilters').addEventListener('click', function () {
    q.value = ''; state.q = ''; qClear.hidden = true; price.value = 9000; state.max = 9000; priceUI(); $('#sort').value = 'rel'; state.sort = 'rel'; setCat('todo');
  });

  grid.addEventListener('click', function (e) {
    var card = e.target.closest('.card'); if (!card) return;
    var id = card.getAttribute('data-id');
    var fav = e.target.closest('.fav');
    if (fav) {
      favs[id] = !favs[id]; fav.classList.toggle('is-on', favs[id]); fav.setAttribute('aria-pressed', String(favs[id]));
      toast(favs[id] ? '<b>' + esc(byId[id].name) + '</b> se guardó en favoritos' : 'Se quitó de favoritos', { icon: 'i-heart' });
      return;
    }
    var add = e.target.closest('.add');
    if (add) {
      addToCart(id, 0, 1, $('.card__media', card));
      add.classList.add('is-done'); add.innerHTML = '<svg class="ico"><use href="#i-check"/></svg><span>Agregado</span>';
      setTimeout(function () { add.classList.remove('is-done'); add.innerHTML = '<svg class="ico"><use href="#i-plus"/></svg><span>Agregar</span>'; }, 1400);
      return;
    }
    if (e.target.closest('[data-qv]')) openQV(id, e.target.closest('[data-qv]'));
  });

  /* =====================================================
     Carrito
     ===================================================== */
  var countEl = $('#cartCount'), cartBtn = $('#cartBtn');
  function totals() {
    var sub = 0, items = 0;
    cart.forEach(function (l) { sub += byId[l.id].price * l.qty; items += l.qty; });
    var ship = sub === 0 || sub >= FREE ? 0 : SHIP;
    return { sub: sub, items: items, ship: ship, total: sub + ship };
  }
  function addToCart(id, ci, qty, fromEl) {
    var key = id + '|' + ci, line = null;
    cart.forEach(function (l) { if (l.id + '|' + l.ci === key) line = l; });
    if (line) line.qty = Math.min(99, line.qty + qty); else cart.push({ id: id, ci: ci, qty: qty });
    save();
    var p = byId[id];
    var done = function () { updateCart(true); };
    if (fromEl && !reduce) fly(fromEl, p, ci, done); else done();
    toast('<b>' + esc(p.name) + '</b> se agregó al carrito', { thumb: render(p.r, p.colors[ci].c), tint: p.bg, action: { label: 'Ver carrito', fn: openCart } });
  }
  function fly(fromEl, p, ci, cb) {
    var r = fromEl.getBoundingClientRect(), t = cartBtn.getBoundingClientRect();
    var size = Math.min(r.width, r.height, 220);
    var el = document.createElement('div');
    el.className = 'fly'; el.style.setProperty('--tint', p.bg);
    el.style.left = (r.left + (r.width - size) / 2) + 'px'; el.style.top = (r.top + (r.height - size) / 2) + 'px';
    el.style.width = el.style.height = size + 'px';
    el.innerHTML = render(p.r, p.colors[ci].c);
    document.body.appendChild(el);
    var dx = t.left + t.width / 2 - (r.left + r.width / 2), dy = t.top + t.height / 2 - (r.top + r.height / 2), s = 26 / size;
    var finished = false, fin = function () { if (finished) return; finished = true; el.remove(); cb(); };
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')'; el.style.opacity = '.3'; el.style.borderRadius = '50%';
    }); });
    el.addEventListener('transitionend', fin); setTimeout(fin, 1000);
  }
  function updateCart(bump) {
    var t = totals();
    countEl.textContent = t.items; countEl.classList.toggle('has', t.items > 0);
    cartBtn.setAttribute('aria-label', 'Abrir carrito, ' + t.items + (t.items === 1 ? ' producto' : ' productos'));
    if (bump) {
      cartBtn.classList.remove('bump'); countEl.classList.remove('pop'); void cartBtn.offsetWidth;
      cartBtn.classList.add('bump'); countEl.classList.add('pop');
    }
    renderLines();
  }
  var linesEl = $('#lines');
  function renderLines() {
    var t = totals();
    $('#drawerTitle').innerHTML = stepName === 'cart' ? 'Tu carrito <small>(' + t.items + ')</small>' : stepName === 'checkout' ? 'Datos de envío' : '¡Gracias!';
    linesEl.innerHTML = cart.map(function (l) {
      var p = byId[l.id], col = p.colors[l.ci];
      return '<li class="line" data-key="' + l.id + '|' + l.ci + '">' +
        '<div class="line__thumb" style="--tint:' + p.bg + '">' + render(p.r, col.c) + '</div>' +
        '<div><p class="line__name">' + esc(p.name) + '</p><p class="line__var">' + esc(col.n) + ' · ' + money(p.price) + '</p>' +
          '<div class="line__ctrl"><div class="qty" role="group" aria-label="Cantidad de ' + esc(p.name) + '"><button type="button" data-d="-1" aria-label="Disminuir"' + (l.qty <= 1 ? ' disabled' : '') + '><svg class="ico"><use href="#i-minus"/></svg></button><output>' + l.qty + '</output><button type="button" data-d="1" aria-label="Aumentar"><svg class="ico"><use href="#i-plus"/></svg></button></div>' +
          '<button type="button" class="line__rm" aria-label="Eliminar ' + esc(p.name) + '"><svg class="ico"><use href="#i-trash"/></svg>Quitar</button></div></div>' +
        '<span class="line__price">' + money(p.price * l.qty) + '</span></li>';
    }).join('');
    var isEmpty = cart.length === 0;
    $('#cartEmpty').hidden = !isEmpty; $('#cartFoot').hidden = isEmpty; $('#ship').hidden = isEmpty; linesEl.hidden = isEmpty;
    $('#subtotal').textContent = money(t.sub);
    $('#shipping').textContent = t.ship ? money(t.ship) : 'Gratis';
    $('#total').textContent = money(t.total);
    var left = FREE - t.sub, ship = $('#ship');
    ship.classList.toggle('is-free', left <= 0);
    $('#shipTxt').innerHTML = left > 0 ? 'Te faltan <b>' + money(left) + '</b> para envío gratis' : '¡Listo! Tu pedido tiene <b>envío gratis</b>';
    $('#shipBar').style.width = Math.min(100, t.sub / FREE * 100) + '%';
    $('#ckItems').textContent = t.items + (t.items === 1 ? ' artículo' : ' artículos');
    $('#ckTotal').textContent = money(t.total);
  }
  linesEl.addEventListener('click', function (e) {
    var li = e.target.closest('.line'); if (!li) return;
    var key = li.getAttribute('data-key'), line = null, idx = -1;
    cart.forEach(function (l, i) { if (l.id + '|' + l.ci === key) { line = l; idx = i; } });
    if (!line) return;
    var d = e.target.closest('[data-d]');
    if (d) { line.qty = Math.max(1, Math.min(99, line.qty + +d.getAttribute('data-d'))); save(); updateCart(false); return; }
    if (e.target.closest('.line__rm')) {
      var removed = cart[idx], name = byId[removed.id].name;
      li.classList.add('out');
      setTimeout(function () {
        cart.splice(cart.indexOf(removed), 1); save(); updateCart(false);
        toast('Quitaste <b>' + esc(name) + '</b>', { icon: 'i-trash', action: { label: 'Deshacer', fn: function () { cart.splice(Math.min(idx, cart.length), 0, removed); save(); updateCart(true); } } });
      }, reduce ? 0 : 300);
    }
  });

  /* ---------- Drawer + pasos ---------- */
  var drawer = $('#drawer'), stepName = 'cart', lastFocus = null;
  function lock() { document.body.classList.toggle('lock', drawer.classList.contains('is-open') || !modal.hidden); }
  function setStep(name) {
    stepName = name;
    $$('.step', drawer).forEach(function (s) { s.classList.toggle('is-active', s.getAttribute('data-step') === name); });
    $('#drawerBack').hidden = name !== 'checkout';
    renderLines();
  }
  function openCart() {
    if (!modal.hidden) closeQV(true);
    lastFocus = document.activeElement;
    if (stepName === 'done') setStep('cart');
    drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); lock();
    setTimeout(function () { var f = $('.drawer__head [data-close-cart]'); if (f) f.focus(); }, 80);
  }
  function closeCart() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); lock();
    if (stepName === 'done') setTimeout(function () { setStep('cart'); }, 500);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  cartBtn.addEventListener('click', openCart);
  $$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
  $('#toCheckout').addEventListener('click', function () { if (cart.length) setStep('checkout'); });
  $('#drawerBack').addEventListener('click', function () { setStep('cart'); });

  var ck = $('#checkout'), cName = $('#cName'), cAddr = $('#cAddr');
  function fieldErr(input, msg) {
    var f = input.closest('.field'); f.classList.toggle('has-error', !!msg); $('.field__err', f).textContent = msg || '';
    input.setAttribute('aria-invalid', msg ? 'true' : 'false'); return !msg;
  }
  function vName() { return fieldErr(cName, cName.value.trim().length < 3 ? 'Escribe tu nombre completo.' : ''); }
  function vAddr() { return fieldErr(cAddr, cAddr.value.trim().length < 10 ? 'Agrega calle, número, colonia y C.P.' : ''); }
  cName.addEventListener('input', function () { if (cName.closest('.field').classList.contains('has-error')) vName(); });
  cAddr.addEventListener('input', function () { if (cAddr.closest('.field').classList.contains('has-error')) vAddr(); });
  ck.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = vName(), b = vAddr();
    if (!a) { cName.focus(); return; } if (!b) { cAddr.focus(); return; }
    if (!cart.length) { setStep('cart'); return; }
    var t = totals(), pay = ($('input[name="pay"]:checked', ck) || {}).value || 'Tarjeta';
    var no = 'NV-' + String(Date.now()).slice(-6);
    var rows = cart.map(function (l) { var p = byId[l.id]; return { txt: l.qty + ' × ' + p.name + ' (' + p.colors[l.ci].n + ')', amt: p.price * l.qty }; });
    $('#orderNo').textContent = '#' + no;
    $('#doneTxt').innerHTML = 'Gracias, <b>' + esc(cName.value.trim().split(' ')[0]) + '</b>. Recibirás la confirmación de tu pedido en breve. Pago: ' + esc(pay) + '.';
    $('#doneList').innerHTML = rows.map(function (r) { return '<li><span>' + esc(r.txt) + '</span><span>' + money(r.amt) + '</span></li>'; }).join('') +
      '<li><span>Envío</span><span>' + (t.ship ? money(t.ship) : 'Gratis') + '</span></li>';
    $('#doneTotal').textContent = money(t.total);
    var msg = '🛍️ *Nuevo pedido NOVA · ' + no + '*\n\n' +
      rows.map(function (r) { return '• ' + r.txt + ' — ' + money(r.amt); }).join('\n') +
      '\n\nSubtotal: ' + money(t.sub) + '\nEnvío: ' + (t.ship ? money(t.ship) : 'Gratis') + '\n*Total: ' + money(t.total) + ' MXN*\n\n' +
      '👤 Nombre: ' + cName.value.trim() + '\n📍 Dirección: ' + cAddr.value.trim().replace(/\s*\n\s*/g, ', ') + '\n💳 Pago: ' + pay;
    $('#waOrder').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    cart = []; save(); updateCart(false); ck.reset();
    setStep('done');
  });
  $('#keepShopping').addEventListener('click', closeCart);

  /* =====================================================
     Vista rápida
     ===================================================== */
  var modal = $('#modal'), qv = { id: null, ci: 0, qty: 1 }, qvLast = null;
  function qvPaint(swap) {
    var p = byId[qv.id], col = p.colors[qv.ci];
    var art = $('#qvArt'); art.style.setProperty('--tint', p.bg); art.innerHTML = render(p.r, col.c);
    if (swap && !reduce) art.firstChild.classList.add('swap');
    $('#qvColorName').textContent = col.n;
    $$('.swatch', modal).forEach(function (s, i) { s.setAttribute('aria-checked', String(i === qv.ci)); s.tabIndex = i === qv.ci ? 0 : -1; });
    $('#qvQty').textContent = qv.qty;
    $('[data-qv-step="-1"]', modal).disabled = qv.qty <= 1;
    $('#qvTotal').textContent = money(p.price * qv.qty);
  }
  function openQV(id, from) {
    var p = byId[id]; if (!p) return;
    qvLast = from || document.activeElement; qv = { id: id, ci: 0, qty: 1 };
    $('#qvCat').textContent = CATS[p.cat] + ' · ' + p.sub;
    $('#qvName').textContent = p.name;
    $('#qvStars').innerHTML = starSVG(p.rating) + '<b>' + p.rating.toFixed(1) + '</b> · ' + p.n + ' calificaciones';
    $('#qvPrice').innerHTML = priceHTML(p) + (p.old ? '<span class="badge badge--off">−' + off(p) + '%</span>' : '');
    $('#qvDesc').textContent = p.desc;
    $('#qvSwatches').innerHTML = p.colors.map(function (c, i) { return '<button type="button" class="swatch" role="radio" style="--c:' + c.c + '" aria-label="' + esc(c.n) + '" data-i="' + i + '"></button>'; }).join('');
    qvPaint(false);
    modal.hidden = false; lock();
    requestAnimationFrame(function () { requestAnimationFrame(function () { modal.classList.add('is-open'); }); });
    setTimeout(function () { $('.modal__close', modal).focus(); }, 60);
  }
  function closeQV(instant) {
    modal.classList.remove('is-open');
    var fin = function () { modal.hidden = true; lock(); };
    if (instant === true || reduce) fin(); else setTimeout(fin, 380);
    if (instant !== true && qvLast && qvLast.focus) qvLast.focus();
  }
  $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeQV); });
  $('#qvSwatches').addEventListener('click', function (e) { var s = e.target.closest('.swatch'); if (s) { qv.ci = +s.getAttribute('data-i'); qvPaint(true); } });
  $('#qvSwatches').addEventListener('keydown', function (e) {
    var n = byId[qv.id].colors.length;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); qv.ci = (qv.ci + 1) % n; qvPaint(true); $$('.swatch', modal)[qv.ci].focus(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); qv.ci = (qv.ci - 1 + n) % n; qvPaint(true); $$('.swatch', modal)[qv.ci].focus(); }
  });
  $$('[data-qv-step]', modal).forEach(function (b) { b.addEventListener('click', function () { qv.qty = Math.max(1, Math.min(10, qv.qty + +b.getAttribute('data-qv-step'))); qvPaint(false); }); });
  $('#qvAdd').addEventListener('click', function () {
    var art = $('#qvArt');
    addToCart(qv.id, qv.ci, qv.qty, art);
    closeQV(true);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!modal.hidden) closeQV(); else if (drawer.classList.contains('is-open')) closeCart();
    else if (header.classList.contains('search-open')) $('#searchToggle').click();
  });
  // Mantener el foco dentro de modal / drawer
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var box = !modal.hidden ? $('.modal__panel', modal) : drawer.classList.contains('is-open') ? $('.drawer__panel', drawer) : null;
    if (!box) return;
    var f = $$('button:not([disabled]), a[href], input, textarea, select, [tabindex="0"]', box).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* =====================================================
     Toasts
     ===================================================== */
  var toasts = $('#toasts');
  function toast(html, o) {
    o = o || {};
    var t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
    var ico = o.thumb ? '<span class="toast__ico" style="background:' + (o.tint || '#eee') + '">' + o.thumb + '</span>' : '<span class="toast__ico"><svg class="ico"><use href="#' + (o.icon || 'i-check') + '"/></svg></span>';
    t.innerHTML = ico + '<span>' + html + '</span>' + (o.action ? '<button type="button">' + o.action.label + '</button>' : '');
    if (o.action) $('button', t).addEventListener('click', function () { o.action.fn(); kill(); });
    toasts.appendChild(t);
    while (toasts.children.length > 3) toasts.removeChild(toasts.firstChild);
    var timer = setTimeout(kill, 3400);
    function kill() { clearTimeout(timer); if (!t.parentNode) return; t.classList.add('out'); setTimeout(function () { t.remove(); }, reduce ? 0 : 340); }
  }

  /* =====================================================
     Newsletter + reveal
     ===================================================== */
  $('#newsForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = $('#newsEmail'), f = this;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) {
      f.classList.remove('err'); void f.offsetWidth; f.classList.add('err');
      toast('Revisa tu correo electrónico, parece incompleto.', { icon: 'i-x' }); input.focus(); return;
    }
    f.classList.remove('err'); input.value = '';
    toast('¡Bienvenida/o! Tu código <b>NOVA10</b> va en camino.', { icon: 'i-check' });
  });

  var rv = $$('.benefits, .catalog__head, .editorial__card, .news__copy, .news__form, .footer__top');
  rv.forEach(function (el) { el.classList.add('reveal'); });
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .1 });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* ---------- Init ---------- */
  draw();
  updateCart(false);
})();
