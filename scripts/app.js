/* ==========================================================================
   ELEVENWORLD — Flagship Bilingual Monograph & Agent Contract Engine
   ========================================================================== */

(function () {
  const DATA = window.ELEVEN_DATA;
  const SPEC = window.ELEVEN_SPECIMENS;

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
      cmdOpen: false
    },

    init() {
      this.applyTheme(this.state.theme);
      this.applyLangAttributes();
      this.bindGlobalEvents();
      this.parseHash();
    },

    applyTheme(theme) {
      this.state.theme = theme;
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("ew_theme", theme);
      const btn = document.getElementById("theme-toggle-btn");
      if (btn) {
        btn.innerHTML = theme === "dark" ? '☀<span class="cmd-label"> Light</span>' : '☾<span class="cmd-label"> Dark</span>';
        btn.setAttribute("aria-label", theme === "dark" ? "Switch to Archival Paper light mode" : "Switch to Carbon Ink dark mode");
      }
    },

    toggleTheme() {
      this.applyTheme(this.state.theme === "dark" ? "light" : "dark");
    },

    setLang(lang) {
      this.state.lang = lang;
      localStorage.setItem("ew_lang", lang);
      this.applyLangAttributes();
      this.render();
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
      this.state.mode = mode;
      if (mode === "agent") {
        this.sendEvent("agent_contract_view");
      }
      this.render();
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
      if (raw.startsWith("/essay/")) {
        const id = raw.replace("/essay/", "").trim();
        const exists = DATA.essays.some((e) => e.id === id);
        this.state.route = exists ? "essay" : "home";
        this.state.essayId = exists ? id : null;
      } else if (raw === "/systems") {
        this.state.route = "systems";
        this.state.essayId = null;
      } else if (raw === "/geo-lab") {
        this.state.route = "geo";
        this.state.essayId = null;
      } else if (raw === "/protocol") {
        this.state.route = "manifesto";
        this.state.essayId = null;
      } else {
        this.state.route = "home";
        this.state.essayId = null;
      }
      this.sendEvent(this.state.route === "essay" ? "monograph_open" : "page_view", raw || "/");
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      this.render();
    },

    bindGlobalEvents() {
      window.addEventListener("hashchange", () => this.parseHash());

      window.addEventListener("scroll", () => {
        const bar = document.getElementById("reading-progress");
        if (!bar) return;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.width = pct.toFixed(1) + "%";
      }, { passive: true });

      window.addEventListener("keydown", (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          this.toggleCmd();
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
        this.renderFooter(ui);
        return;
      }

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

      this.renderFooter(ui);
      this.renderCmdList();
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
            <svg class="pixel-mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="5" fill="var(--ink-primary)"/>
              <rect x="8" y="7" width="3" height="18" fill="var(--bg-paper)"/>
              <rect x="5" y="10" width="3" height="3" fill="var(--bg-paper)"/>
              <rect x="16" y="7" width="3" height="18" fill="var(--bg-paper)"/>
              <rect x="13" y="10" width="3" height="3" fill="var(--bg-paper)"/>
              <rect class="seal-dot" x="22" y="20" width="5" height="5" fill="var(--accent-seal)"/>
            </svg>
            <div class="brand-text">
              <span class="brand-name">ElevenWorld</span>
              <span class="brand-coord">${coord}</span>
            </div>
          </a>

          <nav class="primary-nav" aria-label="Primary Navigation">
            ${navHtml}
          </nav>

          <div class="header-controls">
            <div class="mode-toggle" role="group" aria-label="Human or Agent Contract Mode">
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
              ${this.state.theme === "dark" ? '☀<span class="cmd-label"> Light</span>' : '☾<span class="cmd-label"> Dark</span>'}
            </button>

            <button type="button" id="cmd-open-btn" class="ctrl-btn" onclick="window.ELEVEN_APP.toggleCmd()" aria-label="Open Command Palette">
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

      const activeScen = DATA.heroScenarios.find((s) => s.id === this.state.heroScenario) || DATA.heroScenarios[0];
      const tabsHtml = DATA.heroScenarios
        .map(
          (s) =>
            `<button type="button" id="hero-tab-${s.id}" class="spec-tab ${
              s.id === activeScen.id ? "is-active" : ""
            }" onclick="window.ELEVEN_APP.setHeroScenario('${s.id}')">${s.tab[lang]}</button>`
        )
        .join("");

      return `
        <section class="hero-monograph">
          <div class="monograph-kicker">
            <span class="kicker-left"><span class="seal-square"></span>${ui.hero.kickerLeft}</span>
            <span>${ui.hero.kickerRight}</span>
          </div>

          <h1 class="hero-title">${ui.hero.titleHtml}</h1>

          <div class="hero-grid">
            <p class="hero-lede">${ui.hero.ledeHtml}</p>
            <div class="hero-colophon-meta">
              ${colophonHtml}
            </div>
          </div>

          <!-- Signature Dual-Layer Architecture Live Specimen -->
          <div class="specimen-box">
            <div class="specimen-bar">
              <span class="specimen-label"><span class="seal-square"></span>${ui.heroSpecimen.barLabel}</span>
              <div class="specimen-tabs" role="tablist">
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
        </section>
      `;
    },

    setHeroScenario(id) {
      this.state.heroScenario = id;
      this.render();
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
        .map((essay) => {
          const loc = essay[lang];
          return `
            <li class="ledger-row">
              <a href="#/essay/${essay.id}" id="open-${essay.id}" class="ledger-link">
                <div class="ledger-code">
                  <span class="adr-id">${essay.code}</span>
                  <span>${essay.date}</span>
                </div>
                <div class="ledger-main">
                  <h3 class="ledger-title">${loc.title}</h3>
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
                </div>
              </a>
            </li>
          `;
        })
        .join("");

      return `
        <section class="section-block" id="writing-ledger">
          <div class="section-header">
            <div class="section-title-wrap">
              <span class="section-index">${ui.writingSection.index}</span>
              <h2 class="section-title">${ui.writingSection.title}</h2>
              <p class="section-sub">${ui.writingSection.sub}</p>
            </div>
          </div>

          <div class="filter-strip" role="toolbar" aria-label="Filter monographs by topic">
            ${filterChips}
          </div>

          <ol class="ledger-list">
            ${rowsHtml}
          </ol>
        </section>
      `;
    },

    setFilter(f) {
      this.state.filter = f;
      this.render();
    },

    renderSystemsSection(ui, standalone) {
      const lang = this.state.lang;
      const cardsHtml = DATA.systems
        .map((sys) => {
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
            <article class="system-sheet" id="sys-${sys.id}">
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
          <div class="section-header">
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
          <div class="section-header">
            <div class="section-title-wrap">
              <span class="section-index">${ui.geoSection.index}</span>
              <h2 class="section-title">${ui.geoSection.title}</h2>
              <p class="section-sub">${ui.geoSection.sub}</p>
            </div>
            <a href="#/geo-lab" id="open-full-geo-lab" class="ctrl-btn" style="height:34px;padding:0 13px;">
              ${ui.geoSection.openFullLab}
            </a>
          </div>

          <div class="geo-table-wrap">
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
        .map((s) => `<li><a href="javascript:void(0)" onclick="document.getElementById('${s.id}').scrollIntoView({behavior:'smooth'})">${s.heading}</a></li>`)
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
          (r) => `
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
            <!-- Left Sticky Marginalia Rail -->
            <aside class="article-rail" aria-label="Article Marginalia">
              <a href="#/" id="article-back-link" class="back-btn">${ui.article.back}</a>

              <div class="rail-section">
                <span class="rail-heading">${ui.article.tocHeading}</span>
                <ul class="rail-toc">
                  ${tocHtml}
                  <li><a href="javascript:void(0)" onclick="document.getElementById('rejected-paths').scrollIntoView({behavior:'smooth'})">${ui.article.rejectedIndex}</a></li>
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
                <div class="article-eyebrow">
                  <span class="adr-tag">${essay.code}</span>
                  <span>·</span>
                  <span>${loc.categoryLabel}</span>
                  <span>·</span>
                  <time datetime="${essay.date}">${essay.date}</time>
                  <span>·</span>
                  <span>${essay.readTime[lang]}</span>
                </div>
                <h1 class="article-h1">${loc.title}</h1>
                <p class="article-subtitle">${loc.excerpt}</p>
              </header>

              <!-- Structured ADR Decision Summary Box -->
              <section class="adr-summary-card" aria-label="Engineering Decision Record Summary">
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
                <h2 class="section-title" style="margin-top:6px;font-size:1.42rem;">${ui.article.rejectedHeading}</h2>
                <div class="rejected-grid">
                  ${rejectedHtml}
                </div>
              </section>

              <!-- Vermilion '11' Pixel Verification Seal -->
              <footer class="pixel-seal-footer">
                <div class="seal-stamp-left">
                  <div class="vermilion-stamp" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 10 10">
                      <rect x="2" y="1" width="1.6" height="8" fill="currentColor"/>
                      <rect x="0.8" y="2.4" width="1.2" height="1.4" fill="currentColor"/>
                      <rect x="6.2" y="1" width="1.6" height="8" fill="currentColor"/>
                      <rect x="5" y="2.4" width="1.2" height="1.4" fill="currentColor"/>
                    </svg>
                  </div>
                  <div class="seal-caption">
                    <strong>${ui.article.sealTitle}</strong>
                    <span>${ui.article.sealSub}<a href="${essay.mdPath}" target="_blank" style="text-decoration:underline;">${essay.mdPath}</a></span>
                  </div>
                </div>
                <button type="button" class="action-pill-btn is-outline" onclick="window.ELEVEN_APP.copyCurrentMarkdown()">
                  ${ui.article.copyForLlm}
                </button>
              </footer>

              <!-- Prev / Next ADR Navigation -->
              <nav style="display:flex;justify-content:space-between;gap:16px;margin-top:28px;font-family:var(--font-mono);font-size:0.78rem;">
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
          <section class="hero-monograph" style="padding-bottom:32px;">
            <div class="monograph-kicker">
              <span class="kicker-left"><span class="seal-square"></span>${ui.geoSection.index}</span>
              <span>/llms.txt · /llms-full.txt · JSON-LD</span>
            </div>
            <h1 class="hero-title" style="font-size:clamp(1.9rem,3.6vw,2.8rem);">
              ${isZh ? "让确定性的一手工程内容，同时被人类与 AI 引擎精准归因。" : "Engineering primary technical work for both human readers and retrieval agents."}
            </h1>
            <p class="hero-lede" style="margin-top:16px;">
              ${isZh
                ? "本站点自身即是 ElevenWorld 的公开 GEO 试验田：静态语义化 HTML 保障零水合截断，首屏量化 ADR 铭牌锁定零号检索切片，构建脚本同步编译静态 /llms.txt 与每篇 .md 机器镜像。"
                : "This site itself operates as ElevenWorld's live GEO testbed: zero-hydration semantic HTML prevents edge-fetcher truncation, front-loaded ADR claim boxes anchor Chunk #0, and static /llms.txt + .md mirrors serve coding & search agents directly."}
            </p>
          </section>

          ${this.renderGeoPreviewSection(ui)}

          <section class="section-block" style="border-bottom:none;padding-top:12px;">
            <div class="agent-inspector" style="margin-top:0;">
              <div class="agent-toolbar">
                <span>LIVE STATIC ENDPOINT // <a href="/llms.txt" target="_blank" style="text-decoration:underline;">/llms.txt</a> (${llmsTxt.split(/\s+/).length} words)</span>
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
          (q) => `
          <article class="system-sheet">
            <span class="section-index">${q.num}</span>
            <h2 style="font-family:var(--font-serif);font-size:1.26rem;font-weight:500;line-height:1.35;">${q.title}</h2>
            <p class="sys-desc">${q.body}</p>
          </article>
        `
        )
        .join("");

      return `
        <div class="shell">
          <section class="hero-monograph" style="padding-bottom:36px;">
            <div class="monograph-kicker">
              <span class="kicker-left"><span class="seal-square"></span>${p.index}</span>
              <span>JINCHENG XIE · HANGZHOU</span>
            </div>
            <h1 class="hero-title" style="font-size:clamp(1.95rem,3.6vw,2.85rem);">${p.title}</h1>
            <p class="hero-lede" style="margin-top:18px;">${p.intro}</p>
            <blockquote style="margin-top:24px;padding:14px 20px;border-left:2px solid var(--accent-seal);background:var(--bg-elevated);font-family:var(--font-serif);font-size:1.12rem;">
              “${p.creed}”
            </blockquote>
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
              <span><span class="seal-square" style="margin-right:8px;"></span>${ui.agentView.banner} · ~${approxTokens} tokens</span>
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
        toast.textContent = DATA.ui[this.state.lang].toastCopied;
        toast.classList.add("is-visible");
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
      }
    },

    renderFooter() {
      const isZh = this.state.lang === "zh";
      const footer = document.getElementById("site-footer");
      footer.innerHTML = `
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
      const backdrop = document.getElementById("cmd-backdrop");
      const input = document.getElementById("cmd-input");
      if (backdrop) backdrop.classList.add("is-open");
      if (input) {
        input.value = "";
        input.placeholder = DATA.ui[this.state.lang].cmdPlaceholder;
        setTimeout(() => input.focus(), 20);
      }
      this.renderCmdList();
    },

    closeCmd() {
      this.state.cmdOpen = false;
      const backdrop = document.getElementById("cmd-backdrop");
      if (backdrop) backdrop.classList.remove("is-open");
    },

    onCmdInput(val) {
      this.state.cmdQuery = val;
      this.renderCmdList();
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
          label: isZh ? "切换主题：档案暖纸 / 曜石深墨" : "Toggle Theme: Archival Paper / Carbon Ink",
          tag: "THEME",
          run: () => this.toggleTheme()
        }
      ];

      const matched = items.filter(
        (it) => !q || it.label.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q)
      );

      this._cmdActions = matched;
      list.innerHTML = matched
        .map(
          (it, idx) => `
          <li>
            <button type="button" class="cmd-item" onclick="window.ELEVEN_APP.execCmd(${idx})">
              <span>${SPEC.escape(it.label)}</span>
              <span class="cmd-item-tag">${SPEC.escape(it.tag)}</span>
            </button>
          </li>
        `
        )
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
