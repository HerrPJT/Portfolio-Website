document.documentElement.classList.add("js-enabled");

console.log(
  "%c┌──────────────────────────────┐\n│  B.R.A.T. control panel   ●   │\n└──────────────────────────────┘",
  "color:#C9974B; font-family:monospace; font-size:12px;",
);
console.log(
  "%cLooking under the hood? Good instinct — that's half of engineering.\nSay hi: pedrojose.tomas2005@gmail.com",
  "color:#8C8A84; font-family:monospace; font-size:12px;",
);

/* ───────────── Hero typewriter ───────────── */
const roles = [
  "Electrical Engineering Graduate → Robotics MSc",
  "Polymath in the making",
  "Learn → Work → Build → Enhance",
  "Algorithms, Stations and Robots",
  "Currently: Aalto, Finland ❄️",
  "From AI to Hardware",
  "Builds Things That Move",
  "Running low on Neurons",
  "C / C++ / Matlab / Python",
  "Electronics, Signal and Control Systems",
];

const el = document.getElementById("role-text");

if (el) {
  let ri = 0,
    ci = 0,
    deleting = false;

  function typeLoop() {
    const word = roles[ri];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
      setTimeout(typeLoop, 55);
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
        setTimeout(typeLoop, 300);
        return;
      }
      setTimeout(typeLoop, 30);
    }
  }

  typeLoop();
}

/* ───────────── In-page anchors ───────────── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (t) {
      e.preventDefault();
      t.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ───────────── Projects accordion ─────────────
   Fallback for browsers without native <details name="..."> exclusivity /
   hash auto-open. Also reacts to hash changes (e.g. from the palette). */
const projectItems = document.querySelectorAll("details.project-item");
if (projectItems.length) {
  projectItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        projectItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  const openFromHash = () => {
    if (!location.hash) return;
    let target = null;
    try {
      target = document.querySelector(location.hash);
    } catch (_) {}
    if (target && target.tagName === "DETAILS") {
      target.open = true;
      setTimeout(
        () => target.scrollIntoView({ behavior: "smooth", block: "start" }),
        50,
      );
    }
  };

  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}

/* ───────────── Scroll reveal ─────────────
   Hero is excluded so first paint is never hidden. */
const revealTargets = document.querySelectorAll(
  "section:not(#hero) > .container, section:not(#hero) > .container-wide",
);

revealTargets.forEach((t) => t.classList.add("reveal"));

if ("IntersectionObserver" in window && revealTargets.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
  );
  revealTargets.forEach((t) => revealObserver.observe(t));
} else {
  revealTargets.forEach((t) => t.classList.add("is-visible"));
}

