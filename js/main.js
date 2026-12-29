(function () {
  "use strict";

  var S = window.SITE || {};
  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Small DOM helper: el("a", {href: "#", class: "x"}, ["text", childNode])
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "class") n.className = attrs[k];
        else if (k === "text") n.textContent = attrs[k];
        else n.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function isExternal(url) {
    return /^https?:\/\//.test(url);
  }

  function linkAttrs(url, extra) {
    var a = Object.assign({ href: url }, extra || {});
    if (isExternal(url)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function prettyUrl(url) {
    return url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  }

  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  function copy(text, label) {
    var done = function () { toast((label || "text") + " copied"); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { toast("copy failed"); });
    } else {
      var ta = el("textarea", { style: "position:fixed;opacity:0" });
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("copy failed"); }
      ta.remove();
    }
  }

  // ---------- theme ----------
  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    localStorage.setItem("theme", t);
    $("theme-icon").textContent = t === "dark" ? "☀" : "☾";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute("content", t === "dark" ? "#0e120f" : "#f4f1e8");
    });
  }
  function toggleTheme() {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  }
  $("theme-toggle").addEventListener("click", toggleTheme);
  setTheme(document.documentElement.dataset.theme || "light");

  // ---------- hero ----------
  document.title = (S.name || S.handle) + " · " + (S.handle || "");
  $("bar-title").textContent = "~/" + (S.handle || "home") + " — zsh";
  $("name").textContent = S.name || "";
  $("role").textContent = S.role || "";
  $("status").textContent = S.status || "";
  $("location").textContent = S.location ? "📍 " + S.location : "";
  $("bio").textContent = S.bio || "";
  $("year").textContent = new Date().getFullYear();
  $("foot-name").textContent = S.name || S.handle || "";

  // pixel avatar -> SVG rects
  (function drawAvatar() {
    var av = S.avatar;
    var svg = $("avatar");
    if (!av || !av.pixels) return;
    var h = av.pixels.length;
    var w = Math.max.apply(null, av.pixels.map(function (r) { return r.length; }));
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    var NS = "http://www.w3.org/2000/svg";
    av.pixels.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        var color = av.palette[row[x]];
        if (!color) continue;
        var r = document.createElementNS(NS, "rect");
        r.setAttribute("x", x);
        r.setAttribute("y", y);
        r.setAttribute("width", 1.02);
        r.setAttribute("height", 1.02);
        r.setAttribute("style", "fill:" + color);
        svg.appendChild(r);
      }
    });
  })();

  // boot sequence typing
  (function boot() {
    var pre = $("boot");
    var lines = S.boot || [];
    var cursor = el("span", { class: "cursor" });
    if (reduceMotion) {
      lines.forEach(function (l) { pre.appendChild(el("div", { text: l })); });
      pre.lastChild && pre.lastChild.appendChild(cursor);
      return;
    }
    var li = 0, ci = 0, cur = null;
    function step() {
      if (li >= lines.length) return;
      if (!cur) {
        var row = el("div");
        cur = document.createTextNode("");
        row.appendChild(cur);
        row.appendChild(cursor);
        pre.appendChild(row);
      }
      var line = lines[li];
      if (ci < line.length) {
        cur.data += line[ci++];
        setTimeout(step, line[ci - 1] === "." ? 12 : 22);
      } else {
        li++; ci = 0; cur = null;
        setTimeout(step, 160);
      }
    }
    setTimeout(step, 300);
  })();

  // ---------- links ----------
  (S.links || []).forEach(function (l) {
    $("links-list").appendChild(
      el("li", null, [
        el("a", linkAttrs(l.url), [
          el("span", { class: "badge", text: l.tag || "->" }),
          el("span", { class: "links__label" }, [
            l.label,
            el("span", { class: "links__url", text: prettyUrl(l.url) }),
          ]),
          el("span", { class: "links__arrow", "aria-hidden": "true", text: "->" }),
        ]),
      ])
    );
  });

  // ---------- publications ----------
  function authorsNode(authors) {
    var p = el("p", { class: "pub__authors" });
    var me = (S.name || "").trim();
    if (!me || authors.indexOf(me) === -1) { p.textContent = authors; return p; }
    authors.split(me).forEach(function (part, i, arr) {
      p.appendChild(document.createTextNode(part));
      if (i < arr.length - 1) p.appendChild(el("mark", { text: me }));
    });
    return p;
  }

  (S.publications || [])
    .slice()
    .sort(function (a, b) { return (b.year || 0) - (a.year || 0); })
    .forEach(function (p) {
      var links = el("div", { class: "pub__links" });
      Object.keys(p.links || {}).forEach(function (k) {
        links.appendChild(el("a", linkAttrs(p.links[k], { class: "chip" }), [k]));
      });
      if (p.bibtex) {
        var b = el("button", { class: "chip", type: "button" }, ["bibtex"]);
        b.addEventListener("click", function () { copy(p.bibtex, "bibtex"); });
        links.appendChild(b);
      }
      $("pubs-list").appendChild(
        el("li", { class: "pub" }, [
          el("span", { class: "pub__year", text: String(p.year || "") }),
          el("h3", { class: "pub__title", text: p.title }),
          authorsNode(p.authors || ""),
          el("p", { class: "pub__venue", text: p.venue || "" }),
          links,
        ])
      );
    });

  // ---------- projects ----------
  (S.projects || []).forEach(function (p) {
    $("projects-list").appendChild(
      el("li", { class: "project" }, [
        el("a", linkAttrs(p.url || "#"), [
          el("h3", { class: "project__name", text: p.name }),
          el("p", { class: "project__desc", text: p.desc || "" }),
          el("div", { class: "tags" }, (p.tags || []).map(function (t) { return el("span", { text: t }); })),
        ]),
      ])
    );
  });

  // ---------- notes ----------
  (S.notes || []).forEach(function (n) {
    $("notes-list").appendChild(el("li", { class: "note", text: n }));
  });

  // ---------- active tab on scroll ----------
  (function tabs() {
    var anchors = document.querySelectorAll(".tabs a");
    var map = {};
    anchors.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        anchors.forEach(function (a) { a.removeAttribute("aria-current"); });
        var a = map[e.target.id];
        if (a) {
          a.setAttribute("aria-current", "true");
          a.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var s = $(id); if (s) io.observe(s); });
  })();

  // ---------- shell ----------
  var out = $("shell-out");
  var input = $("shell-in");
  var history = [], hi = 0;

  function print(text, cls) {
    out.appendChild(el("div", { class: cls || "", text: text }));
    out.scrollTop = out.scrollHeight;
  }
  function printLink(label, url) {
    var row = el("div", null, ["  " + label + "  "]);
    row.appendChild(el("a", linkAttrs(url), [prettyUrl(url)]));
    out.appendChild(row);
    out.scrollTop = out.scrollHeight;
  }
  function go(id) {
    var s = $(id);
    if (s) s.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }

  var commands = {
    help: {
      desc: "list commands",
      run: function () {
        Object.keys(commands).forEach(function (k) {
          print("  " + (k + "          ").slice(0, 10) + commands[k].desc);
        });
      },
    },
    whoami: {
      desc: "about me",
      run: function () {
        print(S.name + " (@" + S.handle + ")");
        print(S.role);
        print(S.bio);
      },
    },
    links: {
      desc: "where to find me",
      run: function () { (S.links || []).forEach(function (l) { printLink(("[" + l.tag + "]    ").slice(0, 5), l.url); }); },
    },
    pubs: {
      desc: "publications",
      run: function () {
        (S.publications || []).forEach(function (p) { print("  " + p.year + "  " + p.title); });
        go("pubs");
      },
    },
    projects: {
      desc: "things I built",
      run: function () { (S.projects || []).forEach(function (p) { print("  " + p.name + " — " + p.desc); }); },
    },
    email: {
      desc: "copy my email",
      run: function () { print("  " + S.email); copy(S.email, "email"); },
    },
    theme: {
      desc: "toggle light/dark",
      run: function () { toggleTheme(); print("  theme: " + document.documentElement.dataset.theme); },
    },
    clear: {
      desc: "clear the screen",
      run: function () { out.textContent = ""; },
    },
  };
  var easter = {
    sudo: "  nice try.",
    ls: "  links  pubs  projects  notes",
    exit: "  there is no escape. (try `help`)",
    hello: "  hi there!",
  };

  function exec(raw) {
    var cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.push(raw);
    hi = history.length;
    print(raw, "in");
    var name = cmd.split(/\s+/)[0];
    if (commands[name]) commands[name].run();
    else if (easter[name]) print(easter[name]);
    else print("  command not found: " + name + " — try `help`", "err");
  }

  $("shell-form").addEventListener("submit", function (e) {
    e.preventDefault();
    exec(input.value);
    input.value = "";
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && hi > 0) { input.value = history[--hi]; e.preventDefault(); }
    else if (e.key === "ArrowDown") { hi = Math.min(history.length, hi + 1); input.value = history[hi] || ""; e.preventDefault(); }
  });

  // tap-friendly chips (mobile has no easy keyboard flow)
  ["help", "whoami", "links", "email", "theme"].forEach(function (c) {
    var b = el("button", { class: "chip", type: "button" }, [c]);
    b.addEventListener("click", function () { exec(c); });
    $("shell-chips").appendChild(b);
  });

  print("arubigoreng shell — type `help` or tap a command.");
})();
