/* ==========================================================================
   ELEVENWORLD — Interactive Engineering Specimens (Embedded in ADRs)
   ========================================================================== */

window.ELEVEN_SPECIMENS = {
  state: {
    geoMode: "mirror",       // 'spa' | 'mirror'
    ruleLevel: 100,          // 0 (raw AI) -> 100 (rulemason gate)
    blindPick: null,         // 'A' | 'B'
    blindRevealed: false,
    factTamper: false,
    gpuCostCents: 1.8        // cents per inference
  },

  render(type, lang) {
    switch (type) {
      case "geo-crawler":
        return this.renderGeoCrawler(lang);
      case "rulemason-diff":
        return this.renderRulemasonDiff(lang);
      case "blind-test":
        return this.renderBlindTest(lang);
      case "fact-contract":
        return this.renderFactContract(lang);
      case "cost-tier":
        return this.renderCostTier(lang);
      default:
        return "";
    }
  },

  /* ADR-005: Retrieval Chunker & GEO Signal Density Lens */
  renderGeoCrawler(lang) {
    const isMirror = this.state.geoMode === "mirror";
    const t = lang === "zh" ? {
      label: "检索首块对比 · 前 512 个 Token",
      btnSpa: "传统客户端 SPA 博客",
      btnMirror: "Markdown 镜像",
      density: isMirror ? "有效事实密度：94% (218 / 232 tok)" : "有效事实密度：18% (92 / 512 tok)",
      badgeClass: isMirror ? "badge-verified" : "badge-rejected",
      output: isMirror
        ? `# ADR-005 — Writing for search engines and AI answers\n> Pages ranked well on Google, but AI answers often misquoted them.\n> Leading with results and publishing /posts/*.md mirrors raised the accurate citation rate to 3.1× baseline (24 pages, 40 queries, 90 days).\n> Template FAQ pages had 0% valid citations. Edge crawlers cut 38% of client-rendered MDX fetches short.`
        : `<html><body><div id="__next"><script id="__NEXT_DATA__" type="application/json">{"props":{"pageProps":{"theme":"dark","navItems":[...140 lines of serialized hydration state...],"hydrationBoundary":"0x9fa2..."}}}</script><nav>Home | Blog | Tags | Subscribe Newsletter...</nav><p>In recent years, artificial intelligence has rapidly changed how we think about search engines... [CHUNK TRUNCATED AT 512 TOKENS BEFORE BENCHMARK]</p>`
    } : {
      label: "First retrieval chunk · 512-token window",
      btnSpa: "Client-rendered blog",
      btnMirror: "Markdown mirror",
      density: isMirror ? "Useful content: 94% (218 / 232 tok)" : "Useful content: 18% (92 / 512 tok)",
      badgeClass: isMirror ? "badge-verified" : "badge-rejected",
      output: isMirror
        ? `# ADR-005 — Writing for search engines and AI answers\n> Pages ranked well on Google, but AI answers often misquoted them.\n> Leading with results and publishing /posts/*.md mirrors raised the accurate citation rate to 3.1× baseline (24 pages, 40 queries, 90 days).\n> Template FAQ pages had 0% valid citations. Edge crawlers cut 38% of client-rendered MDX fetches short.`
        : `<html><body><div id="__next"><script id="__NEXT_DATA__" type="application/json">{"props":{"pageProps":{"theme":"dark","navItems":[...140 lines of serialized hydration state...],"hydrationBoundary":"0x9fa2..."}}}</script><nav>Home | Blog | Tags | Subscribe Newsletter...</nav><p>In recent years, artificial intelligence has rapidly changed how we think about search engines... [CHUNK TRUNCATED AT 512 TOKENS BEFORE BENCHMARK]</p>`
    };

    return `
      <section class="specimen-box" aria-label="${t.label}">
        <div class="specimen-bar">
          <span class="specimen-label"><span class="seal-square"></span>${t.label}</span>
          <div class="specimen-tabs">
            <button type="button" id="spec-geo-spa" class="spec-tab ${!isMirror ? "is-active" : ""}" onclick="window.ELEVEN_SPECIMENS.setGeoMode('spa')">${t.btnSpa}</button>
            <button type="button" id="spec-geo-mirror" class="spec-tab ${isMirror ? "is-active" : ""}" onclick="window.ELEVEN_SPECIMENS.setGeoMode('mirror')">${t.btnMirror}</button>
          </div>
        </div>
        <div class="specimen-body">
          <div class="pipe-head" style="margin-bottom:10px;">
            <span>${lang === "zh" ? "首块内容" : "First chunk"}</span>
            <span class="badge-status ${t.badgeClass}">${t.density}</span>
          </div>
          <div class="density" aria-hidden="true"><i style="width:${isMirror ? 94 : 18}%"></i></div>
          <pre class="pipe-code">${this.escape(t.output)}</pre>
        </div>
      </section>
    `;
  },

  setGeoMode(mode) {
    this.state.geoMode = mode;
    window.ELEVEN_APP.refreshSpecimen();
  },

  /* ADR-004: rulemason Code Dehydration Scrubber */
  renderRulemasonDiff(lang) {
    const strict = Number(this.state.ruleLevel) >= 50;
    const t = lang === "zh" ? {
      label: "交互实验 04 // RULEMASON 后置 AST 关卡代码脱水对比",
      sliderLabel: "关卡收敛强度",
      stateText: strict ? "关卡开启：拦截防御套娃与一次性包装 (5 行 · -72%)" : "纯 Prompt 第 5 轮输出：RLHF 防御性冗余回潮 (18 行)",
      badgeClass: strict ? "badge-verified" : "badge-rejected"
    } : {
      label: "Experiment 04 · How rulemason checks a code change",
      sliderLabel: "AST checks",
      stateText: strict ? "After checks · 5 lines (−72%) without redundant wrappers or exception handlers" : "Prompt alone · Redundant checks return on turn 5 (18 lines)",
      badgeClass: strict ? "badge-verified" : "badge-rejected"
    };

    const rawCode = `def _validate_str_input(val: Optional[str]) -> str:
    # Helper to validate string input safely
    if val is None or not isinstance(val, str):
        raise ValueError("Invalid string")
    return val.strip()

def load_rule_manifest(path: Path) -> dict:
    """Load rule manifest from path with defensive handling."""
    try:
        clean_path = _validate_str_input(str(path))
        if clean_path is not None:
            raw_text = Path(clean_path).read_text(encoding="utf-8")
            parsed_data = json.loads(raw_text)
            return dict(parsed_data) if parsed_data else {}
        return {}
    except Exception as exc:
        logger.error(f"Error occurred: {exc}")
        raise exc`;

    const cleanCode = `def load_rule_manifest(path: Path) -> dict:
    data = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(data, dict):
        raise ValueError(f"Expected JSON object in {path}")
    return data`;

    return `
      <section class="specimen-box" aria-label="${t.label}">
        <div class="specimen-bar">
          <span class="specimen-label"><span class="seal-square"></span>${t.label}</span>
          <span class="badge-status ${t.badgeClass}">${t.stateText}</span>
        </div>
        <div class="specimen-body">
          <div class="slider-row" style="margin-bottom:14px;">
            <span>${t.sliderLabel}</span>
            <input id="rulemason-slider" aria-label="${t.sliderLabel}" class="range-input" type="range" min="0" max="100" step="100" value="${strict ? 100 : 0}" oninput="window.ELEVEN_SPECIMENS.setRuleLevel(this.value)" />
            <span>${strict ? "AST GATE ON" : "PROMPT ONLY"}</span>
          </div>
          <pre class="pipe-code">${this.escape(strict ? cleanCode : rawCode)}</pre>
        </div>
      </section>
    `;
  },

  setRuleLevel(val) {
    this.state.ruleLevel = Number(val);
    window.ELEVEN_APP.refreshSpecimen();
  },

  /* ADR-003: Klarpix 60-Run Double-Blind Reveal Matrix */
  renderBlindTest(lang) {
    const picked = this.state.blindPick;
    const revealed = this.state.blindRevealed;
    const zh = lang === "zh";

    return `
      <section class="specimen-box" aria-label="Blind Evaluation Matrix">
        <div class="specimen-bar">
          <span class="specimen-label"><span class="seal-square"></span>${zh ? "交互实验 03 // 蒙住模型名：双盲样本评测模拟器" : "Experiment 03 · Double-blind photo restoration test"}</span>
          <span class="badge-status ${revealed ? "badge-verified" : ""}">${revealed ? (zh ? "已揭晓 15 组真实盲选胜率" : "Results from 15 blind comparisons") : (zh ? "请先盲选更可信的输出特征" : "Choose the more faithful restoration")}</span>
        </div>
        <div class="specimen-body">
          <div class="pipeline-compare">
            <div class="pipe-lane ${picked === "A" ? "is-deterministic" : ""}">
              <div class="pipe-head">
                <strong>${revealed ? (zh ? "候选 A：单步 Diffusion 超分重绘" : "A · Diffusion upscaling") : (zh ? "盲测样本 #A（匿名模型）" : "A · Model hidden")}</strong>
                ${revealed ? `<span class="badge-status badge-rejected">${zh ? "0 / 15 胜出" : "0 of 15 wins"}</span>` : ""}
              </div>
              <p style="font-size:0.84rem;color:var(--ink-secondary);line-height:1.6;">
                ${zh
                  ? "边缘极度锐利、发丝被高频重绘；但爷爷眼角的细纹被磨平，鼻梁一道旧折痕被脑补成深色疤痕，神态略显陌生。"
                  : "The edges look razor sharp and the model has redrawn each strand of hair. The fine lines around Grandpa’s eyes are gone. A crease across the bridge of his nose looks like a dark scar, and his expression feels unfamiliar."}
              </p>
              <button type="button" id="blind-pick-a" class="action-pill-btn is-outline" onclick="window.ELEVEN_SPECIMENS.pickBlind('A')">
                ${picked === "A" ? (zh ? "已选 #A ✓" : "Selected A ✓") : (zh ? "盲选 #A" : "Choose A")}
              </button>
            </div>

            <div class="pipe-lane ${picked === "B" ? "is-deterministic" : ""}">
              <div class="pipe-head">
                <strong>${revealed ? (zh ? "候选 B：前置去划痕 → GFPGAN 串联" : "B · Scratch removal → GFPGAN") : (zh ? "盲测样本 #B（匿名模型）" : "B · Model hidden")}</strong>
                ${revealed ? `<span class="badge-status badge-verified">${zh ? "15 / 15 全胜" : "15 of 15 wins"}</span>` : ""}
              </div>
              <p style="font-size:0.84rem;color:var(--ink-secondary);line-height:1.6;">
                ${zh
                  ? "保留了胶片原本的柔和颗粒感；横跨面部的白色折痕被先行剥离填平，五官比例与骨相眼神与原片严丝合缝。"
                  : "The film retains its soft grain. The white crease across the face was filled in first. The proportions, bone structure and expression in the eyes match the original."}
              </p>
              <button type="button" id="blind-pick-b" class="action-pill-btn" onclick="window.ELEVEN_SPECIMENS.pickBlind('B')">
                ${picked === "B" ? (zh ? "已选 #B ✓" : "Selected B ✓") : (zh ? "盲选 #B" : "Choose B")}
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  pickBlind(choice) {
    this.state.blindPick = choice;
    this.state.blindRevealed = true;
    window.ELEVEN_APP.refreshSpecimen();
  },

  /* ADR-002: Deterministic JSON Fact Contract Guard */
  renderFactContract(lang) {
    const tamper = this.state.factTamper;
    const zh = lang === "zh";
    return `
      <section class="specimen-box" aria-label="Deterministic Fact Contract Guard">
        <div class="specimen-bar">
          <span class="specimen-label"><span class="seal-square"></span>${zh ? "交互实验 02 // 只读 JSON 事实契约与生成层越权拦截" : "Experiment 02 · Check the model against read-only JSON"}</span>
          <button type="button" id="toggle-fact-tamper" class="action-pill-btn is-outline" onclick="window.ELEVEN_SPECIMENS.toggleTamper()">
            ${tamper ? (zh ? "恢复受控生成 ✓" : "Restore valid output ✓") : (zh ? "模拟大模型擅自重算干支 ✕" : "Simulate a calculation error ✕")}
          </button>
        </div>
        <div class="specimen-body">
          <div class="pipeline-compare">
            <div class="pipe-lane is-deterministic">
              <div class="pipe-head">
                <span>liuyao-engine (1.4 ms)</span>
                <span class="badge-status badge-verified">Read-only facts</span>
              </div>
              <pre class="pipe-code">{
  "hexagram": "63_JiJi",
  "line_3_branch": "${zh ? "Hai_Water (亥水)" : "Hai (Water)"}",
  "shi_line": 3,
  "relative": "${zh ? "Brothers (兄弟)" : "Siblings"}"
}</pre>
            </div>
            <div class="pipe-lane">
              <div class="pipe-head">
                <span>Model explanation</span>
                <span class="badge-status ${tamper ? "badge-rejected" : "badge-verified"}">
                  ${tamper ? (zh ? "拦截：事实冲突！" : "Blocked · Facts conflict") : (zh ? "校验通过 ✓" : "Checks passed ✓")}
                </span>
              </div>
              <pre class="pipe-code">${tamper
                ? (zh ? "LLM 输出：“三爻持世为【午火】妻财……”\n→ 后置契约校验器检测到实体冲突 (午火 ≠ 亥水)，立即丢弃并强制按只读契约重译。" : "Model draft: “The Shi line is line 3, Wu (Fire), Wealth…”\n→ The check caught a mismatch between Wu (Fire) and Hai (Water). The draft was discarded and the model had to try again using the read-only facts.")
                : (zh ? "LLM 输出：“世爻落在第三爻（亥水兄弟），当前态势宜守成核验，不宜盲目扩张。”\n→ 零重算、零编造，100% 忠于引擎事实。" : "Model output: “The Shi line is line 3, Hai (Water), Siblings. Hold steady and check your position before expanding.”\n→ The model used the engine’s facts without recalculating or inventing any.")}</pre>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  toggleTamper() {
    this.state.factTamper = !this.state.factTamper;
    window.ELEVEN_APP.refreshSpecimen();
  },

  /* ADR-001: Per-Inference Unit Economics Simulator */
  renderCostTier(lang) {
    const costCents = Number(this.state.gpuCostCents);
    const p99Photos = 450;
    const subPrice = 9.99;
    const subMargin = (subPrice - (p99Photos * costCents) / 100).toFixed(2);
    const tierCredits = costCents > 3.2 ? 4 : 1;
    const creditPackMargin = ((tierCredits * 0.08 - costCents / 100) * p99Photos).toFixed(2);
    const zh = lang === "zh";

    return `
      <section class="specimen-box" aria-label="Unit Economics Simulator">
        <div class="specimen-bar">
          <span class="specimen-label"><span class="seal-square"></span>${zh ? "交互实验 01 // P99 脉冲重度用户（450 张老相册）毛利压力测试" : "Experiment 01 · Gross profit for a heavy user (P99, 450 photos)"}</span>
          <span class="badge-status badge-verified">${zh ? `当前分档锚点：${tierCredits} 积分 / 次` : `${tierCredits} ${tierCredits === 1 ? "credit" : "credits"} per restoration`}</span>
        </div>
        <div class="specimen-body">
          <div class="slider-row" style="margin-bottom:14px;">
            <span>${zh ? "单次串联 GPU 成本" : "GPU cost per restoration"}</span>
            <input id="gpu-cost-slider" aria-label="${zh ? "单次串联 GPU 成本" : "GPU cost per restoration"}" class="range-input" type="range" min="0.8" max="6.0" step="0.4" value="${costCents}" oninput="window.ELEVEN_SPECIMENS.setGpuCost(this.value)" />
            <span>$${(costCents / 100).toFixed(3)} / tap</span>
          </div>
          <div class="pipeline-compare">
            <div class="pipe-lane">
              <div class="pipe-head">
                <span>${zh ? "$9.99/月 传统无限订阅" : "Unlimited use at $9.99/month"}</span>
                <span class="badge-status ${Number(subMargin) < 0 ? "badge-rejected" : "badge-verified"}">${Number(subMargin) < 0 ? "LOSS" : "PROFIT"}</span>
              </div>
              <div class="pipe-metrics" style="border-top:none;padding-top:0;">
                <span>${zh ? "P99 单用户净毛利：" : "Gross profit per P99 user:"} <strong>${Number(subMargin) < 0 ? "−" : ""}$${Math.abs(Number(subMargin)).toFixed(2)}</strong></span>
              </div>
            </div>
            <div class="pipe-lane is-deterministic">
              <div class="pipe-head">
                <span>${zh ? "1:4 量级积分包（无订阅）" : "1:4 credit packs, no subscription"}</span>
                <span class="badge-status badge-verified">POSITIVE IN THIS TEST ✓</span>
              </div>
              <div class="pipe-metrics" style="border-top:none;padding-top:0;">
                <span>${zh ? "P99 单用户净毛利：" : "Gross profit per P99 user:"} <strong>+$${creditPackMargin}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  setGpuCost(val) {
    this.state.gpuCostCents = Number(val);
    window.ELEVEN_APP.refreshSpecimen();
  },

  escape(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }
};