/* ───────────── Command palette (Ctrl/⌘ + K) ───────────── */
(function initPalette() {
  const EMAIL = "pedrojose.tomas2005@gmail.com";
  const CV = "Pedro_Tomas_CV_Updated.pdf";
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const KEY_LABEL = isMac ? "⌘K" : "Ctrl K";

  const items = [
    { group: "Pages", label: "Home", hint: "Back to the top", href: "index.html" },
    { group: "Pages", label: "About", hint: "The story", href: "about.html" },
    { group: "Pages", label: "Projects", hint: "Everything I've built", href: "projects.html" },
    { group: "Pages", label: "Favorites", hint: "Books, tools, papers", href: "favorites.html" },
    { group: "Pages", label: "Beyond engineering", hint: "When the lab is closed", href: "beyond.html" },
    { group: "Pages", label: "Contact", hint: "Say hi", href: "index.html#contact" },

    { group: "Projects", label: "B.R.A.T.", hint: "Bi-axial robot arm", href: "projects.html#brat" },
    { group: "Projects", label: "MEFS", hint: "Meteorological and Energy Forecast Station", href: "projects.html#mefs" },
    { group: "Projects", label: "Under Pressure", hint: "Predicting stress with ML", href: "projects.html#under-pressure" },
    { group: "Projects", label: "One Battle After Another", hint: "Predicting battle outcomes", href: "projects.html#one-battle-after-another" },
    { group: "Projects", label: "C-Cord", hint: "Chat server in C", href: "projects.html#chat-app" },
    { group: "Projects", label: "Tic-Tac-Toe", hint: "OOP game in C++", href: "projects.html#tictactoe" },

    { group: "Actions", label: "Download CV", hint: "PDF", href: CV, download: true },
    { group: "Actions", label: "Send an email", hint: EMAIL, href: "mailto:" + EMAIL },
    { group: "Actions", label: "Copy email address", hint: EMAIL, action: copyEmail },

    { group: "Links", label: "GitHub", hint: "github.com/HerrPJT", href: "https://github.com/HerrPJT", external: true },
    { group: "Links", label: "LinkedIn", hint: "pedro-tomas-pt2005", href: "https://www.linkedin.com/in/pedro-tomas-pt2005/", external: true },
  ];

  /* toast */
  const toastEl = document.createElement("div");
  toastEl.className = "toast";
  toastEl.setAttribute("role", "status");
  toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1800);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast("Email copied");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.cssText = "position:fixed;opacity:0;";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast("Email copied");
      } catch (__) {
        toast(EMAIL);
      }
      ta.remove();
    }
  }

  /* DOM */
  const root = document.createElement("div");
  root.className = "cmdk";
  root.innerHTML =
    '<div class="cmdk-panel" role="dialog" aria-modal="true" aria-label="Command palette">' +
    '<div class="cmdk-input-row">' +
    '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
    '<input class="cmdk-input" type="text" placeholder="Search pages, projects, actions…" aria-label="Search" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="cmdk-list">' +
    '<span class="cmdk-esc">Esc</span></div>' +
    '<ul class="cmdk-list" id="cmdk-list" role="listbox"></ul>' +
    '<div class="cmdk-foot"><span>↑↓ navigate</span><span>↵ select</span><span>esc close</span></div>' +
    "</div>";
  document.body.appendChild(root);

  const input = root.querySelector(".cmdk-input");
  const list = root.querySelector(".cmdk-list");

  let filtered = [];
  let active = 0;
  let lastFocus = null;

  function setActive(i) {
    active = i;
    list.querySelectorAll(".cmdk-item").forEach((n) => {
      const on = Number(n.dataset.index) === i;
      n.setAttribute("aria-selected", on ? "true" : "false");
      if (on) {
        input.setAttribute("aria-activedescendant", n.id);
        n.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function render() {
    const norm = (str) => str.toLowerCase().replace(/[^a-z0-9\s]/g, "");
    const terms = norm(input.value).split(/\s+/).filter(Boolean);
    filtered = items.filter((it) => {
      const hay = norm(it.label + " " + (it.hint || "") + " " + it.group);
      return terms.every((t) => hay.includes(t));
    });

    list.innerHTML = "";
    if (!filtered.length) {
      const empty = document.createElement("li");
      empty.className = "cmdk-empty";
      empty.textContent = "No matches";
      list.appendChild(empty);
      return;
    }

    let lastGroup = "";
    filtered.forEach((it, i) => {
      if (it.group !== lastGroup) {
        const g = document.createElement("li");
        g.className = "cmdk-group";
        g.setAttribute("role", "presentation");
        g.textContent = it.group;
        list.appendChild(g);
        lastGroup = it.group;
      }
      const li = document.createElement("li");
      li.className = "cmdk-item";
      li.id = "cmdk-opt-" + i;
      li.dataset.index = i;
      li.setAttribute("role", "option");
      const a = document.createElement("span");
      a.textContent = it.label;
      const b = document.createElement("span");
      b.className = "cmdk-hint";
      b.textContent = it.hint || "";
      li.append(a, b);
      list.appendChild(li);
    });
    setActive(Math.min(active, filtered.length - 1));
  }

  function run(it) {
    close();
    if (it.action) return it.action();
    if (it.download) {
      const a = document.createElement("a");
      a.href = it.href;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    if (it.external) return void window.open(it.href, "_blank", "noopener");
    window.location.href = it.href;
  }

  function open() {
    lastFocus = document.activeElement;
    root.classList.add("open");
    document.documentElement.classList.add("cmdk-open");
    input.value = "";
    active = 0;
    render();
    input.focus();
  }

  function close() {
    root.classList.remove("open");
    document.documentElement.classList.remove("cmdk-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  input.addEventListener("input", () => {
    active = 0;
    render();
  });

  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length) setActive((active + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length) setActive((active - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[active]) run(filtered[active]);
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  });

  list.addEventListener("mousemove", (e) => {
    const n = e.target.closest(".cmdk-item");
    if (n && Number(n.dataset.index) !== active) setActive(Number(n.dataset.index));
  });

  list.addEventListener("click", (e) => {
    const n = e.target.closest(".cmdk-item");
    if (n) run(filtered[Number(n.dataset.index)]);
  });

  root.addEventListener("mousedown", (e) => {
    if (e.target === root) close();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      root.classList.contains("open") ? close() : open();
    }
  });

  /* trigger button inside the nav */
  const navList = document.querySelector("nav .nav-links");
  if (navList) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-search";
    btn.setAttribute("aria-label", "Open command palette (" + KEY_LABEL + ")");
    btn.innerHTML =
      '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span>' +
      KEY_LABEL +
      "</span>";
    btn.addEventListener("click", open);
    li.appendChild(btn);
    navList.appendChild(li);
  }
})();

