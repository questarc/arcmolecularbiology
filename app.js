"use strict";
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ---------- Genetic code ----------
  var BASES = "TCAG";
  var AAS = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
  var NAMES = { A: "Alanine", R: "Arginine", N: "Asparagine", D: "Aspartate", C: "Cysteine", E: "Glutamate", Q: "Glutamine", G: "Glycine", H: "Histidine", I: "Isoleucine", L: "Leucine", K: "Lysine", M: "Methionine (start)", F: "Phenylalanine", P: "Proline", S: "Serine", T: "Threonine", W: "Tryptophan", Y: "Tyrosine", V: "Valine", "*": "STOP" };
  var GROUPS = {
    nonpolar: { c: "#f6ad55", l: "Nonpolar", m: "AVLIMFWPG" },
    polar: { c: "#4fd1c5", l: "Polar", m: "STCYNQ" },
    pos: { c: "#63b3ed", l: "Positive", m: "KRH" },
    neg: { c: "#fc8181", l: "Negative", m: "DE" },
    stop: { c: "#e2e8f0", l: "Stop", m: "*" }
  };
  function groupColor(a) {
    for (var k in GROUPS) if (GROUPS[k].m.indexOf(a) >= 0) return GROUPS[k].c;
    return "#fff";
  }
  var CODON = {};
  (function () {
    var i = 0;
    for (var a = 0; a < 4; a++) for (var b = 0; b < 4; b++) for (var c = 0; c < 4; c++)
      CODON[BASES[a] + BASES[b] + BASES[c]] = AAS[i++];
  })();

  // ---------- Menu ----------
  var menuBtn = $("menuBtn"), nav = $("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });
  $("yr").textContent = new Date().getFullYear();

  // ---------- Hero helix ----------
  (function () {
    var cv = $("helix"), ctx = cv.getContext("2d"), W = cv.width, H = cv.height, t = 0;
    function draw() {
      ctx.clearRect(0, 0, W, H);
      var n = 28, pairs = [];
      for (var i = 0; i < n; i++) {
        var y = 20 + i * (H - 40) / (n - 1), ang = i * 0.45 + t;
        var x1 = W / 2 + Math.cos(ang) * 110, x2 = W / 2 - Math.cos(ang) * 110;
        pairs.push({ y: y, x1: x1, x2: x2, z: Math.sin(ang), i: i });
      }
      pairs.sort(function (a, b) { return a.z - b.z; });
      pairs.forEach(function (p) {
        var cols = ["#4fd1c5", "#f6ad55", "#63b3ed", "#fc8181"], c1 = cols[p.i % 4], c2 = cols[(p.i + 2) % 4];
        var mid = (p.x1 + p.x2) / 2;
        ctx.lineWidth = 4; ctx.globalAlpha = 0.55 + 0.35 * p.z;
        ctx.strokeStyle = c1; ctx.beginPath(); ctx.moveTo(p.x1, p.y); ctx.lineTo(mid, p.y); ctx.stroke();
        ctx.strokeStyle = c2; ctx.beginPath(); ctx.moveTo(mid, p.y); ctx.lineTo(p.x2, p.y); ctx.stroke();
        [[p.x1, c1], [p.x2, c2]].forEach(function (s) {
          ctx.fillStyle = s[1]; ctx.beginPath(); ctx.arc(s[0], p.y, 8 + 3 * p.z, 0, 6.2832); ctx.fill();
        });
      });
      ctx.globalAlpha = 1;
      if (!reduceMotion) { t += 0.02; requestAnimationFrame(draw); }
    }
    draw();
  })();

  // ---------- Tabs ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll("[role=tab]"));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    tab.focus();
    if (tab.id === "t-ai") runAI();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (j === null) return;
      e.preventDefault();
      selectTab(tabs[(j + tabs.length) % tabs.length]);
    });
  });

  // ---------- Central dogma ----------
  var dnaIn = $("dnaIn"), timer = null;
  function clean(s) { return s.toUpperCase().replace(/\s+/g, ""); }
  function renderCentral(limit) {
    var s = clean(dnaIn.value), msg = $("dnaMsg");
    msg.className = "msg";
    if (!/^[ATGC]*$/.test(s)) { msg.textContent = "Only A, T, G and C are allowed."; msg.className = "msg err"; return; }
    if (!s.length) { msg.textContent = "Enter a sequence."; return; }
    var n = limit == null ? s.length : limit;
    var rna = s.replace(/T/g, "U");
    msg.textContent = s.length % 3 ? "Tip: length is not a multiple of 3; leftover letters are ignored." : "";
    var d = $("outDna"), r = $("outRna"), p = $("outProt");
    d.textContent = ""; r.textContent = ""; p.textContent = "";
    for (var i = 0; i < Math.min(n, s.length); i++) {
      var sp = el("span", null, s[i]); sp.style.background = { A: "#4fd1c5", T: "#f6ad55", G: "#63b3ed", C: "#fc8181" }[s[i]]; d.appendChild(sp);
      var sr = el("span", null, rna[i]); sr.style.background = { A: "#4fd1c5", U: "#f6ad55", G: "#63b3ed", C: "#fc8181" }[rna[i]]; r.appendChild(sr);
    }
    var done = false;
    for (var k = 0; k + 3 <= Math.min(n, s.length) && !done; k += 3) {
      var aa = CODON[s.substr(k, 3)];
      var chip = el("span", aa === "*" ? "stop" : null, aa === "*" ? "STOP" : aa);
      if (aa !== "*") chip.style.background = groupColor(aa);
      chip.title = s.substr(k, 3).replace(/T/g, "U") + " → " + NAMES[aa];
      p.appendChild(chip);
      if (aa === "*") done = true;
    }
  }
  function stopAnim() { if (timer) { clearInterval(timer); timer = null; $("playBtn").textContent = "▶ Animate"; } }
  dnaIn.addEventListener("input", function () { stopAnim(); renderCentral(); });
  $("randDna").addEventListener("click", function () {
    stopAnim();
    var codons = Object.keys(CODON).filter(function (c) { return CODON[c] !== "*"; }), s = "ATG";
    for (var i = 0; i < 7; i++) s += codons[Math.floor(Math.random() * codons.length)];
    dnaIn.value = s + "TAA"; renderCentral();
  });
  $("playBtn").addEventListener("click", function () {
    if (timer) { stopAnim(); return; }
    var s = clean(dnaIn.value), i = 0;
    if (!/^[ATGC]+$/.test(s)) { renderCentral(); return; }
    if (reduceMotion) { renderCentral(); return; }
    this.textContent = "■ Stop";
    timer = setInterval(function () {
      i++; renderCentral(i);
      if (i >= s.length) stopAnim();
    }, 120);
  });
  renderCentral();

  // ---------- Codon table ----------
  (function () {
    var g = $("codonGrid"), info = $("codonInfo"), prev = null;
    Object.keys(CODON).forEach(function (c) {
      var a = CODON[c], b = el("button", null, c.replace(/T/g, "U") + "\n" + (a === "*" ? "STOP" : a));
      b.style.background = groupColor(a); b.style.whiteSpace = "pre"; b.type = "button";
      b.setAttribute("aria-pressed", "false");
      b.setAttribute("aria-label", c.replace(/T/g, "U") + " codes for " + NAMES[a]);
      b.addEventListener("click", function () {
        if (prev) prev.setAttribute("aria-pressed", "false");
        b.setAttribute("aria-pressed", "true"); prev = b;
        info.textContent = c.replace(/T/g, "U") + " → " + NAMES[a] + (a === "*" ? "" : " (" + a + ")");
      });
      g.appendChild(b);
    });
    var lg = $("legend");
    for (var k in GROUPS) {
      var s = el("span"), i = el("i"); i.style.background = GROUPS[k].c;
      s.appendChild(i); s.appendChild(document.createTextNode(GROUPS[k].l)); lg.appendChild(s);
    }
  })();

  // ---------- CRISPR ----------
  $("crRun").addEventListener("click", function () {
    var s = clean($("crIn").value), msg = $("crMsg"), out = $("crOut");
    out.textContent = ""; msg.className = "msg";
    if (!/^[ATGC]+$/.test(s)) { msg.textContent = "Only A, T, G and C are allowed."; msg.className = "msg err"; return; }
    var sites = [], i;
    for (i = 20; i + 3 <= s.length; i++) if (s.substr(i + 1, 2) === "GG") sites.push(i);
    msg.textContent = sites.length ? sites.length + " target site(s) on the forward strand. Cas9 cuts ~3 bp before the PAM." : "No NGG PAM with a full 20-letter guide found.";
    var role = new Array(s.length), cuts = {};
    sites.forEach(function (p) {
      for (var j = p - 20; j < p; j++) role[j] = "guide";
      for (var q = p; q < p + 3; q++) role[q] = "pam";
      cuts[p - 3] = true;
    });
    for (i = 0; i < s.length; i++) {
      if (cuts[i]) out.appendChild(el("span", "gap", "✂"));
      out.appendChild(el("span", role[i] || "plain", s[i]));
    }
    var lg = el("p", "small", "Teal = 20-nt guide match · Orange = PAM (NGG) · ✂ = cut site");
    out.appendChild(lg);
  });
  $("crRun").click();

  // ---------- AI mutation toy ----------
  var AA20 = "ACDEFGHIKLMNPQRSTVWY";
  // hydrophobicity (Kyte-Doolittle), volume (A^3), charge
  var HYD = { A: 1.8, R: -4.5, N: -3.5, D: -3.5, C: 2.5, Q: -3.5, E: -3.5, G: -0.4, H: -3.2, I: 4.5, L: 3.8, K: -3.9, M: 1.9, F: 2.8, P: -1.6, S: -0.8, T: -0.7, W: -0.9, Y: -1.3, V: 4.2 };
  var VOL = { A: 88.6, R: 173.4, N: 114.1, D: 111.1, C: 108.5, Q: 143.8, E: 138.4, G: 60.1, H: 153.2, I: 166.7, L: 166.7, K: 168.6, M: 162.9, F: 189.9, P: 112.7, S: 89, T: 116.1, W: 227.8, Y: 193.6, V: 140 };
  var CHG = { R: 1, K: 1, H: 0.5, D: -1, E: -1 };
  var sel = $("newAa");
  AA20.split("").forEach(function (a) { var o = el("option", null, a + " – " + NAMES[a]); o.value = a; sel.appendChild(o); });
  sel.value = "P";
  function score(w, m, pos, len) {
    var d = Math.abs(HYD[w] - HYD[m]) / 9 * 0.35 + Math.abs(VOL[w] - VOL[m]) / 168 * 0.35 +
      Math.abs((CHG[w] || 0) - (CHG[m] || 0)) / 2 * 0.2 + (m === "P" || w === "P" || w === "G" ? 0.1 : 0);
    var core = 0.6 + 0.4 * Math.sin(Math.PI * pos / Math.max(1, len - 1)); // middle residues weighted higher
    return Math.min(1, d * core * 1.4);
  }
  function runAI() {
    var s = clean($("protIn").value), msg = $("aiMsg"), cv = $("heat"), ctx = cv.getContext("2d");
    msg.className = "msg";
    if (!/^[ACDEFGHIKLMNPQRSTVWY]+$/.test(s)) { msg.textContent = "Use only the 20 standard one-letter amino acid codes."; msg.className = "msg err"; return; }
    var pos = parseInt($("posIn").value, 10);
    if (!(pos >= 1 && pos <= s.length)) { msg.textContent = "Position must be between 1 and " + s.length + "."; msg.className = "msg err"; return; }
    var m = sel.value, w = s[pos - 1];
    if (w === m) { msg.textContent = "Position " + pos + " is already " + w + ". Pick a different amino acid."; }
    else {
      var sc = score(w, m, pos - 1, s.length);
      msg.textContent = w + String(pos) + m + " impact score: " + sc.toFixed(2) + " → " + (sc > 0.5 ? "likely disruptive" : sc > 0.25 ? "possibly damaging" : "likely tolerated") + " (toy model).";
    }
    var cw = cv.width / s.length, ch = (cv.height - 20) / 20;
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (var i = 0; i < s.length; i++) for (var j = 0; j < 20; j++) {
      var v = AA20[j] === s[i] ? 0 : score(s[i], AA20[j], i, s.length);
      ctx.fillStyle = "rgba(252,129,129," + (0.08 + 0.92 * v) + ")";
      ctx.fillRect(i * cw, j * ch, cw - 1, ch - 1);
    }
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
    ctx.strokeRect((pos - 1) * cw, AA20.indexOf(m) * ch, cw - 1, ch - 1);
    ctx.fillStyle = "#b5c4d9"; ctx.font = "11px sans-serif";
    for (i = 0; i < s.length; i++) if (cw > 11) ctx.fillText(s[i], i * cw + cw / 2 - 3, cv.height - 5);
  }
  $("aiRun").addEventListener("click", runAI);
  $("protIn").addEventListener("input", runAI);

  // ---------- Cards ----------
  function cards(id, list, build) {
    var box = $(id);
    list.forEach(function (it) { box.appendChild(build(it)); });
  }
  cards("conceptCards", SITE.concepts, function (c) {
    var d = el("article", "card"); d.appendChild(el("h3", null, c[0])); d.appendChild(el("p", null, c[1]));
    var ul = el("ul"); c[2].forEach(function (x) { ul.appendChild(el("li", null, x)); }); d.appendChild(ul); return d;
  });
  cards("careerCards", SITE.careers, function (c) {
    var d = el("article", "card"); d.appendChild(el("h4", null, c[0])); d.appendChild(el("p", null, c[1]));
    d.appendChild(el("p", "meta", c[2])); return d;
  });
  cards("aiCards", SITE.ai, function (c) {
    var d = el("article", "card"); d.appendChild(el("h4", null, c[0])); d.appendChild(el("p", null, c[1])); return d;
  });
  cards("tipCards", SITE.tips, function (c) {
    var d = el("article", "card"); d.appendChild(el("h4", null, c[0])); d.appendChild(el("p", null, c[1])); return d;
  });

  // ---------- Timeline ----------
  var tl = $("timeline");
  SITE.timeline.forEach(function (st, i) {
    var li = el("li"), b = el("button"), det = el("div", "detail");
    b.type = "button"; b.setAttribute("aria-expanded", i === 0 ? "true" : "false");
    b.appendChild(el("span", "when", st[0])); b.appendChild(el("strong", null, st[1]));
    det.id = "stage" + i; det.hidden = i !== 0; b.setAttribute("aria-controls", det.id);
    var ul = el("ul"); st[2].forEach(function (x) { ul.appendChild(el("li", null, x)); }); det.appendChild(ul);
    b.addEventListener("click", function () {
      var open = det.hidden; det.hidden = !open; b.setAttribute("aria-expanded", String(open));
    });
    li.appendChild(b); li.appendChild(det); tl.appendChild(li);
  });

  // ---------- Quiz ----------
  var quiz = $("quiz"), correct = 0, answered = 0, result = el("p", "msg");
  result.setAttribute("role", "status");
  SITE.quiz.forEach(function (q) {
    var box = el("div", "quiz-q"), done = false;
    box.appendChild(el("p", null, q[0]));
    q[1].forEach(function (opt, i) {
      var b = el("button", null, opt); b.type = "button";
      b.addEventListener("click", function () {
        if (done) return; done = true; answered++;
        if (i === q[2]) { b.className = "ok"; correct++; } else b.className = "no";
        if (answered === SITE.quiz.length) result.textContent = "Score: " + correct + " / " + answered + (correct === answered ? " — excellent!" : " — review the concepts above and try again.");
      });
      box.appendChild(b);
    });
    quiz.appendChild(box);
  });
  quiz.appendChild(result);
})();
