/*! SAIL, Spectroscopy and AI Lab (sail.kookmin.ac.kr). Designed and built by Chanjoong Kim (김찬중, github.com/chanjoongx), https://chanjoongx.com, cj@chanjoongx.com */
// The parts of the glass that CSS cannot draw (D81). main.scss gives every browser the
// material and its light; this adds what bends:
//   1. the lens: the page bends at the edge of the header, its dropdown and the small marks,
//      as it does at the rounded edge of a sheet of glass (Chromium only: no other engine
//      applies an SVG filter to a backdrop);
//   2. the loupe: a magnifying glass over the figure on a paper's page (every browser, with a
//      mouse; its edge bends in Chromium);
//   3. the capsule that glides behind the menu's labels.
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  var opaque = window.matchMedia("(prefers-reduced-transparency: reduce), (forced-colors: active)");
  var svg;

  function node(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function defs() {
    if (!svg) {
      svg = node("svg", { width: 0, height: 0, "aria-hidden": "true", "class": "glass-defs" });
      document.body.appendChild(svg);
    }
    return svg;
  }

  // How far a ray that falls straight on the glass lands from where it would have, at each
  // depth from the edge (0) to the flat middle (1): the edge is a convex squircle `bezel` wide
  // and as high, on a sheet `thick` deep; Snell's law with the index of crown glass, 1.52.
  function profile(bezel, thick) {
    var N = 256, out = new Float32Array(N + 1), max = 0;
    for (var i = 0; i <= N; i++) {
      var t = Math.max(i / N, 0.004), u = 1 - t, y = Math.pow(1 - Math.pow(u, 4), 0.25);
      var slope = Math.pow(u, 3) / Math.pow(1 - Math.pow(u, 4), 0.75);
      var a = Math.atan(slope), b = Math.asin(Math.sin(a) / 1.52);
      out[i] = i === N ? 0 : Math.tan(a - b) * (y * bezel + thick);
      if (out[i] > max) max = out[i];
    }
    return { shift: out, max: max, n: N };
  }

  // The displacement map: red and green say how far and which way each pixel looks (always
  // inward), blue how much of the frosted middle covers it.
  // PAD pixels past the edge on every side repeat it, so the browser never blends the edge with
  // nothing (that drew a coloured line down the sides).
  var PAD = 3;
  function map(w, h, r, bezel, p, clear) {
    var c = document.createElement("canvas");
    c.width = w + 2 * PAD; c.height = h + 2 * PAD;
    // Kept off the graphics card: the picture is read straight back.
    var g = c.getContext("2d", { willReadFrequently: true }), im = g.createImageData(c.width, c.height), d = im.data;
    var cx = w / 2, cy = h / 2, bx = cx - r, by = cy - r;
    // Between the rounded ends a row is one colour (r is never less than the bezel): it is
    // worked out once, at column `from`, and filled in up to `to`.
    var whole = new Uint32Array(d.buffer), from = Math.ceil(cx - bx), to = Math.floor(cx + bx);
    for (var y = -PAD, o = 0; y < h + PAD; y++) {
      for (var x = -PAD; x < w + PAD; x++, o += 4) {
        var px = x + 0.5 - cx, py = y + 0.5 - cy, qx = Math.abs(px) - bx, qy = Math.abs(py) - by, nx = 0, ny = 0, dist;
        if (qx > 0 && qy > 0) { var l = Math.sqrt(qx * qx + qy * qy) || 1; dist = l - r; nx = qx / l; ny = qy / l; }
        else if (qx > qy) { dist = qx - r; nx = 1; }
        else { dist = qy - r; ny = 1; }
        var t = Math.max(0, Math.min(1, -dist / bezel)), m = p.shift[Math.round(t * p.n)] / p.max;
        d[o] = 127.5 - 127.5 * m * nx * (px < 0 ? -1 : 1);
        d[o + 1] = 127.5 - 127.5 * m * ny * (py < 0 ? -1 : 1);
        var k = Math.max(0, Math.min(1, (t - clear) / (1 - clear)));
        d[o + 2] = 255 * k * k * (3 - 2 * k);
        d[o + 3] = 255;
        if (x === from && to - from > 1) {
          var skip = to - from - 1;
          whole.fill(whole[o / 4], o / 4 + 1, o / 4 + 1 + skip);
          x += skip; o += 4 * skip;
        }
      }
    }
    g.putImageData(im, 0, 0);
    return c.toDataURL();
  }

  // The bent page; with a spread, red, green and blue apart: blue bends a little more than red,
  // as in a prism (the loupe only: on the bar it cannot be seen and costs three passes).
  function bend(f, from, max, spread) {
    if (!spread) {
      node("feDisplacementMap", { "in": from, in2: "map", scale: (2 * max).toFixed(2), xChannelSelector: "R", yChannelSelector: "G", result: "bent" }, f);
      return;
    }
    ["1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"].forEach(function (m, i) {
      node("feDisplacementMap", { "in": from, in2: "map", scale: (2 * max * (1 + (i - 1) * spread)).toFixed(2), xChannelSelector: "R", yChannelSelector: "G", result: "d" + i }, f);
      node("feColorMatrix", { "in": "d" + i, values: m, result: "c" + i }, f);
    });
    node("feBlend", { "in": "c0", in2: "c1", mode: "screen", result: "c01" }, f);
    node("feBlend", { "in": "c01", in2: "c2", mode: "screen", result: "bent" }, f);
  }
  function filter(id, w, h) {
    var old = document.getElementById(id), f = node("filter", { id: id, x: -PAD, y: -PAD, width: w + 2 * PAD, height: h + 2 * PAD, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" });
    if (old) old.replaceWith(f); else defs().appendChild(f);
    return f;
  }

  function image(f, w, h, href) {
    node("feImage", { href: href, x: -PAD, y: -PAD, width: w + 2 * PAD, height: h + 2 * PAD, preserveAspectRatio: "none", result: "map" }, f);
  }

  /* 1. The lens. */
  // o: bezel and thick in px; blur, tint (the grey laid over the middle) and rim (over the
  // edge); clear: how far in from the edge the page stays unfrosted; box: the drawn box, where
  // it is not the element's.
  function lens(el, id, o) {
    var last = "";
    function draw() {
      var b = o.box ? o.box(el) : [el.offsetWidth, el.offsetHeight], w = Math.round(b[0]), h = Math.round(b[1]);
      // Before the page has its size the box can come out empty or negative: the next resize draws it.
      if (!(w > 2 * o.bezel - 8 && h > 2 * o.bezel - 8) || last === w + "x" + h) return;
      last = w + "x" + h;
      var r = Math.min(o.radius || 1e4, w / 2, h / 2), p = profile(o.bezel, o.thick), f = filter(id, w, h);
      image(f, w, h, map(w, h, r, o.bezel, p, o.clear));
      node("feGaussianBlur", { "in": "SourceGraphic", stdDeviation: 0.35, result: "page" }, f);
      bend(f, "page", p.max, 0);
      node("feColorMatrix", { "in": "map", values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0", result: "middle" }, f);
      // The blur runs out of page at the edge and fades; an alpha of 1 gives its colour back.
      node("feGaussianBlur", { "in": "SourceGraphic", stdDeviation: o.blur, result: "b" }, f);
      node("feFuncA", { type: "linear", slope: 0, intercept: 1 }, node("feComponentTransfer", { "in": "b", result: "b1" }, f));
      node("feColorMatrix", { "in": "b1", type: "saturate", values: 1.8, result: "b2" }, f);
      node("feComposite", { "in": "b2", in2: "middle", operator: "in", result: "frost" }, f);
      node("feFlood", { "flood-color": o.grey || "#f3f3f3", "flood-opacity": o.tint, result: "t" }, f);
      node("feComposite", { "in": "t", in2: "middle", operator: "in", result: "tint" }, f);
      node("feFlood", { "flood-color": "#fff", "flood-opacity": o.rim, result: "rim" }, f);
      var m = node("feMerge", {}, f);
      ["bent", "rim", "frost", "tint"].forEach(function (n) { node("feMergeNode", { "in": n }, m); });
      el.style.setProperty("--lens", 'url("#' + id + '")');
      el.classList.add("has-lens");
    }
    draw();
    new ResizeObserver(draw).observe(el, { box: "border-box" });
  }

  // One lens at a time, each when the page has loaded and has nothing to do: until then the
  // piece has its CSS glass, and nothing here holds up the first screen.
  var jobs = [];
  function next() {
    if (jobs.length) window.requestIdleCallback(function () { jobs.shift()(); next(); }, { timeout: 1500 });
  }

  var brands = navigator.userAgentData && navigator.userAgentData.brands || [];
  var chromium = brands.some(function (b) { return b.brand === "Chromium"; });
  if (chromium && mouse.matches && !opaque.matches && window.ResizeObserver) {
    var header = document.querySelector(".site-header");
    if (header) jobs.push(function () {
      lens(header, "lens-header", {
        bezel: 16, thick: 9, blur: 9, tint: 0.62, rim: 0.3, clear: 0.1,
        box: function (e) {
          var s = getComputedStyle(e, "::before");
          return [e.offsetWidth - parseFloat(s.left) - parseFloat(s.right), e.offsetHeight - parseFloat(s.top) - parseFloat(s.bottom)];
        }
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".subnav"), function (e, i) {
      jobs.push(function () { lens(e, "lens-subnav-" + i, { radius: 16, bezel: 14, thick: 8, blur: 11, tint: 0.62, rim: 0.3, clear: 0.1 }); });
    });
    Array.prototype.forEach.call(document.querySelectorAll(".zoom-hint, .video__mark, .pubs-pill"), function (e, i) {
      jobs.push(function () { lens(e, "lens-mark-" + i, { bezel: 12, thick: 9, blur: 2, tint: 0.46, rim: 0.16, clear: 0.15 }); });
    });
    if (document.readyState === "complete") next(); else window.addEventListener("load", next);
  }

  /* 2. The loupe: on the paper pages only (D81), where one comes to study the figure. */
  var SIZE = 190, POWER = 2.1;
  Array.prototype.forEach.call(document.querySelectorAll(".paper__zoom"), function (a) {
    var img = a.querySelector("img"), box, pic, at = null, timer = 0, on = false, frame = 0, ready;
    if (!img) return;
    function make() {
      var file = new Image(); file.src = a.dataset.full || a.href; ready = file.decode();
      box = document.createElement("span"); box.className = "loupe"; box.setAttribute("aria-hidden", "true");
      var clip = document.createElement("span"); clip.className = "loupe__clip";
      var glass = document.createElement("span"); glass.className = "loupe__glass";
      // A background, not an <img>: the pages' rules for the figures' images would size it.
      pic = document.createElement("span"); pic.className = "loupe__img"; pic.style.backgroundImage = 'url("' + file.src + '")';
      glass.appendChild(pic); clip.appendChild(glass); box.appendChild(clip); a.appendChild(box);
      // Safari draws nothing at all through this filter, so there it is a plain magnifier.
      if (!chromium) return;
      if (!document.getElementById("lens-loupe")) {
        var p = profile(26, 16), f = filter("lens-loupe", SIZE, SIZE);
        image(f, SIZE, SIZE, map(SIZE, SIZE, SIZE / 2, 26, p, 0));
        bend(f, "SourceGraphic", p.max, 0.04);
      }
      box.style.setProperty("--lens", 'url("#lens-loupe")');
    }
    function place() {
      frame = 0;
      if (!at) return;
      var r = img.getBoundingClientRect(), x = at[0] - r.left, y = at[1] - r.top;
      box.style.translate = (at[0] - SIZE / 2) + "px " + (at[1] - SIZE / 2) + "px";
      pic.style.width = r.width * POWER + "px"; pic.style.height = r.height * POWER + "px";
      pic.style.translate = (SIZE / 2 - x * POWER) + "px " + (SIZE / 2 - y * POWER) + "px";
    }
    function hide() { clearTimeout(timer); timer = 0; at = null; if (on) { on = false; a.classList.remove("is-loupe"); } }
    var seen = [-1, -1];
    a.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      // A page scrolling under a still mouse is not a move.
      if (e.screenX === seen[0] && e.screenY === seen[1]) return;
      seen = [e.screenX, e.screenY]; at = [e.clientX, e.clientY];
      if (on) { if (!frame) frame = requestAnimationFrame(place); return; }
      if (!timer) timer = setTimeout(function () {
        timer = 0;
        if (!at) return;
        if (!box) make();
        ready.then(function () { if (at) { place(); on = true; a.classList.add("is-loupe"); } }, function () {});
      }, 160);
    });
    a.addEventListener("pointerleave", hide);
    a.addEventListener("click", hide);
    window.addEventListener("scroll", hide, { passive: true });
  });

  /* 3. The capsule behind the menu's labels. */
  var list = document.querySelector(".nav-list");
  if (list && mouse.matches) {
    var glide = function (e) {
      var item = e.target.closest(".nav-item");
      if (!item || e.pointerType !== "mouse") return;
      // The page one is on has its orange line already.
      if (item.classList.contains("is-current")) { list.classList.remove("is-gliding"); return; }
      var l = list.getBoundingClientRect(), r = item.getBoundingClientRect();
      if (!list.classList.contains("is-gliding")) { list.classList.add("is-placing"); }
      list.style.setProperty("--gx", (r.left - l.left) + "px");
      list.style.setProperty("--gy", (r.top - l.top) + "px");
      list.style.setProperty("--gw", r.width + "px");
      list.style.setProperty("--gh", r.height + "px");
      if (list.classList.contains("is-placing")) { list.offsetWidth; list.classList.remove("is-placing"); }
      list.classList.add("is-gliding");
    };
    list.addEventListener("pointerover", glide);
    list.addEventListener("pointerleave", function () { list.classList.remove("is-gliding"); });
  }
})();
