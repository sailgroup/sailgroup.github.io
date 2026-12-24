/*! SAIL, Spectroscopy and AI Lab (sail.kookmin.ac.kr). Designed and built by Chanjoong Kim (김찬중, github.com/chanjoongx), https://chanjoongx.com, cj@chanjoongx.com */
// The Map view of the Publications list (D79): each topic is a line, each paper a station on
// the lines of its topics, newest at the top. The List / Map switch beside the page's title
// turns it on (?view=map in the address). Nothing is written for it by hand: it lays out the
// papers the list already holds, so a paper or a topic added in _data is on the map by
// itself, and the search, the topic buttons and every link work as they do in the list.
//
// Each time the papers shown or the page's width change:
//   1. place()   puts the papers down the page and gives each station its height: two
//                columns with the map between them, or, on a narrower page, one column with
//                the map at its left (the titles keep their size on a phone);
//   2. order()   finds the left-to-right order of the lines at every paper, with the fewest
//                crossings there can be;
//   3. columns() finds where each line runs, with the least sideways movement;
//   4. draw()    turns that into an SVG whose lines bend at 45 degrees.
// The SVG is hidden from screen readers: the papers keep their titles, venues and topics as
// text, in the same order.
// The idea of papers on a metro map comes from sungsoo-ahn.github.io, whose figure credits
// Kirill Neklyudov; the layout, the drawing and the code here are the lab's own.
(function () {
  "use strict";
  document.documentElement.classList.remove("to-map"); // pubs-first.js: nothing is drawn before this script ends
  var pubs = document.querySelector(".pubs");
  var main = document.querySelector(".pubs__main");
  var view = document.querySelector(".pubs-view");
  if (!pubs || !main || !view || !window.ResizeObserver) return;

  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var buttons = all("[data-view]", view);
  var groups = all(".year-group", main);
  // The topics, in the order of themes.yml. The class gives a line and its stations the
  // topic's colour (themes.css), as it does the topic's name on a paper.
  var topics = all('.pub-filter:not([data-theme=""])').map(function (b) {
    return { name: b.getAttribute("data-theme"), button: b, tint: " tag--" + b.getAttribute("data-theme-slug") };
  });
  var papers = all(".pub", main).map(function (el) {
    var names = (el.getAttribute("data-themes") || "").split("|");
    return {
      el: el,
      group: el.closest(".year-group"),
      title: el.querySelector(".pub__title"),
      link: el.querySelector(".pub__link"),
      topics: topics.map(function (_, i) { return i; }).filter(function (i) { return names.indexOf(topics[i].name) !== -1; })
    };
  });
  if (!papers.length) return;
  var on = false;
  var svg = null;
  var drawn = ""; // the sizes the map was drawn for

  // Sizes in px at the default font size; everything is scaled with it when drawn (the
  // site's type grows on large monitors, D58). lane: how far apart two lines like to run;
  // apart: the least they may; tie: how far apart they run where they share a station; r: a
  // station's radius; w: a line's width. Every distance is a multiple of half a tie, so a
  // line that leaves a station's side for the next lane takes a clear step, never a slight one.
  var LARGE = { lane: 32, apart: 16, tie: 8, r: 7, w: 4 };
  var SMALL = { lane: 15, apart: 12, tie: 6, r: 5, w: 3 };

  // --- 1. The papers --------------------------------------------------------------------
  // Sets each shown paper's `y`, the height of its station: the middle of its title's first
  // line. Everything is read before anything is written, so the browser lays the page out
  // once.
  function place(shown, wide, rem) {
    var line = parseFloat(getComputedStyle(shown[0].title).lineHeight) / 2;
    var origin = main.getBoundingClientRect().top;
    if (!wide) {
      shown.forEach(function (p) {
        p.side = 1;
        p.y = p.title.getBoundingClientRect().top - origin + line;
      });
      return;
    }
    var pad = shown[0].title.offsetTop + line, gap = 0.875 * rem;
    var sizes = shown.map(function (p) { return p.el.offsetHeight; });
    var years = groups.filter(function (g) { return !g.classList.contains("is-hidden"); });
    var boxes = years.map(function (g) { return g.getBoundingClientRect(); });
    var labels = years.map(function (g) { return g.firstElementChild.offsetHeight; });
    var top = boxes[0].top - origin;
    years.forEach(function (g, k) {
      if (k) top += boxes[k].top - boxes[k - 1].bottom; // the space between two years
      // The next paper goes to the side with room higher up, the left one first, and at
      // least 3rem below the last, so the stations read one by one.
      var end = [labels[k] + gap, labels[k] + gap], next = 0;
      shown.forEach(function (p, i) {
        if (p.group !== g) return;
        p.side = end[1] < end[0] ? 1 : 0;
        var y = Math.max(end[p.side], next);
        next = y + 3 * rem;
        end[p.side] = y + sizes[i] + gap;
        p.y = top + y + pad;
        p.el.style.top = y + "px";
        p.el.classList.toggle("is-left", !p.side);
      });
      var tall = Math.max(end[0], end[1]);
      g.style.height = tall + "px";
      top += tall;
    });
  }

  function unplace() {
    groups.forEach(function (g) { g.style.height = ""; });
    papers.forEach(function (p) { p.el.style.top = ""; p.el.classList.remove("is-left", "is-at"); });
    trace(-1);
  }

  // --- 2. The order of the lines ----------------------------------------------------------
  // rows[r] is the set of lines that stop at paper r; line t is drawn from paper first[t] to
  // paper last[t]. Returns, for each paper, the lines drawn there from left to right, those
  // that stop there side by side.
  //
  // It goes down the papers keeping the possible orders of the lines drawn so far, each with
  // the fewest crossings that lead to it. Between two papers the lines that go on may swap
  // places two at a time, each swap a crossing; a line that begins may begin anywhere; and
  // only the orders that keep the paper's own lines together stay. To be quick, an order
  // about four crossings (SPARE) worse than the best at its paper is dropped. Against a
  // search that drops nothing, the lab's list came out the same, and one random list in
  // 1,300 had one crossing more.
  var SPARE = 40;
  var lastOrder = { rows: "", out: null };
  function order(rows, first, last) {
    var name = rows.join("|"), base = first.length;
    if (lastOrder.rows === name) return lastOrder.out; // the same papers at another width
    var most = Math.max.apply(null, rows.map(function (_, r) {
      return first.filter(function (f, t) { return f <= r && last[t] >= r; }).length;
    }));
    if (most > 8) return roughOrder(rows, first, last); // too many orders to go through
    // An order as one number, a digit for each line.
    function key(seq) { return seq.reduce(function (k, t) { return k * base + t; }, 1); }
    function together(seq, set) {
      var from = -1, to = -1, n = 0;
      seq.forEach(function (t, i) { if (set.indexOf(t) !== -1) { if (!n++) from = i; to = i; } });
      return !n || to - from === n - 1;
    }
    var states = [{ seq: [], cost: 0 }];
    rows.forEach(function (set, r) {
      var best = new Map(), queues = [];
      function better(k, cost) { var old = best.get(k); return !old || cost < old.cost; }
      function keep(k, seq, cost, from) {
        var state = { key: k, seq: seq, cost: cost, from: from };
        best.set(k, state);
        (queues[cost] || (queues[cost] = [])).push(state);
      }
      states.forEach(function (s) {
        var seq = s.seq.filter(function (t) { return last[t] >= r; }), k = key(seq);
        if (better(k, s.cost)) keep(k, seq, s.cost, s);
      });
      // The cheapest way to each order, the cheapest first (Dijkstra). A crossing beside a
      // station of one of its lines costs a little less than one between two passing lines.
      var near = r ? set.concat(rows[r - 1]) : set, limit = Infinity;
      states = [];
      for (var c = 0; c < queues.length && c <= limit; c++) {
        for (var q = queues[c] || [], h = 0; h < q.length; h++) {
          var s = q[h];
          if (best.get(s.key) !== s) continue;
          if (together(s.seq, set)) { states.push(s); limit = Math.min(limit, c + SPARE); }
          for (var j = s.seq.length - 2, digit = 1; j >= 0; j--, digit *= base) {
            var x = s.seq[j], y = s.seq[j + 1], k = s.key + (y - x) * (base - 1) * digit;
            var cost = c + (near.indexOf(x) !== -1 || near.indexOf(y) !== -1 ? 10 : 11);
            if (cost > limit || !better(k, cost)) continue;
            var swap = s.seq.slice();
            swap[j] = y;
            swap[j + 1] = x;
            keep(k, swap, cost, s.from);
          }
        }
      }
      set.forEach(function (t) {
        if (first[t] !== r) return;
        var more = [];
        states.forEach(function (s) {
          for (var j = 0; j <= s.seq.length; j++) {
            more.push({ seq: s.seq.slice(0, j).concat(t, s.seq.slice(j)), cost: s.cost, from: s.from });
          }
        });
        states = more;
      });
      states = states.filter(function (s) { return together(s.seq, set); });
    });
    var end = states.reduce(function (a, b) { return b.cost < a.cost ? b : a; }), out = [];
    for (; end.from; end = end.from) out.unshift(end.seq);
    lastOrder = { rows: name, out: out };
    return out;
  }

  // For more than 8 lines side by side: the order of themes.yml, with each paper's lines
  // brought together at the middle one of them.
  function roughOrder(rows, first, last) {
    return rows.map(function (set, r) {
      var mid = set[set.length >> 1];
      function passing(side) {
        return first.map(function (_, t) { return t; }).filter(function (t) {
          return first[t] <= r && last[t] >= r && set.indexOf(t) === -1 && (t < mid) === side;
        });
      }
      return passing(true).concat(set, passing(false));
    });
  }

  // --- 3. Where the lines run ---------------------------------------------------------------
  // points: {x, edge} (a station, or a line passing one); links: {a, b, cost(distance from a
  // to b)}, every cost convex. Then moving whole sets of points a step left or right, for as
  // long as that helps, ends at the best answer, and the best set to move is a minimum cut
  // (steepest descent for L-natural-convex functions, K. Murota, 2003).
  function columns(points, links, width, steps) {
    var n = points.length, S = n, T = n + 1, k = links.length;
    // The network, built once: an edge per link, then one from the source to each point and
    // one from each point to the sink; edge e runs back as e ^ 1. A move only fills it in.
    var count = 2 * (k + 2 * n), to = new Uint16Array(count), nxt = new Int32Array(count), cap = new Float64Array(count);
    var head = new Int32Array(n + 2).fill(-1), at = new Int32Array(n + 2), level = new Int32Array(n + 2), queue = new Uint16Array(n + 2);
    function edge(e, a, b) {
      to[e] = b; nxt[e] = head[a]; head[a] = e;
      to[e + 1] = a; nxt[e + 1] = head[b]; head[b] = e + 1;
    }
    links.forEach(function (l, i) { edge(2 * i, l.a, l.b); });
    points.forEach(function (_, i) { edge(2 * (k + i), S, i); edge(2 * (k + n + i), i, T); });
    var lone = new Float64Array(n);

    function reach() {
      level.fill(0);
      level[S] = 1;
      queue[0] = S;
      for (var h = 0, end = 1; h < end; h++) {
        for (var a = queue[h], e = head[a]; e !== -1; e = nxt[e]) {
          if (cap[e] > 1e-6 && !level[to[e]]) { level[to[e]] = level[a] + 1; queue[end++] = to[e]; }
        }
      }
      return level[T] > 0;
    }
    function push(a, most) {
      if (a === T) return most;
      var sent = 0;
      for (; at[a] !== -1; at[a] = nxt[at[a]]) {
        var e = at[a];
        if (cap[e] > 1e-6 && level[to[e]] === level[a] + 1) {
          var got = push(to[e], Math.min(most - sent, cap[e]));
          cap[e] -= got;
          cap[e ^ 1] += got;
          sent += got;
          if (most - sent < 1e-6) return sent;
        }
      }
      return sent;
    }
    // Moves the best set by `step`, if any set is worth moving.
    function move(step) {
      lone.fill(0);
      for (var i = 0; i < k; i++) {
        var l = links[i], d = points[l.b].x - points[l.a].x, stay = l.cost(d), a = l.cost(d - step) - stay;
        lone[l.a] += a;
        lone[l.b] -= a;
        cap[2 * i] = Math.max(0, a + l.cost(d + step) - stay);
        cap[2 * i + 1] = 0;
      }
      var gain = 0, flow = 0;
      for (i = 0; i < n; i++) {
        var x = points[i].x + step;
        if (x < points[i].edge || x > width - points[i].edge) lone[i] += 1e9;
        lone[i] += 0.2 * (Math.abs(x - width / 2) - Math.abs(x - step - width / 2)); // rather near the middle
        cap[2 * (k + i)] = Math.max(0, lone[i]);
        cap[2 * (k + n + i)] = Math.max(0, -lone[i]);
        cap[2 * (k + i) + 1] = cap[2 * (k + n + i) + 1] = 0;
        gain += Math.max(0, -lone[i]);
      }
      while (reach()) { at.set(head); flow += push(S, 1e12); }
      if (gain - flow < 1e-3) return false;
      for (i = 0; i < n; i++) if (!level[i]) points[i].x += step;
      return true;
    }
    steps.forEach(function (s) {
      while (move(s));
      while (move(-s) || move(s));
    });
  }

  // At each paper, from left to right: its station, and a point for each line passing by.
  // Points like to be a lane apart and must be clear of each other.
  function stations(rows, S) {
    var first = [], last = [], points = [], links = [], width = 0, unit = S.tie / 2;
    function snap(v) { return Math.ceil(v / unit) * unit; }
    // A line runs from the first shown paper on it to the last.
    rows.forEach(function (set, r) { set.forEach(function (t) { if (first[t] === undefined) first[t] = r; last[t] = r; }); });
    var at = order(rows, first, last).map(function (seq, r) {
      var row = [], here = {}, stop = { lines: [] };
      seq.forEach(function (t) {
        if (rows[r].indexOf(t) !== -1) {
          if (!stop.lines.length) row.push(stop);
          stop.lines.push(t);
          here[t] = stop;
        } else row.push(here[t] = { lines: [t], passing: true });
      });
      if (!stop.lines.length) row.push(stop); // a paper with no topic: a grey dot of its own
      row.forEach(function (p, k) {
        p.id = points.push(p) - 1;
        p.half = p.passing ? S.w / 2 : Math.max(0, p.lines.length - 1) * S.tie / 2 + S.r;
        p.edge = snap(p.half + 1);
        if (!k) { p.x = p.edge; return; }
        // From the outer line of one to the outer line of the other.
        var prev = row[k - 1], least = S.apart + (prev.lines.length + p.lines.length - 2) * unit, lane = Math.max(least, S.lane);
        p.x = prev.x + least;
        links.push({ a: prev.id, b: p.id, cost: function (d) { return d < least ? 1e6 * (least - d) : d < lane ? 3 * (lane - d) : 0; } });
      });
      width = Math.max(width, row[row.length - 1].x + row[row.length - 1].edge);
      here.stop = stop;
      return here;
    });
    // Where line t is at a point, from the point's middle.
    function off(p, t) { return p.passing ? 0 : (p.lines.indexOf(t) - (p.lines.length - 1) / 2) * S.tie; }
    return { at: at, first: first, last: last, points: points, links: links, width: width, off: off };
  }

  // Moves the stations and lines to where they turn least; ys are the stations' heights.
  function settle(plan, ys, width, S) {
    // Sideways movement costs, a little more away from a line's own stations (so lines turn
    // where they stop), and far more where the turn would be flatter than 45 degrees.
    var runs = [], at = plan.at, off = plan.off;
    plan.first.forEach(function (from, t) {
      for (var r = from + 1; r <= plan.last[t]; r++) {
        var a = at[r - 1][t], b = at[r][t];
        runs.push({ a: a, b: b, o: off(b, t) - off(a, t), w: a.passing && b.passing ? 3 : 2, room: ys[r] - ys[r - 1] - 2 * (S.r + 3) });
      }
    });
    var unit = S.tie / 2, links = plan.links.concat(runs.map(function (run) {
      return { a: run.a.id, b: run.b.id, cost: function (d) {
        d = Math.abs(d + run.o);
        return run.w * d + (d > run.room ? 20 * (d - run.room) : 0);
      } };
    }));
    columns(plan.points, links, width, [4 * unit, unit]);
    // Then again with small shifts made dear and large ones cheap, which turns many slight
    // bends into few clear ones (reweighted L1).
    for (var again = 0; again < 2; again++) {
      runs.forEach(function (run) { run.w = 2 + 40 / (1 + Math.abs(run.b.x - run.a.x + run.o)); });
      columns(plan.points, links, width, [unit]);
    }
  }

  // --- 4. The map ------------------------------------------------------------------------------
  function make(name, attrs, parent) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }

  function draw() {
    if (svg) svg.remove();
    svg = null;
    if (!on) return;
    var shown = papers.filter(function (p) { return !p.el.classList.contains("is-hidden"); });
    if (!shown.length) { pubs.classList.add("is-map"); return; }
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    var box = getComputedStyle(pubs), room = pubs.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight);
    var wide = room >= 56 * rem, S = room >= 40 * rem ? LARGE : SMALL;
    var u = Math.min(rem / 16, S === SMALL ? 1.25 : Infinity); // on a phone very large text gets the room

    // The lines to draw, numbered from 0.
    var lines = topics.map(function (_, i) { return i; }).filter(function (i) {
      return shown.some(function (p) { return p.topics.indexOf(i) !== -1; });
    });
    var plan = stations(shown.map(function (p) { return p.topics.map(function (i) { return lines.indexOf(i); }); }), S);
    var at = plan.at, first = plan.first, last = plan.last, off = plan.off;
    var width = Math.max(plan.width, wide ? 256 : S === LARGE ? 176 : 88);
    // Every size is read above, before this changes the page. The height is held until the
    // papers have their places, or the page is short for a moment and Firefox scrolls up.
    main.style.minHeight = main.offsetHeight + "px";
    pubs.classList.add("is-map");
    if (!wide && pubs.classList.contains("is-wide")) unplace();
    pubs.classList.toggle("is-wide", wide);
    pubs.classList.toggle("is-small", S === SMALL);
    pubs.style.setProperty("--map-w", width * u + "px");
    place(shown, wide, rem);
    main.style.minHeight = "";
    settle(plan, shown.map(function (p) { return p.y / u; }), width, S);

    // To the page: the drawing sits between the two columns, or at the left of the one.
    var left = wide ? (room - width * u) / 2 : 0;
    function X(p, t) { return left + (p.x + (t === undefined ? 0 : off(p, t))) * u; }
    function f(v) { return Math.round(v * 10) / 10; }

    svg = make("svg", { "class": "pubs-map", "aria-hidden": "true", width: f(room), height: f(shown[shown.length - 1].y + 2 * rem) });
    var layers = ["leaders", "lines", "stops"].map(function (name) { return make("g", { "class": "pubs-map__" + name }, svg); });

    lines.forEach(function (topic, t) {
      var d = "M" + f(X(at[first[t]][t], t)) + " " + f(shown[first[t]].y);
      for (var r = first[t] + 1; r <= last[t]; r++) d += bend(t, r);
      if (first[t] === last[t]) return;
      var g = make("g", { "class": "pubs-map__line" + topics[topic].tint, "data-topic": topic }, layers[1]);
      make("path", { "class": "pubs-map__case", d: d, "stroke-width": f((S.w + 4) * u) }, g);
      make("path", { "class": "pubs-map__track", d: d, "stroke-width": f(S.w * u) }, g);
      make("path", { "class": "pubs-map__hit", d: d, "stroke-width": f(14 * u) }, g);
    });

    // The part of line t from paper r - 1 to paper r: straight down, or down, across at 45
    // degrees and down, the corners rounded.
    function bend(t, r) {
      var a = at[r - 1][t], b = at[r][t], x0 = X(a, t), x1 = X(b, t), y0 = shown[r - 1].y, y1 = shown[r].y;
      var dx = x1 - x0, wideness = Math.abs(dx);
      if (wideness < 0.75) return "V" + f(y1);
      var room = y1 - y0 - 2 * (S.r + 3) * u, tall = Math.min(wideness, room), slack = (room - tall) / 2;
      // Lines that turn side by side turn one after the other, so they keep their distance.
      var o = off(a, t) || off(b, t), late = Math.max(-slack, Math.min(slack, -0.414 * o * u * (dx > 0 ? 1 : -1)));
      var top = (y0 + y1 - tall) / 2 + late, end = top + tall;
      var c = Math.min(7 * u, tall / 2), cy = c * 0.707, cx = cy * dx / tall;
      return "V" + f(top - c) + "Q" + f(x0) + " " + f(top) + " " + f(x0 + cx) + " " + f(top + cy) +
        "L" + f(x1 - cx) + " " + f(end - cy) + "Q" + f(x1) + " " + f(end) + " " + f(x1) + " " + f(end + c) + "V" + f(y1);
    }

    shown.forEach(function (p, r) {
      var stop = at[r].stop, x = X(stop), half = stop.half * u, R = S.r * u;
      p.leader = make("path", { d: "M" + f(x) + " " + f(p.y) + "H" + f(p.side ? left + width * u : left) }, layers[0]);
      var tint = stop.lines.length > 1 ? " pubs-map__stop--shared" : stop.lines.length ? topics[p.topics[0]].tint : "";
      p.stop = make("rect", { "class": "pubs-map__stop" + tint,
        x: f(x - half), y: f(p.y - R), width: f(2 * half), height: f(2 * R), rx: f(R) }, layers[2]);
      p.stop.addEventListener("click", function () { p.link.click(); });
      p.stop.addEventListener("pointerenter", function () { point(p, true); });
      p.stop.addEventListener("pointerleave", function () { point(p, false); });
    });
    main.appendChild(svg);
    trace(-1); // after a click on a topic every paper left is in full colour
    drawn = sizes();
  }

  // --- Pointing at things ------------------------------------------------------------------------
  // A paper under the pointer, or in focus, marks its station, and a station its paper.
  function point(p, is) {
    p.el.classList.toggle("is-at", is);
    if (svg && p.stop) [p.stop, p.leader].forEach(function (n) { n.classList.toggle("is-at", is); });
  }
  papers.forEach(function (p) {
    [["pointerenter", true], ["pointerleave", false], ["focusin", true], ["focusout", false]].forEach(function (e) {
      p.el.addEventListener(e[0], function () { if (on) point(p, e[1]); });
    });
  });

  // A topic under a mouse (its button, its name on a paper, or its line) stands out on the
  // map while the others fade.
  function trace(topic) {
    var off = topic === -1;
    all(".pubs-map__line", main).forEach(function (g) { g.classList.toggle("is-off", !off && g.getAttribute("data-topic") !== String(topic)); });
    papers.forEach(function (p) {
      var out = !off && p.topics.indexOf(topic) === -1;
      [p.el, p.stop, p.leader].forEach(function (n) { if (n) n.classList.toggle("is-off", out); });
    });
    topics.forEach(function (t, i) { t.button.classList.toggle("is-traced", i === topic); });
  }
  function topicAt(node) {
    if (!node || !node.closest) return -1;
    var line = node.closest(".pubs-map__line"), named = node.closest("[data-theme]");
    if (line) return +line.getAttribute("data-topic");
    return named ? topics.findIndex(function (t) { return t.name === named.getAttribute("data-theme"); }) : -1;
  }
  var traced = -1;
  pubs.addEventListener("pointerover", function (e) {
    if (!on || e.pointerType === "touch") return;
    var t = topicAt(e.target);
    if (t !== traced) trace(traced = t);
  });
  pubs.addEventListener("pointerleave", function () { if (traced !== -1) trace(traced = -1); });
  // A click on a line chooses its topic, as its button does.
  main.addEventListener("click", function (e) {
    var line = e.target.closest && e.target.closest(".pubs-map__line");
    if (line) topics[+line.getAttribute("data-topic")].button.click();
  });

  // --- The switch ----------------------------------------------------------------------------------
  function press(name) {
    on = name === "map";
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === name)); });
  }
  function show() {
    if (!on) { pubs.classList.remove("is-map", "is-wide", "is-small"); unplace(); }
    draw();
    pubs.dispatchEvent(new Event("pubs:view")); // the floating count follows (pubs.js)
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var name = b.getAttribute("data-view");
      if (on === (name === "map")) return;
      press(name); // at once, before the page is laid out again
      // The view goes in the address beside the topics and the search (pubs.js), so a
      // reload, a shared link or Back from a paper opens the same one.
      var url = new URL(location.href);
      if (name === "map") url.searchParams.set("view", "map"); else url.searchParams.delete("view");
      history.replaceState(history.state, "", url.pathname + url.search.replace(/%2C/g, ",") + url.hash);
      // One view fades into the other where the browser can do it and the reader allows it.
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (document.startViewTransition && !still) document.startViewTransition(show).ready.catch(function () {}); // skipped by the next click
      else show();
    });
  });

  // Drawn again when the search or the topics change the papers shown (pubs.js), and when the
  // width or a paper's height does (a resized window, larger text, a font that arrives late).
  function sizes() {
    return [main.clientWidth, main.offsetHeight].concat(papers.map(function (p) { return p.el.offsetHeight; })).join();
  }
  main.addEventListener("pubs:shown", draw);
  // The width is watched on the title's row and the heights on the papers, not on their box,
  // whose height the drawing itself sets: so it is drawn in the same frame, once.
  var watch = new ResizeObserver(function () { if (on && sizes() !== drawn) draw(); });
  [view.parentNode].concat(papers.map(function (p) { return p.el; })).forEach(function (el) { watch.observe(el); });

  view.hidden = false;
  if (new URLSearchParams(location.search).get("view") === "map") { press("map"); show(); }

  // On paper it is always the list, with every author and link.
  var printing = false;
  window.addEventListener("beforeprint", function () { if (on) { printing = true; on = false; show(); } });
  window.addEventListener("afterprint", function () { if (printing) { printing = false; on = true; show(); } });
})();
