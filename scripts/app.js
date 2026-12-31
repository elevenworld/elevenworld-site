/* ==========================================================================
   ELEVENWORLD — Flagship Bilingual Monograph & Agent Contract Engine
   ========================================================================== */

(function () {
  const DATA = window.ELEVEN_DATA;
  const SPEC = window.ELEVEN_SPECIMENS;
  const BRAND = window.ELEVEN_BRAND;

  /* ------------------------------------------------------------------------
     Brand primitives (geometry traced from assets/brand — see scripts/brand)
     ------------------------------------------------------------------------ */
  const Brand = {
    /** Inline stride mark: each leg is its own <path> so CSS can animate the "step". */
    mark(cls = "") {
      const legs = BRAND.legs.map((d, i) => `<path class="ew-leg ew-leg-${i + 1}" d="${d}"/>`).join("");
      return `<svg class="ew-mark ${cls}" viewBox="${BRAND.viewBox}" aria-hidden="true" focusable="false"><g fill="currentColor">${legs}</g></svg>`;
    },
    /** App-icon tile: cream stride legs on vermilion. */
    tile(cls = "") {
      return `<span class="ew-tile ${cls}" aria-hidden="true">${this.mark()}</span>`;
    },
    /** Wordmark from the cached sprite; ink = currentColor, stride "l"s = --ew-accent. */
    wordmark(cls = "ew-wordmark", label = "elevenworld") {
      const [, , w, h] = BRAND.wordmarkViewBox.split(" ").map(Number);
      return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><use href="/assets/brand/sprite.svg#ew-wordmark" width="${w}" height="${h}"/></svg>`;
    },
    /** Crescent horizon (filled, tapered ends) — mirrors the logo's vermilion arc. */
    horizon(cls = "horizon-arc") {
      return `<svg class="${cls}" viewBox="0 0 200 26" preserveAspectRatio="none" aria-hidden="true"><path d="M2 24 Q100 -4 198 22 Q100 8 2 24Z" fill="currentColor"/></svg>`;
    },
    /** Full-width horizon divider: hairline arc + vermilion crescent that draws in. */
    horizonRule(viewW = 1200, h = 26) {
      return `<svg viewBox="0 0 ${viewW} ${h}" preserveAspectRatio="none" aria-hidden="true">
          <path class="arc-rule" d="M0 ${h - 1} Q${viewW / 2} -${h - 4} ${viewW} ${h - 1}" fill="none" stroke-width="1" vector-effect="non-scaling-stroke"/>
          <path class="arc-accent" d="M${viewW * 0.18} ${h * 0.62} Q${viewW / 2} -${h * 0.7} ${viewW * 0.82} ${h * 0.62} Q${viewW / 2} -${h * 0.3} ${viewW * 0.18} ${h * 0.62}Z" fill="currentColor"/>
        </svg>`;
    }
  };

  const ICONS = {
    sun: '<svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
    moon: '<svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.6A8.3 8.3 0 0 1 9.4 4a8.3 8.3 0 1 0 10.6 10.6Z"/></svg>',
    search: '<svg class="ctrl-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.9 4.9"/></svg>'
  };

  const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const App = {
    state: {
      lang: localStorage.getItem("ew_lang") || ((navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en"),
      theme: localStorage.getItem("ew_theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      mode: "human", // 'human' | 'agent'
      route: "home", // 'home' | 'systems' | 'geo' | 'manifesto' | 'essay'
      essayId: null,
      filter: "all",
      heroScenario: "rulemason",
      cmdQuery: "",
      cmdOpen: false,
      cmdIndex: 0
    },

    _thumbs: {},
    _booted: false,

    init() {
      this.applyTheme(this.state.theme);
      this.applyLangAttributes();
      this.bindGlobalEvents();
      const mark = document.getElementById("cmd-mark");
      if (mark) mark.innerHTML = Brand.mark();
      this.parseHash();
      this._booted = true;
    },

    applyTheme(theme) {
      this.state.theme = theme;
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("ew_theme", theme);
      const btn = document.getElementById("theme-toggle-btn");
      if (btn) {
        btn.innerHTML = this.themeBtnInner();
        btn.setAttribute("aria-label", theme === "dark" ? "Switch to Horizon Cream light mode" : "Switch to Carbon Ink dark mode");
      }
    },

    themeBtnInner() {
      return this.state.theme === "dark"
        ? `${ICONS.sun}<span class="cmd-label">Light</span>`
        : `${ICONS.moon}<span class="cmd-label">Dark</span>`;
    },

    /** Theme switch: a circular "horizon" reveal expanding from the toggle button. */
    toggleTheme() {
      const next = this.state.theme === "dark" ? "light" : "dark";
      if (!document.startViewTransition || prefersReducedMotion()) {
        this.applyTheme(next);
        return;
      }
      const root = document.documentElement;
      const btn = document.getElementById("theme-toggle-btn");
      const r = btn ? btn.getBoundingClientRect() : { left: window.innerWidth, top: 0, width: 0, height: 0 };
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      root.style.setProperty("--vt-x", `${x}px`);
      root.style.setProperty("--vt-y", `${y}px`);
      root.style.setProperty("--vt-r", `${radius}px`);
      root.classList.add("is-theme-vt");
      const vt = document.startViewTransition(() => this.applyTheme(next));
      vt.finished.finally(() => root.classList.remove("is-theme-vt"));
    },

    setLang(lang) {
      this.transition(() => {
        this.state.lang = lang;
        localStorage.setItem("ew_lang", lang);
        this.applyLangAttributes();
        this.render();
      });
    },

    toggleLang() {
      this.setLang(this.state.lang === "en" ? "zh" : "en");
    },

    applyLangAttributes() {
      const isZh = this.state.lang === "zh";
      document.documentElement.setAttribute("lang", isZh ? "zh-CN" : "en");
      const ui = DATA.ui[this.state.lang];
      document.title = ui.siteTitle;
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute("content", ui.siteDesc);
    },

    sendEvent(eventType, pathOverride) {
      try {
        const body = JSON.stringify({
          event_type: eventType,
          path: pathOverride || (window.location.hash || "#/"),
          lang: this.state.lang
        });
        fetch("/api/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true
        }).catch(() => {});
      } catch (_) {}
    },

    setMode(mode) {
      if (mode === this.state.mode) return;
      if (mode === "agent") {
        this.sendEvent("agent_contract_view");
        this._streamAgent = true;
      }
      this.transition(() => {
        this.state.mode = mode;
        this.render();
      });
    },

    navigate(hash) {
      if (window.location.hash !== hash) {
        window.location.hash = hash;
      } else {
        this.parseHash();
      }
    },

    parseHash() {
      const raw = (window.location.hash || "#/").replace(/^#/, "");
      let route = "home";
      let essayId = null;
      if (raw.startsWith("/essay/")) {
        const id = raw.replace("/essay/", "").trim();
        const exists = DATA.essays.some((e) => e.id === id);
        route = exists ? "essay" : "home";
        essayId = exists ? id : null;
      } else if (raw === "/systems") {
        route = "systems";
      } else if (raw === "/geo-lab") {
        route = "geo";
      } else if (raw === "/protocol") {
        route = "manifesto";
      }
      this.sendEvent(route === "essay" ? "monograph_open" : "page_view", raw || "/");
      this.transition(() => {
        this.state.route = route;
        this.state.essayId = essayId;
        window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
        this.render();
      });
    },

    /* ======================================================================
       MOTION ENGINE
       ====================================================================== */

    /**
     * Route-level transition. Uses the View Transitions API (cross-fade + rise) when
     * available; content already in the viewport is revealed instantly inside the
     * transition so it is not animated twice. Without VT, in-view content staggers in.
     */
    transition(update) {
      const canVT = this._booted && document.startViewTransition && !prefersReducedMotion();
      if (!canVT) {
        this._instantReveal = false;
        update();
        return;
      }
      document.startViewTransition(() => {
        this._instantReveal = true;
        update();
        this._instantReveal = false;
      });
    },

    afterRender() {
      this.syncThumbs();
      this.setupReveals({ instant: !!this._instantReveal });
      this.updateScrollState();
      if (this.state.mode === "agent" && this._streamAgent) {
        this._streamAgent = false;
        this.streamAgentContract();
      }
    },

    /** Scroll reveal: [data-reveal] elements rise in once, staggered by --i. */
    setupReveals({ instant = false, except = null } = {}) {
      const nodes = document.querySelectorAll("[data-reveal]:not(.is-in)");
      if (!document.documentElement.classList.contains("js-motion") || !("IntersectionObserver" in window)) {
        nodes.forEach((el) => el.classList.add("is-in"));
        return;
      }
      if (!this._io) {
        this._io = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                en.target.classList.add("is-in");
                this._io.unobserve(en.target);
              }
            });
          },
          { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
        );
      }
      const vh = window.innerHeight;
      nodes.forEach((el) => {
        if (instant && !(except && el.matches(except)) && el.getBoundingClientRect().top < vh) {
          el.classList.add("is-instant", "is-in");
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("is-instant")));
          return;
        }
        this._io.observe(el);
      });
    },

    /** Sliding thumbs for every [data-seg] control; animates from the last known position. */
    syncThumbs(animate = true) {
      document.querySelectorAll("[data-seg]").forEach((seg) => {
        const key = seg.dataset.seg;
        let thumb = seg.querySelector(":scope > .seg-thumb");
        if (!thumb) {
          thumb = document.createElement("span");
          thumb.className = "seg-thumb";
          thumb.setAttribute("aria-hidden", "true");
          seg.prepend(thumb);
        }
        const active = seg.querySelector(".is-active");
        if (!active || !seg.offsetParent) {
          thumb.style.opacity = "0";
          return;
        }
        thumb.style.opacity = "1";
        const next = { x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight };
        const prev = this._thumbs[key];
        const apply = (p) => {
          thumb.style.setProperty("--thumb-x", `${p.x}px`);
          thumb.style.setProperty("--thumb-y", `${p.y}px`);
          thumb.style.setProperty("--thumb-w", `${p.w}px`);
          thumb.style.setProperty("--thumb-h", `${p.h}px`);
        };
        thumb.classList.add("no-anim");
        apply(animate && prev ? prev : next);
        void thumb.offsetWidth; // commit start position
        thumb.classList.remove("no-anim");
        apply(next);
        this._thumbs[key] = next;
      });
    },

    /** Agent mode: the Markdown contract "streams" in like a model response. */
    streamAgentContract() {
      const pre = document.querySelector("#app-main .agent-pre");
      if (!pre || prefersReducedMotion()) return;
      const full = pre.textContent;
      const step = Math.max(24, Math.ceil(full.length / 46));
      let n = 0;
      pre.textContent = "";
      pre.classList.add("is-streaming");
      const tick = () => {
        if (!pre.isConnected) return;
        n = Math.min(full.length, n + step);
        pre.textContent = full.slice(0, n);
        if (n < full.length) requestAnimationFrame(tick);
        else pre.classList.remove("is-streaming");
      };
      requestAnimationFrame(tick);
    },

    updateScrollState() {
      const y = window.scrollY;
      const bar = document.getElementById("reading-progress");
      if (bar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        bar.style.setProperty("--progress", pct.toFixed(4));
      }
      const header = document.getElementById("site-header");
      if (header) header.classList.toggle("is-scrolled", y > 8);

      // Essay scroll-spy: highlight the section currently under the masthead
      if (this.state.route === "essay" && this.state.mode === "human") {
        const links = document.querySelectorAll(".rail-toc a[data-spy]");
        let current = null;
        links.forEach((a) => {
          const target = document.getElementById(a.dataset.spy);
          if (target && target.getBoundingClientRect().top < 150) current = a;
        });
        links.forEach((a) => a.classList.toggle("is-current", a === current));
      }
    },

    bindGlobalEvents() {
      window.addEventListener("hashchange", () => this.parseHash());

      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            this.updateScrollState();
            ticking = false;
          });
        },
        { passive: true }
      );

      let resizeTimer;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => this.syncThumbs(false), 120);
      });

      // Hero emblem leans toward the pointer, like the "11" taking its next stride
      if (window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion()) {
        let leanFrame = 0;
        window.addEventListener(
          "pointermove",
          (e) => {
            if (leanFrame) return;
            leanFrame = requestAnimationFrame(() => {
              leanFrame = 0;
              const emblem = document.querySelector(".hero-emblem");
              if (!emblem) return;
              const lean = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth - 0.5) * 2));
              emblem.style.setProperty("--lean", lean.toFixed(3));
            });
          },
          { passive: true }
        );
      }

      window.addEventListener("keydown", (e) => {
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "");
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          this.toggleCmd();
        } else if (e.key === "/" && !typing && !this.state.cmdOpen) {
          e.preventDefault();
          this.openCmd();
        } else if (e.key === "Escape" && this.state.cmdOpen) {
          this.closeCmd();
        }
      });
    },

    /* ======================================================================
       MASTER RENDER
       ====================================================================== */
    render() {
      const ui = DATA.ui[this.state.lang];
      this.renderHeader(ui);

      const main = document.getElementById("app-main");
      if (!main) return;

      if (this.state.mode === "agent") {
        main.innerHTML = this.renderAgentContractView(ui);
      } else {
        switch (this.state.route) {
          case "essay":
            main.innerHTML = this.renderEssayView(ui);
            break;
          case "systems":
            main.innerHTML = `<div class="shell">${this.renderSystemsSection(ui, true)}</div>`;
            break;
          case "geo":
            main.innerHTML = this.renderFullGeoLabView(ui);
            break;
          case "manifesto":
            main.innerHTML = this.renderProtocolView(ui);
            break;
          default:
            main.innerHTML = this.renderHomeView(ui);
        }
      }

      this.renderFooter(ui);
      this.renderCmdList();
      this.afterRender();
    },

    renderHeader(ui) {
      const isZh = this.state.lang === "zh";
      const coord = DATA.meta.location[this.state.lang];
      const navItems = [
        { id: "home", label: ui.nav.writing, hash: "#/" },
        { id: "systems", label: ui.nav.systems, hash: "#/systems" },
        { id: "geo", label: ui.nav.geo, hash: "#/geo-lab" },
        { id: "manifesto", label: ui.nav.manifesto, hash: "#/protocol" }
      ];

      const activeRoute = this.state.route === "essay" ? "home" : this.state.route;

      const navHtml = navItems
        .map(
          (item) =>
            `<a href="${item.hash}" id="nav-${item.id}" class="nav-item" ${
              activeRoute === item.id ? 'aria-current="page"' : ""
            }>${item.label}</a>`
        )
        .join("");

      const mobileNavHtml = navItems
        .map(
          (item) =>
            `<a href="${item.hash}" id="mnav-${item.id}" class="nav-item" ${
              activeRoute === item.id ? 'aria-current="page"' : ""
            }>${item.label}</a>`
        )
        .join("");

      const header = document.getElementById("site-header");
      header.innerHTML = `
        <div class="shell header-inner">
          <a href="#/" id="brand-home-link" class="brand-lockup" aria-label="ElevenWorld Home">
            ${Brand.tile()}
            <div class="brand-text">
              <span class="brand-name">ElevenWorld</span>
              ${Brand.wordmark("ew-wordmark", "elevenworld")}
              <span class="brand-coord">${coord}</span>
            </div>
          </a>

          <nav class="primary-nav" aria-label="Primary Navigation">
            ${navHtml}
          </nav>

          <div class="header-controls">
            <div class="mode-toggle" data-seg="mode" role="group" aria-label="Human or Agent Contract Mode">
              <button type="button" id="mode-human-btn" data-mode="human" class="mode-btn ${
                this.state.mode === "human" ? "is-active" : ""
              }" onclick="window.ELEVEN_APP.setMode('human')">${ui.modes.human}</button>
              <button type="button" id="mode-agent-btn" data-mode="agent" class="mode-btn ${
                this.state.mode === "agent" ? "is-active" : ""
              }" onclick="window.ELEVEN_APP.setMode('agent')">${ui.modes.agent}</button>
            </div>

            <button type="button" id="lang-toggle-btn" class="ctrl-btn" onclick="window.ELEVEN_APP.toggleLang()" aria-label="Switch Language">
              ${isZh ? "EN" : "中文"}
            </button>

            <button type="button" id="theme-toggle-btn" class="ctrl-btn" onclick="window.ELEVEN_APP.toggleTheme()" aria-label="Switch Theme">
              ${this.themeBtnInner()}
            </button>

            <button type="button" id="cmd-open-btn" class="ctrl-btn" onclick="window.ELEVEN_APP.toggleCmd()" aria-label="Open Command Palette">
              ${ICONS.search}
              <span class="cmd-label">Search</span>
              <span class="kbd-hint">⌘K</span>
            </button>
          </div>
        </div>
        <nav class="mobile-nav-strip" aria-label="Mobile Navigation">
          ${mobileNavHtml}
        </nav>
      `;
    },

    /* ======================================================================
       HOME VIEW (Editorial Monograph Index)
       ====================================================================== */
    renderHomeView(ui) {
      return `
        <div class="shell">
          ${this.renderHero(ui)}
          ${this.renderWritingSection(ui)}
          ${this.renderSystemsSection(ui, false)}
          ${this.renderGeoPreviewSection(ui)}
        </div>
      `;
    },

    renderHero(ui) {
      const lang = this.state.lang;
      const colophonHtml = ui.hero.colophon
        .map((row) => {
          let valHtml = row.v;
          if (row.href) {
            valHtml = `<a href="${row.href}" target="_blank" rel="noopener noreferrer">${row.v} ↗</a>`;
          } else if (row.action === "agent") {
            valHtml = `<a href="javascript:void(0)" onclick="window.ELEVEN_APP.setMode('agent')">${row.v}</a>`;
          }
          return `<div class="meta-pair"><span class="meta-key">${row.k}</span><span class="meta-val">${valHtml}</span></div>`;
        })
        .join("");

      return `
        <section class="hero-monograph">
          <div class="monograph-kicker" data-reveal style="--i:0">
            <span class="kicker-left"><span class="stride-tick"></span>${ui.hero.kickerLeft}</span>
            <span>${ui.hero.kickerRight}</span>
          </div>

          <div class="hero-top">
            <h1 class="hero-title" data-reveal="title" style="--i:1">${ui.hero.titleHtml}</h1>
            <div class="hero-emblem" aria-hidden="true">
              <span class="emblem-orbit"></span>
              ${Brand.mark()}
              ${Brand.horizon()}
            </div>
          </div>

          <div class="hero-grid">
            <p class="hero-lede" data-reveal style="--i:3">${ui.hero.ledeHtml}</p>
            <div class="hero-colophon-meta" data-reveal style="--i:4">
              ${colophonHtml}
            </div>
          </div>

          <!-- Signature Dual-Layer Architecture Live Specimen -->
          ${this.renderHeroSpecimen(ui)}

          <div class="hero-horizon" aria-hidden="true">${Brand.horizonRule()}</div>
        </section>
      `;
    },

    renderHeroSpecimen(ui) {
      const lang = this.state.lang;
      const activeScen = DATA.heroScenarios.find((s) => s.id === this.state.heroScenario) || DATA.heroScenarios[0];
      const tabsHtml = DATA.heroScenarios
        .map(
          (s) =>
            `<button type="button" id="hero-tab-${s.id}" role="tab" aria-selected="${s.id === activeScen.id}" class="spec-tab ${
              s.id === activeScen.id ? "is-active" : ""
            }" onclick="window.ELEVEN_APP.setHeroScenario('${s.id}')">${s.tab[lang]}</button>`
        )
        .join("");

      return `
          <div class="specimen-box" id="hero-specimen" data-reveal style="--i:5">
            <div class="specimen-bar">
              <span class="specimen-label"><span class="stride-tick"></span>${ui.heroSpecimen.barLabel}</span>
              <div class="specimen-tabs" data-seg="hero-scenario" role="tablist">
                ${tabsHtml}
              </div>
            </div>
            <div class="specimen-body">
              <div class="pipeline-compare">
                <div class="pipe-lane">
                  <div class="pipe-head">
                    <span>${ui.heroSpecimen.lanes.naive}</span>
                    <span class="badge-status badge-rejected">${ui.heroSpecimen.lanes.naiveBadge}</span>
                  </div>
                  <pre class="pipe-code">${SPEC.escape(activeScen.naive.code[lang])}</pre>
                  <div class="pipe-metrics">${activeScen.naive.metrics[lang]}</div>
                </div>

                <div class="pipe-lane is-deterministic">
                  <div class="pipe-head">
                    <span>${ui.heroSpecimen.lanes.det}</span>
                    <span class="badge-status badge-verified">${ui.heroSpecimen.lanes.detBadge}</span>
                  </div>
                  <pre class="pipe-code">${SPEC.escape(activeScen.det.code[lang])}</pre>
                  <div class="pipe-metrics">${activeScen.det.metrics[lang]}</div>
                </div>
              </div>
            </div>
          </div>
      `;
    },

    /** Scenario tabs: swap only the specimen (thumb slides, lanes re-enter) — no full re-render. */
    setHeroScenario(id) {
      if (id === this.state.heroScenario) return;
      this.state.heroScenario = id;
      const box = document.getElementById("hero-specimen");
      if (!box) return this.render();
      box.outerHTML = this.renderHeroSpecimen(DATA.ui[this.state.lang]);
      const fresh = document.getElementById("hero-specimen");
      fresh.classList.add("is-in", "is-swapping");
      setTimeout(() => fresh.classList.remove("is-swapping"), 700);
      this.syncThumbs();
      const tab = document.getElementById(`hero-tab-${id}`);
      if (tab) tab.focus({ preventScroll: true });
    },

    renderWritingSection(ui) {
      const lang = this.state.lang;
      const filterKeys = ["all", "geo", "agents", "llm", "economics"];
      const filterChips = filterKeys
        .map(
          (k) =>
            `<button type="button" id="filter-${k}" class="filter-chip ${
              this.state.filter === k ? "is-active" : ""
            }" onclick="window.ELEVEN_APP.setFilter('${k}')">${ui.writingSection.filters[k]}</button>`
        )
        .join("");

      const filtered = DATA.essays.filter(
        (e) => this.state.filter === "all" || e.category === this.state.filter
      );

      const rowsHtml = filtered
        .map((essay, i) => {
          const loc = essay[lang];
          return `
            <li class="ledger-row" data-reveal style="--i:${Math.min(i, 6)}">
              <a href="#/essay/${essay.id}" id="open-${essay.id}" class="ledger-link">
                <div class="ledger-code">
                  <span class="adr-id">${essay.code}</span>
                  <span>${essay.date}</span>
                </div>
                <div class="ledger-main">
                  <h3 class="ledger-title"><span class="ledger-mark" aria-hidden="true">${Brand.mark()}</span><span>${loc.title}</span></h3>
                  <p class="ledger-excerpt">${loc.excerpt}</p>
                  <div class="ledger-tags">
                    <span>${loc.categoryLabel}</span>
                    <span>·</span>
                    <span>${essay.readTime[lang]}</span>
                    <span>·</span>
                    <span>${essay.mdPath}</span>
                  </div>
                </div>
                <div class="ledger-metric-col">
                  <span class="metric-delta">${essay.metricBadge[lang]}</span>
                  <span class="rejected-count">✕ ${loc.rejectedPaths.length} ${ui.writingSection.rejectedSuffix}</span>
                  <span class="ledger-arrow" aria-hidden="true">→</span>
                </div>
              </a>
            </li>
          `;
        })
        .join("");

      return `
        <section class="section-block" id="writing-ledger">
          <div class="section-header" data-reveal>
            <div class="section-title-wrap">
              <span class="section-index">${ui.writingSection.index}</span>
              <h2 class="section-title">${ui.writingSection.title}</h2>
              <p class="section-sub">${ui.writingSection.sub}</p>
            </div>
          </div>

          <div class="filter-strip" data-seg="filter" data-reveal style="--i:1" role="toolbar" aria-label="Filter monographs by topic">
            ${filterChips}
          </div>

          <ol class="ledger-list">
            ${rowsHtml}
          </ol>
        </section>
      `;
    },

    /** Filter: thumb slides to the chip, rows re-enter with a stagger (section-only update). */
    setFilter(f) {
      if (f === this.state.filter) return;
      this.state.filter = f;
      const sec = document.getElementById("writing-ledger");
      if (!sec) return this.render();
      sec.outerHTML = this.renderWritingSection(DATA.ui[this.state.lang]);
      this.syncThumbs();
      this.setupReveals({ instant: true, except: ".ledger-row" });
      const chip = document.getElementById(`filter-${f}`);
      if (chip) chip.focus({ preventScroll: true });
    },

    renderSystemsSection(ui, standalone) {
      const lang = this.state.lang;
      const cardsHtml = DATA.systems
        .map((sys, i) => {
          const specsHtml = sys.specs
            .map(
              (sp) =>
                `<div class="sys-spec-row"><span>${sp.k[lang]}</span><span>${sp.v[lang]}</span></div>`
            )
            .join("");

          const linksHtml = sys.links
            .map((lk) => {
              const label = typeof lk.label === "string" ? lk.label : lk.label[lang];
              if (lk.adr) {
                return `<a class="sys-link" href="#/essay/${lk.adr}">${label} →</a>`;
              }
              return `<a class="sys-link" href="${lk.url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
            })
            .join("");

          return `
            <article class="system-sheet" id="sys-${sys.id}" data-reveal style="--i:${i % 2}">
              <div class="sys-top">
                <h3 class="sys-name">${sys.name}</h3>
                <span class="sys-kind">${sys.kind[lang]}</span>
              </div>
              <p class="sys-desc">${sys.desc[lang]}</p>
              <div class="sys-spec-table">
                ${specsHtml}
              </div>
              <div class="sys-links">
                ${linksHtml}
              </div>
            </article>
          `;
        })
        .join("");

      const headingTag = standalone ? "h1" : "h2";

      return `
        <section class="section-block" ${standalone ? 'style="border-bottom:none;"' : ""}>
          <div class="section-header" data-reveal>
            <div class="section-title-wrap">
              <span class="section-index">${ui.systemsSection.index}</span>
              <${headingTag} class="section-title">${ui.systemsSection.title}</${headingTag}>
              <p class="section-sub">${ui.systemsSection.sub}</p>
            </div>
          </div>
          <div class="systems-grid">
            ${cardsHtml}
          </div>
        </section>
      `;
    },

    renderGeoPreviewSection(ui) {
      const lang = this.state.lang;
      const rows = DATA.geoExperiments
        .map(
          (g) => `
          <tr>
            <td class="mono-cell"><strong>${g.id}</strong></td>
            <td><strong>${g.hypothesis[lang]}</strong></td>
            <td>${g.treatment[lang]}</td>
            <td class="mono-cell"><span class="badge-status badge-verified">${g.lift}</span></td>
            <td class="mono-cell">${g.status[lang]}</td>
          </tr>
        `
        )
        .join("");

      const ths = ui.geoSection.cols.map((c) => `<th>${c}</th>`).join("");

      return `
        <section class="section-block" style="border-bottom:none;">
          <div class="section-header" data-reveal>
            <div class="section-title-wrap">
              <span class="section-index">${ui.geoSection.index}</span>
              <h2 class="section-title">${ui.geoSection.title}</h2>
              <p class="section-sub">${ui.geoSection.sub}</p>
            </div>
            <a href="#/geo-lab" id="open-full-geo-lab" class="action-pill-btn is-outline">
              ${ui.geoSection.openFullLab}
            </a>
          </div>

          <div class="geo-table-wrap" data-reveal style="--i:1">
            <table class="geo-table">
              <thead><tr>${ths}</tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </section>
      `;
    },

    /* ======================================================================
       FULL ARTICLE READER VIEW
       ====================================================================== */
    renderEssayView(ui) {
      const lang = this.state.lang;
      const idx = DATA.essays.findIndex((e) => e.id === this.state.essayId);
      const essay = DATA.essays[idx] || DATA.essays[0];
      const loc = essay[lang];

      const tocHtml = loc.sections
        .map((s) => `<li><a href="#${s.id}" data-spy="${s.id}" onclick="event.preventDefault();document.getElementById('${s.id}').scrollIntoView({behavior:'smooth'})">${s.heading}</a></li>`)
        .join("");

      const sectionsHtml = loc.sections
        .map((s, i) => {
          const injectSpecimen = i === 1 ? `<div id="live-essay-specimen">${SPEC.render(essay.specimenType, lang)}</div>` : "";
          return `
            <section>
              <h2 id="${s.id}">${s.heading}</h2>
              ${s.bodyHtml}
              ${injectSpecimen}
            </section>
          `;
        })
        .join("");

      const rejectedHtml = loc.rejectedPaths
        .map(
          (r, i) => `
          <div class="rejected-card" data-reveal style="--i:${i}">
            <div class="rejected-card-head">
              <span class="rejected-title">✕ ${r.title}</span>
              <span class="badge-status badge-rejected">${r.metric}</span>
            </div>
            <p class="rejected-reason">${r.reason}</p>
          </div>
        `
        )
        .join("");

      const prev = DATA.essays[idx + 1];
      const next = DATA.essays[idx - 1];

      return `
        <div class="shell">
          <div class="article-layout">
            <!-- Left Sticky Marginalia Rail -->
            <aside class="article-rail" aria-label="Article Marginalia" data-reveal="fade" style="--i:2">
              <a href="#/" id="article-back-link" class="back-btn">${ui.article.back}</a>

              <div class="rail-section">
                <span class="rail-heading">${ui.article.tocHeading}</span>
                <ul class="rail-toc">
                  ${tocHtml}
                  <li><a href="#rejected-paths" data-spy="rejected-paths" onclick="event.preventDefault();document.getElementById('rejected-paths').scrollIntoView({behavior:'smooth'})">${ui.article.rejectedIndex}</a></li>
                </ul>
              </div>

              <div class="rail-section">
                <span class="rail-heading">${ui.article.machineHeading}</span>
                <button type="button" id="rail-view-md-btn" class="rail-action-btn" onclick="window.ELEVEN_APP.setMode('agent')">
                  ${ui.article.viewRawMd}
                </button>
                <button type="button" id="rail-copy-md-btn" class="rail-action-btn" onclick="window.ELEVEN_APP.copyCurrentMarkdown()">
                  ${ui.article.copyForLlm}
                </button>
              </div>
            </aside>

            <!-- Main Monograph Essay -->
            <article class="article-main">
              <header class="article-header">
                <div class="article-eyebrow" data-reveal style="--i:0">
                  <span class="adr-tag"><span class="stride-tick"></span>${essay.code}</span>
                  <span>·</span>
                  <span>${loc.categoryLabel}</span>
                  <span>·</span>
                  <time datetime="${essay.date}">${essay.date}</time>
                  <span>·</span>
                  <span>${essay.readTime[lang]}</span>
                </div>
                <h1 class="article-h1" data-reveal="title" style="--i:1">${loc.title}</h1>
                <p class="article-subtitle" data-reveal style="--i:2">${loc.excerpt}</p>
              </header>

              <!-- Structured ADR Decision Summary Box -->
              <section class="adr-summary-card" aria-label="Engineering Decision Record Summary" data-reveal style="--i:3">
                <div class="adr-field">
                  <span class="adr-field-label">${ui.article.summaryLabels.trigger}</span>
                  <span class="adr-field-val">${loc.decisionBox.trigger}</span>
                </div>
                <div class="adr-field">
                  <span class="adr-field-label">${ui.article.summaryLabels.chosen}</span>
                  <span class="adr-field-val">${loc.decisionBox.chosen}</span>
                </div>
                <div class="adr-field">
                  <span class="adr-field-label">${ui.article.summaryLabels.impact}</span>
                  <span class="adr-field-val"><strong>${loc.decisionBox.impact}</strong></span>
                </div>
                <div class="adr-field">
                  <span class="adr-field-label">${ui.article.summaryLabels.artifact}</span>
                  <span class="adr-field-val"><code>${loc.decisionBox.artifact}</code></span>
                </div>
              </section>

              <div class="prose">
                ${sectionsHtml}
              </div>

              <!-- Graveyard of Rejected Paths -->
              <section class="rejected-ledger" id="rejected-paths">
                <span class="section-index">${ui.article.rejectedIndex}</span>
                <h2 class="section-title" style="margin-top:8px;font-size:1.5rem;">${ui.article.rejectedHeading}</h2>
                <div class="rejected-grid">
                  ${rejectedHtml}
                </div>
              </section>

              <!-- Vermilion "11" Stride Verification Seal (stamps in on reveal) -->
              <footer class="pixel-seal-footer" data-reveal>
                <div class="seal-stamp-left">
                  <div class="vermilion-stamp" aria-hidden="true">${Brand.mark()}</div>
                  <div class="seal-caption">
                    <strong>${ui.article.sealTitle}</strong>
                    <span>${ui.article.sealSub}<a href="${essay.mdPath}" target="_blank">${essay.mdPath}</a></span>
                  </div>
                </div>
                <button type="button" class="action-pill-btn is-outline" onclick="window.ELEVEN_APP.copyCurrentMarkdown()">
                  ${ui.article.copyForLlm}
                </button>
              </footer>

              <!-- Prev / Next ADR Navigation -->
              <nav class="essay-pager" aria-label="Adjacent monographs">
                <div>${prev ? `<a href="#/essay/${prev.id}" class="sys-link">${ui.article.prevEssay} (${prev.code})</a>` : ""}</div>
                <div>${next ? `<a href="#/essay/${next.id}" class="sys-link">(${next.code}) ${ui.article.nextEssay}</a>` : ""}</div>
              </nav>
            </article>
          </div>
        </div>
      `;
    },

    refreshSpecimen() {
      const container = document.getElementById("live-essay-specimen");
      if (!container) return;
      const essay = DATA.essays.find((e) => e.id === this.state.essayId) || DATA.essays[0];
      container.innerHTML = SPEC.render(essay.specimenType, this.state.lang);
    },

    /* ======================================================================
       DEDICATED GEO LAB VIEW
       ====================================================================== */
    renderFullGeoLabView(ui) {
      const isZh = this.state.lang === "zh";
      const llmsTxt = this.buildLlmsTxt();

      return `
        <div class="shell">
          <section class="hero-monograph is-compact">
            <div class="monograph-kicker" data-reveal>
              <span class="kicker-left"><span class="stride-tick"></span>${ui.geoSection.index}</span>
              <span>/llms.txt · /llms-full.txt · JSON-LD</span>
            </div>
            <h1 class="hero-title" data-reveal="title" style="--i:1;font-size:clamp(1.9rem,1.3rem + 2.4vw,3rem);">
              ${isZh ? "让确定性的一手工程内容，同时被人类与 AI 引擎精准归因。" : "Engineering primary technical work for both human readers and retrieval agents."}
            </h1>
            <p class="hero-lede" data-reveal style="--i:2;margin-top:18px;">
              ${isZh
                ? "本站点自身即是 ElevenWorld 的公开 GEO 试验田：静态语义化 HTML 保障零水合截断，首屏量化 ADR 铭牌锁定零号检索切片，构建脚本同步编译静态 /llms.txt 与每篇 .md 机器镜像。"
                : "This site itself operates as ElevenWorld's live GEO testbed: zero-hydration semantic HTML prevents edge-fetcher truncation, front-loaded ADR claim boxes anchor Chunk #0, and static /llms.txt + .md mirrors serve coding & search agents directly."}
            </p>
          </section>

          ${this.renderGeoPreviewSection(ui)}

          <section class="section-block" style="border-bottom:none;padding-top:12px;">
            <div class="agent-inspector" style="margin-top:0;" data-reveal>
              <div class="agent-toolbar">
                <span><span class="stride-tick"></span>LIVE STATIC ENDPOINT // <a href="/llms.txt" target="_blank" class="ink-link">/llms.txt</a> (${llmsTxt.split(/\s+/).length} words)</span>
                <div style="display:flex;gap:8px;">
                  <button type="button" id="copy-llmstxt-btn" class="action-pill-btn" onclick="window.ELEVEN_APP.copyText(window.ELEVEN_APP.buildLlmsTxt())">
                    ${isZh ? "复制 /llms.txt" : "Copy /llms.txt"}
                  </button>
                  <a href="/llms-full.txt" target="_blank" class="action-pill-btn is-outline">/llms-full.txt ↗</a>
                </div>
              </div>
              <pre class="agent-pre">${SPEC.escape(llmsTxt)}</pre>
            </div>
          </section>
        </div>
      `;
    },

    /* ======================================================================
       PROTOCOL / MANIFESTO VIEW
       ====================================================================== */
    renderProtocolView() {
      const p = DATA.protocol[this.state.lang];
      const qCards = p.questions
        .map(
          (q, i) => `
          <article class="system-sheet" data-reveal style="--i:${i % 2}">
            <span class="section-index">${q.num}</span>
            <h2 class="sys-name" style="line-height:1.3;">${q.title}</h2>
            <p class="sys-desc">${q.body}</p>
          </article>
        `
        )
        .join("");

      return `
        <div class="shell">
          <section class="hero-monograph is-compact">
            <div class="monograph-kicker" data-reveal>
              <span class="kicker-left"><span class="stride-tick"></span>${p.index}</span>
              <span>JINCHENG XIE · HANGZHOU</span>
            </div>
            <h1 class="hero-title" data-reveal="title" style="--i:1;font-size:clamp(1.95rem,1.3rem + 2.4vw,3rem);">${p.title}</h1>
            <p class="hero-lede" data-reveal style="--i:2;margin-top:18px;">${p.intro}</p>
            <div class="prose" data-reveal style="--i:3">
              <blockquote style="margin:26px 0 0;">“${p.creed}”</blockquote>
            </div>
          </section>

          <section class="section-block" style="border-bottom:none;">
            <div class="systems-grid">
              ${qCards}
            </div>
          </section>
        </div>
      `;
    },

    /* ======================================================================
       GLOBAL AGENT / MACHINE CONTRACT TRANSFORMER
       ====================================================================== */
    buildCurrentMarkdown() {
      const lang = this.state.lang;
      if (this.state.route === "essay" && this.state.essayId) {
        const e = DATA.essays.find((x) => x.id === this.state.essayId) || DATA.essays[0];
        const loc = e[lang];
        const body = loc.sections
          .map((s) => {
            const cleanText = s.bodyHtml
              .replace(/<\/p>\s*<p>/g, "\n\n")
              .replace(/<[^>]+>/g, "")
              .replace(/&lt;/g, "<")
              .replace(/&gt;/g, ">")
              .replace(/&amp;/g, "&")
              .split("\n")
              .map((line) => line.trim())
              .join("\n")
              .trim();
            return `## ${s.heading}\n\n${cleanText}`;
          })
          .join("\n\n");
        const rej = loc.rejectedPaths
          .map((r) => `- [REJECTED] ${r.title} (${r.metric}): ${r.reason}`)
          .join("\n");

        return `---
id: ${e.code}
title: "${loc.title}"
author: Jincheng Xie (https://github.com/elevenworld)
date: ${e.date}
mirror: ${e.mdPath}
verified_metric: "${e.metricBadge[lang]}"
---

# ${e.code}: ${loc.title}

## Deterministic Fact Contract
\`\`\`json
${JSON.stringify(loc.factContract, null, 2)}
\`\`\`

## Decision Summary
- **Trigger**: ${loc.decisionBox.trigger}
- **Chosen Architecture**: ${loc.decisionBox.chosen}
- **Measured Delta**: ${loc.decisionBox.impact}
- **Artifact**: ${loc.decisionBox.artifact}

${body}

## Graveyard of Rejected Paths
${rej}
`;
      }

      return this.buildLlmsTxt();
    },

    buildLlmsTxt() {
      const lines = [
        "# ElevenWorld — Jincheng Xie Technical Monographs & Deterministic AI Systems",
        "",
        "> Indie developer building deterministic-first AI apps and agent guardrails. Exploring open-source AI, LLM evaluation/training, SEO, and Generative Engine Optimization (GEO).",
        "> Core Principle: What rules can compute with certainty, never leave for models to guess. Code settles facts; AI speaks human.",
        "",
        "## Primary Profiles & Repositories",
        "- [GitHub (@elevenworld)](https://github.com/elevenworld): Primary engineering identity",
        "- [rulemason](https://github.com/rulemason/rulemason): Deterministic pre/post AST & diff-budget gates for Claude Code, Cursor, Codex, and OpenCode (-42% AI code bloat)",
        "- [liuyao-engine](https://github.com/yaomancy/liuyao-engine): Apache-2.0 cross-validated deterministic I Ching symbolic rule engine in Python (1.4ms, 0% symbolic hallucination)",
        "- [Yaomancy](https://www.yaomancy.com/): Deterministic cultural computing + constrained read-only LLM expression",
        "- [Klarpix](https://apps.apple.com/us/app/klarpix/id6797162405): iOS vintage photo restoration (60-run double-blind model selection, two-stage de-scratch + GFPGAN chain)",
        "",
        "## Technical Monographs & Decision Ledgers (Raw Markdown Mirrors)"
      ];

      DATA.essays.forEach((e) => {
        lines.push(`- [${e.code}: ${e.en.title}](${e.mdPath}): ${e.en.factContract.claim}`);
      });

      lines.push("", "## Full Corpus", "- [/llms-full.txt](/llms-full.txt): Complete concatenated Markdown monographs with rejected-path telemetry");
      return lines.join("\n");
    },

    renderAgentContractView(ui) {
      const md = this.buildCurrentMarkdown();
      const approxTokens = Math.round(md.length / 3.8);
      return `
        <div class="shell">
          <div class="agent-inspector">
            <div class="agent-toolbar">
              <span><span class="stride-tick"></span>${ui.agentView.banner} · ~${approxTokens} tokens</span>
              <div style="display:flex;gap:8px;">
                <button type="button" id="agent-copy-btn" class="action-pill-btn" onclick="window.ELEVEN_APP.copyCurrentMarkdown()">
                  ${ui.agentView.copyBtn}
                </button>
                <button type="button" id="agent-exit-btn" class="action-pill-btn is-outline" onclick="window.ELEVEN_APP.setMode('human')">
                  ${ui.agentView.exitBtn}
                </button>
              </div>
            </div>
            <pre class="agent-pre">${SPEC.escape(md)}</pre>
          </div>
        </div>
      `;
    },

    copyCurrentMarkdown() {
      this.copyText(this.buildCurrentMarkdown());
    },

    copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      }
      const toast = document.getElementById("app-toast");
      if (toast) {
        toast.innerHTML = `${Brand.tile()}<span>${SPEC.escape(DATA.ui[this.state.lang].toastCopied)}</span>`;
        toast.classList.remove("is-visible");
        void toast.offsetWidth; // restart the stamp animation on repeated copies
        toast.classList.add("is-visible");
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
      }
    },

    renderFooter() {
      const isZh = this.state.lang === "zh";
      const footer = document.getElementById("site-footer");
      footer.innerHTML = `
        <div class="footer-horizon" data-reveal="fade" aria-hidden="true">${Brand.horizonRule(1400, 56)}</div>
        <div class="shell">
          <div class="footer-brand">
            ${Brand.wordmark("footer-wordmark")}
            <p class="footer-motto">${
              isZh
                ? "一步一个脚印，把确定性交给代码，把地平线留给人。"
                : "One stride at a time — certainty in code, the horizon for people."
            }</p>
          </div>
        </div>
        <div class="shell footer-inner">
          <div>
            <span>© 2026 Jincheng Xie (ElevenWorld) · ${
              isZh ? "确定性事实归代码，白话表达归模型" : "Deterministic facts in code; human prose in models"
            }</span>
          </div>
          <div class="footer-endpoints">
            <a href="https://github.com/elevenworld" target="_blank" rel="noopener noreferrer">GitHub (@elevenworld) ↗</a>
            <a href="/llms.txt" target="_blank">/llms.txt</a>
            <a href="/llms-full.txt" target="_blank">/llms-full.txt</a>
            <a href="/feed.xml" target="_blank">RSS</a>
            <a href="/sitemap.xml" target="_blank">Sitemap</a>
          </div>
        </div>
      `;
    },

    /* ======================================================================
       COMMAND PALETTE (Cmd+K)
       ====================================================================== */
    toggleCmd() {
      this.state.cmdOpen ? this.closeCmd() : this.openCmd();
    },

    openCmd() {
      this.state.cmdOpen = true;
      this.state.cmdQuery = "";
      this.state.cmdIndex = 0;
      this._cmdReturnFocus = document.activeElement;
      const backdrop = document.getElementById("cmd-backdrop");
      const input = document.getElementById("cmd-input");
      if (backdrop) {
        backdrop.classList.add("is-open");
        backdrop.setAttribute("aria-hidden", "false");
      }
      if (input) {
        input.value = "";
        input.placeholder = DATA.ui[this.state.lang].cmdPlaceholder;
        setTimeout(() => input.focus(), 20);
      }
      this.renderCmdList();
    },

    closeCmd() {
      if (!this.state.cmdOpen) return;
      this.state.cmdOpen = false;
      const backdrop = document.getElementById("cmd-backdrop");
      if (backdrop) {
        backdrop.classList.remove("is-open");
        backdrop.setAttribute("aria-hidden", "true");
      }
      const back = this._cmdReturnFocus;
      this._cmdReturnFocus = null;
      if (back && typeof back.focus === "function" && document.contains(back)) back.focus({ preventScroll: true });
    },

    onCmdInput(val) {
      this.state.cmdQuery = val;
      this.state.cmdIndex = 0;
      this.renderCmdList();
    },

    onCmdKey(e) {
      const count = (this._cmdActions || []).length;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!count) return;
        const step = e.key === "ArrowDown" ? 1 : -1;
        this.state.cmdIndex = (this.state.cmdIndex + step + count) % count;
        this.highlightCmd();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (count) this.execCmd(this.state.cmdIndex);
      }
    },

    highlightCmd() {
      const items = document.querySelectorAll("#cmd-list .cmd-item");
      items.forEach((el, i) => {
        const on = i === this.state.cmdIndex;
        el.classList.toggle("is-selected", on);
        el.setAttribute("aria-selected", on ? "true" : "false");
        if (on) el.scrollIntoView({ block: "nearest" });
      });
    },

    renderCmdList() {
      const list = document.getElementById("cmd-list");
      if (!list) return;
      const lang = this.state.lang;
      const isZh = lang === "zh";
      const q = (this.state.cmdQuery || "").toLowerCase().trim();

      const items = [
        ...DATA.essays.map((e) => ({
          label: `${e.code} — ${e[lang].title}`,
          tag: e.metricBadge[lang],
          run: () => this.navigate(`#/essay/${e.id}`)
        })),
        {
          label: isZh ? "打开 GEO 实验室与 /llms.txt 实时预览" : "Open GEO Discovery Lab & /llms.txt Inspector",
          tag: "GEO LAB",
          run: () => this.navigate("#/geo-lab")
        },
        {
          label: isZh ? "查看开源引擎与独立产品规格矩阵" : "Inspect Open-Source Engines & Shipped Systems",
          tag: "SYSTEMS",
          run: () => this.navigate("#/systems")
        },
        {
          label: isZh ? "阅读 AI 产品四问工程方法论" : "Read Four-Question AI Engineering Protocol",
          tag: "PROTOCOL",
          run: () => this.navigate("#/protocol")
        },
        {
          label: isZh ? "切换至 Agent / GEO 纯净 Markdown 契约模式" : "Toggle Agent / GEO Raw Markdown Contract Mode",
          tag: "MODE",
          run: () => this.setMode(this.state.mode === "agent" ? "human" : "agent")
        },
        {
          label: isZh ? "切换语言：English / 中文" : "Switch Language: 中文 / English",
          tag: "LANG",
          run: () => this.toggleLang()
        },
        {
          label: isZh ? "切换主题：地平线奶白 / 碳墨深色" : "Toggle Theme: Horizon Cream / Carbon Ink",
          tag: "THEME",
          run: () => this.toggleTheme()
        }
      ];

      const matched = items.filter(
        (it) => !q || it.label.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q)
      );

      this._cmdActions = matched;
      if (this.state.cmdIndex >= matched.length) this.state.cmdIndex = 0;
      if (!matched.length) {
        list.innerHTML = `<li class="cmd-empty" role="presentation">${
          isZh ? "没有匹配项 —— 换个关键词再走一步" : "No matches — try another stride"
        }</li>`;
        return;
      }
      list.innerHTML = matched
        .map((it, idx) => {
          const on = idx === this.state.cmdIndex;
          return `
          <li style="--i:${idx}" role="presentation">
            <button type="button" class="cmd-item${on ? " is-selected" : ""}" role="option" aria-selected="${on}" onclick="window.ELEVEN_APP.execCmd(${idx})" onmousemove="if(window.ELEVEN_APP.state.cmdIndex!==${idx}){window.ELEVEN_APP.state.cmdIndex=${idx};window.ELEVEN_APP.highlightCmd();}">
              <span>${SPEC.escape(it.label)}</span>
              <span class="cmd-item-tag">${SPEC.escape(it.tag)}</span>
            </button>
          </li>
        `;
        })
        .join("");
    },

    execCmd(idx) {
      const item = (this._cmdActions || [])[idx];
      this.closeCmd();
      if (item && item.run) item.run();
    }
  };

  window.ELEVEN_APP = App;
  document.addEventListener("DOMContentLoaded", () => App.init());
})();
