/* The Dictionary of Photography: cover designs.
   Each option draws a full cover as SVG (700 × 1000) with a border of photography doodles
   woven into geometric, hand-made-looking pattern bands. */
window.PD_COVERS = (function () {
  "use strict";
  var W = 700, H = 1000; // H follows the page shape at render time

  /* ---- photo doodles on a 24-unit grid, stroke only ---- */
  var ICONS = {
    camera: '<rect x="2.5" y="7" width="19" height="13" rx="2.2"/><path d="M8 7l1.6-2.6h4.8L16 7"/><circle cx="12" cy="13.5" r="3.6"/><circle cx="12" cy="13.5" r="1.4"/><path d="M5 10h1.6"/>',
    lens: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="2"/><path d="M6.5 6.5l1.6 1.6"/>',
    aperture: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8.2L6 4.9M15.3 10.1v-6.9M15.3 13.9l6-3.4M12 15.8l6 3.4M8.7 13.9v6.9M8.7 10.1L2.7 13.5"/><path d="M12 8.2l3.3 1.9v3.8L12 15.8l-3.3-1.9v-3.8z"/>',
    film: '<rect x="2.5" y="4" width="19" height="16" rx="1"/><path d="M2.5 8h19M2.5 16h19M6 4v4M10 4v4M14 4v4M18 4v4M6 16v4M10 16v4M14 16v4M18 16v4"/>',
    roll: '<rect x="3" y="5" width="9" height="14" rx="2"/><path d="M5 3.5h5M12 8.5h8.5v7H12M14.5 8.5v7M17.5 8.5v7"/>',
    bulb: '<circle cx="12" cy="9" r="5"/><path d="M9.5 13.5v3h5v-3M10 19h4M12 1.5v1.5M5 4l1 1M19 4l-1 1M3.5 9h1.5M19 9h1.5"/>',
    tripod: '<rect x="8" y="2.5" width="8" height="5.5" rx="1"/><path d="M12 8v4M12 12l-6 9.5M12 12l6 9.5M12 12v9.5"/>',
    eye: '<path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3.3"/><circle cx="12" cy="12" r="1"/>',
    tlr: '<rect x="6" y="3.5" width="12" height="18.5" rx="1.4"/><path d="M7 3.5l1.6-2h6.8l1.6 2M6 11.9h12M18 13.5h1.8v2.5H18"/><circle cx="12" cy="7.7" r="2.6"/><circle cx="12" cy="7.7" r="1"/><circle cx="12" cy="16.6" r="3.4"/><circle cx="12" cy="16.6" r="1.6"/><path d="M7.7 6.3h.9M7.7 9.2h.9"/>',
    people: '<circle cx="8.5" cy="7.5" r="3"/><circle cx="16" cy="8.5" r="2.5"/><path d="M3 20v-2.5a5.5 5.5 0 0 1 11 0V20M14 20v-2a4 4 0 0 1 7-2.6"/>',
    group: '<circle cx="12" cy="6.5" r="2.8"/><circle cx="5.5" cy="9" r="2.2"/><circle cx="18.5" cy="9" r="2.2"/><path d="M7.5 20v-3a4.5 4.5 0 0 1 9 0v3M1.5 19v-2a4 4 0 0 1 5-3.8M22.5 19v-2a4 4 0 0 0-5-3.8"/>',
    heartHand: '<path d="M12 11.5s-4-2.4-4-5a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3c0 2.6-4 5-4 5z"/><path d="M2.5 15.5h4l3.5 1.5h4.5a1.5 1.5 0 0 1 0 3H10M14.5 18.5l5-2.5a1.5 1.5 0 0 1 2 2.2L15 22H7l-4.5-1.5"/>',
    house: '<path d="M3 11.5L12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/>',
    seedling: '<path d="M12 21v-9M12 12c0-4 3-6.5 7.5-6.5 0 4.5-3 6.5-7.5 6.5zM12 14c0-3-2.5-5-6.5-5 0 3.5 2.5 5 6.5 5zM7 21h10"/>',
    drop: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    book: '<path d="M12 6.5C9.5 5 6 4.5 2.5 5v13c3.5-.5 7 0 9.5 1.5 2.5-1.5 6-2 9.5-1.5V5c-3.5-.5-7 0-9.5 1.5zM12 6.5v13"/>',
    speech: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3.5V15H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-3.5-3H13"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    family: '<circle cx="8" cy="5.5" r="2.6"/><circle cx="16.5" cy="10" r="2"/><path d="M4 21v-8a4 4 0 0 1 8 0v8M13.5 21v-4.5a3 3 0 0 1 6 0V21"/>',
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>'
  };
  var ORDER = ["camera", "aperture", "film", "bulb", "lens", "tripod", "eye", "roll", "sun"];

  function icon(name, x, y, size, color, sw) {
    var k = size / 24;
    return '<g transform="translate(' + (x - size / 2).toFixed(1) + " " + (y - size / 2).toFixed(1) + ") scale(" + k.toFixed(3) + ')" fill="none" stroke="' + color + '" stroke-width="' + (sw || 1.5) + '" stroke-linecap="round" stroke-linejoin="round">' + ICONS[name] + "</g>";
  }

  /* points evenly spaced around a rectangle's centre line, with corners */
  function perimeter(inset, step) {
    var x0 = inset, y0 = inset, x1 = W - inset, y1 = H - inset, pts = [];
    var nx = Math.max(2, Math.round((x1 - x0) / step)), ny = Math.max(2, Math.round((y1 - y0) / step));
    for (var i = 0; i < nx; i++) pts.push([x0 + (x1 - x0) * i / nx, y0, "h"]);
    for (i = 0; i < ny; i++) pts.push([x1, y0 + (y1 - y0) * i / ny, "v"]);
    for (i = 0; i < nx; i++) pts.push([x1 - (x1 - x0) * i / nx, y1, "h"]);
    for (i = 0; i < ny; i++) pts.push([x0, y1 - (y1 - y0) * i / ny, "v"]);
    return pts;
  }
  function isCorner(p, inset) {
    return (Math.abs(p[0] - inset) < 1 || Math.abs(p[0] - (W - inset)) < 1) && (Math.abs(p[1] - inset) < 1 || Math.abs(p[1] - (H - inset)) < 1);
  }

  /* a row of sawtooth triangles along each side of a rectangle */
  function sawtooth(inset, size, color, inward) {
    var d = "", s = size, x0 = inset, x1 = W - inset, y0 = inset, y1 = H - inset, dir = inward ? 1 : -1, n, i, w;
    n = Math.round((x1 - x0) / s); w = (x1 - x0) / n;
    for (i = 0; i < n; i++) {
      var a = x0 + i * w;
      d += "M" + a + " " + y0 + "L" + (a + w / 2) + " " + (y0 + dir * s * 0.8) + "L" + (a + w) + " " + y0 + "Z";
      d += "M" + a + " " + y1 + "L" + (a + w / 2) + " " + (y1 - dir * s * 0.8) + "L" + (a + w) + " " + y1 + "Z";
    }
    n = Math.round((y1 - y0) / s); w = (y1 - y0) / n;
    for (i = 0; i < n; i++) {
      var b = y0 + i * w;
      d += "M" + x0 + " " + b + "L" + (x0 + dir * s * 0.8) + " " + (b + w / 2) + "L" + x0 + " " + (b + w) + "Z";
      d += "M" + x1 + " " + b + "L" + (x1 - dir * s * 0.8) + " " + (b + w / 2) + "L" + x1 + " " + (b + w) + "Z";
    }
    return '<path d="' + d + '" fill="' + color + '"/>';
  }
  function frame(inset, color, sw) {
    return '<rect x="' + inset + '" y="' + inset + '" width="' + (W - 2 * inset) + '" height="' + (H - 2 * inset) + '" fill="none" stroke="' + color + '" stroke-width="' + (sw || 2) + '"/>';
  }
  /* seeded jitter for a hand-drawn feel */
  function rng(seed) { return function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }; }

  /* ---- shared title block ---- */
  function titleBlock(o, t) {
    var cx = W / 2, y = o.titleY || 400;
    return '<g text-anchor="middle" fill="' + t.ink + '">' +
      '<text x="' + cx + '" y="' + (y - 78) + '" font-family="' + t.serif + '" font-style="italic" font-size="34">The</text>' +
      '<text x="' + cx + '" y="' + y + '" font-family="' + t.serif + '" font-weight="700" font-size="54" letter-spacing="-0.5">Dictionary</text>' +
      '<text x="' + cx + '" y="' + (y + 52) + '" font-family="' + t.serif + '" font-style="italic" font-size="32">of</text>' +
      '<text x="' + cx + '" y="' + (y + 124) + '" font-family="' + t.serif + '" font-weight="700" font-size="54" letter-spacing="-0.5">Photography</text>' +
      '<path d="M' + (cx - 80) + " " + (y + 166) + "h160" + '" stroke="' + t.accent + '" stroke-width="2"/>' +
      '<text x="' + cx + '" y="' + (y + 216) + '" font-family="' + t.sans + '" font-weight="600" font-size="22" letter-spacing="6">BRIAN OTIENO</text>' +
      "</g>";
  }
  function pubMark(t, y) {
    return '<text x="' + W / 2 + '" y="' + y + '" text-anchor="middle" fill="' + t.ink + '" opacity="0.8" font-family="' + t.sans + '" font-weight="600" font-size="15" letter-spacing="5">STORITELLAH</text>';
  }
  var T = { serif: "Libre Baskerville, Baskerville, Georgia, serif", sans: "IBM Plex Sans Condensed, Arial Narrow, sans-serif" };
  function th(o) { var r = {}; for (var k in T) r[k] = T[k]; for (k in o) r[k] = o[k]; return r; }

  /* ===================== A. Kitenge band ===================== */
  function kitenge() {
    var t = th({ bg: "#0c5263", band: "#083c49", ink: "#f2e7c9", accent: "#e3a63a" });
    var mid = 66, out = "";
    out += '<rect width="' + W + '" height="' + H + '" fill="' + t.bg + '"/>';
    out += '<path fill-rule="evenodd" fill="' + t.band + '" d="M24 24H676V976H24Z M108 108H592V892H108Z"/>';
    out += sawtooth(24, 22, t.accent, true) + sawtooth(108, 22, t.accent, false);
    out += frame(24, t.ink, 2) + frame(108, t.ink, 2) + frame(126, t.ink, 1);
    perimeter(mid, 76).forEach(function (p, i) {
      if (isCorner(p, mid)) {
        out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="' + t.accent + '"/>' + icon("aperture", p[0], p[1], 30, t.band, 1.8);
        return;
      }
      out += '<path d="M' + p[0] + " " + (p[1] - 26) + "L" + (p[0] + 26) + " " + p[1] + "L" + p[0] + " " + (p[1] + 26) + "L" + (p[0] - 26) + " " + p[1] + 'Z" fill="none" stroke="' + t.ink + '" stroke-width="1.4"/>';
      out += icon(ORDER[i % ORDER.length], p[0], p[1], 24, t.ink, 1.6);
    });
    out += titleBlock({ titleY: 470 }, t) + pubMark(t, 846);
    out += icon("aperture", W / 2, 250, 64, t.ink, 1.3);
    return out;
  }

  /* ===================== B. Beadwork rows ===================== */
  function beadwork() {
    var t = th({ bg: "#1e1c1a", ink: "#f4efe4", accent: "#d9a23a" });
    var cols = ["#c8412f", "#f4efe4", "#d9a23a", "#2a8c8c", "#f4efe4"], out = "";
    out += '<rect width="' + W + '" height="' + H + '" fill="' + t.bg + '"/>';
    // bead rows: three concentric rows of dots
    [34, 50, 66].forEach(function (inset, row) {
      perimeter(inset, 14).forEach(function (p, i) {
        var c = cols[(Math.floor(i / 3) + row) % cols.length];
        out += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5.2" fill="' + c + '"/>';
      });
    });
    // medallions with doodles
    perimeter(118, 118).forEach(function (p, i) {
      var c = i % 2 ? "#c8412f" : "#2a8c8c";
      out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="27" fill="' + c + '"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="31" fill="none" stroke="' + t.accent + '" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>';
      out += icon(ORDER[(i + 2) % ORDER.length], p[0], p[1], 30, t.ink, 1.7);
    });
    out += frame(84, t.accent, 1.5) + frame(156, t.accent, 1.5);
    out += titleBlock({ titleY: 470 }, t) + pubMark(t, 822);
    out += icon("camera", W / 2, 258, 70, t.accent, 1.2);
    return out;
  }

  /* ===================== C. Mudcloth marks ===================== */
  function mudcloth(back) {
    var t = th({ bg: "#2a2019", ink: "#ece2cf", accent: "#ece2cf" });
    var r = rng(7), out = "", i;
    out += '<rect width="' + W + '" height="' + H + '" fill="' + t.bg + '"/>';
    function jline(x1, y1, x2, y2) {
      var mx = (x1 + x2) / 2 + (r() - 0.5) * 3, my = (y1 + y2) / 2 + (r() - 0.5) * 3;
      return "M" + x1.toFixed(1) + " " + y1.toFixed(1) + "Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1);
    }
    var d = "";
    // hand-drawn double borders
    [30, 38, 140, 148].forEach(function (k) {
      d += jline(k, k, W - k, k) + jline(W - k, k, W - k, H - k) + jline(W - k, H - k, k, H - k) + jline(k, H - k, k, k);
    });
    // dashes and crosses between rows
    perimeter(52, 18).forEach(function (p) { d += p[2] === "h" ? jline(p[0] - 5, p[1], p[0] + 5, p[1]) : jline(p[0], p[1] - 5, p[0], p[1] + 5); });
    perimeter(126, 24).forEach(function (p) { d += jline(p[0] - 4, p[1] - 4, p[0] + 4, p[1] + 4) + jline(p[0] - 4, p[1] + 4, p[0] + 4, p[1] - 4); });
    out += '<path d="' + d + '" fill="none" stroke="' + t.ink + '" stroke-width="2.2" stroke-linecap="round"/>';
    // dots row
    perimeter(64, 12).forEach(function (p) { out += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2" fill="' + t.ink + '"/>'; });
    // doodles in the wide band
    perimeter(95, 92).forEach(function (p, k) { out += icon(ORDER[(k + 4) % ORDER.length], p[0] + (r() - 0.5) * 4, p[1] + (r() - 0.5) * 4, 34, t.ink, 1.7); });
    var ty = Math.round(H * 0.48);
    if (back) return out + pubMark(t, H - 180) + icon("aperture", W / 2, 215, 52, t.ink, 1.3);
    out += titleBlock({ titleY: ty }, t) + pubMark(t, H - 180);
    out += icon("tlr", W / 2, ty - 205, 84, t.ink, 1.2);
    return out;
  }

  /* ===================== D. Ochre totem panels ===================== */
  function totem() {
    var t = th({ bg: "#8a3b1e", ink: "#f3e3c3", accent: "#1f1712" });
    var out = "", i, y;
    out += '<rect width="' + W + '" height="' + H + '" fill="' + t.bg + '"/>';
    // side totems
    [[28, 112], [W - 112, W - 28]].forEach(function (side) {
      var x0 = side[0], x1 = side[1], cx = (x0 + x1) / 2;
      out += '<rect x="' + x0 + '" y="28" width="' + (x1 - x0) + '" height="' + (H - 56) + '" fill="' + t.accent + '"/>';
      for (i = 0, y = 48; y < H - 100; i++, y += 106) {
        out += '<rect x="' + (x0 + 10) + '" y="' + y + '" width="' + (x1 - x0 - 20) + '" height="72" fill="none" stroke="' + t.ink + '" stroke-width="1.6"/>';
        out += icon(ORDER[(i + (x0 > 300 ? 3 : 0)) % ORDER.length], cx, y + 36, 40, t.ink, 1.6);
        out += '<path d="M' + (x0 + 12) + " " + (y + 82) + "l" + ((x1 - x0 - 24) / 4) + " 14l" + ((x1 - x0 - 24) / 4) + " -14l" + ((x1 - x0 - 24) / 4) + " 14l" + ((x1 - x0 - 24) / 4) + ' -14" fill="none" stroke="' + t.ink + '" stroke-width="1.6"/>';
      }
    });
    // top and bottom interlocking triangles
    [[28, 1], [H - 28, -1]].forEach(function (row) {
      var d = "", yy = row[0], dir = row[1];
      for (var x = 124; x < W - 124; x += 28) d += "M" + x + " " + yy + "l14 " + (dir * 26) + "l14 " + (-dir * 26) + "Z";
      out += '<path d="' + d + '" fill="' + t.ink + '"/>';
      out += '<path d="M124 ' + (yy + dir * 34) + "H" + (W - 124) + '" stroke="' + t.ink + '" stroke-width="2"/>';
    });
    out += titleBlock({ titleY: 480 }, t) + pubMark(t, 840);
    out += icon("lens", W / 2, 268, 70, t.ink, 1.3);
    return out;
  }


  /* =====================================================================
     Gilt-on-cloth family: Victorian publisher's bindings with a gilt border,
     beaded rules, a cream medallion with line art, and spaced Roman capitals.
     ===================================================================== */
  var ROMAN = "Cinzel, 'Libre Baskerville', Georgia, serif";
  function giltDefs(id, cloth, weave) {
    return '<defs>' +
      '<linearGradient id="gilt-' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#f3dc95"/><stop offset="0.35" stop-color="#c99a3b"/><stop offset="0.6" stop-color="#ecd287"/><stop offset="1" stop-color="#a97a26"/></linearGradient>' +
      '<pattern id="weave-' + id + '" width="6" height="6" patternUnits="userSpaceOnUse">' +
      '<rect width="6" height="6" fill="' + cloth + '"/><path d="M0 6L6 0M-1 1L1 -1M5 7L7 5" stroke="' + weave + '" stroke-width="0.7" opacity="0.5"/></pattern>' +
      '<radialGradient id="glow-' + id + '" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="#fff" stop-opacity="0.07"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></radialGradient>' +
      "</defs>";
  }
  function clothBg(id) {
    return '<rect width="' + W + '" height="' + H + '" fill="url(#weave-' + id + ')"/><rect width="' + W + '" height="' + H + '" fill="url(#glow-' + id + ')"/>';
  }
  function beadedFrame(inset, g) {
    var w = W - 2 * inset, h = H - 2 * inset;
    return '<rect x="' + inset + '" y="' + inset + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + g + '" stroke-width="2.2"/>' +
      '<rect x="' + (inset + 9) + '" y="' + (inset + 9) + '" width="' + (w - 18) + '" height="' + (h - 18) + '" fill="none" stroke="' + g + '" stroke-width="4" stroke-dasharray="12 4 3 4"/>' +
      '<rect x="' + (inset + 18) + '" y="' + (inset + 18) + '" width="' + (w - 36) + '" height="' + (h - 36) + '" fill="none" stroke="' + g + '" stroke-width="1.4"/>';
  }
  /* an "aperture palmette": a fan of petals rising from a small lens, pointing up */
  function palmette(x, y, rot, k, g) {
    var petals = [-58, -29, 0, 29, 58].map(function (a) {
      return '<ellipse cx="0" cy="-13" rx="3.4" ry="10.5" transform="rotate(' + a + ')"/>';
    }).join("");
    return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + rot + ") scale(" + k + ')" fill="none" stroke="' + g + '" stroke-width="1.5">' +
      petals + '<circle r="4.6"/><circle r="1.8" fill="' + g + '"/>' +
      '<path d="M-5 4q-9 3-12-4q-1-5 4-5M5 4q9 3 12-4q1-5-4-5"/></g>';
  }
  /* palmettes all round a band, joined by a gently waving gilt stem */
  function palmetteBorder(inset, step, g) {
    var x0 = inset, y0 = inset, x1 = W - inset, y1 = H - inset, out = "", stem = "";
    function side(ax, ay, bx, by, rot, outward) {
      var len = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(len / step)), ux = (bx - ax) / len, uy = (by - ay) / len;
      var nx = outward[0], ny = outward[1];
      for (var i = 1; i < n; i++) {
        var px = ax + ux * len * i / n, py = ay + uy * len * i / n;
        out += palmette(px - nx * 4, py - ny * 4, rot, 1.05, g);
        var qx = ax + ux * len * (i - 0.5) / n, qy = ay + uy * len * (i - 0.5) / n, sgn = i % 2 ? 1 : -1;
        stem += (i === 1 ? "M" + (ax + ux * len / n * 0.25) + " " + (ay + uy * len / n * 0.25) : "") +
          "Q" + (qx + nx * 10 * sgn).toFixed(1) + " " + (qy + ny * 10 * sgn).toFixed(1) + " " + (px - nx * 2).toFixed(1) + " " + (py - ny * 2).toFixed(1);
      }
    }
    side(x0, y0, x1, y0, 0, [0, -1]);
    side(x1, y0, x1, y1, 90, [1, 0]);
    side(x1, y1, x0, y1, 180, [0, 1]);
    side(x0, y1, x0, y0, 270, [-1, 0]);
    [[x0, y0, 315], [x1, y0, 45], [x1, y1, 135], [x0, y1, 225]].forEach(function (c) { out += palmette(c[0], c[1], c[2], 1.4, g); });
    return '<path d="' + stem + '" fill="none" stroke="' + g + '" stroke-width="1.3" opacity="0.85"/>' + out;
  }
  function medallion(cx, cy, r, g, paper, art, ink) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 12) + '" fill="none" stroke="' + g + '" stroke-width="7" stroke-dasharray="7 5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="none" stroke="' + g + '" stroke-width="1.5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + paper + '"/>' +
      '<g transform="translate(' + (cx - 100 * r / 100) + " " + (cy - 100 * r / 100) + ") scale(" + (r / 100) + ')" fill="none" stroke="' + ink + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + art.replace(/currentColor/g, ink) + "</g>";
  }
  function giltTitle(g, topY, botY, author) {
    return '<g text-anchor="middle" fill="' + g + '" font-family="' + ROMAN + '" font-weight="600">' +
      '<text x="' + W / 2 + '" y="' + topY + '" font-size="33" letter-spacing="3">THE DICTIONARY</text>' +
      '<text x="' + W / 2 + '" y="' + botY + '" font-size="33" letter-spacing="3">OF PHOTOGRAPHY</text>' +
      '<text x="' + W / 2 + '" y="' + (botY + 46) + '" font-size="18" letter-spacing="8">' + (author || "BRIAN OTIENO") + "</text></g>";
  }

  /* ---- medallion artworks (drawn in a 200 × 200 box) ---- */
  var ART = {
    /* a community of all ages gathered under a camera aperture */
    gathering: (function () {
      var s = '<circle cx="100" cy="64" r="30"/><path d="M100 50.5L88.3 43.8M111.7 57.3V43.8M111.7 70.8L123.4 64M100 77.5L111.7 84.2M88.3 70.8V84.2M88.3 57.3L76.6 64"/><path d="M100 50.5l11.7 6.8v13.5L100 77.5l-11.7-6.7V57.3z"/>';
      s += '<path d="M60 64h-14M154 64h-14M100 24v-10M71 35l-7-7M129 35l7-7" stroke-width="1.6"/>';
      [[44, 128, 7.5, 1], [70, 122, 8.5, 1], [100, 126, 6, 0.75], [130, 120, 8.5, 1], [156, 130, 7, 0.9]].forEach(function (f) {
        var x = f[0], y = f[1], r = f[2], k = f[3];
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><path d="M' + (x - 13 * k) + ' 172v-' + (22 * k).toFixed(1) + 'q0-' + (14 * k).toFixed(1) + " " + (13 * k).toFixed(1) + "-" + (14 * k).toFixed(1) + "t" + (13 * k).toFixed(1) + " " + (14 * k).toFixed(1) + "v" + (22 * k).toFixed(1) + '"/>';
      });
      s += '<path d="M57 150h0M83 150h4M113 150h4M143 150h0" stroke-width="2.6"/>';
      return s;
    })(),
    /* a classical profile whose eye is a camera lens */
    lensProfile: '<path d="M62 42C80 20 126 22 139 50C143 60 141 70 142 76C143 81 147 84 153 95C155 99 151 101 146 102C147 107 150 109 148 113C146 115 148 118 146 121C143 125 145 133 141 139C137 144 126 146 119 147L119 178"/>' +
      '<path d="M62 42C49 60 50 90 62 108C70 120 81 128 87 141L89 178"/>' +
      '<path d="M96 101C91 93 99 86 105 92C109 98 105 108 99 108"/>' +
      '<circle cx="128" cy="80" r="9.5"/><circle cx="128" cy="80" r="5.5"/><circle cx="128" cy="80" r="1.8" fill="currentColor"/>' +
      '<path d="M70 38q6-9 14-4M86 30q8-8 16-2M104 28q9-5 15 3M66 52q-4-9 5-12M60 70q-6-6 0-13M120 33q8 2 9 10"/>' +
      '<path d="M124 70l-6-4M140 72l5-5M128 68v-6"/>' +
      '<path id="arcH" d="M150 160A70 70 0 0 0 172 70" stroke="none"/><text font-family="' + ROMAN + '" font-size="10" letter-spacing="3" fill="currentColor" stroke="none"><textPath href="#arcH">HUMANITAS</textPath></text>',
    /* two faces in conversation, a lens between them (figure and ground) */
    dialogue: (function () {
      var face = '<path d="M139 30C143 44 141 58 142 66C143 71 147 74 153 85C155 89 151 91 146 92C147 97 150 99 148 103C146 105 148 108 146 111C143 115 145 123 141 129C137 134 126 136 119 137L119 176"/><path d="M139 30C120 18 96 20 82 36"/><path d="M119 176H82"/>';
      return '<g transform="translate(-64 4)">' + face + '</g><g transform="translate(264 4) scale(-1 1)">' + face + "</g>" +
        '<circle cx="100" cy="46" r="11"/><circle cx="100" cy="46" r="5.5"/><circle cx="100" cy="46" r="1.8" fill="currentColor" stroke="none"/>' +
        '';
    })(),
    /* two hands making a frame around a small scene */
    handsFrame: '<path d="M40 150V70h14v66h56"/><path d="M40 70c-4-8 2-14 8-10M54 70v-8c0-5 7-5 7 0v8M40 150c-8 2-14-4-10-10l10-6"/>' +
      '<path d="M54 136h52c6 0 6 7 0 7H54M54 143h48c6 0 6 7 0 7"/>' +
      '<path d="M160 50v80h-14V64H90"/><path d="M160 130c4 8-2 14-8 10M146 130v8c0 5-7 5-7 0v-8M160 50c8-2 14 4 10 10l-10 6"/>' +
      '<path d="M146 64H94c-6 0-6-7 0-7h52M146 57H98c-6 0-6-7 0-7"/>' +
      '<path d="M62 118q20-14 38-6t36-8" stroke-width="1.6"/><circle cx="118" cy="88" r="7"/>' +
      '<circle cx="84" cy="102" r="3.2" fill="currentColor" stroke="none"/><path d="M84 106v10M84 109l-4 4M84 109l4 4M84 116l-3 6M84 116l3 6" stroke-width="1.6"/>',
    /* three generations seen through a hexagonal aperture */
    family: '<path d="M100 28L162 64V136L100 172L38 136V64Z"/><path d="M100 28L128 44M162 64L148 92M162 136L128 156M100 172L72 156M38 136L52 108M38 64L72 44" stroke-width="1.4"/>' +
      '<circle cx="74" cy="82" r="10"/><path d="M58 140V112q0-14 16-14t16 14v28"/>' +
      '<circle cx="128" cy="78" r="11"/><path d="M110 140V108q0-15 18-15t18 15v32"/>' +
      '<circle cx="101" cy="108" r="7"/><path d="M90 140v-14q0-10 11-10t11 10v14"/>' +
      '<path d="M90 122l-6 4M112 122l6 4" stroke-width="1.6"/>',
    /* people holding hands in a ring around a lens */
    ring: (function () {
      var s = '<circle cx="100" cy="100" r="24"/><circle cx="100" cy="100" r="15"/><circle cx="100" cy="100" r="5" fill="currentColor" stroke="none"/>';
      for (var i = 0; i < 12; i++) {
        var a = i * 30 * Math.PI / 180, hx = 100 + Math.cos(a) * 74, hy = 100 + Math.sin(a) * 74, bx = 100 + Math.cos(a) * 54, by = 100 + Math.sin(a) * 54;
        var deg = i * 30 + 90;
        s += '<g transform="translate(' + bx.toFixed(1) + " " + by.toFixed(1) + ") rotate(" + deg + ')"><circle cx="0" cy="18" r="5.2"/><path d="M0 12V-4M0 -4l-5 10M0 -4l5 10M0 6l-11 -3M0 6l11 -3"/></g>';
      }
      return s;
    })()
  };

  /* ---- E. Gilt medallion (closest to the reference binding) ---- */
  function giltMedallion(back) {
    var id = "gm", g = "url(#gilt-gm)", out = giltDefs(id, "#1f3d6b", "#2d528a") + clothBg(id);
    out += palmetteBorder(50, 74, g) + beadedFrame(92, g);
    if (back) return out + medallion(W / 2, H * 0.18, 34, g, "#efe6cf", ART.lensProfile, "#1f3d6b");
    out += giltTitle(g, 232, H - 232, "BRIAN OTIENO");
    out += medallion(W / 2, H / 2 - 30, 108, g, "#efe6cf", ART.lensProfile, "#1f3d6b");
    return out;
  }
  /* ---- F. Lexicon frieze: the border is spelled out in terms from the book ---- */
  var WORDS = ["APERTURE", "BOKEH", "EXPOSURE", "DEPTH OF FIELD", "GOLDEN HOUR", "CHIAROSCURO", "RULE OF THIRDS", "NEGATIVE SPACE",
    "LEADING LINES", "CYANOTYPE", "DAGUERREOTYPE", "SILHOUETTE", "CONSENT", "DIGNITY", "LATENT IMAGE", "HALF-TONE", "FRAMING",
    "CATCHLIGHT", "SYMMETRY", "VISUAL STORYTELLING", "PHOTOVOICE", "RESILIENCE", "KODACHROME", "TINTYPE", "LIGHT"];
  function frieze(x, y, len, rot, start, g) {
    var str = "", i = start, cw = 10.8;
    while ((str.length + WORDS[i % WORDS.length].length + 3) * cw < len) { str += (str ? " · " : "") + WORDS[i % WORDS.length]; i++; }
    return { svg: '<text transform="translate(' + x + " " + y + ") rotate(" + rot + ')" text-anchor="middle" font-family="' + ROMAN + '" font-size="14.5" font-weight="600" fill="' + g + '" textLength="' + (len - 8) + '" lengthAdjust="spacing">' + str + "</text>", next: i };
  }
  function lexicon(back) {
    var id = "lx", g = "url(#gilt-lx)", out = giltDefs(id, "#5a1a22", "#74283a") + clothBg(id);
    var a = 44, b = 76, mid = (a + b) / 2 + 5, x0 = a, x1 = W - a, y0 = a, y1 = H - a, corner = 34;
    out += '<rect x="' + a + '" y="' + a + '" width="' + (W - 2 * a) + '" height="' + (H - 2 * a) + '" fill="none" stroke="' + g + '" stroke-width="2"/>';
    out += '<rect x="' + b + '" y="' + b + '" width="' + (W - 2 * b) + '" height="' + (H - 2 * b) + '" fill="none" stroke="' + g + '" stroke-width="2"/>';
    var t1 = frieze(W / 2, (a + b) / 2 + 5, W - 2 * a - 2 * corner, 0, 0, g);
    var t2 = frieze(W - (a + b) / 2 - 5, H / 2, H - 2 * a - 2 * corner, 90, t1.next, g);
    var t3 = frieze(W / 2, H - (a + b) / 2 - 5, W - 2 * a - 2 * corner, 180, t2.next, g);
    var t4 = frieze((a + b) / 2 + 5, H / 2, H - 2 * a - 2 * corner, 270, t3.next, g);
    out += t1.svg + t2.svg + t3.svg + t4.svg;
    [[a, a], [W - b, a], [W - b, H - b], [a, H - b]].forEach(function (c) {
      out += '<rect x="' + c[0] + '" y="' + c[1] + '" width="' + (b - a) + '" height="' + (b - a) + '" fill="#5a1a22" stroke="' + g + '" stroke-width="2"/>' + icon("aperture", c[0] + (b - a) / 2, c[1] + (b - a) / 2, 22, g, 1.6);
    });
    out += beadedFrame(98, g);
    if (back) return out + medallion(W / 2, H * 0.18, 34, g, "#f0e4cc", ART.dialogue, "#5a1a22");
    out += giltTitle(g, 236, H - 236, "BRIAN OTIENO");
    out += medallion(W / 2, H / 2 - 30, 106, g, "#f0e4cc", ART.dialogue, "#5a1a22");
    return out;
  }
  /* ---- G. Contact sheet: a border of film frames, each holding a person ---- */
  function contactSheet(back) {
    var id = "cs", g = "url(#gilt-cs)", out = giltDefs(id, "#1f3b2e", "#2e5442") + clothBg(id);
    var a = 40, b = 96, sprk = "";
    out += '<path fill-rule="evenodd" fill="' + g + '" opacity="0.18" d="M' + a + " " + a + "H" + (W - a) + "V" + (H - a) + "H" + a + "Z M" + b + " " + b + "H" + (W - b) + "V" + (H - b) + "H" + b + 'Z"/>';
    out += '<rect x="' + a + '" y="' + a + '" width="' + (W - 2 * a) + '" height="' + (H - 2 * a) + '" fill="none" stroke="' + g + '" stroke-width="2"/><rect x="' + b + '" y="' + b + '" width="' + (W - 2 * b) + '" height="' + (H - 2 * b) + '" fill="none" stroke="' + g + '" stroke-width="2"/>';
    // sprocket holes along both edges of the strip
    perimeter(a + 8, 18).forEach(function (p) { sprk += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 3) + '" width="6" height="6" rx="1.2"/>'; });
    perimeter(b - 8, 18).forEach(function (p) { sprk += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 3) + '" width="6" height="6" rx="1.2"/>'; });
    out += '<g fill="' + g + '">' + sprk + "</g>";
    var figs = [
      '<circle cx="0" cy="-7" r="4"/><path d="M-7 10v-6q0-6 7-6t7 6v6"/>',
      '<circle cx="-5" cy="-6" r="3.6"/><circle cx="5" cy="-3" r="2.8"/><path d="M-11 10v-6q0-6 6-6t6 6v6M1 10v-4q0-4 4-4t4 4v4"/>',
      '<circle cx="-2" cy="-7" r="3.6"/><path d="M-8 10v-6q0-6 6-6t6 6v6M6 -2l3 12"/>',
      '<circle cx="0" cy="-7" r="4"/><path d="M-7 10v-6q0-6 7-6t7 6v6M-9 -2h18"/>'
    ];
    perimeter((a + b) / 2, 62).forEach(function (p, i) {
      out += '<rect x="' + (p[0] - 18) + '" y="' + (p[1] - 14) + '" width="36" height="28" rx="2" fill="none" stroke="' + g + '" stroke-width="1.6"/>';
      out += '<g transform="translate(' + p[0] + " " + p[1] + ')" fill="none" stroke="' + g + '" stroke-width="1.5" stroke-linecap="round">' + figs[i % figs.length] + "</g>";
    });
    out += beadedFrame(110, g);
    if (back) return out + medallion(W / 2, H * 0.18, 34, g, "#efe8d6", ART.family, "#1f3b2e");
    out += giltTitle(g, 250, H - 248, "BRIAN OTIENO");
    out += medallion(W / 2, H / 2 - 30, 100, g, "#efe8d6", ART.family, "#1f3b2e");
    return out;
  }
  /* ---- H. Circle of light: people in a ring around the lens ---- */
  function circleOfLight(back) {
    var id = "cl", g = "url(#gilt-cl)", out = giltDefs(id, "#23222a", "#34323d") + clothBg(id), i;
    // radiating rays behind the medallion
    var cx = W / 2, cy = H / 2 - 30, rays = "";
    for (i = 0; i < 48; i++) { var an = i * 7.5 * Math.PI / 180; rays += "M" + (cx + Math.cos(an) * 140).toFixed(1) + " " + (cy + Math.sin(an) * 140).toFixed(1) + "L" + (cx + Math.cos(an) * (i % 2 ? 175 : 196)).toFixed(1) + " " + (cy + Math.sin(an) * (i % 2 ? 175 : 196)).toFixed(1); }
    out += beadedFrame(44, g);
    // meander-like border made of film perforations and small suns
    perimeter(92, 40).forEach(function (p, k) {
      out += k % 2 ? '<rect x="' + (p[0] - 7) + '" y="' + (p[1] - 5) + '" width="14" height="10" rx="2" fill="none" stroke="' + g + '" stroke-width="1.5"/>' : icon("sun", p[0], p[1], 20, g, 1.5);
    });
    out += '<rect x="110" y="110" width="' + (W - 220) + '" height="' + (H - 220) + '" fill="none" stroke="' + g + '" stroke-width="1.4"/>';
    if (back) return out + medallion(W / 2, H * 0.2, 34, g, "#ece6d8", ART.ring, "#23222a");
    out += '<path d="' + rays + '" stroke="' + g + '" stroke-width="2" stroke-linecap="round" opacity="0.8"/>';
    out += giltTitle(g, 210, H - 196, "BRIAN OTIENO");
    out += medallion(cx, cy, 116, g, "#ece6d8", ART.ring, "#23222a");
    return out;
  }


  /* ---- I. Community (in use): gilt on navy, a border and an orbit of photography and
     community icons, the title on one line ---- */
  var PHOTO_I = ["camera", "aperture", "film", "lens", "bulb", "tripod", "roll", "sun"];
  var PEOPLE_I = ["group", "heartHand", "house", "family", "seedling", "speech", "people", "drop", "book", "globe"];
  function mixedIcon(i) { return i % 2 ? PEOPLE_I[(i >> 1) % PEOPLE_I.length] : PHOTO_I[(i >> 1) % PHOTO_I.length]; }
  function sprig(x, y, g) {
    return '<path d="M' + x + " " + (y - 5) + "l2.2 5-2.2 5-2.2-5z M" + (x - 5) + " " + y + "l5 2.2 5-2.2-5-2.2z" + '" fill="' + g + '"/>';
  }
  /* a finely drawn lens: ridged focus ring, eight curved blades, dark opening (200 × 200 box) */
  function lensArt(ink, paper) {
    var o = '<circle cx="100" cy="100" r="93" stroke-width="2.6"/><circle cx="100" cy="100" r="84" stroke-width="1.1"/>', k, a;
    for (k = 0; k < 90; k++) { a = k * 4 * Math.PI / 180; o += '<path d="M' + (100 + Math.cos(a) * 85.5).toFixed(2) + " " + (100 + Math.sin(a) * 85.5).toFixed(2) + "L" + (100 + Math.cos(a) * 91.5).toFixed(2) + " " + (100 + Math.sin(a) * 91.5).toFixed(2) + '" stroke-width="1"/>'; }
    o += '<circle cx="100" cy="100" r="74" stroke-width="2.2"/>';
    var inner = [];
    for (k = 0; k < 8; k++) {
      var a0 = (k * 45 - 90) * Math.PI / 180, a1 = a0 + 67.5 * Math.PI / 180, ac = a0 + 24 * Math.PI / 180;
      var p0 = [100 + Math.cos(a0) * 74, 100 + Math.sin(a0) * 74], p1 = [100 + Math.cos(a1) * 25, 100 + Math.sin(a1) * 25], pc = [100 + Math.cos(ac) * 50, 100 + Math.sin(ac) * 50];
      o += '<path d="M' + p0[0].toFixed(2) + " " + p0[1].toFixed(2) + "Q" + pc[0].toFixed(2) + " " + pc[1].toFixed(2) + " " + p1[0].toFixed(2) + " " + p1[1].toFixed(2) + '" stroke-width="1.6"/>';
      inner.push(p1[0].toFixed(2) + " " + p1[1].toFixed(2));
    }
    o += '<path d="M' + inner.join("L") + 'Z" fill="' + ink + '" stroke-width="1.6"/>';
    o += '<path d="M89 92a13 13 0 0 1 10-8" stroke="' + paper + '" stroke-width="2.4"/><circle cx="108" cy="106" r="1.8" fill="' + paper + '" stroke="none"/>';
    return o;
  }
  function community(back) {
    var id = "cm", ink = "#1f3d6b", gl = "#e2c070", paper = "#efe6cf";
    var g = "url(#foil-cm)";
    var out = giltDefs(id, ink, "#2d528a") +
      '<defs><linearGradient id="foil-cm" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + W + '" y2="' + H + '">' +
      '<stop offset="0" stop-color="#f1d98f"/><stop offset="0.3" stop-color="#c79a3e"/><stop offset="0.52" stop-color="#f0d88e"/><stop offset="0.75" stop-color="#b98b33"/><stop offset="1" stop-color="#e9cd80"/></linearGradient>' +
      '<filter id="stamp-cm" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="1.1" stdDeviation="0.5" flood-color="#0a1830" flood-opacity="0.75"/></filter></defs>' +
      clothBg(id) + '<g filter="url(#stamp-cm)">';
    var a = 28, b = 112, mid = (a + b) / 2 + 2;
    out += '<rect x="' + a + '" y="' + a + '" width="' + (W - 2 * a) + '" height="' + (H - 2 * a) + '" fill="none" stroke="' + g + '" stroke-width="2.4"/>';
    out += '<rect x="' + (a + 7) + '" y="' + (a + 7) + '" width="' + (W - 2 * a - 14) + '" height="' + (H - 2 * a - 14) + '" fill="none" stroke="' + g + '" stroke-width="1"/>';
    // icon band: rings evenly spaced on every side, a small star between neighbours
    var pts = perimeter(mid, 66), k = 0;
    pts.forEach(function (p, i) {
      if (isCorner(p, mid)) {
        out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="27" fill="' + ink + '" stroke="' + g + '" stroke-width="2"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="22.5" fill="none" stroke="' + g + '" stroke-width="0.9"/>' + icon("aperture", p[0], p[1], 30, gl, 1.5);
      } else {
        out += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="20.5" fill="none" stroke="' + g + '" stroke-width="1.3"/>' + icon(mixedIcon(k++), p[0], p[1], 23, gl, 1.5);
      }
      var q = pts[(i + 1) % pts.length];
      out += sprig((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, gl);
    });
    out += beadedFrame(b, g);
    var cx = W / 2, cy = Math.round(H / 2);
    if (back) return out + "</g>" + medallion(cx, Math.round(H * 0.2), 36, g, paper, lensArt(ink, paper), ink);
    // vertical rhythm: title and name sit at equal distances above and below the centre
    var R = 166, top = b + 18, room = cy - R - 22 - top, ty = Math.round(top + room * 0.5 + 7), ay = Math.round(2 * cy - ty + 13);
    function rule(y) { return '<path d="M' + (cx - 118) + " " + y + "h96M" + (cx + 22) + " " + y + 'h96" stroke="' + gl + '" stroke-width="1.2"/>' + sprig(cx, y, gl); }
    // title banner: crosses the inner frame so the one-line title can be set larger
    var bx = 103, bw = W - 2 * bx, bh = 64, by = ty - 9 - bh / 2;
    out += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="' + ink + '"/>';
    out += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="' + g + '" stroke-width="2"/>';
    out += '<rect x="' + (bx + 6) + '" y="' + (by + 6) + '" width="' + (bw - 12) + '" height="' + (bh - 12) + '" fill="none" stroke="' + g + '" stroke-width="0.9"/>';
    out += sprig(bx, by + bh / 2, gl) + sprig(bx + bw, by + bh / 2, gl);
    out += '<text x="' + cx + '" y="' + ty + '" text-anchor="middle" fill="' + g + '" font-family="' + ROMAN + '" font-weight="600" font-size="24.5" textLength="' + (bw - 36) + '" lengthAdjust="spacing">THE DICTIONARY OF PHOTOGRAPHY</text>';
    // orbit: twelve icons evenly round the lens
    var n = 12, i2;
    for (i2 = 0; i2 < n; i2++) {
      var an = (i2 / n) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(an) * R, y = cy + Math.sin(an) * R;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="19.5" fill="' + ink + '" stroke="' + g + '" stroke-width="1.4"/>' + icon(mixedIcon(i2 + 5), x, y, 22, gl, 1.5);
    }
    out += rule(ay - 37);
    out += '<text x="' + cx + '" y="' + ay + '" text-anchor="middle" fill="' + g + '" font-family="' + ROMAN + '" font-weight="600" font-size="18" letter-spacing="9">BRIAN OTIENO</text>';
    out += "</g>";
    out += medallion(cx, cy, 104, g, paper, lensArt(ink, paper), ink);
    return out;
  }



  /* =====================================================================
     Documentary family: covers built from small "photographs" of everyday
     community life, drawn as simple duotone prints. Warm and literal.
     ===================================================================== */
  function person(x, y, k, c) {
    // a friendly figure: head and rounded shoulders, standing on y
    return '<circle cx="' + x + '" cy="' + (y - 21 * k) + '" r="' + (4.4 * k) + '" fill="' + c + '"/>' +
      '<path d="M' + (x - 6.5 * k) + " " + y + "v" + (-7 * k) + "q0 " + (-7.5 * k) + " " + (6.5 * k) + " " + (-7.5 * k) + "t" + (6.5 * k) + " " + (7.5 * k) + "v" + (7 * k) + 'z" fill="' + c + '"/>';
  }
  var SCENES = {
    family: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect y="56" width="100" height="19" fill="' + P.ground + '"/><circle cx="80" cy="18" r="8" fill="' + P.sun + '"/>' + person(34, 62, 1.25, P.ink) + person(52, 62, 1.15, P.ink2) + person(44, 64, 0.8, P.accent) + person(66, 62, 0.95, P.ink); },
    market: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect y="58" width="100" height="17" fill="' + P.ground + '"/>' + '<path d="M14 24h52l6 12H8z" fill="' + P.accent + '"/><path d="M22 24l-4 12M34 24l-2 12M46 24v12M58 24l2 12" stroke="' + P.sky + '" stroke-width="3"/><rect x="12" y="44" width="56" height="5" fill="' + P.ink2 + '"/><path d="M14 49v9M66 49v9" stroke="' + P.ink2 + '" stroke-width="2"/><circle cx="24" cy="41" r="3.5" fill="' + P.sun + '"/><circle cx="33" cy="41" r="3.5" fill="' + P.sun + '"/><circle cx="42" cy="41" r="3.5" fill="' + P.ground + '"/>' + person(82, 64, 1.15, P.ink) + person(56, 64, 0.95, P.ink); },
    school: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect x="10" y="10" width="50" height="32" fill="' + P.ink2 + '"/><path d="M16 20h26M16 27h36M16 34h18" stroke="' + P.sky + '" stroke-width="2"/><rect y="62" width="100" height="13" fill="' + P.ground + '"/>' + person(76, 64, 1.3, P.ink) + '<rect x="62" y="44" width="11" height="8" fill="' + P.sun + '"/>' + person(40, 66, 0.85, P.accent) + person(26, 66, 0.85, P.ink); },
    farm: function (P) { var r = ""; for (var i = 0; i < 7; i++) r += '<path d="M' + (-20 + i * 18) + ' 75L' + (30 + i * 9) + ' 46" stroke="' + P.ink2 + '" stroke-width="1.6" opacity="0.6"/>'; return '<rect width="100" height="75" fill="' + P.sky + '"/><path d="M0 46h100v29H0z" fill="' + P.ground + '"/>' + r + '<circle cx="22" cy="18" r="8" fill="' + P.sun + '"/>' + person(66, 62, 1.2, P.ink) + '<path d="M72 46l12 18M80 60h8" stroke="' + P.ink + '" stroke-width="2"/>'; },
    football: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect y="48" width="100" height="27" fill="' + P.ground + '"/><path d="M76 34v20M76 34h18v20" fill="none" stroke="' + P.sky2 + '" stroke-width="2.4"/>' + person(28, 64, 0.95, P.ink) + person(46, 66, 0.9, P.accent) + person(62, 62, 0.95, P.ink2) + '<circle cx="54" cy="66" r="3.2" fill="' + P.sky2 + '" stroke="' + P.ink + '" stroke-width="0.8"/>'; },
    boat: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect y="46" width="100" height="29" fill="' + P.water + '"/><path d="M6 58q6-3 12 0t12 0 12 0 12 0 12 0 12 0 12 0" fill="none" stroke="' + P.sky2 + '" stroke-width="1.4"/><path d="M28 48h46l-6 9H34z" fill="' + P.ink2 + '"/><path d="M50 48V18l18 26z" fill="' + P.sun + '"/>' + person(40, 48, 0.75, P.ink) + '<circle cx="20" cy="16" r="6" fill="' + P.sun + '"/>'; },
    city: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><path d="M0 52V30h14v-8h12v30h8V18h14v34h10V26h14v26h8V34h20v18z" fill="' + P.ink2 + '"/><path d="M40 24h3M40 30h3M40 36h3M68 32h3M68 38h3" stroke="' + P.sun + '" stroke-width="2"/><rect y="52" width="100" height="23" fill="' + P.ground + '"/>' + person(30, 68, 1.1, P.ink) + person(64, 70, 1.05, P.accent); },
    portrait: function (P) { return '<rect width="100" height="75" fill="' + P.sky2 + '"/><circle cx="50" cy="30" r="12" fill="' + P.ink + '"/><path d="M26 75v-12q0-18 24-18t24 18v12z" fill="' + P.ink + '"/><path d="M44 56h12" stroke="' + P.accent + '" stroke-width="3"/>'; },
    mother: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect y="58" width="100" height="17" fill="' + P.ground + '"/><path d="M68 58V30M58 34q10-10 20 0" fill="none" stroke="' + P.ink2 + '" stroke-width="2.6"/><circle cx="68" cy="26" r="9" fill="' + P.ground + '"/>' + person(36, 64, 1.3, P.ink) + person(50, 64, 0.75, P.accent) + '<path d="M42 50h5" stroke="' + P.ink + '" stroke-width="2"/>'; },
    harvest: function (P) { return '<rect width="100" height="75" fill="' + P.sky + '"/><rect y="50" width="100" height="25" fill="' + P.ground + '"/><path d="M10 50l4-14 4 14M22 50l4-18 4 18M84 50l4-16 4 16" fill="' + P.ink2 + '"/>' + person(46, 64, 1.2, P.ink) + '<ellipse cx="46" cy="31" rx="9" ry="4" fill="' + P.sun + '"/>' + person(66, 64, 1.0, P.accent); }
  };
  var SCENE_ORDER = ["family", "market", "school", "farm", "football", "boat", "city", "portrait", "mother", "harvest"];
  function print(kind, x, y, w, P, mat, frameC, rot) {
    var h = w * 0.75, m = mat || 0, k = w / 100;
    var t = "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (rot ? " rotate(" + rot + " " + (w / 2 + m) + " " + (h / 2 + m) + ")" : "");
    return '<g transform="' + t + '">' +
      (m ? '<rect x="1.5" y="2.5" width="' + (w + 2 * m) + '" height="' + (h + 2 * m + (mat > 10 ? m * 1.6 : 0)) + '" fill="#000" opacity="0.18"/>' +
        '<rect width="' + (w + 2 * m) + '" height="' + (h + 2 * m + (mat > 10 ? m * 1.6 : 0)) + '" fill="' + frameC + '"/>' : "") +
      '<clipPath id="cp"><rect width="100" height="75"/></clipPath>' +
      '<g transform="translate(' + m + " " + m + ") scale(" + k.toFixed(3) + ')" clip-path="url(#cp)">' + SCENES[kind](P) + "</g></g>";
  }
  function oneLineTitle(y, size, fill, font, weight, width) {
    return '<text x="' + W / 2 + '" y="' + y + '" text-anchor="middle" fill="' + fill + '" font-family="' + font + '" font-weight="' + weight + '" font-size="' + size + '" textLength="' + width + '" lengthAdjust="spacing">THE DICTIONARY OF PHOTOGRAPHY</text>';
  }
  function nameLine(y, size, fill, font, spacing) {
    return '<text x="' + W / 2 + '" y="' + y + '" text-anchor="middle" fill="' + fill + '" font-family="' + font + '" font-weight="600" font-size="' + size + '" letter-spacing="' + spacing + '">BRIAN OTIENO</text>';
  }
  var SANS = "'IBM Plex Sans Condensed', 'Arial Narrow', sans-serif", SERIF = "'Libre Baskerville', Georgia, serif";

  /* ---- J. Gallery wall: a grid of matted prints on linen ---- */
  function galleryWall(back) {
    var P = { sky: "#cfe0e3", sky2: "#eef3f1", ground: "#b8a27c", sun: "#e7b44a", water: "#6d9aa6", ink: "#23363a", ink2: "#47646a", accent: "#c4583a" };
    var out = '<rect width="' + W + '" height="' + H + '" fill="#ece4d4"/>' + '<rect x="30" y="30" width="' + (W - 60) + '" height="' + (H - 60) + '" fill="none" stroke="#23363a" stroke-width="2"/>';
    var gw = 3, cell = 162, gap = 22, mat = 10, total = gw * (cell + 2 * mat) + (gw - 1) * gap, x0 = (W - total) / 2;
    var rows = back ? 1 : 3, y0 = back ? 120 : Math.round(H / 2 - (rows * (cell * 0.75 + 2 * mat) + (rows - 1) * gap) / 2) + 10;
    for (var r = 0; r < rows; r++) for (var c = 0; c < gw; c++) {
      out += print(SCENE_ORDER[(r * 3 + c) % SCENE_ORDER.length], x0 + c * (cell + 2 * mat + gap), y0 + r * (cell * 0.75 + 2 * mat + gap), cell, P, mat, "#fbf8f1", 0);
    }
    if (back) return out;
    out += oneLineTitle(y0 - 60, 25, "#23363a", SERIF, 700, W - 140);
    out += '<path d="M' + (W / 2 - 60) + " " + (y0 - 38) + 'h120" stroke="#c4583a" stroke-width="3"/>';
    var yb = y0 + rows * (cell * 0.75 + 2 * mat) + (rows - 1) * gap;
    out += nameLine(yb + 70, 20, "#23363a", SANS, 8);
    return out;
  }
  /* ---- K. Film strips: two strips of community photographs ---- */
  function strip(y, n, P, start) {
    var fw = 112, gap = 12, total = n * fw + (n - 1) * gap, x0 = (W - total) / 2 - 10, h = fw * 0.75 + 30, out = "";
    out += '<rect x="0" y="' + y + '" width="' + W + '" height="' + h + '" fill="#141a1c"/>';
    for (var i = 0; i < 40; i++) { out += '<rect x="' + (6 + i * 18) + '" y="' + (y + 5) + '" width="9" height="6" rx="1.5" fill="#f2ead8"/><rect x="' + (6 + i * 18) + '" y="' + (y + h - 11) + '" width="9" height="6" rx="1.5" fill="#f2ead8"/>'; }
    for (i = 0; i < n; i++) out += print(SCENE_ORDER[(start + i) % SCENE_ORDER.length], x0 + i * (fw + gap) + 10, y + 15, fw, P, 0, "", 0);
    return out;
  }
  function filmStrips(back) {
    var P = { sky: "#d9e6e3", sky2: "#f4f1e8", ground: "#c9a86b", sun: "#f0b44c", water: "#5f8f99", ink: "#1d2b2e", ink2: "#3f5a5f", accent: "#d0603f" };
    var out = '<rect width="' + W + '" height="' + H + '" fill="#2f5d62"/>', sh = 112 * 0.75 + 30;
    out += strip(70, 5, P, 0) + strip(H - 70 - sh, 5, P, 5);
    if (back) return out;
    var cy = H / 2;
    out += oneLineTitle(cy - 6, 30, "#f6efdd", SANS, 700, W - 120);
    out += '<path d="M' + (W / 2 - 70) + " " + (cy + 22) + 'h140" stroke="#f0b44c" stroke-width="3"/>';
    out += nameLine(cy + 66, 20, "#f6efdd", SANS, 8);
    return out;
  }
  /* ---- L. Instant prints: three overlapping instant photographs ---- */
  function instantPrints(back) {
    var P = { sky: "#d6e5ea", sky2: "#f5f1e6", ground: "#bfa576", sun: "#eab04b", water: "#6a98a5", ink: "#2a2a2e", ink2: "#4e5d66", accent: "#c95b3c" };
    var out = '<rect width="' + W + '" height="' + H + '" fill="#e8d9bf"/>' + '<rect x="28" y="28" width="' + (W - 56) + '" height="' + (H - 56) + '" fill="none" stroke="#2a2a2e" stroke-width="1.6"/>';
    var cy = back ? 190 : H / 2, w = 196, m = 14;
    out += print("market", W / 2 - 266, cy - 125, w, P, m, "#fffdf8", -7);
    out += print("football", W / 2 + 40, cy - 112, w, P, m, "#fffdf8", 6);
    out += print("family", W / 2 - 112, cy - 92, w, P, m, "#fffdf8", -1);
    if (back) return out;
    out += oneLineTitle(cy - 205, 27, "#2a2a2e", ROMAN, 600, W - 130);
    out += '<path d="M' + (W / 2 - 50) + " " + (cy - 181) + 'h100" stroke="#c95b3c" stroke-width="3"/>';
    out += nameLine(cy + 215, 20, "#2a2a2e", SANS, 8);
    return out;
  }
  /* ---- M. Camera window: a big friendly camera whose lens shows a family ---- */
  function cameraWindow(back) {
    var P = { sky: "#d4e3ea", sky2: "#f1eee5", ground: "#c0a26d", sun: "#efb64e", water: "#5e8f9b", ink: "#1f3d6b", ink2: "#3c5f8c", accent: "#c45a3b" };
    var g = "#e2c070", out = '<rect width="' + W + '" height="' + H + '" fill="#1f3d6b"/>';
    out += '<rect x="30" y="30" width="' + (W - 60) + '" height="' + (H - 60) + '" fill="none" stroke="' + g + '" stroke-width="2"/><rect x="40" y="40" width="' + (W - 80) + '" height="' + (H - 80) + '" fill="none" stroke="' + g + '" stroke-width="1"/>';
    // simple rows of icons along top and bottom (straight, not circular)
    var row = ["camera", "people", "film", "house", "lens", "family", "tripod", "seedling", "roll", "group", "bulb"];
    row.forEach(function (n, i) { var x = 75 + i * ((W - 150) / (row.length - 1)); out += icon(n, x, 80, 26, g, 1.6) + icon(row[(i + 5) % row.length], x, H - 80, 26, g, 1.6); });
    out += '<path d="M60 112H' + (W - 60) + "M60 " + (H - 112) + "H" + (W - 60) + '" stroke="' + g + '" stroke-width="1.4"/>';
    if (back) return out;
    var cx = W / 2, cy = H / 2 + 10, bw = 400, bh = 260;
    out += '<rect x="' + (cx - bw / 2) + '" y="' + (cy - bh / 2) + '" width="' + bw + '" height="' + bh + '" rx="26" fill="none" stroke="' + g + '" stroke-width="4"/>';
    out += '<path d="M' + (cx - 70) + " " + (cy - bh / 2) + "l18-34h104l18 34" + '" fill="none" stroke="' + g + '" stroke-width="4" stroke-linejoin="round"/>';
    out += '<rect x="' + (cx + 120) + '" y="' + (cy - bh / 2 + 24) + '" width="44" height="26" rx="5" fill="none" stroke="' + g + '" stroke-width="3"/>';
    out += '<circle cx="' + cx + '" cy="' + (cy + 12) + '" r="104" fill="none" stroke="' + g + '" stroke-width="4"/>';
    out += '<clipPath id="lensclip"><circle cx="' + cx + '" cy="' + (cy + 12) + '" r="92"/></clipPath>';
    out += '<g clip-path="url(#lensclip)"><g transform="translate(' + (cx - 125) + " " + (cy + 12 - 94) + ') scale(2.5)">' + SCENES.family(P) + "</g></g>";
    out += oneLineTitle(205, 27, g, ROMAN, 600, W - 160);
    out += nameLine(H - 178, 20, g, ROMAN, 8);
    return out;
  }

  var OPTIONS = [
    { id: "kitenge", name: "Kitenge band", note: "Deep teal cloth with an ochre sawtooth band; camera, lens, film and flash doodles set in diamond medallions, aperture marks at the corners.", draw: kitenge },
    { id: "beadwork", name: "Beadwork", note: "Charcoal ground framed by three rows of bead-like dots in red, white, ochre and teal, with doodles in round medallions.", draw: beadwork },
    { id: "mudcloth", name: "Mudcloth marks", note: "Dark earth ground with hand-drawn off-white dashes, crosses and dots, and loose line doodles that feel made by hand.", draw: mudcloth },
    { id: "totem", name: "Ochre totems", note: "Burnt-ochre cover with carved-style side panels stacking photo doodles between chevrons, and triangle friezes top and bottom.", draw: totem },
    { id: "gilt-medallion", name: "Gilt medallion", fluid: true, family: "gilt", cloth: "#1f3d6b", paper: "#efe6cf", note: "Closest to your reference: navy cloth, a gilt border of aperture palmettes on a waving stem, beaded rules, and a cream medallion with a classical profile whose eye is a camera lens, lettered HUMANITAS.", draw: giltMedallion },
    { id: "lexicon", name: "Lexicon frieze", fluid: true, family: "gilt", cloth: "#5a1a22", paper: "#f0e4cc", note: "Oxblood cloth whose border is spelled out in gilt with terms from the book (aperture, bokeh, chiaroscuro, consent, dignity and more), aperture corner blocks, and a medallion of two faces in conversation with a lens between them.", draw: lexicon },
    { id: "contact-sheet", name: "Contact sheet", fluid: true, family: "gilt", cloth: "#1f3b2e", paper: "#efe8d6", note: "Bottle-green cloth with a gilt film-strip border, each frame holding a person, couple, elder or child, and a medallion of three generations seen through a hexagonal aperture.", draw: contactSheet },
    { id: "community", name: "Community", fluid: true, family: "gilt", note: "Navy cloth with a gilt border and an orbit of photography and community icons around a finely drawn lens; the title on one line.", draw: community },
    { id: "gallery-wall", name: "Gallery wall", fluid: true, note: "Linen-coloured cover hung with nine matted prints of everyday life: a family, a market, a classroom, a farm, children's football, a fishing boat, a city street, a portrait and a mother and child.", draw: galleryWall },
    { id: "film-strips", name: "Film strips", fluid: true, note: "Deep teal with two strips of film running across the top and bottom, ten frames of community life, and the title in clean capitals between them.", draw: filmStrips },
    { id: "instant-prints", name: "Instant prints", fluid: true, note: "Warm sand cover with three instant photographs dropped on the table: a market, a football match and a family.", draw: instantPrints },
    { id: "camera-window", name: "Camera window", fluid: true, note: "Navy and gold, with a big friendly camera whose lens shows a family outdoors, framed by straight rows of photography and community icons.", draw: cameraWindow },
    { id: "circle-of-light", name: "Circle of light", fluid: true, family: "gilt", cloth: "#23222a", paper: "#ece6d8", note: "Charcoal cloth with a border of suns and film perforations; gilt rays burst from a medallion of twelve people holding hands around a lens.", draw: circleOfLight }
  ];

  var serial = 0;
  /* give every id inside one drawing a unique suffix, so several covers can share a page */
  function uniq(svg) {
    var n = ++serial;
    return svg.replace(/id="([^"]+)"/g, 'id="$1-' + n + '"').replace(/url\(#([^)]+)\)/g, "url(#$1-" + n + ")").replace(/href="#([^"]+)"/g, 'href="#$1-' + n + '"');
  }
  function render(id, label, back, aspect) {
    var o = OPTIONS.filter(function (x) { return x.id === id; })[0] || OPTIONS[0];
    H = Math.round(W / (aspect && (o.id === "mudcloth" || o.fluid) ? aspect : 0.7));
    return '<svg class="cover-art" viewBox="0 0 ' + W + " " + H + '" xmlns="http://www.w3.org/2000/svg" ' +
      (back ? 'aria-hidden="true"' : 'role="img" aria-label="' + (label || "Cover: The Dictionary of Photography by Brian Otieno") + '"') +
      ' preserveAspectRatio="xMidYMid meet">' + uniq(o.draw(back)) + "</svg>";
  }
  return { OPTIONS: OPTIONS, render: render, icon: icon, ICONS: ICONS };
})();
