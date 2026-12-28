(function () {
  "use strict";
  var S = window.SITE;

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function ext(href) { return /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""; }

  /* ---------- Shell ---------- */
  var NAV = [["#about", "About", "about"], ["#research", "Research", "research"], ["#achievements", "Achievements", "achievements"],
    ["#skills", "Skills", "skills"], ["#education", "Education", "education"], ["#contact", "Contact", "contact"]];
  function shell() {
    var p = S.profile;
    var head = document.createElement("header");
    head.className = "site-header";
    head.innerHTML = '<div class="container nav"><a href="#top" class="logo">Sami<span class="dot">.</span></a>' +
      '<nav class="nav-links" id="navlinks" aria-label="Main">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '" data-spy="' + n[2] + '">' + n[1] + "</a>"; }).join("") + "</nav>" +
      '<div class="nav-cta"><a href="#contact" class="btn btn-ghost">Contact</a>' +
      (p.cv ? '<a href="' + p.cv + '" class="btn btn-gold" target="_blank" rel="noopener">View CV</a>' : "") +
      '<button class="menu-btn" aria-expanded="false" aria-controls="navlinks">Menu</button></div></div>';
    document.body.insertBefore(head, document.body.firstChild);
    var skip = document.createElement("a");
    skip.className = "skip"; skip.href = "#about"; skip.textContent = "Skip to content";
    document.body.insertBefore(skip, document.body.firstChild);
    var btn = head.querySelector(".menu-btn"), nav = head.querySelector(".nav-links");
    btn.addEventListener("click", function () { btn.setAttribute("aria-expanded", nav.classList.toggle("open")); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });

    var foot = document.createElement("footer");
    foot.className = "site-footer";
    foot.innerHTML = '<div class="container"><p>&copy; ' + new Date().getFullYear() + " " + esc(p.name) + "</p></div>";
    document.body.appendChild(foot);
    var tt = document.createElement("button");
    tt.className = "to-top"; tt.setAttribute("aria-label", "Back to top"); tt.textContent = "↑";
    document.body.appendChild(tt);
    window.addEventListener("scroll", function () { tt.classList.toggle("visible", window.scrollY > 400); });
    tt.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var t = document.querySelector(a.getAttribute("href"));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); history.replaceState(null, "", a.getAttribute("href")); }
      });
    });

    var map = {};
    head.querySelectorAll("[data-spy]").forEach(function (a) { map[a.getAttribute("data-spy")] = a; });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) Object.keys(map).forEach(function (k) { map[k].classList.toggle("active", k === e.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main section[id]").forEach(function (s) { if (map[s.id]) io.observe(s); });
    }
  }

  /* ---------- Renderers ---------- */
  var R = {};
  R.heroButtons = function () {
    var p = S.profile;
    return '<a class="btn btn-gold" href="#research">See my research</a><a class="btn btn-ghost" href="#contact">Get in touch</a>' +
      (p.cv ? '<a class="btn btn-ghost" href="' + p.cv + '" target="_blank" rel="noopener">View CV</a>' : "");
  };
  R.ticker = function () {
    var w = ["EXPLAINABLE AI", "PLS-SEM", "DEEP LEARNING", "DATA ANALYSIS", "RESEARCH WRITING"], one = "";
    for (var r = 0; r < 2; r++) w.forEach(function (x) { one += "<span>" + x + '</span><span class="dot-sep">✦</span>'; });
    return '<div class="ticker-track" aria-hidden="true">' + one + one + "</div>";
  };
  R.aboutText = function () { return S.about.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join(""); };
  R.aboutMeta = function () {
    return S.about.meta.map(function (m) { return '<div><span class="meta-label">' + esc(m[0]) + '</span><span class="meta-value">' + esc(m[1]) + "</span></div>"; }).join("");
  };
  R.aboutStats = function () {
    return S.about.stats.map(function (s) { return '<div class="stat"><span class="stat-value">' + esc(s[0]) + '</span><span class="stat-label">' + esc(s[1]) + "</span></div>"; }).join("");
  };
  R.design = function () {
    return S.thesis.design.map(function (d) { return '<div class="stat"><span class="stat-value">' + esc(d[1]) + '</span><span class="stat-label">' + esc(d[0]) + "</span></div>"; }).join("");
  };
  function kicker(r) { return (r.type + " · " + r.status).toUpperCase(); }
  R.research = function () {
    return S.research.map(function (r) {
      var links = (r.links || []).map(function (l) { return '<a class="btn btn-outline" href="' + l.href + '"' + ext(l.href) + ">" + esc(l.label) + "</a>"; }).join("");
      if (r.id === "thesis" && S.repoPublic) links += '<a class="btn btn-outline" href="' + S.repoUrl + '" target="_blank" rel="noopener">Code and data on GitHub</a>';
      return '<div class="research-card"><p class="research-kicker">' + esc(kicker(r)) + "</p><h3>" + esc(r.title) + "</h3>" +
        (r.subtitle ? '<p class="research-subtitle">' + esc(r.subtitle) + "</p>" : "") +
        (r.summary ? "<p>" + esc(r.summary) + "</p>" : "") +
        (r.people && r.people.length ? '<p class="people">' + r.people.map(esc).join(" · ") + "</p>" : "") +
        (links ? '<div class="card-links">' + links + "</div>" : "") + "</div>";
    }).join("");
  };
  R.abstract = function () { return S.thesis.abstract.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join(""); };
  R.method = function () {
    return '<ol class="steps">' + S.thesis.method.map(function (m) { return "<li><strong>" + esc(m[0]) + "</strong><span>" + esc(m[1]) + "</span></li>"; }).join("") + "</ol>";
  };
  R.charts = function () {
    var t = S.thesis, h = "";
    function pct(v) { return (v * 100).toFixed(1) + "%"; }
    h += '<div class="chart"><h3>Variance explained (R²)</h3><p>' + esc(t.r2.note) + "</p>" + t.r2.rows.map(function (r) {
      return '<div class="bar-group"><div class="bar-label">' + esc(r.label) + "</div>" +
        '<div class="bar"><span>Baseline</span><i class="b-base" style="--w:' + r.base * 100 + '%"></i><b>' + pct(r.base) + "</b></div>" +
        '<div class="bar"><span>With Trust</span><i class="b-trust" style="--w:' + r.withTrust * 100 + '%"></i><b>' + pct(r.withTrust) + "</b></div></div>";
    }).join("") + "</div>";
    var max = t.shap.rows[0][1];
    h += '<div class="chart"><h3>What drives intention (SHAP)</h3><p>' + esc(t.shap.note) + "</p>" + t.shap.rows.map(function (r) {
      return '<div class="bar bar-single"><span>' + esc(r[0]) + '</span><i class="b-main" style="--w:' + (r[1] / max) * 100 + '%"></i><b>' + r[1].toFixed(2) + "</b></div>";
    }).join("") + "</div>";
    h += '<div class="chart"><h3>Classification accuracy</h3><p>' + esc(t.accuracy.note) + "</p>" + t.accuracy.rows.map(function (r) {
      return '<div class="bar-group"><div class="bar-label">' + esc(r.label) + "</div>" +
        '<div class="bar"><span>Best model</span><i class="b-main" style="--w:' + r.model + '%"></i><b>' + r.model.toFixed(1) + "%</b></div>" +
        '<div class="bar"><span>Baseline</span><i class="b-base" style="--w:' + r.baseline + '%"></i><b>' + r.baseline.toFixed(1) + "%</b></div></div>";
    }).join("") + "</div>";
    return '<div class="charts">' + h + "</div>";
  };
  R.gallery = function () {
    return '<div class="project-figures">' + S.thesis.figures.map(function (f) {
      var src = "assets/img/" + f.file + ".webp";
      return '<figure><button type="button" data-src="' + src + '" data-cap="' + esc(f.caption) + '" data-alt="' + esc(f.alt) + '" aria-label="Enlarge: ' + esc(f.caption) + '"><img src="' + src + '" alt="' + esc(f.alt) + '"></button><figcaption>' + esc(f.caption) + "</figcaption></figure>";
    }).join("") + '</div><dialog class="lightbox" aria-label="Enlarged figure"><button type="button" class="lb-close">Close</button><img alt=""><p></p></dialog>';
  };
  R.awards = function () {
    return "<ul>" + S.awards.map(function (a) { return "<li>" + esc(a.title) + ", " + esc(a.org) + (a.year ? " (" + esc(a.year) + ")" : "") + (a.note ? ". " + esc(a.note) : "") + "</li>"; }).join("") + "</ul>";
  };
  R.timeline = function () {
    return '<ol class="timeline">' + S.leadership.roles.map(function (r) {
      return '<li><span class="when">' + esc(r.period) + "</span><strong>" + esc(r.title) + ", " + esc(r.org) + "</strong>" + (r.note ? "<p>" + esc(r.note) + "</p>" : "") + "</li>";
    }).join("") + "</ol>";
  };
  R.lectures = function () {
    var L = S.leadership.lectureSeries;
    return "<p>" + esc(S.leadership.seminars) + "</p><p>" + esc(L.intro) + '</p><ul class="speakers">' +
      L.speakers.map(function (s) { return "<li><strong>" + esc(s[0]) + "</strong><span>" + esc(s[1]) + "</span></li>"; }).join("") + "</ul>";
  };
  R.certs = function () {
    return '<ul class="cert-list">' + S.certifications.map(function (c) {
      return "<li><strong>" + esc(c.title) + "</strong><span>" + esc(c.org) + (c.date ? ", " + esc(c.date) : "") + (c.note ? ". " + esc(c.note) : "") + "</span></li>";
    }).join("") + "</ul>";
  };
  R.skills = function () {
    return '<div class="skills-grid">' + S.skills.map(function (g) { return '<div class="skill-card"><h3>' + esc(g.group) + "</h3><p>" + g.items.map(esc).join(", ") + "</p></div>"; }).join("") + "</div>";
  };
  R.education = function () {
    return S.education.map(function (e) {
      return '<div class="edu-item"><h3>' + esc(e.level) + "</h3><p>" + esc(e.school) + (e.place ? ", " + esc(e.place) : "") + (e.result ? " · " + esc(e.result) : "") + " · " + esc(e.period) + "</p>" +
        (e.notes && e.notes.length ? "<ul>" + e.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
    }).join("");
  };
  R.contact = function () {
    var p = S.profile, h = "";
    if (p.email) h += '<a href="mailto:' + p.email + '">' + esc(p.email) + "</a>";
    if (p.phone) h += '<a href="tel:' + p.phone + '">Phone: ' + esc(p.phone) + "</a>";
    if (p.linkedin) h += '<a href="' + p.linkedin + '" target="_blank" rel="noopener">LinkedIn: in/mehedi-islam-sami</a>';
    if (p.github) h += '<a href="' + p.github + '" target="_blank" rel="noopener">GitHub: @sami-lol</a>';
    if (S.repoPublic) h += '<a href="' + S.repoUrl + '" target="_blank" rel="noopener">Thesis code</a>';
    if (p.cv) h += '<a href="' + p.cv + '" target="_blank" rel="noopener">Curriculum Vitae: View / Download PDF</a>';
    return h;
  };
  R.photo = function () { return '<img src="' + S.profile.photo + '" alt="Portrait of ' + esc(S.profile.name) + '" class="hero-photo">'; };

  /* ---------- Interactive thesis model ---------- */
  var INFO = {
    AS: ["Academic Stress", "Pressure from coursework, deadlines and exams. It predicts intention directly, with a path coefficient of 0.238."],
    PEOU: ["Perceived Ease of Use", "How easy students find ChatGPT to use. It feeds perceived usefulness strongly (0.607) and intention more weakly (0.144)."],
    PU: ["Perceived Usefulness", "How much students believe ChatGPT helps their studies. The strongest direct path to intention (0.322) and the top SHAP driver. R² 0.369."],
    BI: ["Behavioral Intention", "Intention to use ChatGPT. The model explains 28.8% of its variance, and 33.1% once Trust is added as a moderator."],
    AU: ["Actual Use", "Reported use of ChatGPT. Intention predicts it with a path coefficient of 0.692, and the model explains 47.9% of its variance."],
    TR: ["Trust", "Moderates how stress, usefulness and ease of use shape intention. It adds 4.3 percentage points of explained variance for Behavioral Intention."],
  };
  var LAYOUTS = {
    wide: {
      w: 760, h: 392, fs: 17, nodes: {
        AS: [115, 60, 150, 50], PU: [115, 200, 150, 50], PEOU: [115, 335, 150, 50],
        BI: [430, 200, 150, 60], AU: [680, 200, 130, 50], TR: [430, 45, 120, 44],
      },
      edges: [
        ["AS", "BI", [190, 60], [355, 185], 0.238],
        ["PU", "BI", [190, 200], [355, 200], 0.322],
        ["PEOU", "BI", [190, 335], [355, 215], 0.144],
        ["PEOU", "PU", [115, 310], [115, 225], 0.607],
        ["BI", "AU", [505, 200], [615, 200], 0.692],
      ],
      trust: [[388, 68, 302, 143], [388, 68, 302, 200], [388, 68, 302, 252]],
      r2: { PU: [115, 167], BI: [430, 248], AU: [680, 248] },
    },
    narrow: {
      w: 360, h: 560, fs: 13, nodes: {
        AS: [68, 110, 116, 46], PU: [68, 240, 116, 46], PEOU: [68, 370, 116, 46],
        BI: [270, 240, 128, 52], AU: [270, 455, 128, 46], TR: [270, 40, 112, 42],
      },
      edges: [
        ["AS", "BI", [126, 110], [206, 224], 0.238],
        ["PU", "BI", [126, 240], [206, 240], 0.322],
        ["PEOU", "BI", [126, 370], [206, 256], 0.144],
        ["PEOU", "PU", [68, 347], [68, 263], 0.607],
        ["BI", "AU", [270, 266], [270, 432], 0.692],
      ],
      trust: [[246, 61, 200, 196], [246, 61, 200, 240], [246, 61, 200, 284]],
      r2: { PU: [68, 206], BI: [270, 292], AU: [270, 496] },
    },
  };
  var R2 = { BI: [0.288, 0.331], PU: [0.369, 0.369], AU: [0.479, 0.479] };

  function mountModel(host) {
    var withTrust = false, sel = null, drew = false, mode = null;
    host.innerHTML =
      '<div class="plate"><div class="plate-top"><div class="plate-title">Interactive model: select a construct, or add Trust as moderator</div>' +
      '<label class="switch"><input type="checkbox" id="trustToggle"><span class="track"></span>Add Trust as moderator</label></div>' +
      '<div class="svg-host"></div><div class="readout" aria-live="polite"></div></div>';
    var svgHost = host.querySelector(".svg-host");
    var readout = host.querySelector(".readout");
    var toggle = host.querySelector("#trustToggle");
    var mq = window.matchMedia("(max-width: 600px)");

    function colors(id) {
      if (id === "BI") return { fill: "#d9b26a", stroke: "#d9b26a", text: "#231a08" };
      if (id === "AU") return { fill: "#f4efe6", stroke: "#f4efe6", text: "#231a08" };
      if (id === "TR") return { fill: "#131210", stroke: "#f4efe6", text: "#f4efe6" };
      return { fill: "#1a1815", stroke: "#d9b26a", text: "#f4efe6" };
    }
    function label(id, L) {
      var n = L.nodes[id], c = colors(id), names = { AS: "Academic Stress", PEOU: "Ease of Use", PU: "Usefulness", BI: "Intention", AU: "Actual Use", TR: "Trust" };
      var wide = L === LAYOUTS.wide;
      var lines = wide ? [names[id]] : (id === "AS" ? ["Academic", "Stress"] : id === "PEOU" ? ["Perceived", "Ease of Use"] : id === "PU" ? ["Perceived", "Usefulness"] : id === "BI" ? ["Behavioral", "Intention"] : id === "AU" ? ["Actual", "Use"] : ["Trust"]);
      if (wide && (id === "PEOU" || id === "PU")) lines = ["Perceived", id === "PU" ? "Usefulness" : "Ease of Use"];
      if (wide && id === "BI") lines = ["Behavioral", "Intention"];
      var t = lines.length === 1
        ? '<text x="' + n[0] + '" y="' + (n[1] + L.fs * 0.35) + '" text-anchor="middle" font-size="' + L.fs + '" font-weight="600" fill="' + c.text + '">' + lines[0] + "</text>"
        : lines.map(function (ln, i) {
          return '<text x="' + n[0] + '" y="' + (n[1] + (i === 0 ? -L.fs * 0.15 : L.fs * 1.05)) + '" text-anchor="middle" font-size="' + L.fs + '" font-weight="600" fill="' + c.text + '">' + ln + "</text>";
        }).join("");
      var off = id === "TR" ? ' class="m-trust-node ' + (withTrust ? "" : "is-off") + '"' : "";
      return '<g class="m-node' + (sel === id ? " sel" : "") + '" data-id="' + id + '" tabindex="' + (id === "TR" && !withTrust ? -1 : 0) + '" role="button" aria-label="' + INFO[id][0] + '"' + (id === "TR" ? ' data-trust="1"' : "") + ">" +
        (id === "TR" ? '<g class="m-trust-node' + (withTrust ? "" : " is-off") + '">' : "<g>") +
        '<rect x="' + (n[0] - n[2] / 2) + '" y="' + (n[1] - n[3] / 2) + '" width="' + n[2] + '" height="' + n[3] + '" rx="10" fill="' + c.fill + '" stroke="' + c.stroke + '" stroke-width="2.5"/>' + t + "</g></g>";
    }
    function build() {
      var L = mq.matches ? LAYOUTS.narrow : LAYOUTS.wide;
      mode = mq.matches;
      var d = '<svg class="model-svg" viewBox="0 0 ' + L.w + " " + L.h + '" role="group" aria-label="Path diagram of the extended technology acceptance model"><defs>' +
        '<marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#8c836f"/></marker>' +
        '<marker id="art" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#f4efe6"/></marker></defs>';
      L.edges.forEach(function (e) {
        
        d += '<line class="m-edge" x1="' + e[2][0] + '" y1="' + e[2][1] + '" x2="' + e[3][0] + '" y2="' + e[3][1] + '" stroke-width="' + (1.6 + e[4] * 5).toFixed(1) + '" marker-end="url(#ar)"/>';
      });
      L.trust.forEach(function (t) {
        d += '<line class="m-trust' + (withTrust ? "" : " is-off") + '" x1="' + t[0] + '" y1="' + t[1] + '" x2="' + t[2] + '" y2="' + t[3] + '" marker-end="url(#art)"/>';
      });
      L.edges.forEach(function (e) {
        var mx = (e[2][0] + e[3][0]) / 2, my = (e[2][1] + e[3][1]) / 2, fs = L.fs - 2;
        d += '<g><rect x="' + (mx - 25) + '" y="' + (my - fs * 0.85) + '" width="50" height="' + (fs * 1.6) + '" rx="5" fill="#1a1815" stroke="#2b2822"/><text x="' + mx + '" y="' + (my + fs * 0.35) + '" text-anchor="middle" font-size="' + fs + '" font-weight="600" fill="#f4efe6">' + e[4].toFixed(3) + "</text></g>";
      });
      ["AS", "PU", "PEOU", "BI", "AU", "TR"].forEach(function (id) { d += label(id, L); });
      Object.keys(L.r2).forEach(function (id) {
        var v = R2[id], p = L.r2[id], txt = id === "BI" ? (withTrust ? v[1] : v[0]) : v[0];
        d += '<text x="' + p[0] + '" y="' + p[1] + '" text-anchor="middle" font-size="' + (L.fs - 2) + '" fill="#b8b0a3">R² ' + txt.toFixed(3) + "</text>";
      });
      d += "</svg>";
      svgHost.innerHTML = d;
      drew = true;
      svgHost.querySelectorAll(".m-node").forEach(function (g) {
        function pick() { select(g.getAttribute("data-id")); }
        g.addEventListener("click", pick);
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
      });
    }
    function select(id) {
      sel = id;
      svgHost.querySelectorAll(".m-node").forEach(function (g) { g.classList.toggle("sel", g.getAttribute("data-id") === id); });
      var extra = "";
      if (id === "BI") extra = withTrust ? " Showing the model with Trust." : "";
      readout.innerHTML = "<strong>" + INFO[id][0] + "</strong><p>" + INFO[id][1] + extra + "</p>";
    }
    function idle() {
      readout.innerHTML = '<p class="hint">Select any construct to see what it measures and what the data showed. Numbers on the arrows are path coefficients from the baseline model. Turn on Trust to see the moderation.</p>';
    }
    toggle.addEventListener("change", function () {
      withTrust = toggle.checked;
      var keep = sel; build();
      if (keep && (keep !== "TR" || withTrust)) select(keep); else { sel = null; idle(); }
      if (withTrust && !keep) readout.innerHTML = "<strong>" + INFO.TR[0] + "</strong><p>" + INFO.TR[1] + "</p>";
    });
    mq.addEventListener("change", function () { if (mq.matches !== mode) build(); });
    build(); idle();
  }

  /* ---------- Boot ---------- */
  function boot() {
    shell();
    document.querySelectorAll("[data-render]").forEach(function (el) {
      var fn = R[el.getAttribute("data-render")];
      if (fn) el.innerHTML = fn();
    });
    var m = document.getElementById("model");
    if (m) mountModel(m);
    var dlg = document.querySelector("dialog.lightbox");
    if (dlg) {
      var img = dlg.querySelector("img"), cap = dlg.querySelector("p");
      document.querySelectorAll(".project-figures button").forEach(function (b) {
        b.addEventListener("click", function () {
          img.src = b.getAttribute("data-src"); img.alt = b.getAttribute("data-alt"); cap.textContent = b.getAttribute("data-cap"); dlg.showModal();
        });
      });
      dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    }
    document.querySelectorAll("[data-year]").forEach(function (e) { e.textContent = new Date().getFullYear(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