/* ───────────── Hero reticle ─────────────
   A viewfinder that trails the cursor inside the hero and "locks on" to
   anything marked data-snap. Skipped for touch devices and reduced motion. */
(function initReticle() {
  const hero = document.getElementById("hero");
  if (!hero) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const r = document.createElement("div");
  r.className = "reticle";
  r.setAttribute("aria-hidden", "true");
  r.innerHTML =
    '<span class="rc tl"></span><span class="rc tr"></span><span class="rc bl"></span><span class="rc br"></span><span class="reticle-label"></span>';
  document.body.appendChild(r);
  const label = r.querySelector(".reticle-label");

  const BASE = 40;
  const PAD = 8;
  const pad4 = (n) => String(Math.max(0, Math.round(n))).padStart(4, "0");

  let mx = 0, my = 0;
  let x = 0, y = 0, w = BASE, h = BASE;
  let active = false;
  let snapEl = null;

  function target() {
    if (snapEl) {
      const b = snapEl.getBoundingClientRect();
      return { x: b.left - PAD, y: b.top - PAD, w: b.width + PAD * 2, h: b.height + PAD * 2 };
    }
    return { x: mx - BASE / 2, y: my - BASE / 2, w: BASE, h: BASE };
  }

  function frame() {
    if (!active) return;
    const t = target();
    const k = 0.2;
    x += (t.x - x) * k;
    y += (t.y - y) * k;
    w += (t.w - w) * k;
    h += (t.h - h) * k;
    r.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    r.style.width = w + "px";
    r.style.height = h + "px";
    requestAnimationFrame(frame);
  }

  function setLabel() {
    label.textContent = snapEl
      ? snapEl.dataset.snap
      : "X " + pad4(mx) + " · Y " + pad4(my);
  }

  hero.addEventListener("mouseenter", (e) => {
    mx = e.clientX;
    my = e.clientY;
    const t = target();
    x = t.x; y = t.y; w = t.w; h = t.h;
    active = true;
    r.classList.add("on");
    setLabel();
    requestAnimationFrame(frame);
  });

  hero.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    snapEl = e.target.closest("[data-snap]");
    setLabel();
  });

  hero.addEventListener("mouseleave", () => {
    active = false;
    snapEl = null;
    r.classList.remove("on");
  });
})();
