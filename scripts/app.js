/* ==========================================================================
   elevenworld — Flagship Bilingual Monograph & Agent Contract Engine
   ========================================================================== */

(function () {
  const DATA = window.ELEVEN_DATA;
  const CONTRACTS = window.ELEVEN_CONTRACTS;
  const CHAPTER_ART = window.ELEVEN_CHAPTER_ART;
  const chapters = [
    { id: "archive", hash: "#/archive" },
    { id: "systems", hash: "#/systems" },
    { id: "geo", hash: "#/geo-lab" },
    { id: "manifesto", hash: "#/protocol" },
    { id: "life", hash: "#/life" }
  ];
  const SPEC = window.ELEVEN_SPECIMENS;
  const ART = window.ELEVEN_ART;
  const BRAND = window.ELEVEN_BRAND;

  // Request only the published display glyphs. Article bodies still have the
  // full serif fallback on devices without Songti. Never include reader input.
  function loadChineseFonts() {
    if (document.getElementById("noto-display")) return;
    const zh = DATA.ui.zh;
    const labels = [zh.motto, zh.article.rejectedHeading, ...DATA.protocol.zh.questions.map(q => q.title)];
    const glyphs = [...new Set(labels.join("").replace(/[\x00-\x7f]/g, ""))].join("");
    for (const [id, family] of [
      ["noto-display", "Noto+Sans+SC:wght@500;600&text=" + encodeURIComponent(glyphs)],
      ["noto-serif", "Noto+Serif+SC:wght@500"]
    ]) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=" + family + "&display=swap";
      document.head.append(link);
    }
  }

  // Keep short technical terms and measurements together without changing the plain-text title.
  function headingMarkup(title) {
    const phrases = /（[^（）]{1,10}）|(?:第 )?\d+ (?:[a-zA-Z-]+|[天轮次])|[A-Za-z]+-[A-Za-z]+|技术写作|按次推理|产品设计|事实契约|确定性(?:规则引擎|引擎|关卡)|大模型|双盲评测|视觉模型|长提示词|漂移|让 AI 讲话|两阶段串联|对照实验/g;
    return SPEC.escape(title).replace(phrases, term =>
      term.length > 15 ? term : `<span class="heading-phrase">${term}</span>`);
  }

  /* ------------------------------------------------------------------------
     Brand primitives (geometry traced from assets/brand — see scripts/brand)
     ------------------------------------------------------------------------ */
  const Brand = {
    /** Shared outlines for the small marks and the animated homepage emblem. */
    legs() {
      return BRAND.legs.map((d, i) => `<path class="ew-leg ew-leg-${i + 1}" d="${d}"/>`).join("");
    },
    mark(cls = "") {
      return `<svg class="ew-mark ${cls}" viewBox="${BRAND.viewBox}" aria-hidden="true" focusable="false"><g fill="currentColor">${this.legs()}</g></svg>`;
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
    /** The sun and moon follow the same orbit, clipped at the top edge of the horizon. */
    heroMark() {
      const horizon = "M2 186 Q100 158 198 184";
      return `<svg class="ew-mark" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="emblem-sky"><path d="${horizon} H230 V-32 H-30 V186 Z"/></clipPath>
          <radialGradient id="moonlight">
            <stop stop-color="#fff4ce" stop-opacity=".24"/>
            <stop offset="1" stop-color="#ffeccc" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="stride-ink" gradientUnits="userSpaceOnUse" x1="65" y1="-60" x2="115" y2="60">
            <stop offset=".38" stop-color="#f7f5ee"/>
            <stop offset=".48" stop-color="#fffaf1"/>
            <stop offset=".52" stop-color="#10131a"/>
            <stop offset=".62" stop-color="#171918"/>
          </linearGradient>
          <mask id="orbit-gap" maskUnits="userSpaceOnUse" x="-10" y="-20" width="220" height="240">
            <rect x="-10" y="-20" width="220" height="240" fill="white"/>
            <circle class="orbit-traveller" r="11.6" fill="black" transform="translate(35.23 35.23)"/>
          </mask>
        </defs>
        <g clip-path="url(#emblem-sky)">
          <path class="emblem-orbit" d="M64 184.227 A91.6 91.6 0 1 1 136 184.227" fill="none" mask="url(#orbit-gap)"/>
          <g class="orbit-traveller" transform="translate(35.23 35.23)">
            <circle class="emblem-sun" r="8"/>
            <g class="emblem-moon">
              <circle r="25" fill="url(#moonlight)"/>
              <path d="M2 -9.8 A10 10 0 1 0 9.8 2 A8.6 8.6 0 0 1 2 -9.8Z" fill="#fff1c5"/>
            </g>
          </g>
        </g>
        <g class="emblem-stride" fill="currentColor" transform="translate(100 107) scale(1.08772) translate(-90 -80)">${this.legs()}</g>
        <path class="horizon-arc" d="${horizon} Q100 170 2 186Z"/>
      </svg>`;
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

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => motionPreference.matches;

  const App = {
    state: {
      lang: window.ELEVEN_LANGUAGE.current(document.documentElement.lang),
      theme: localStorage.getItem("ew_theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      mode: "human", // 'human' | 'agent'
      route: "home",
      experiment: 0,
      format: "md",
      essayId: null,
      noteId: null,
      filter: "all",
      lifeFilter: "all",
      heroScenario: "rulemason",
      cmdQuery: "",
      cmdOpen: false,
      cmdIndex: 0
    },

    _thumbs: {},
    _seenInk: new Set(),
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
      // A resize or a second navigation may skip the transition after the DOM update.
      vt.ready.catch(() => {});
      vt.finished.finally(() => root.classList.remove("is-theme-vt"));
    },

    setLang(lang) {
      this.state.lang = lang;
      window.ELEVEN_LANGUAGE.select(lang);
      this.applyLangAttributes();
      this.render();
    },

    toggleLang() {
      this.setLang(this.state.lang === "en" ? "zh" : "en");
    },

    applyLangAttributes() {
      const isZh = this.state.lang === "zh";
      if (isZh) loadChineseFonts();
      const ui = DATA.ui[this.state.lang];
      document.documentElement.setAttribute("lang", isZh ? "zh-CN" : "en");
      document.querySelector(".skip-link").textContent = ui.skip;
      document.querySelectorAll("link[data-title]").forEach(link => { link.title = ui[link.dataset.title]; });
      document.querySelector(".cmd-dialog").setAttribute("aria-label", ui.commandTitle);
      document.querySelectorAll(".cmd-foot span").forEach((el, i) => { el.textContent = ui.commandKeys[i]; });
      const canonical = document.querySelector(`link[hreflang="${isZh ? "zh-CN" : "en"}"]`).href;
      document.querySelector('link[rel="canonical"]').href = canonical;
      document.querySelector('meta[property="og:url"]').content = canonical;
      document.querySelector('meta[property="og:locale"]').content = isZh ? "zh_CN" : "en_US";
      document.querySelector('meta[property="og:locale:alternate"]').content = isZh ? "en_US" : "zh_CN";
      const schema = document.querySelector('script[type="application/ld+json"]');
      const graph = JSON.parse(schema.textContent);
      graph["@graph"].find(node => node["@type"] === "Person").jobTitle = ui.jobTitle;
      graph["@graph"].find(node => node["@type"] === "WebSite").description = ui.siteDesc;
      schema.textContent = JSON.stringify(graph);
      const search = document.getElementById("cmd-input");
      search.placeholder = ui.cmdPlaceholder;
      search.setAttribute("aria-label", isZh ? "搜索全站" : "Search this site");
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

    applyEdition() {
      const { route, mode } = this.state;
      const root = document.documentElement;
      root.toggleAttribute("data-contract", mode === "agent");
      root.dataset.edition = mode === "agent" || route === "geo" || route === "library"
        ? "bench" : route === "home" ? "landscape" : "journal";
    },

    // Keep the reader mounted. This preserves filters, live experiments and the
    // exact point where the reader left, even after scrolling through the code.
    toggleContract() {
      const toggle = document.getElementById("rail-view-md-btn");
      const panel = document.getElementById("contract");
      const open = this.state.mode !== "agent";
      if (open) this._readingY = window.scrollY;
      this.state.mode = open ? "agent" : "human";
      this.applyEdition();
      toggle.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      if (open) {
        this.sendEvent("agent_contract_view");
        panel.innerHTML = this.renderContract();
        const rect = panel.getBoundingClientRect();
        const masthead = document.getElementById("site-header").offsetHeight;
        const rail = toggle.closest(".article-rail");
        const top = rail && window.matchMedia("(max-width: 920px)").matches
          ? masthead + rail.offsetHeight : masthead;
        if (rect.top < top || rect.top > window.innerHeight - 100) {
          const target = rail ? rect.top : Math.min(rect.top, toggle.getBoundingClientRect().top);
          window.scrollBy({ top: target - top - 12, behavior: "instant" });
        }
      } else {
        // A bookmarked contract can be opened directly without a reading position.
        if (window.location.hash.startsWith("#/agent/")) {
          this._returnHash = this.state.route === "note" ? DATA.life.path(this.currentNote()) : `#/essay/${this.state.essayId}`;
          history.replaceState(history.state, "", this._returnHash);
        }
        window.scrollTo({ top: this._readingY ?? 0, behavior: "instant" });
        this._readingY = null;
        this.syncThumbs(false);
      }
      this.updateScrollState();
      toggle.focus({ preventScroll: true });
    },

    renderContractToggle() {
      const ui = DATA.ui[this.state.lang].article;
      return `<button type="button" id="rail-view-md-btn" class="rail-action-btn contract-toggle"
        aria-expanded="${this.state.mode === "agent"}" aria-controls="contract" onclick="window.ELEVEN_APP.toggleContract()">
        <span class="to-contract"><span aria-hidden="true">&gt;_</span> ${ui.viewRawMd}</span>
        <span class="to-reader"><span aria-hidden="true">←</span> ${ui.returnToReading}</span>
      </button>`;
    },

    renderInlineContract() {
      const open = this.state.mode === "agent";
      return `<section id="contract" class="article-contract" aria-label="${this.state.lang === "zh" ? "Agent 契约" : "Agent contract"}"
        ${open ? "" : "hidden"}>${open ? this.renderContract() : ""}</section>`;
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
      const agent = raw.startsWith("/agent/");
      const path = raw.startsWith("/agent/life/") ? raw.slice("/agent".length)
        : agent ? raw.replace(/^\/agent/, "/essay") : raw;
      const note = DATA.life.notes.find(n => DATA.life.path(n) === "#" + path);
      const lifeTopic = path.startsWith("/life/") ? path.slice("/life/".length) : "";
      let route = "home";
      let essayId = null;
      if (raw === "/agent") {
        route = "library";
      } else if (note) {
        route = "note";
      } else if (Object.hasOwn(DATA.life.topics, lifeTopic)) {
        route = "life";
      } else if (path.startsWith("/essay/")) {
        const id = path.replace("/essay/", "").trim();
        const exists = DATA.essays.some((e) => e.id === id);
        route = exists ? "essay" : "home";
        essayId = exists ? id : null;
      } else {
        route = chapters.find(c => c.hash === "#" + raw)?.id || "home";
      }
      // Remember the list that led to this reading session, including across adjacent notes.
      if (note) {
        this._lifeOrigin = history.state?.lifeOrigin ?? (this.state.route === "life"
          ? { hash: this._returnHash, y: this._readingY ?? window.scrollY }
          : this.state.route === "note" ? this._lifeOrigin : null);
        history.replaceState({ lifeOrigin: this._lifeOrigin }, "");
      }
      const returnY = route === "life" && this.state.route === "note" && this._lifeOrigin?.hash === "#" + raw
        ? this._lifeOrigin.y : 0;
      if (route !== "library" && !agent) this._returnHash = "#" + raw;
      this.sendEvent(agent || route === "library" ? "agent_contract_view" : route === "essay" || note ? "monograph_open" : "page_view", raw || "/");
      this.state.mode = agent && (essayId || note) ? "agent" : "human";
      this._readingY = null;
      this.state.format = "md";
      this.state.route = route;
      if (route === "life") this.state.lifeFilter = lifeTopic || "all";
      this.state.essayId = essayId;
      this.state.noteId = note?.id || null;
      window.scrollTo({ top: 0, behavior: "instant" });
      this.render();
      if (returnY) window.scrollTo({ top: returnY, behavior: "instant" });
    },

    /* ======================================================================
       MOTION ENGINE
       ====================================================================== */

    afterRender() {
      // The homepage tabs are below the artwork. Measure them on reveal.
      if (this.state.route !== "home") this.syncThumbs();
      this.setupHeroCycle();
      this.loadIndex();
      this.setupReveals();
      this.updateScrollState();
      this.observeContractTools();
    },

    // When the switch sits above the document, pin its row below the masthead
    // and start the Markdown/JSON toolbar immediately underneath it.
    observeContractTools() {
      this._toolsObserver?.disconnect();
      const toggle = document.getElementById("rail-view-md-btn");
      if (!toggle || !window.ResizeObserver) return;
      const tools = toggle.closest(".article-rail") || toggle.parentElement;
      const panel = document.getElementById("contract");
      this._toolsObserver = new ResizeObserver(() => {
        const offset = toggle.getBoundingClientRect().top - tools.getBoundingClientRect().top;
        const skip = !tools.matches(".article-rail") && offset > 50 ? offset - 8 : 0;
        tools.style.setProperty("--tools-skip", skip + "px");
        const host = tools.classList.contains("chapter-tools") ? tools.parentElement : panel;
        host.style.setProperty("--tools-height", (tools.offsetHeight - skip) + "px");
      });
      this._toolsObserver.observe(tools);
    },

    setupHeroCycle() {
      this._stopHero?.();
      const banner = document.querySelector(".hero-banner");
      this._stopHero = banner
        ? window.ELEVEN_HERO?.mount(banner, this.state.lang, this.state.theme, prefersReducedMotion())
        : null;
    },

    async reveal(el) {
      if (el.dataset.print) await CHAPTER_ART.paint(el);
      if (!el.isConnected) return;
      if (el.id === "hero-specimen") this.syncThumbs(false);
      if (el.dataset.ink) this._seenInk.add(el.dataset.ink);
      el.classList.add("is-in");
    },

    // Start each wash only once, when the corresponding print is ready.
    setupReveals() {
      this._io?.disconnect();
      const nodes = document.querySelectorAll(":is([data-reveal], [data-print]):not(.is-in)");
      if (!nodes.length) return;
      const motion = document.documentElement.classList.contains("js-motion");
      if (!this._io && window.IntersectionObserver) {
        this._io = new IntersectionObserver(entries => {
          for (const { target, isIntersecting } of entries) {
            if (!isIntersecting || !target.isConnected) continue;
            this._io.unobserve(target);
            this.reveal(target);
          }
        });
      }
      const vh = window.innerHeight;
      const instant = [];
      nodes.forEach((el) => {
        if (el.dataset.print) {
          if (this._seenInk.has(el.dataset.ink) || !motion) el.removeAttribute("data-ink");
          if (this._io && el.closest(".life-entry")) this._io.observe(el);
          else this.reveal(el);
          return;
        }
        if (!motion || !this._io) {
          this.reveal(el);
          return;
        }
        // Keep visible homepage content still when returning or changing language.
        if (this._booted && el.getBoundingClientRect().top < vh) {
          instant.push(el);
          return;
        }
        this._io.observe(el);
      });
      // Finish all geometry reads before changing the visible cards' styles.
      if (instant.length) {
        for (const el of instant) {
          el.classList.add("is-instant");
          this.reveal(el);
        }
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const el of instant) el.classList.remove("is-instant");
        }));
      }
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
      if (this.state.route === "essay" || this.state.route === "note") {
        const links = document.querySelectorAll(".rail-toc a[data-spy]");
        let current = null;
        links.forEach((a) => {
          const target = this.sectionTarget(a.dataset.spy);
          if (target && target.getBoundingClientRect().top < 150) current = a;
        });
        links.forEach((a) => a.classList.toggle("is-current", a === current));
      }
    },

    bindGlobalEvents() {
      window.addEventListener("hashchange", () => this.parseHash());

      // On narrow screens the navigation occupies a second row above the article tools.
      const masthead = document.getElementById("site-header");
      if (window.ResizeObserver) {
        new ResizeObserver(() => {
          document.documentElement.style.setProperty("--masthead-height", masthead.offsetHeight + "px");
        }).observe(masthead);
      }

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

      motionPreference.addEventListener("change", () => {
        document.documentElement.classList.toggle("js-motion", !prefersReducedMotion());
        this.setupReveals();
        this.setupHeroCycle();
      });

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
        } else if (e.key === "Escape" && this.state.mode === "agent") {
          this.toggleContract();
        }
      });
    },

    /* ======================================================================
       MASTER RENDER
       ====================================================================== */
    render() {
      const ui = DATA.ui[this.state.lang];
      this.applyEdition();
      this.renderHeader(ui);

      const main = document.getElementById("app-main");
      if (!main) return;

      const chapter = chapters.find(c => c.id === this.state.route);
      let title = chapter ? ui.nav[chapter.id] : "";
      let description = chapter ? ui.intros[chapter.id] : ui.siteDesc;
      switch (this.state.route) {
        case "library":
          title = ui.libraryTitle;
          description = ui.libraryIntro;
          main.innerHTML = this.renderAgentContractView();
          break;
        case "archive":
          main.innerHTML = this.renderWritingSection(ui);
          break;
        case "essay": {
          const essay = DATA.essays.find(e => e.id === this.state.essayId)[this.state.lang];
          title = essay.title;
          description = essay.excerpt;
          main.innerHTML = this.renderEssayView(ui);
          break;
        }
        case "systems":
          main.innerHTML = this.renderSystemsSection(ui, true);
          break;
        case "geo":
          main.innerHTML = this.renderFullGeoLabView();
          break;
        case "manifesto":
          main.innerHTML = this.renderProtocolView();
          break;
        case "life":
          main.innerHTML = this.renderLifeView(ui);
          break;
        case "note": {
          const note = this.currentNote();
          const local = note[this.state.lang];
          title = local.title + " · " + ui.nav.life;
          description = local.lead;
          main.innerHTML = this.renderNoteView(ui, note);
          break;
        }
        default:
          this.renderHomeView(main, ui);
      }

      document.title = title ? title + " · elevenworld" : ui.siteTitle;
      document.querySelector('meta[name="description"]').content = description;
      document.querySelector('meta[property="og:title"]').content = document.title;
      document.querySelector('meta[property="og:description"]').content = description;
      if (chapter) main.insertAdjacentHTML("afterbegin", this.renderChapterHead(ui, chapter));
      this.renderFooter(ui);
      this.renderCmdList();
      this.afterRender();
    },

    renderHeader(ui) {
      const isZh = this.state.lang === "zh";
      const navItems = chapters.map(c => ({ ...c, label: ui.nav[c.id] }));
      const activeRoute = { essay: "archive", note: "life" }[this.state.route] || this.state.route;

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
          <a href="#/" id="brand-home-link" class="brand-lockup" aria-label="elevenworld Home">
            ${Brand.tile()}
            <div class="brand-text">
              <span class="brand-name">elevenworld</span>
              ${Brand.wordmark("ew-wordmark", "elevenworld")}
            </div>
          </a>

          <nav class="primary-nav" aria-label="Primary Navigation">
            ${navHtml}
          </nav>

          <div class="header-controls">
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
    renderChapterHead(ui, chapter) {
      const { id } = chapter;
      const other = this.state.lang === "zh" ? "en" : "zh";
      const number = String(chapters.indexOf(chapter) + 1).padStart(2, "0");
      return `<header class="chapter-head" data-chapter="${id}">
        <div class="chapter-art" aria-hidden="true">
          <canvas data-print="${id}" data-ink="${id}" width="1440" height="528"></canvas>
        </div>
        <div class="shell">
          <div class="chapter-kicker"><b>${number}</b><span lang="${other}">${DATA.ui[other].nav[id]}</span></div>
          <h1>${ui.nav[id]}</h1>
          <p>${ui.intros[id]}</p>
        </div>
      </header>`;
    },

    renderChapterTools(content) {
      return `<div class="chapter-tools">${content}${this.renderContractToggle()}</div>`;
    },

    renderFilters(title, count, filters, current) {
      const label = this.state.lang === "zh" ? "按主题筛选" : "Filter by topic";
      return `<h2>${title} <small>${String(count).padStart(2, "0")}</small></h2>
      <div class="filter-strip" data-seg="${this.state.route}" role="group" aria-label="${label}">
        ${Object.entries(filters).map(([key, name]) => `
          <button type="button" id="filter-${key}" class="${current === key ? "is-active" : ""}"
            aria-pressed="${current === key}" onclick="window.ELEVEN_APP.setFilter('${key}')">${name}</button>`).join("")}
      </div>`;
    },

    // Keep one edition's expensive SVG trees. The contract and interactive
    // sections below them are rendered from current state on every visit.
    createHomeArt(ui) {
      const { lang } = this.state;
      const zh = lang === "zh";
      const volumes = DATA.essays.slice(0, 3).map((essay, i) => `
        <a class="volume" id="open-${essay.id}" href="#/essay/${essay.id}" data-reveal style="--i:${i}">
          ${ART.etching(i)}
          <div class="volume-detail">
            <div class="volume-meta"><b>${essay.code}</b> · ${ui.writingSection.filters[essay.category]}
              <span>${essay.readTime[lang]}</span>
            </div>
            <h3>${essay.shortTitle[lang]}<span aria-hidden="true">↗</span></h3>
            <p>${essay.question[lang]}</p>
          </div>
        </a>`).join("");
      const art = document.createElement("template");
      art.innerHTML = `
        <section class="hero-banner">
          <div class="hero-sky" aria-hidden="true">
            <div class="sky-horizon"></div>
            <div class="sky-wash"></div>
            <div class="sky-glow"></div>
          </div>
          ${ART.panorama()}
          <div class="shell panorama-inner">
            <div class="hero-words">
              <h1 class="hero-title">${ui.hero.titleHtml}</h1>
              <div class="hero-lede">
                <p class="hero-identity">${ui.hero.identityHtml}</p>
                <p class="hero-journey">${ui.hero.journey}</p>
              </div>
            </div>
            <div class="hero-emblem">
              ${Brand.heroMark()}
              <button class="stride-toggle" type="button" hidden></button>
            </div>
            <div class="trail" hidden>
              <span class="segment"></span>
              <input type="range" min="0" max="35.98" step=".02" aria-label="${zh ? "预览昼夜时刻" : "Time of day"}">
            </div>
          </div>
        </section>
        <div class="volumes reading-only">${volumes}</div>`;
      const [banner, covers] = art.content.children;
      return { lang, banner, covers };
    },

    renderHomeView(main, ui) {
      const { lang } = this.state;
      const zh = lang === "zh";
      if (this._homeArt?.lang !== lang) this._homeArt = this.createHomeArt(ui);
      const { banner, covers } = this._homeArt;
      for (const el of covers.children) el.classList.remove("is-in", "is-instant");
      main.innerHTML = `
        <div class="shell">
          <section class="featured">
            <div class="shelf-heading page-tools">
              <h2><span class="reading-only">${zh ? "精选手稿" : "Selected essays"}</span><span class="contract-only">${zh ? "首页契约" : "Homepage contract"}</span></h2>
              <a href="#/archive" onclick="window.ELEVEN_APP.state.filter = 'all'">${zh ? `全部 ${DATA.essays.length} 篇` : `All ${DATA.essays.length}<span class="wide-label"> essays</span>`} <span aria-hidden="true">→</span></a>
              ${this.renderContractToggle()}
            </div>
            ${this.renderInlineContract()}
          </section>
          <div class="reading-only">
            ${this.renderHeroSpecimen(ui)}
            ${this.renderSystemsSection(ui, false)}
            ${this.renderGeoPreviewSection(ui)}
          </div>
        </div>
      `;
      main.prepend(banner);
      main.querySelector(".featured").append(covers);
    },

    renderHeroSpecimen(ui) {
      const lang = this.state.lang;
      const activeScen = DATA.heroScenarios.find((s) => s.id === this.state.heroScenario) || DATA.heroScenarios[0];
      const metrics = lane => lane.metrics[lang].split(" · ")
        .map(item => `<span>${item}</span>`).join('<span class="metric-separator">·</span>');
      const tabsHtml = DATA.heroScenarios
        .map(
          (s) =>
            `<button type="button" id="hero-tab-${s.id}" role="tab" aria-selected="${s.id === activeScen.id}" class="spec-tab ${
              s.id === activeScen.id ? "is-active" : ""
            }" onclick="window.ELEVEN_APP.setHeroScenario('${s.id}')">${s.tab[lang]}</button>`
        )
        .join("");

      return `
          <div class="specimen-box" id="hero-specimen" data-reveal style="--i:3">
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
                  <div class="pipe-metrics">${metrics(activeScen.naive)}</div>
                </div>

                <div class="pipe-lane is-deterministic">
                  <div class="pipe-head">
                    <span>${ui.heroSpecimen.lanes.det}</span>
                    <span class="badge-status badge-verified">${ui.heroSpecimen.lanes.detBadge}</span>
                  </div>
                  <pre class="pipe-code">${SPEC.escape(activeScen.det.code[lang])}</pre>
                  <div class="pipe-metrics">${metrics(activeScen.det)}</div>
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
      const { lang, filter } = this.state;
      const filters = ui.writingSection.filters;
      const entries = DATA.essays.filter(e => filter === "all" || e.category === filter);
      const rows = entries.map(essay => `
        <li class="ledger-row">
          <a href="#/essay/${essay.id}" class="ledger-link" id="open-${essay.id}">
            <div class="folio-code">${essay.code}<time datetime="${essay.date}">${essay.date}</time></div>
            <div class="folio-title"><h2>${essay.shortTitle[lang]}</h2><p>${essay.question[lang]}</p></div>
            <div class="folio-topic">${filters[essay.category]}<span>${essay.readTime[lang]}</span></div>
            <div class="folio-result"><strong>${essay.result.value}</strong>${essay.result[lang]}</div>
            <span class="ledger-arrow" aria-hidden="true">↗</span>
          </a>
        </li>`).join("");
      return `<section class="shell chapter-content archive" id="writing-ledger">
        ${this.renderChapterTools(this.renderFilters(lang === "zh" ? "技术手稿" : "Essays", entries.length, filters, filter))}
        ${this.renderInlineContract()}
        <ol class="ledger-list reading-only">${rows}</ol>
      </section>`;
    },

    renderLifeView(ui) {
      const { lang, lifeFilter } = this.state;
      const { topics, notes } = DATA.life;
      const filters = { all: ui.writingSection.filters.all };
      for (const [key, name] of Object.entries(topics)) filters[key] = name[lang];
      const selected = notes.filter(n => lifeFilter === "all" || n.topic === lifeFilter);
      const heading = lang === "zh" ? "学习手记" : "Journal";
      const rows = selected.map(note => {
        const { title, lead, credit } = note[lang];
        return `<li class="life-entry" id="note-${note.id}">
          <a class="life-link" href="${DATA.life.path(note)}">
            <canvas data-print="${note.id}" data-ink="${note.id}" width="600" height="300" aria-hidden="true"></canvas>
            <span class="entry-text">
              <span class="entry-topic">${topics[note.topic][lang]}<small>${SPEC.escape(credit)}</small></span>
              <span class="entry-title">${SPEC.escape(title)}</span>
              <span class="entry-lead">${SPEC.escape(lead)}</span>
            </span>
            <span class="ledger-arrow" aria-hidden="true">↗</span>
          </a>
        </li>`;
      }).join("");
      return `<section class="shell chapter-content life" id="life-notes">
        ${this.renderChapterTools(this.renderFilters(heading, selected.length, filters, lifeFilter))}
        ${this.renderInlineContract()}
        <ol class="ledger-list reading-only">${rows}</ol>
      </section>`;
    },

    // Filter just the collection. The page title and landscape stay in place.
    setFilter(f) {
      const life = this.state.route === "life";
      const key = life ? "lifeFilter" : "filter";
      if (f === this.state[key]) return;
      this.state[key] = f;
      if (life) {
        this._returnHash = f === "all" ? "#/life" : `#/life/${f}`;
        history.replaceState(null, "", this._returnHash);
      }
      const sec = document.querySelector(".chapter-content");
      const ui = DATA.ui[this.state.lang];
      sec.outerHTML = life ? this.renderLifeView(ui) : this.renderWritingSection(ui);
      if (life) this.setupReveals();
      this.observeContractTools();
      this.syncThumbs();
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
                return `<a class="sys-link" href="#/essay/${lk.adr}">${label}</a>`;
              }
              return `<a class="sys-link" href="${lk.url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
            })
            .join("");

          return `
            <article class="system-sheet" id="sys-${sys.id}"${standalone ? "" : ` data-reveal style="--i:${i % 2}"`}>
              <div class="sys-top">
                <h${standalone ? 2 : 3} class="sys-name">${sys.name}</h${standalone ? 2 : 3}>
                <span class="sys-kind">${sys.kind[lang]}</span>
              </div>
              <p class="sys-desc">${sys.desc[lang]}</p>
              ${standalone ? `<div class="sys-spec-table">${specsHtml}</div>` : ""}
              <div class="sys-links">
                ${linksHtml}
              </div>
            </article>
          `;
        })
        .join("");

      if (standalone) {
        return `<section class="shell chapter-content projects">
          ${this.renderChapterTools(`<h2>${headingMarkup(ui.systemsSection.title)}</h2>`)}
          ${this.renderInlineContract()}
          <div class="reading-only">
            <p class="section-sub">${ui.systemsSection.sub}</p>
            <div class="systems-grid">${cardsHtml}</div>
          </div>
        </section>`;
      }
      return `<section class="section-block">
        <div class="section-header" data-reveal>
          <h2 class="section-title">${ui.nav.systems}</h2>
          <a href="#/systems" class="systems-link">${lang === "zh" ? "查看全部项目" : "View all projects"} →</a>
        </div>
        <div class="systems-grid">${cardsHtml}</div>
      </section>`;
    },

    experimentResult(g) {
      return g.result.value || (this.state.lang === "zh" ? "追踪中" : "In progress");
    },

    renderGeoPreviewSection(ui) {
      const lang = this.state.lang;
      const rows = DATA.geoExperiments.map((g, i) => `
        <a href="#/geo-lab" onclick="window.ELEVEN_APP.state.experiment = ${i}" class="research-link">
          <small>${g.id}</small><strong>${g.title[lang]}</strong>
          <span>${g.hypothesis[lang]}</span>
          <b>${this.experimentResult(g)}</b> <i aria-hidden="true">↗</i>
        </a>`).join("");
      return `<section class="lab-preview" data-reveal>
        <div class="shelf-heading">
          <h2>${ui.nav.geo}</h2>
          <a href="#/geo-lab" id="open-full-geo-lab">${ui.geoSection.openFullLab}</a>
        </div>
        ${rows}
      </section>`;
    },

    /* ======================================================================
       FULL ARTICLE READER VIEW
       ====================================================================== */
    sectionTarget(id) {
      return document.getElementById(this.state.mode === "agent" ? "contract-" + id : id);
    },

    jumpTo(id) {
      this.sectionTarget(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "instant" : "smooth" });
    },

    renderEvidence(essay) {
      const { lang } = this.state;
      const chart = essay.chart;
      const bars = chart && chart.labels.map((label, i) => `
        <div class="bar-row"><span>${label}</span><i><b style="width:${chart.values[i]/chart.max*100}%"></b></i>
          <span>${chart.values[i]}${chart.unit}</span>
        </div>`).join("");
      return `<figure class="study" id="study">
        <div class="folio-result"><strong>${essay.result.value}</strong>${essay.result[lang]}</div>
        <figcaption>${essay[lang].factContract.sample}</figcaption>
        ${chart ? `<div class="bars">${chart.title[lang]}${bars}</div>` : ""}
      </figure>`;
    },

    renderArticleRail(ui, href, back, toc) {
      const items = toc.map(({ id, heading }) => `<li><a href="#${id}" data-spy="${id}"
        onclick="event.preventDefault();window.ELEVEN_APP.jumpTo('${id}')">${SPEC.escape(heading)}</a></li>`).join("");
      return `<aside class="article-rail" aria-label="${ui.article.machineHeading}">
        <a href="${href}" id="article-back-link" class="back-btn">${this.state.lang === "en" && href === "#/archive"
          ? `<span class="wide-label">${back}</span><span class="compact-label">← ${ui.nav.archive}</span>` : back}</a>
        <nav class="rail-section" aria-label="${ui.article.tocHeading}">
          <span class="rail-heading">${ui.article.tocHeading}</span>
          <ul class="rail-toc">${items}</ul>
        </nav>
        <div class="rail-section">
          <span class="rail-heading">${ui.article.machineHeading}</span>
          ${this.renderContractToggle()}
          <button type="button" id="rail-copy-md-btn" class="rail-action-btn" onclick="window.ELEVEN_APP.copyArticle()">
            ${ui.article.copyForLlm}
          </button>
        </div>
      </aside>`;
    },

    currentNote() {
      return DATA.life.notes.find(n => n.id === this.state.noteId);
    },

    renderNoteView(ui, note) {
      const { lang } = this.state;
      const zh = lang === "zh";
      const { title, lead, credit, sections: sourceSections } = note[lang];
      const { topics, notes, path } = DATA.life;
      const index = notes.indexOf(note);
      const sections = DATA.life.sections(note, lang);
      const sourceTitle = zh ? "出处" : "Sources";
      const toc = [...sections, { id: "note-sources", heading: sourceTitle }];
      const plate = note.plate;
      const figure = plate ? `<figure class="entry-plate">
        <a href="${plate.path}" target="_blank" rel="noopener" aria-label="${zh ? "查看整页墨迹" : "View full manuscript page"}">
          <img src="${plate.preview}" alt="${SPEC.escape(plate[lang])}" width="1200" height="600"
            loading="${this.state.mode === "agent" ? "lazy" : "eager"}" decoding="async">
        </a>
        <figcaption>${SPEC.escape(plate[lang])} ${zh ? "点击图片查看整页 ↗" : "Open the image for the full page ↗"}</figcaption>
      </figure>` : "";
      const sources = note.sources.map(source => {
        const label = SPEC.escape(source[lang]);
        return source.url
          ? `<a href="${SPEC.escape(source.url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
          : `<span>${label}</span>`;
      }).join("");
      const body = sections.map(({ id, date, paragraphs }, i) => `<section id="${id}">
        ${date ? `<h2>${SPEC.escape(date)}</h2>` : ""}
        ${i === 0 ? figure : ""}
        ${paragraphs.map(p => {
          if (p === "---") return "<hr>";
          return typeof p === "string" ? `<p>${SPEC.escape(p)}</p>` : `<blockquote>${SPEC.escape(p.quote)}</blockquote>`;
        }).join("")}
      </section>`).join("");
      const adjacent = (item, label, rel) => item
        ? `<a href="${path(item)}" rel="${rel}"><small>${label}</small>${SPEC.escape(item[lang].title)}</a>`
        : "";
      return `<div class="shell">
        <div class="article-layout life-reader">
          ${this.renderArticleRail(ui, this._lifeOrigin?.hash || "#/life", zh ? "← 返回生命科学" : "← Life Notes", toc)}
          <article class="article-main">
            <header class="article-header">
              <div>
                <div class="article-eyebrow">
                  <span class="adr-tag"><span class="stride-tick"></span>${topics[note.topic][lang]}</span>
                  <span>${SPEC.escape(credit)}</span>
                </div>
                <h1 class="article-h1">${SPEC.escape(title)}</h1>
              </div>
              <canvas data-print="${note.id}" width="600" height="300" aria-hidden="true"></canvas>
            </header>
            ${this.renderInlineContract()}
            <div class="reading-only">
              ${sourceSections ? "" : `<p class="article-subtitle">${SPEC.escape(lead)}</p>`}
              <div class="entry-body"${sourceSections ? ` lang="${zh ? "zh-CN" : "en"}"` : ""}>${body}</div>
              <footer class="entry-sources" id="note-sources"><strong>${sourceTitle}</strong>${sources}</footer>
            </div>
            <nav class="essay-pager" aria-label="${zh ? "相邻手记" : "Adjacent notes"}">
              ${adjacent(notes[index - 1], zh ? "← 上一篇" : "← Previous", "prev")}
              ${adjacent(notes[index + 1], zh ? "下一篇 →" : "Next →", "next")}
            </nav>
          </article>
        </div>
      </div>`;
    },

    renderEssayView(ui) {
      const lang = this.state.lang;
      const idx = DATA.essays.findIndex((e) => e.id === this.state.essayId);
      const essay = DATA.essays[idx] || DATA.essays[0];
      const loc = essay[lang];

      const toc = [...loc.sections, { id: "rejected-paths", heading: ui.article.rejectedIndex }];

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
          r => `
          <div class="rejected-card">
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
            ${this.renderArticleRail(ui, "#/archive", ui.article.back, toc)}

            <!-- Main Monograph Essay -->
            <article class="article-main">
              <header class="article-header">
                <div class="article-eyebrow decision-meta">
                  <span class="meta-group">
                    <span class="adr-tag"><span class="stride-tick"></span>${essay.code}</span>
                    <span>·</span> ${loc.categoryLabel}
                  </span>
                  <span class="meta-group">
                    <time datetime="${essay.date}">${essay.date}</time>
                    <span>·</span> ${essay.readTime[lang]}
                  </span>
                </div>
                <h1 class="article-h1">${headingMarkup(loc.title)}</h1>
                <p class="article-subtitle reading-only">${loc.excerpt}</p>
              </header>

              ${this.renderInlineContract()}
              <div class="reading-only">
                <div class="article-summary">
                  <nav class="reading-tabs" aria-label="${lang === 'zh' ? '文章速览' : 'Article shortcuts'}">
                    <button onclick="window.ELEVEN_APP.jumpTo('decision')">${lang === "zh" ? "工程决策" : "Decision"}</button>
                    <button onclick="window.ELEVEN_APP.jumpTo('study')">${lang === "zh" ? "实测证据" : "Evidence"}</button>
                    <button onclick="window.ELEVEN_APP.jumpTo('rejected-paths')">${lang === "zh" ? "否决方案" : "Rejected approaches"}</button>
                  </nav>
                  ${this.renderEvidence(essay)}
                  <section id="decision" class="adr-summary-card" aria-label="Engineering Decision Record Summary">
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
                </div>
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

                <!-- Vermilion "11" Stride Verification Seal -->
                <footer class="pixel-seal-footer">
                  <div class="seal-stamp-left">
                    <div class="vermilion-stamp" aria-hidden="true">${Brand.mark()}</div>
                    <div class="seal-caption">
                      <strong>${ui.article.sealTitle}</strong>
                      <span>${ui.article.sealSub}<a href="${essay.mdPath}" target="_blank">${essay.mdPath}</a></span>
                    </div>
                  </div>
                  <button type="button" class="action-pill-btn is-outline" onclick="window.ELEVEN_APP.copyArticle()">
                    ${ui.article.copyForLlm}
                  </button>
                </footer>
              </div>

              <!-- Prev / Next ADR Navigation -->
              <nav class="essay-pager" aria-label="Adjacent essays">
                <div>${prev ? `<a href="#/essay/${prev.id}" rel="prev" class="sys-link">${ui.article.prevEssay} <span class="pager-code">(${prev.code})</span></a>` : ""}</div>
                <div>${next ? `<a href="#/essay/${next.id}" rel="next" class="sys-link"><span class="pager-code">(${next.code})</span> ${ui.article.nextEssay}</a>` : ""}</div>
              </nav>
            </article>
          </div>
        </div>
      `;
    },

    refreshSpecimen() {
      const container = document.getElementById("live-essay-specimen");
      if (!container) return;
      const essay = this.state.route === "geo"
        ? DATA.essays.find(e => e.specimenType === "geo-crawler")
        : DATA.essays.find(e => e.id === this.state.essayId);
      container.innerHTML = SPEC.render(essay.specimenType, this.state.lang);
    },

    /* ======================================================================
       DEDICATED GEO LAB VIEW
       ====================================================================== */
    renderBenchHero(title, description) {
      return `<header class="bench-hero">
        ${ART.wireframe()}
        <div class="shell">
          <h1>${title}</h1>
          <p>${description}</p>
        </div>
      </header>`;
    },

    selectExperiment(index) {
      if (this.state.mode === "agent") {
        this.jumpTo(DATA.geoExperiments[index].id);
        return;
      }
      if (this.state.experiment === index) return;
      this.state.experiment = index;
      document.querySelectorAll(".experiments button[aria-pressed]").forEach((button, i) => {
        button.setAttribute("aria-pressed", i === index);
      });
      document.getElementById("observation").innerHTML = this.renderObservation();
    },

    renderObservation() {
      const { lang, experiment } = this.state;
      const zh = lang === "zh";
      const g = DATA.geoExperiments[experiment];
      const essay = DATA.essays.find(e => e.specimenType === "geo-crawler");
      let detail;
      if (g.id === "GEO-01" || g.id === "GEO-02") {
        detail = `<div id="live-essay-specimen">${SPEC.render("geo-crawler", lang)}</div>`;
      } else if (g.id === "GEO-03") {
        detail = essay[lang].rejectedPaths.map(r => `<div class="bench-note"><h3>${r.title}</h3>
          <b>${r.metric}</b><p>${r.reason}</p></div>`).join("");
      } else {
        detail = DATA.essays.map(e => `<a class="linked-record" href="#/essay/${e.id}">
          <b>${e.code}</b><div>${e.shortTitle[lang]}<br><span lang="${zh ? "en" : "zh-CN"}">${e.shortTitle[zh ? "en" : "zh"]}</span></div><span>↗</span></a>`).join("");
      }
      return `<div class="scope">
        <div class="bench-label"><span>${g.id} · ${g.status[lang]}</span>
          <a href="#/essay/${essay.id}">${zh ? "阅读实验手稿" : "Read the study"} ↗</a>
        </div>
        <h2>${g.hypothesis[lang]}</h2>
        <div class="measurement">
          <div class="folio-result"><strong${g.result.value == null ? ' class="pending"' : ""}>${this.experimentResult(g)}</strong>${g.result[lang]}</div>
          <p>${g.treatment[lang]}</p>
        </div>
        ${detail}
      </div>`;
    },

    renderFullGeoLabView() {
      const { lang, experiment } = this.state;
      const zh = lang === "zh";
      const tickets = DATA.geoExperiments.map((g,i) => `<button type="button" aria-pressed="${i === experiment}"
        aria-controls="observation contract" onclick="window.ELEVEN_APP.selectExperiment(${i})">
        <small>${g.id}</small>${g.title[lang]}</button>`).join("");
      return `<div class="shell chapter-content bench">
          ${this.renderChapterTools(`<h2>${zh ? "对照实验" : "Controlled experiments"} <small>${String(DATA.geoExperiments.length).padStart(2, "0")}</small></h2>`)}
          <div class="bench-board">
            <aside class="bench-list experiments" aria-label="${zh ? "对照实验" : "Controlled experiments"}">
              ${tickets}
            </aside>
            ${this.renderInlineContract()}
            <section id="observation" class="bench-panel reading-only" aria-live="polite">${this.renderObservation()}</section>
          </div>
          <div class="agent-inspector reading-only">
            <div class="agent-toolbar">
              <a href="/llms.txt" target="_blank">/llms.txt ↗</a>
              <a href="/llms-full.txt" target="_blank">/llms-full.txt ↗</a>
              <button id="copy-llmstxt-btn" class="bench-action" ${!this._index ? "disabled" : ""} onclick="window.ELEVEN_APP.copyText(window.ELEVEN_APP.buildLlmsTxt())">${zh ? "复制索引" : "Copy index"}</button>
            </div>
            <pre class="agent-pre" data-index>${SPEC.escape(this.buildLlmsTxt())}</pre>
          </div>
        </div>`;
    },

    /* ======================================================================
       PROTOCOL / MANIFESTO VIEW
       ====================================================================== */
    renderProtocolView() {
      const p = DATA.protocol[this.state.lang];
      const qCards = p.questions
        .map(
          q => `
          <article class="system-sheet">
            <span class="section-index">${q.num}</span>
            <h3 class="sys-name" style="line-height:1.3;">${q.title}</h3>
            <p class="sys-desc">${q.body}</p>
          </article>
        `
        )
        .join("");

      return `<section class="shell chapter-content protocol">
        ${this.renderChapterTools(`<h2>${p.title}</h2>`)}
        ${this.renderInlineContract()}
        <div class="reading-only">
          <div class="prose"><blockquote>“${p.creed}”</blockquote></div>
          <div class="systems-grid">${qCards}</div>
        </div>
      </section>`;
    },

    /* ======================================================================
       GLOBAL AGENT / MACHINE CONTRACT TRANSFORMER
       ====================================================================== */
    buildLlmsTxt() {
      return this._index || (this.state.lang === "zh" ? "正在加载索引…" : "Loading index…");
    },

    async loadIndex() {
      const target = document.querySelector("[data-index]");
      if (!target || this._index) return;
      try {
        const response = await fetch("/llms.txt");
        if (!response.ok) throw new Error(response.status);
        this._index = await response.text();
        if (target.isConnected) {
          target.textContent = this._index;
          target.parentElement.querySelector(".bench-action").disabled = false;
        }
      } catch {
        target.textContent = this.state.lang === "zh" ? "索引加载失败，请重新打开 /llms.txt。" : "Couldn’t load the index. Open /llms.txt to try again.";
      }
    },

    setFormat(format) {
      if (format === this.state.format) return;
      this.state.format = format;
      const inspector = document.getElementById("contract");
      inspector.innerHTML = this.renderContract();
      this.loadIndex();
      inspector.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
    },

    // Mark real lines in the source so the existing table of contents also
    // scrolls the contract. The markers add no characters to the copied text.
    contractSource() {
      const { route, lang, format } = this.state;
      const json = format === "json";
      if (route === "library") {
        const facts = Object.fromEntries(DATA.essays.map(e => [e.code, e[lang].factContract]));
        return SPEC.escape(json ? JSON.stringify(facts, null, 2) : this.buildLlmsTxt());
      }
      const doc = CONTRACTS.pageDocument(this.state);
      const text = json ? JSON.stringify(doc, null, 2) : CONTRACTS.asMarkdown(doc);
      const anchors = new Map();
      for (const section of doc.sections) {
        if (section.id) anchors.set(json ? `"id": "${section.id}",` : `## ${section.heading}`, section.id);
      }
      anchors.set(json ? '"rejectedPaths": [' : "## " + DATA.ui[lang].article.rejectedHeading, "rejected-paths");
      return text.split("\n").map(line => {
        const id = anchors.get(line.trim());
        const escaped = SPEC.escape(line);
        return id ? `<span class="contract-anchor" id="contract-${id}">${escaped}</span>` : escaped;
      }).join("\n");
    },

    renderContract() {
      const { lang, format, essayId, route } = this.state;
      const zh = lang === "zh";
      const ui = DATA.ui[lang].article;
      const library = route === "library";
      const index = library && format === "md";
      const source = library ? "/llms.txt" : route === "note"
        ? DATA.life.path(this.currentNote())
        : DATA.essays.find(e => e.id === essayId)?.mdPath;
      const copy = index ? (zh ? "复制索引" : "Copy index") : format === "json" ? ui.copyJson : ui.copyFull;
      return `<div class="agent-toolbar">
          <div class="format-tabs">
            <button aria-pressed="${format === 'md'}" onclick="window.ELEVEN_APP.setFormat('md')">${library ? "llms.txt" : "Markdown"}</button>
            <button aria-pressed="${format === 'json'}" onclick="window.ELEVEN_APP.setFormat('json')">JSON</button>
          </div>
          ${source ? `<a href="${source}" target="_blank" rel="noopener">${zh ? "查看原文" : "Source"} ↗</a>` : ""}
          <button id="agent-copy-btn" class="bench-action" ${index && !this._index ? "disabled" : ""}
            onclick="window.ELEVEN_APP.copyArticle()">${copy}</button>
        </div>
        <pre class="agent-pre" tabindex="0" ${index ? "data-index" : ""}>${this.contractSource()}</pre>`;
    },

    renderAgentContractView() {
      const zh = this.state.lang === "zh";
      const notes = DATA.life.notes.map(n => `<a href="#/agent${DATA.life.path(n).slice(1)}">
        <small>${DATA.life.topics[n.topic][this.state.lang]}</small>${SPEC.escape(n[this.state.lang].title)}</a>`).join("");
      const records = DATA.essays.map(e => `<a href="#/agent/${e.id}">
        <small>${e.code}</small>${e.shortTitle[this.state.lang]}</a>`).join("");
      const ui = DATA.ui[this.state.lang];
      return `${this.renderBenchHero(ui.libraryTitle, ui.libraryIntro)}
        <div class="shell bench">
          <button id="agent-exit-btn" class="sys-link" onclick="window.ELEVEN_APP.navigate(window.ELEVEN_APP._returnHash || '#/')">
            ← ${zh ? "返回上一页" : "Back to previous page"}
          </button>
          <div class="bench-board">
            <nav class="bench-list">
              <h2>${zh ? "文档" : "Documents"} <span>${DATA.essays.length + DATA.life.notes.length + 1}</span></h2>
              <a href="#/agent" aria-current="page"><small>TXT</small>${zh ? "全站索引" : "Site index"}</a>
              ${records}
              ${notes}
            </nav>
            <section class="bench-panel" id="contract">${this.renderContract()}</section>
          </div>
        </div>`;
    },

    copyArticle() {
      const reading = this.state.mode === "human" && this.state.route !== "library";
      const text = reading ? CONTRACTS.asMarkdown(CONTRACTS.pageDocument(this.state))
        : document.querySelector("#contract .agent-pre").textContent;
      const format = reading || this.state.format === "md" ? "Markdown" : "JSON";
      const confirmation = this.state.lang === "zh" ? `已复制完整 ${format}` : `Copied full ${format} document.`;
      this.copyText(text, this.state.route === "library" ? undefined : confirmation);
    },

    async copyText(text, message = DATA.ui[this.state.lang].toastCopied) {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        message = this.state.lang === "zh" ? "浏览器无法复制，请手动选取文本。" : "Clipboard unavailable. Select the text to copy it.";
      }
      const toast = document.getElementById("app-toast");
      if (toast) {
        toast.innerHTML = `${Brand.tile()}<span>${SPEC.escape(message)}</span>`;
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
      const repoFiles = "https://github.com/elevenworld/elevenworld-site/blob/main";
      footer.innerHTML = `
        <div class="footer-horizon"${this.state.route === "home" ? ' data-reveal="fade"' : ""} aria-hidden="true">${Brand.horizonRule(1400, 56)}</div>
        <div class="shell">
          <div class="footer-brand">
            ${Brand.wordmark("footer-wordmark")}
            <p class="footer-motto">${DATA.ui[this.state.lang].motto}</p>
          </div>
        </div>
        <div class="shell footer-inner">
          <div>
            <span>© 2026 elevenworld · ${
              isZh ? "确定性事实归代码，白话表达归模型" : "Code determines the facts. AI explains them in plain language."
            }</span>
          </div>
          <div class="footer-endpoints">
            <a href="https://github.com/elevenworld" target="_blank" rel="noopener noreferrer">GitHub (@elevenworld) ↗</a>
            <a href="#/agent">${DATA.ui[this.state.lang].libraryTitle}</a>
            <a href="/llms.txt" target="_blank">/llms.txt</a>
            <a href="/llms-full.txt" target="_blank">/llms-full.txt</a>
            <a href="/feed.xml" target="_blank">RSS</a>
            <a href="/sitemap.xml" target="_blank">Sitemap</a>
          </div>
        </div>
        <nav class="shell footer-rights" aria-label="${isZh ? "授权与来源" : "Licensing and credits"}">
          <a href="${repoFiles}/LICENSE" target="_blank" rel="noopener noreferrer">${isZh ? "代码采用 MIT 许可" : "Code licensed under MIT"}</a>
          <a href="${repoFiles}/CONTENT-LICENSE.md" target="_blank" rel="noopener noreferrer">${isZh ? "原创内容与品牌保留所有权利" : "All rights reserved for original content and branding"}</a>
          <a href="${repoFiles}/ATTRIBUTION.md" target="_blank" rel="noopener noreferrer">${isZh ? "第三方来源" : "Third-party credits"}</a>
        </nav>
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
        input.placeholder = window.matchMedia("(max-width: 600px)").matches
          ? input.getAttribute("aria-label") : DATA.ui[this.state.lang].cmdPlaceholder;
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
        { label: isZh ? "浏览决策档案" : "Browse engineering decisions", tag: "ADR", run: () => this.navigate("#/archive") },
        ...DATA.essays.map((e) => ({
          label: `${e.code} — ${e[lang].title}`,
          tag: e.metricBadge[lang],
          run: () => this.navigate(`#/essay/${e.id}`)
        })),
        {
          label: isZh ? "打开 GEO 实验室与 /llms.txt 实时预览" : "Open GEO Lab and preview /llms.txt",
          tag: "GEO LAB",
          run: () => this.navigate("#/geo-lab")
        },
        {
          label: isZh ? "查看开源引擎与独立产品规格矩阵" : "Browse open-source tools and independent products",
          tag: isZh ? "SYSTEMS" : "PROJECTS",
          keywords: DATA.systems.map(s => s.name).join(" "),
          run: () => this.navigate("#/systems")
        },
        {
          label: isZh ? "阅读 AI 产品四问工程方法论" : "Read the four engineering questions for AI products",
          tag: isZh ? "PROTOCOL" : "METHODS",
          run: () => this.navigate("#/protocol")
        },
        {
          label: DATA.ui[lang].nav.life,
          tag: "LIFE",
          run: () => this.navigate("#/life")
        },
        ...DATA.life.notes.map(note => ({
          label: note[lang].title,
          tag: DATA.life.topics[note.topic][lang],
          keywords: note[lang].credit,
          run: () => this.navigate(DATA.life.path(note))
        })),
        {
          label: this.state.route === "library" ? (isZh ? "返回上一页" : "Back to previous page") :
            this.state.mode === "agent" ? DATA.ui[lang].article.returnToReading : DATA.ui[lang].article.viewRawMd,
          tag: "MODE",
          run: () => this.state.route === "library" ? this.navigate(this._returnHash || "#/") : this.toggleContract()
        },
        {
          label: isZh ? "切换语言：English / 中文" : "Switch to Chinese (中文)",
          tag: "LANG",
          run: () => this.toggleLang()
        },
        {
          label: isZh ? "切换主题：地平线奶白 / 碳墨深色" : "Switch between light and dark themes",
          tag: "THEME",
          run: () => this.toggleTheme()
        }
      ];

      const matched = items.filter(
        (it) => !q || [it.label, it.tag, it.keywords].some(text => text?.toLowerCase().includes(q))
      );

      this._cmdActions = matched;
      if (this.state.cmdIndex >= matched.length) this.state.cmdIndex = 0;
      if (!matched.length) {
        list.innerHTML = `<li class="cmd-empty" role="presentation">${
          isZh ? "没有匹配项 —— 换个关键词再走一步" : "No matches. Try a different keyword."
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
  // This classic script follows the complete shell and all its dependencies.
  // Don't wait for analytics scripts injected at the end of the response.
  App.init();
})();
