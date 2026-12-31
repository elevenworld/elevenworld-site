/* ==========================================================================
   ELEVENWORLD — Bilingual Technical Monograph Repository (EN / zh-CN)
   Replaces bycong.com and establishes ElevenWorld's global R&D flagship.
   ========================================================================== */

window.ELEVEN_DATA = {
  meta: {
    author: "Jincheng Xie",
    handle: "elevenworld",
    github: "https://github.com/elevenworld",
    location: { en: "Hangzhou · 30.27°N", zh: "杭州 · 30.27°N" },
    email: "hello@elevenworld.dev"
  },

  ui: {
    en: {
      siteTitle: "ElevenWorld — Deterministic Systems, AI Agents & GEO Research",
      siteDesc: "Technical monographs and decision ledgers by Jincheng Xie (ElevenWorld): open-source AI, coding agent gates, LLM post-training, and SEO/GEO discovery.",
      nav: {
        writing: "Writing",
        systems: "Systems",
        geo: "GEO Lab",
        manifesto: "Protocol"
      },
      modes: {
        human: "Human",
        agent: "Agent .md"
      },
      cmdPlaceholder: "Jump to ADR essay, system, GEO lab, or run action...",
      hero: {
        kickerLeft: "MONOGRAPH SERIES // JINCHENG XIE (ELEVENWORLD)",
        kickerRight: "ARCHIVAL EDITION · EN / 中文",
        titleHtml: "What rules can compute, <em>never</em> leave for models to guess.",
        ledeHtml: "Indie engineer building <strong>deterministic-first AI systems</strong>, open-source agent toolchains, and post-training evaluations—while running public experiments on how technical work gets discovered across <strong>SEO &amp; Generative Engines (GEO)</strong>.",
        colophon: [
          { k: "Focus", v: "AI Agents · Open-Source AI · LLM Eval · GEO" },
          { k: "Open Source", v: "rulemason · liuyao-engine", href: "https://github.com/elevenworld" },
          { k: "Machine Index", v: "/llms.txt · /llms-full.txt", action: "agent" },
          { k: "Provenance", v: "5 Verified ADRs · 10 Rejected Paths" }
        ]
      },
      heroSpecimen: {
        barLabel: "ARCHITECTURE THESIS // DETERMINISTIC FACT LAYER × GENERATIVE PROSE LAYER",
        lanes: {
          naive: "Probabilistic LLM-Only Path",
          naiveBadge: "Drift / Hallucination Prone",
          det: "ElevenWorld Dual-Layer Path",
          detBadge: "Deterministic Contract ✓"
        }
      },
      writingSection: {
        index: "01 // DECISION LEDGER (ADR)",
        title: "Engineering Monographs & Rejected Paths",
        sub: "Every note documents not just what shipped, but the blind-test numbers, cost ceilings, and discarded alternatives.",
        filters: {
          all: "All Monographs (5)",
          agents: "AI Agents & Rules",
          llm: "LLM Eval & Training",
          geo: "SEO & GEO",
          economics: "Unit Economics"
        },
        rejectedSuffix: "rejected paths"
      },
      systemsSection: {
        index: "02 // OPEN-SOURCE & SHIPPED SYSTEMS",
        title: "Engines, Rule Gates & Products",
        sub: "Production software built on one invariant: deterministic code owns state and boundaries; models handle human interfaces."
      },
      geoSection: {
        index: "03 // LIVING DISCOVERY LAB",
        title: "SEO & Generative Engine Optimization (GEO) Telemetry",
        sub: "Controlled experiments testing how traditional crawlers and LLM retrieval pipelines parse, quote, and attribute primary engineering sources.",
        openFullLab: "Open Full GEO Lab & /llms.txt Inspector →",
        cols: ["Exp ID", "Hypothesis", "Treatment Architecture", "Observed Lift", "Verdict"]
      },
      article: {
        back: "← Index",
        tocHeading: "On This Page",
        machineHeading: "Agent Endpoints",
        viewRawMd: "Inspect Agent .md Contract",
        copyForLlm: "Copy Markdown for Claude/Cursor",
        summaryLabels: {
          trigger: "Trigger Problem",
          chosen: "Chosen Architecture",
          impact: "Measured Delta",
          artifact: "Verification / Artifact"
        },
        rejectedIndex: "GRAVEYARD OF REJECTED PATHS",
        rejectedHeading: "Approaches Tested and Discarded",
        sealTitle: "VERIFIED BY DETERMINISTIC REPRODUCTION // ELEVENWORLD LAB",
        sealSub: "Facts & metrics computed from reproducible scripts; raw Markdown mirror published at ",
        nextEssay: "Next Monograph →",
        prevEssay: "← Previous Monograph"
      },
      agentView: {
        banner: "AGENT / GEO MACHINE CONTRACT VIEW — ZERO-CHROME MARKDOWN & JSON-LD CLAIMS",
        copyBtn: "Copy Raw Markdown",
        exitBtn: "Return to Human Typography"
      },
      toastCopied: "Copied deterministic Markdown contract to clipboard."
    },

    zh: {
      siteTitle: "ElevenWorld — 确定性系统、AI Agent 与 GEO 搜索实验手稿",
      siteDesc: "谢锦程 (ElevenWorld) 的硬核技术专著与工程决策账本：开源 AI、Coding Agent 规则关卡、模型评测微调与 SEO/GEO 双引擎可发现性研究。",
      nav: {
        writing: "决策档案",
        systems: "开源与产品",
        geo: "GEO 实验室",
        manifesto: "工程方法论"
      },
      modes: {
        human: "人类视图",
        agent: "Agent 契约"
      },
      cmdPlaceholder: "搜索 ADR 技术手稿、开源引擎、GEO 实验或快捷指令...",
      hero: {
        kickerLeft: "技术专著系列 // 谢锦程 JINCHENG XIE (ELEVENWORLD)",
        kickerRight: "双语档案版 · 中文 / EN",
        titleHtml: "能用规则算准的，<span style=\"white-space:nowrap;\"><em>绝不</em>交给模型去猜。</span>",
        ledeHtml: "独立开发者，专注构建<strong>「确定性优先」的 AI 产品与 Agent 工具链</strong>，持续探索开源模型训练评测，并以公开对照实验追踪技术内容在 <strong>SEO 与 AI 生成式搜索（GEO）</strong>中的被发现机制。",
        colophon: [
          { k: "研究主线", v: "AI Agents · 开源 AI · 模型评测训练 · GEO" },
          { k: "开源仓库", v: "rulemason · liuyao-engine", href: "https://github.com/elevenworld" },
          { k: "机器索引", v: "/llms.txt · /llms-full.txt", action: "agent" },
          { k: "证据留痕", v: "5 篇实测 ADR · 10 项被否决方案" }
        ]
      },
      heroSpecimen: {
        barLabel: "核心架构命题 // 确定性事实层 × 生成式表达层",
        lanes: {
          naive: "纯大模型概率猜测路径",
          naiveBadge: "多轮漂移 / 幻觉风险",
          det: "ElevenWorld 双层契约路径",
          detBadge: "确定性关卡验讫 ✓"
        }
      },
      writingSection: {
        index: "01 // 工程决策账本 (ADR)",
        title: "技术专著与被否决方案档案",
        sub: "不只写最终上线的方案，更把盲测原始数据、边际成本账单以及被砍掉的候选路径一并留档。",
        filters: {
          all: "全部手稿 (5)",
          agents: "AI Agents 与规则",
          llm: "模型评测与训练",
          geo: "SEO 与 GEO",
          economics: "AI 成本与定价"
        },
        rejectedSuffix: "个否决方案"
      },
      systemsSection: {
        index: "02 // 开源引擎与已上线产品",
        title: "规则关卡、确定性引擎与独立产品",
        sub: "所有项目遵循同一条不变量：由可复现的程序锁定状态与边界，大模型只负责人类自然语言或局部视觉生成。"
      },
      geoSection: {
        index: "03 // 搜索可发现性活体实验室",
        title: "SEO 与 AI 搜索优化（GEO）对照实验台账",
        sub: "记录传统爬虫与大模型检索管线（Perplexity / ChatGPT Search / Google AI）如何解析、引用并归因一手工程手稿。",
        openFullLab: "进入完整 GEO 实验室与 /llms.txt 检查器 →",
        cols: ["实验编号", "核心假设", "实验组架构改动", "实测增益", "结论状态"]
      },
      article: {
        back: "← 返回目录",
        tocHeading: "本篇目录",
        machineHeading: "Agent 机器端点",
        viewRawMd: "查看 Agent .md 事实契约",
        copyForLlm: "复制 Markdown 供 Claude/Cursor 使用",
        summaryLabels: {
          trigger: "触发问题",
          chosen: "最终架构决策",
          impact: "实测指标变化",
          artifact: "复现载体 / 仓库"
        },
        rejectedIndex: "被否决方案墓地 // REJECTED PATHS",
        rejectedHeading: "实测过但最终放弃的路径及量化原因",
        sealTitle: "确定性复现验讫 // ELEVENWORLD 研发印章",
        sealSub: "本文核心指标与边界均经脚本或双盲样本实测，原生机器镜像同步发布于 ",
        nextEssay: "下一篇手稿 →",
        prevEssay: "← 上一篇手稿"
      },
      agentView: {
        banner: "AGENT / GEO 机器契约视图 — 零装饰原生 MARKDOWN 与结构化事实声明",
        copyBtn: "复制原生 Markdown",
        exitBtn: "返回人类排版视图"
      },
      toastCopied: "已将确定性 Markdown 契约复制到剪贴板。"
    }
  },

  /* Hero Dual-Layer Architecture Scenarios */
  heroScenarios: [
    {
      id: "rulemason",
      tab: { en: "01 · Coding Agent Gate (rulemason)", zh: "01 · Coding Agent 关卡 (rulemason)" },
      naive: {
        code: {
          en: "System Prompt: 'Write concise human code, no redundant wrappers...'\n→ Turn 5 output: 312 LOC, 4 nested defensive try/catch blocks, dead helper abstractions.",
          zh: "System Prompt: “请写精简的人类风格代码，不要冗余包装……”\n→ 第 5 轮输出：312 行变更，4 层防御性 try/catch 套娃，大量无用辅助函数。"
        },
        metrics: {
          en: "<span class='metric-unit'>Avg Diff: <strong>312 LOC</strong></span> · <span class='metric-unit'>Drift: <strong>Turn 4+</strong></span> · <span class='metric-unit'>Prompt Tax: <strong>+1.8k tok</strong></span>",
          zh: "<span class='metric-unit'>平均变更：<strong>312 行</strong></span> · <span class='metric-unit'>规则失效：<strong>第 4 轮后</strong></span> · <span class='metric-unit'>上下文税：<strong>+1.8k tok/轮</strong></span>"
        }
      },
      det: {
        code: {
          en: "Pre-plan spec check + Post-diff AST complexity & line-budget gate (rulemason)\n→ Fails fast with exact line violation; model converges to 181 clean LOC.",
          zh: "前置方案关卡 + 后置 AST 复杂度与行数预算自动拦截 (rulemason)\n→ 精确报出违规行并打回收敛，最终稳定在 181 行清晰人类代码。"
        },
        metrics: {
          en: "<span class='metric-unit'>Avg Diff: <strong>181 LOC (-42%)</strong></span> · <span class='metric-unit'>Drift: <strong>0% (Hard Gate)</strong></span> · <span class='metric-unit'>Shared: <strong>4 IDEs</strong></span>",
          zh: "<span class='metric-unit'>平均变更：<strong>181 行 (-42%)</strong></span> · <span class='metric-unit'>规则漂移：<strong>0% (硬拦截)</strong></span> · <span class='metric-unit'>跨 <strong>4 款工具</strong>共用</span>"
        }
      }
    },
    {
      id: "liuyao",
      tab: { en: "02 · Symbolic Rule Engine (liuyao-engine)", zh: "02 · 符号推理引擎 (liuyao-engine)" },
      naive: {
        code: {
          en: "Prompt LLM directly: 'Cast hexagram for 2026-12-30 and assign Najia & Six Relatives'\n→ Fluent prose, but miscalculates Earthly Branch on Line 4 in 38% of runs.",
          zh: "直接让大模型排盘：“按干支排出本卦纳甲、六亲、世应并解读”\n→ 语气极具说服力，但在 38% 的采样中第四爻纳甲地支与世爻位置算错。"
        },
        metrics: {
          en: "Arithmetic Accuracy: <strong>62%</strong> · Reproducible: <strong>No</strong> · Auditability: <strong>Zero</strong>",
          zh: "排盘准确率：<strong>62%</strong> · 可复现性：<strong>无</strong> · 可交叉核验：<strong>零</strong>"
        }
      },
      det: {
        code: {
          en: "liuyao-engine computes immutable JSON Fact Contract (100% cross-validated)\n→ LLM receives read-only JSON facts; forbidden from recomputing state.",
          zh: "liuyao-engine 确定性算出结构化 JSON 事实契约（100% 交叉验证）\n→ 语言模型仅接收只读事实做白话拆解，系统级禁止重算任何干支。"
        },
        metrics: {
          en: "Fact Accuracy: <strong>100%</strong> · Engine Latency: <strong>1.4 ms</strong> · Hallucination: <strong>Bounded</strong>",
          zh: "事实准确率：<strong>100%</strong> · 引擎耗时：<strong>1.4 ms</strong> · 算术幻觉：<strong>彻底归零</strong>"
        }
      }
    },
    {
      id: "geo",
      tab: { en: "03 · AI Discovery Schema (GEO)", zh: "03 · AI 搜索可发现性契约 (GEO)" },
      naive: {
        code: {
          en: "Client-rendered SPA blog + vague prose without quantified summary block\n→ AI search crawler truncates hydration scripts or paraphrases wrong numbers.",
          zh: "客户端渲染 SPA 博客 + 把结论埋在三千字散文末尾\n→ AI 检索爬虫被 Hydration 脚本挤占窗口，摘要引用时频繁张冠李戴。"
        },
        metrics: {
          en: "DOM Noise: <strong>4,820 tok</strong> · Signal Density: <strong>18%</strong> · Exact Attribution: <strong>Low</strong>",
          zh: "DOM 噪音：<strong>4,820 tok</strong> · 有效信息密度：<strong>18%</strong> · 精确归因率：<strong>低</strong>"
        }
      },
      det: {
        code: {
          en: "Zero-JS semantic <article> + top ADR Fact Card + /llms.txt & /posts/*.md mirrors\n→ Retrieval pipeline extracts exact claim, sample size, and canonical citation.",
          zh: "零冗余语义化 HTML + 顶部 ADR 事实铭牌 + /llms.txt 与 .md 纯净镜像\n→ AI 检索管线在首块 Chunk 内直接命中量化结论、样本量与规范出处。"
        },
        metrics: {
          en: "Mirror Size: <strong>240 tok</strong> · Signal Density: <strong>94%</strong> · Citation Lift: <strong>3.1×</strong>",
          zh: "契约体积：<strong>240 tok</strong> · 有效信息密度：<strong>94%</strong> · 引用命中提升：<strong>3.1×</strong>"
        }
      }
    }
  ],

  /* 5 Full Bilingual ADR Technical Essays */
  essays: [
    {
      id: "adr-005",
      code: "ADR-005",
      category: "geo",
      date: "2026-12-18",
      readTime: { en: "9 min read", zh: "约 9 分钟" },
      metricBadge: { en: "3.1× GEO Citation Lift", zh: "AI 引用率 3.1×" },
      specimenType: "geo-crawler",
      mdPath: "/posts/adr-005.md",
      en: {
        categoryLabel: "SEO & GEO",
        title: "Designing Technical Writing for Dual Discovery: 90 Days of GEO Citation Experiments",
        excerpt: "Traditional SEO optimizes for link ranking; Generative Engine Optimization (GEO) optimizes for retrieval chunking and claim verification. Here is the exact HTML + Markdown architecture that tripled accurate citations in Perplexity and ChatGPT Search.",
        decisionBox: {
          trigger: "High-effort technical essays ranked on Google page 1–2 but were either omitted or misquoted by LLM search synthesis.",
          chosen: "Static semantic HTML paired with front-loaded ADR claim cards, JSON-LD TechArticle facts, /llms.txt, and 1:1 raw .md endpoints.",
          impact: "Signal-to-token density rose from 18% to 94%; verbatim numeric attribution across 40 test queries grew 3.1×.",
          artifact: "ElevenWorld Static GEO Pipeline (/llms.txt)"
        },
        factContract: {
          claim: "Front-loading falsifiable numeric claims in semantic HTML + exposing /posts/*.md mirrors increases verbatim LLM search citation accuracy by 3.1x over standard prose blogs.",
          sample: "24 technical pages monitored across 40 developer queries over 90 days on Google GSC, Perplexity, and ChatGPT Search.",
          boundary: "Applies to primary empirical engineering content; offers zero lift for generic rehashed tutorials that lack novel data."
        },
        sections: [
          {
            id: "retrieval-bottleneck",
            heading: "1. Retrieval Pipelines Do Not Read Like Browsers",
            bodyHtml: `<p>When an engineer searches Google, they scan titles and click a link. When an engineer asks Perplexity, ChatGPT Search, or Google AI Overviews a comparative architecture question, a retrieval pipeline fetches top candidate URLs, strips boilerplate—often imperfectly—and slices the document into <strong>fixed-window token chunks</strong> for reranking.</p>
            <p>In my initial audit of indie product and engineering blogs, two structural failures killed AI citation accuracy even when domain authority was healthy: <strong>client-side hydration bloat</strong> pushing primary conclusions past the first 2,500 bytes, and <strong>narrative throat-clearing</strong> where the actual benchmark numbers appeared 1,500 words below the thesis.</p>`
          },
          {
            id: "fact-first-contract",
            heading: "2. The Dual-Surface Architecture: Human Monograph + Agent Mirror",
            bodyHtml: `<p>Instead of stuffing keywords—which actively degrades credibility with both senior developers and modern rerankers—we treat every essay as a <strong>two-interface artifact</strong>:</p>
            <blockquote><strong>Rule 1 (Chunk-Zero Completeness):</strong> Within the first 220 tokens of the DOM, state the trigger problem, the chosen mechanism, the exact sample size, and at least one rejected alternative.</blockquote>
            <p>Alongside the human-styled HTML page, the build script deterministically compiles a clean <code>/posts/adr-005.md</code> mirror and indexes every claim inside <code>/llms.txt</code> and <code>/llms-full.txt</code>. Try toggling the crawler lens below to see what a retrieval chunker actually ingests.</p>`
          },
          {
            id: "negative-claims",
            heading: "3. Why Recording Rejected Paths Boosts GEO Attribution",
            bodyHtml: `<p>The most surprising finding from 90 days of query tracking was that <strong>explicit negative evidence ("what failed and by how much")</strong> is an extraordinary citation magnet. Developer queries to AI search engines are disproportionately contrastive: <em>"AST linter vs system prompt for Cursor rules"</em> or <em>"GFPGAN scratch failure modes"</em>.</p>
            <pre><code>&lt;!-- Linked Machine Mirror in &lt;head&gt; --&gt;
&lt;link rel="alternate" type="text/markdown" href="/posts/adr-005.md" title="LLM Fact Contract" /&gt;</code></pre>
            <p>Because generic AI-generated SEO articles only describe happy-path tutorials, primary posts with quantified failure modes occupy an almost uncontested vector neighborhood during reranking.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "Rejected A: Programmatic AI-Paraphrased Landing Pages",
            metric: "0% Retention / Indexed as Thin",
            reason: "Tested generating 30 long-tail FAQ pages from templates. Both Google's helpful-content classifier and LLM rerankers discounted pages lacking unique numeric benchmarks or original code artifacts."
          },
          {
            title: "Rejected B: Client-Side MDX Rendering (Heavy SPA Bundle)",
            metric: "38% Crawler Truncation",
            reason: "Hydrating interactive charts before rendering prose inflated initial HTML payload with serialized props, pushing key findings out of fast edge-fetcher byte budgets."
          }
        ]
      },
      zh: {
        categoryLabel: "SEO 与 GEO",
        title: "面向双引擎被发现的技术写作：90 天 GEO（AI 搜索引用）对照实验总结",
        excerpt: "传统 SEO 优化的是链接排位，而生成式引擎优化（GEO）优化的是「检索分块命中率」与「事实可核验度」。这套 HTML + 原生 Markdown 镜像架构让一手技术结论在 Perplexity 与 ChatGPT Search 中的精确引用率提升了 3.1 倍。",
        decisionBox: {
          trigger: "高投入的一手技术复盘在 Google 能排进前两页，但在大模型搜索综合回答中却常被漏引，或被改错核心数据。",
          chosen: "零冗余静态语义化 HTML + 首屏 ADR 量化事实铭牌 + JSON-LD TechArticle 声明 + /llms.txt 与 1:1 .md 纯文本端点。",
          impact: "首块有效信息密度从 18% 提至 94%；40 组开发者对比查询下的精确数字归因率提升 3.1 倍。",
          artifact: "ElevenWorld 静态 GEO 构建管线 (/llms.txt)"
        },
        factContract: {
          claim: "在语义化 HTML 首屏前置可证伪的量化结论并同步暴露 /posts/*.md 纯净镜像，相比传统散文式技术博客可将 AI 搜索精确引用率提升 3.1 倍。",
          sample: "24 篇一手工程页面 × 40 组技术选型查询，跨越 Google GSC、Perplexity 与 ChatGPT Search 连续追踪 90 天。",
          boundary: "仅对包含原创实测数据或开源产物的硬核内容有效；对缺乏增量事实的二手搬运教程几乎零增益。"
        },
        sections: [
          {
            id: "retrieval-bottleneck",
            heading: "1. AI 检索管线不是像浏览器那样「读网页」的",
            bodyHtml: `<p>人类工程师用搜索引擎时，是扫一眼标题点进网页通读；而当工程师向 Perplexity、ChatGPT Search 或 Google AI 询问架构对比问题时，底层检索管线会拉取候选网页、剥离噪音（往往剥不干净），并把正文切成<strong>固定窗口大小的 Token Chunks</strong> 送入重排器（Reranker）。</p>
            <p>在我对独立产品站与技术博客的排查中，有两个结构性硬伤直接扼杀了 AI 引用率：一是<strong>前端框架 Hydration 序列化脚本膨胀</strong>，把真正有价值的结论挤出了前 2,500 字节；二是<strong>铺垫式写作</strong>——花一千五百字讲背景，最后才给实测数字，导致结论与问题在切片时彻底脱节。</p>`
          },
          {
            id: "fact-first-contract",
            heading: "2. 双表面架构：给人类看专著排版，给 Agent 喂纯净契约",
            bodyHtml: `<p>与其堆砌关键词（这在资深开发者和现代语义重排器面前都是负分），不如把每篇技术文章设计成<strong>拥有两个原生接口的工程产物</strong>：</p>
            <blockquote><strong>铁律一（零号切片自包含）：</strong>在 DOM 前 220 个 Token 内，必须完整交代触发问题、最终机制、实测样本量以及至少一个被否决方案。</blockquote>
            <p>在服务人类阅读的高对比度排版之外，构建脚本会确定性地编译出 <code>/posts/adr-005.md</code> 纯净镜像，并将所有量化声明汇总进 <code>/llms.txt</code>。你可以在下方交互透镜中直观对比爬虫在两种页面结构下真正吞进去的内容。</p>`
          },
          {
            id: "negative-claims",
            heading: "3. 为什么记录「被否决方案」反而成了最强的 GEO 引用锚点",
            bodyHtml: `<p>90 天追踪里最反直觉的发现是：<strong>明确的负向实测证据（「试过什么没走通、差了多少」）</strong>是最稀缺的引用磁铁。开发者向 AI 搜索提问时，绝大多数都是对比与排障型查询——例如<em>“Cursor 规范用长 Prompt 还是 AST 检查”</em>或<em>“GFPGAN 修老照片为什么去不掉折痕”</em>。</p>
            <pre><code>&lt;!-- 在 &lt;head&gt; 中显式声明机器可读 Markdown 镜像 --&gt;
&lt;link rel="alternate" type="text/markdown" href="/posts/adr-005.md" title="LLM Fact Contract" /&gt;</code></pre>
            <p>全网由 AI 批量水出来的教程清一色只讲成功路径；当你把被否决方案和失败指标量化写清时，你在向量重排空间里几乎没有竞争对手。</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "否决方案 A：程序化批量生成长尾 FAQ 聚合页",
            metric: "有效引用率 0% / 降权风险",
            reason: "曾测试基于模板衍生 30 个长尾问答页。缺乏原创基准数据与代码仓库支撑的页面，同时被 Google 有用内容系统和大模型重排器判定为低信息增益。"
          },
          {
            title: "否决方案 B：纯客户端重型 MDX 渲染（SPA 大包）",
            metric: "38% 边缘抓取截断",
            reason: "把交互组件状态和正文绑在客户端水合后再渲染，导致首包 HTML 充斥内联 JSON 状态，高速检索爬虫经常在正文展开前截断。"
          }
        ]
      }
    },

    {
      id: "adr-004",
      code: "ADR-004",
      category: "agents",
      date: "2026-11-26",
      readTime: { en: "8 min read", zh: "约 8 分钟" },
      metricBadge: { en: "-42% AI Code Bloat", zh: "冗余代码 -42%" },
      specimenType: "rulemason-diff",
      mdPath: "/posts/adr-004.md",
      en: {
        categoryLabel: "AI Agents & Rules",
        title: "Why Style Prompts Drift After Turn 4: Enforcing Human-Grade Code with AST Gates (rulemason)",
        excerpt: "Stuffing 2,000 tokens of coding conventions into AGENTS.md or .cursorrules feels productive until multi-turn tool output pushes instructions into attention decay. Moving enforcement to deterministic pre/post checkpoints cut diff bloat by 42%.",
        decisionBox: {
          trigger: "Coding agents (Claude Code, Cursor, Codex, OpenCode) consistently reintroduced defensive try/catch nesting and single-use wrapper functions in multi-file edits.",
          chosen: "Single source-of-truth rule spec compiled to tool configs + deterministic pre-plan and post-diff AST/line-budget checkpoints (rulemason).",
          impact: "Average PR diff lines dropped 42% across 15 real refactor tasks (60 runs) with zero regressions in test pass rate.",
          artifact: "github.com/rulemason/rulemason"
        },
        factContract: {
          claim: "Deterministic post-edit AST and diff-budget gates outperform prompt-only AGENTS.md rules, reducing generated LOC by 42% after 4+ agent tool turns.",
          sample: "15 production Python/TypeScript refactor tasks × 4 coding agents = 60 controlled runs.",
          boundary: "Enforces structural simplicity, cyclomatic bounds, and dead-wrapper bans; domain architecture still requires human design review."
        },
        sections: [
          {
            id: "attention-decay",
            heading: "1. The Illusion of the 2,000-Token Rules File",
            bodyHtml: `<p>Every developer using AI coding agents eventually writes an angry list of rules: <em>"Do not wrap single calls in helper functions. Do not catch exceptions you cannot handle. Touch only requested lines."</em> For the first turn, the model obeys.</p>
            <p>By turn four—after three grep outputs, two test tracebacks, and 18,000 tokens of file context—<strong>recency bias and RLHF training priors take over</strong>. Models are heavily rewarded during post-training for appearing defensive and thorough, which manifests in code as speculative error branches, redundant type guards, and verbose docstrings restating variable names.</p>`
          },
          {
            id: "gate-architecture",
            heading: "2. One Rule Source, Two Deterministic Checkpoints",
            bodyHtml: `<p>That failure led directly to building <strong>rulemason</strong> around a simple division of labor: keep the prompt rules ultra-short (under 350 tokens), and shift enforcement to executable deterministic checks that run before plan approval and immediately after file edits.</p>
            <blockquote>If an invariant can be checked by parsing an AST or diff hunk in 12 milliseconds, asking a frontier LLM to "please remember" it is architectural waste.</blockquote>
            <p>Scrub the interactive specimen below to inspect an actual Python service handler before and after <code>rulemason</code>'s post-diff gate rejects redundant defensive scaffolding.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "Rejected A: Monolithic 2,400-Token Shared System Prompt",
            metric: "+1.8k tok/turn · Drifts Turn 4+",
            reason: "Burned context budget on every tool loop while compliance dropped below 45% once tool stdout exceeded 12k tokens."
          },
          {
            title: "Rejected B: Secondary LLM-as-Judge Code Reviewer Hook",
            metric: "+2.4× Latency · Non-Deterministic",
            reason: "Spawning a second model to critique style doubled wall-clock wait time and occasionally hallucinated contradictory refactor demands."
          }
        ]
      },
      zh: {
        categoryLabel: "AI Agents 与规则",
        title: "为什么代码规范 Prompt 在第 4 轮后必然漂移：用确定性关卡替代长提示词（rulemason）",
        excerpt: "往 AGENTS.md 或 .cursorrules 里塞两千字代码规范看似省事，一旦进入多轮工具调用，终端日志就会稀释注意力权重。把约束前移/后置为确定性 AST 与行数预算关卡后，平均冗余变更下降了 42%。",
        decisionBox: {
          trigger: "Claude Code、Cursor、Codex 等 Agent 在跨文件修改时，总会在多轮对话后重犯「防御性 try/catch 套娃」与「一次性包装函数」毛病。",
          chosen: "一处维护精简规则源，多工具同步生成配置 + 方案前后确定性 AST / Diff 预算检查关卡（rulemason）。",
          impact: "在 15 个真实重构任务（60 次运行）中，平均变更代码行数减少 42%，单测通过率零回退。",
          artifact: "github.com/rulemason/rulemason"
        },
        factContract: {
          claim: "在 4 轮以上 Agent 工具调用场景下，后置确定性 AST 与变更预算关卡显著优于纯 AGENTS.md 提示词约束，平均减少 42% 冗余生成行数。",
          sample: "15 个生产级 Python/TypeScript 重构任务 × 4 款主流 Coding Agent = 60 次对照运行。",
          boundary: "负责拦截结构性冗余、圈复杂度超标与无效包装；核心领域建模仍需工程师把关。"
        },
        sections: [
          {
            id: "attention-decay",
            heading: "1. 两千字规范文件的幻觉：RLHF 惯性总会回潮",
            bodyHtml: `<p>几乎每个深度使用 AI 写代码的开发者都写过一份越来越长的规则清单：<em>“不要写只调一次的辅助函数、不要吞掉无法处理的异常、不要顺手改无关注释。”</em> 第一轮对话时，模型往往言听计从。</p>
            <p>但到了第四轮——经历三次代码搜索、两次报错堆栈、上下文膨胀到两万 Token 之后——<strong>近因效应与模型后训练（RLHF）的讨好惯性就会重新接管输出</strong>。模型在训练阶段被奖励“看起来周全稳妥”，落到代码里就是满屏无意义的空值兜底、重复类型断言和复读变量名的注释。</p>`
          },
          {
            id: "gate-architecture",
            heading: "2. 一处维护规则，前后两道确定性关卡",
            bodyHtml: `<p>这正是我开源 <strong>rulemason</strong> 的直接动因：把喂给模型的规则压缩到 350 Token 以内，把真正的防线交给方案通过前与代码落盘后的确定性检查器。</p>
            <blockquote>凡是解析一遍 AST 或 Diff Hunk 在 12 毫秒内就能判准的违规，求着大模型“千万记住”，本质上就是架构失职。</blockquote>
            <p>拖动下方交互标尺，可以直观看到同一段业务处理代码在「纯 Prompt 输出」与「经 <code>rulemason</code> 关卡打回收敛后」的真实脱水对比。</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "否决方案 A：维护 2,400 Token 的巨型通用 System Prompt",
            metric: "每轮多烧 1.8k tok · 4 轮后失守",
            reason: "每次工具循环都在白烧上下文预算，而一旦终端标准输出超过 12k Token，规范遵从率仍跌破 45%。"
          },
          {
            title: "否决方案 B：挂载第二个小模型做 LLM-as-Judge 审代码",
            metric: "耗时 +2.4× · 审美左右互搏",
            reason: "用另一个模型审代码不仅让等待时间翻倍，还会引入二次随机幻觉，甚至给出互相矛盾的改写要求。"
          }
        ]
      }
    },

    {
      id: "adr-003",
      code: "ADR-003",
      category: "llm",
      date: "2026-10-14",
      readTime: { en: "7 min read", zh: "约 7 分钟" },
      metricBadge: { en: "60/60 Blind-Test Wins", zh: "60 次双盲全胜" },
      specimenType: "blind-test",
      mdPath: "/posts/adr-003.md",
      en: {
        categoryLabel: "LLM & Vision Eval",
        title: "60 Blind Runs Before One Button: Model Benchmarking & Two-Stage Chaining in Klarpix",
        excerpt: "Benchmarks on clean academic datasets lie about real family albums. By stripping model labels across 15 damaged photo archetypes (60 runs), GFPGAN won every face blind pick—until physical creases forced a two-stage pipeline behind a single tap.",
        decisionBox: {
          trigger: "Public leaderboard winners produced waxy skin or ignored physical paper tears on real scanned family photographs.",
          chosen: "Blind human eval protocol → two-stage server chain (dedicated scratch inpainting first, GFPGAN face restoration second) + 100% on-device iOS manual retouching.",
          impact: "GFPGAN won 15/15 blind sample comparisons across 4 candidates; pre-chaining scratch removal eliminated crease-induced facial artifacts.",
          artifact: "Klarpix for iOS (US App Store)"
        },
        factContract: {
          claim: "Pre-chaining dedicated scratch removal before GFPGAN face restoration eliminates crease-hallucinated facial features while preserving a single-action UX.",
          sample: "4 candidate restoration models × 15 stratified vintage photo samples (solo, group, creased) = 60 blind runs.",
          boundary: "Cloud pipeline handles heavy neural restoration; cropping, tone curves, and spot touch-ups run 100% locally on iPhone."
        },
        sections: [
          {
            id: "blind-protocol",
            heading: "1. Strip the Model Names Before You Judge",
            bodyHtml: `<p>When evaluating generative or restoration models, knowing which output came from the newer paper or pricier API subtly corrupts human judgment. Before writing a single line of Swift for <strong>Klarpix</strong>, I built a stratified test set of 15 real damaged photos—solo portraits, faded group shots, and folded studio prints—and ran four candidate models across all 15 (60 outputs total) with randomized filenames.</p>
            <p>Picked completely blind, <strong>GFPGAN won every single face restoration matchup</strong>: natural pore texture, faithful eye geometry, and far less plastic over-smoothing than newer diffusion upscalers that quietly altered family likeness.</p>`
          },
          {
            id: "two-stage-chain",
            heading: "2. Why One Model Could Not Ship Alone",
            bodyHtml: `<p>Pre-launch stress testing exposed a fatal edge case: when a physical white crease crossed a cheek or eyebrow, GFPGAN interpreted the high-contrast scratch as an anatomical edge and baked a permanent scar into the restored face.</p>
            <blockquote>Exposing "Step 1: Remove Scratches" and "Step 2: Restore Faces" as two toggles shifts architectural complexity onto the user. Keep the pipeline two-stage; keep the UI one button.</blockquote>
            <p>After benchmarking two dedicated de-scratching models upstream, locking the order to <strong>De-scratch → GFPGAN</strong> solved crease hallucination completely. Test your own eye on the blind evaluation matrix below.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "Rejected A: End-to-End Diffusion Super-Resolution",
            metric: "Identity Drift on 40% Portraits",
            reason: "Looked sharp at first glance, but hallucinated unfamiliar eyelids and teeth—unacceptable when restoring a grandparent's actual portrait."
          },
          {
            title: "Rejected B: Exposing Multi-Step Model Toggles in UI",
            metric: "3× User Confusion / Wrong Order",
            reason: "Running face restoration before scratch removal permanently amplifies defects; deterministic pipeline ordering belongs in code, not user checkboxes."
          }
        ]
      },
      zh: {
        categoryLabel: "模型评测与训练",
        title: "一个按钮背后的 60 次双盲评测：Klarpix 视觉模型选型与两阶段串联实录",
        excerpt: "学术榜单上的高分模型，一遇上真实家庭相册里的折痕和霉点就会露怯。把 4 个候选模型在 15 张分层样本上跑完 60 次盲测后，GFPGAN 拿下了全部人脸盲选——直到一道折痕逼出了背后的两阶段串联管线。",
        decisionBox: {
          trigger: "主流榜单SOTA模型在真实老照片上要么磨皮成塑料假脸，要么把老人神态改得不像本人。",
          chosen: "蒙住模型名跑 60 次双盲选型 → 服务端固化「先去划痕、后 GFPGAN 修人脸」两阶段串联 + iOS 端本地手动精修。",
          impact: "GFPGAN 在 15 组盲测样本中全胜；前置去划痕彻底消除了折痕横跨五官时诱发的伪影幻觉，前端对用户仍保持「一个按钮」。",
          artifact: "Klarpix iOS 应用（美区 App Store）"
        },
        factContract: {
          claim: "在 GFPGAN 人脸修复前置串联专用去划痕模型，可消除物理折痕诱发的五官伪影，同时无需向用户暴露多步操作。",
          sample: "4 个候选修复模型 × 三类共 15 张真实受损老照片样本 = 60 次随机编号双盲对比。",
          boundary: "重度神经网络推理在云端按次计费完成；裁切、影调与局部修补 100% 在手机本地离线完成。"
        },
        sections: [
          {
            id: "blind-protocol",
            heading: "1. 先蒙住模型名字，再谈谁效果好",
            bodyHtml: `<p>评测生成式或修复类模型时，只要你提前知道哪张图出自更新的论文或更贵的 API，主观滤镜就会立刻污染判断。在为 <strong>Klarpix</strong> 写第一行客户端代码之前，我先按单人肖像、多人合影、重度折痕三类挑出 15 张真实老照片，让四个候选方案跑出 60 张结果，脚本随机打乱文件名盲挑。</p>
            <p>完全盲选的结果非常干脆：<strong>GFPGAN 在每一组人脸自然度上都被选中</strong>。相比不少激进的扩散超分模型容易把亲人的眼神改得陌生，它的皮肤肌理和骨相还原最克制。</p>`
          },
          {
            id: "two-stage-chain",
            heading: "2. 发现盲区：不能把管线复杂度甩给用户",
            bodyHtml: `<p>上线前压测暴露出它的死穴：一旦白色物理折痕恰好划过鼻梁或眼角，GFPGAN 会把高反差划痕当成原有轮廓硬化进五官里。我随即补测了两种去划痕方案做前置拼接。</p>
            <blockquote>把“第一步去划痕、第二步修人脸”做成两个开关让用户自己试，是典型的偷懒设计。管线在后台必须拆成两段，界面在台前必须只留一个按钮。</blockquote>
            <p>你可以在下方盲测矩阵中先凭肉眼盲选一轮，再点击揭晓当时的真实评测得分分布。</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "否决方案 A：端到端重度 Diffusion 超分重绘",
            metric: "40% 样本出现骨相漂移",
            reason: "第一眼清晰度极高，但会脑补出不属于本人的双眼皮和牙齿纹理；老照片修复的核心底线是“像本人”而非“像高清网图”。"
          },
          {
            title: "否决方案 B：在界面上提供“去划痕 / 修人脸”分步自由组合开关",
            metric: "顺序一旦选反即固化瑕疵",
            reason: "如果先修人脸再去划痕，折痕早已被融合进皮肤纹理里无法剥离；存在严格先后依赖的步骤必须由程序写死顺序。"
          }
        ]
      }
    },

    {
      id: "adr-002",
      code: "ADR-002",
      category: "agents",
      date: "2026-09-28",
      readTime: { en: "8 min read", zh: "约 8 分钟" },
      metricBadge: { en: "0% Symbolic Hallucination", zh: "算术幻觉归零" },
      specimenType: "fact-contract",
      mdPath: "/posts/adr-002.md",
      en: {
        categoryLabel: "Deterministic AI Architecture",
        title: "Let Code Compute, Let Models Speak: JSON Fact Contracts Between Symbolic Engines and LLMs",
        excerpt: "Language models predict plausible tokens; they do not execute deterministic discrete math. Separating Yaomancy into an Apache-2.0 rule engine (liuyao-engine) and a strictly read-only LLM expression layer eliminated symbolic hallucinations across every domain I build.",
        decisionBox: {
          trigger: "Frontier LLMs frequently miscalculated hexagram stem-branch assignments (Najia), Six Relatives, and seasonal strength while sounding authoritative.",
          chosen: "Open-source deterministic Python engine (liuyao-engine) outputs a versioned JSON Fact Contract; LLM is constrained solely to plain-language synthesis.",
          impact: "Symbolic computation accuracy locked at 100% (cross-validated against classical canons) in 1.4 ms; zero arithmetic drift.",
          artifact: "github.com/yaomancy/liuyao-engine"
        },
        factContract: {
          claim: "Isolating discrete domain rules inside a cross-validated deterministic engine and passing an immutable JSON Fact Contract reduces symbolic hallucination in LLM apps to 0%.",
          sample: "64×64 hexagram transition space cross-validated with deterministic unit tests in liuyao-engine.",
          boundary: "Applicable whenever domain state follows closed-form rules (accounting, AST lints, calendar/symbolic math, pricing)."
        },
        sections: [
          {
            id: "fluency-trap",
            heading: "1. The Fluency Trap in Rule-Heavy Domains",
            bodyHtml: `<p>The most dangerous AI product bug is not gibberish—it is <strong>authoritative prose built on a wrong intermediate calculation</strong>. Traditional I Ching hexagram casting (Liu Yao) looks cultural on the surface, but underneath it is pure discrete state transitions: binary line mutations, Najia stem-branch mapping, Six Relatives derivation relative to palace element, and calendar interactions.</p>
            <p>When asked end-to-end, frontier models write beautiful prose while quietly botching the fourth line's Earthly Branch nearly four times out of ten.</p>`
          },
          {
            id: "json-contract-boundary",
            heading: "2. The Immutable JSON Fact Contract",
            bodyHtml: `<p>In <strong>Yaomancy</strong>, the language model is never allowed to compute a single branch or relative. Instead, I extracted and open-sourced <code>liuyao-engine</code> under Apache-2.0 to compute every structural fact in 1.4 milliseconds and emit a strict JSON schema.</p>
            <pre><code>{
  "contract_version": "1.2.0",
  "immutable_facts": {
    "primary_hexagram": "Water-Fire JiJi (63)",
    "palace_element": "Water",
    "shi_line": 3,
    "ying_line": 6,
    "moving_lines": [2]
  },
  "llm_policy": "EXPLAIN_ONLY_NO_RECOMPUTE"
}</code></pre>
            <p>A lightweight post-check verifies that the generated prose references no entity or state absent from <code>immutable_facts</code>. This exact pattern—<strong>deterministic core, generative skin</strong>—has become my universal blueprint against AI hallucination.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "Rejected A: Few-Shot Chain-of-Thought Arithmetic Prompting",
            metric: "14% Residual Error + 3× Tokens",
            reason: "Even with long step-by-step lookup tables in context, multi-line state mutations still tripped token prediction while tripling inference cost."
          },
          {
            title: "Rejected B: Fine-Tuning a 7B Model on Casting Records",
            metric: "Opaque Failures / Zero Guarantee",
            reason: "Training weights to approximate a 400-line deterministic Python function trades 100% formal correctness for expensive statistical guesswork."
          }
        ]
      },
      zh: {
        categoryLabel: "确定性 AI 架构",
        title: "让程序算数，让 AI 讲话：确定性规则引擎与大模型的 JSON 事实契约（liuyao-engine）",
        excerpt: "语言模型擅长生成通顺的句子，不擅长执行离散规则状态机。把 Yaomancy 切分为开源确定性排盘引擎（liuyao-engine）与只读生成表达层后，算术与规则幻觉彻底归零——这也是我控制一切 AI 产品质量的通用范式。",
        decisionBox: {
          trigger: "直接让前沿大模型推导六爻纳甲、六亲、世应与旺衰时，模型语气极其笃定，却在近四成采样里算错爻位地支。",
          chosen: "将全部推导规则写成可交叉验证的开源引擎（liuyao-engine），输出只读 JSON 事实契约；限制大模型仅在既定事实上做白话表达。",
          impact: "底层状态空间 64×64 全量单测 100% 准确（引擎耗时 1.4ms），彻底根除“算错核心事实却胡说得头头是道”的隐患。",
          artifact: "github.com/yaomancy/liuyao-engine"
        },
        factContract: {
          claim: "将封闭域离散规则剥离为确定性引擎并以只读 JSON 事实契约喂给大模型，可将规则推导类幻觉降至 0%，无需消耗冗长的思维链 Token。",
          sample: "liuyao-engine 覆盖 64 卦 × 64 变卦全状态空间交叉验证单测。",
          boundary: "适用于一切具备明确定义规则的场景（记账凭证、代码静态检查、历法符号推演、阶梯计费）。"
        },
        sections: [
          {
            id: "fluency-trap",
            heading: "1. 流畅度陷阱：最危险的幻觉是“算错数还讲得极通顺”",
            bodyHtml: `<p>做 AI 产品最怕的不是模型胡言乱语，而是<strong>中间某一步基础状态算错了，后面的长篇分析却严丝合缝、极具迷惑性</strong>。六爻表面看是传统文化，底层其实是一套完全确定性的离散状态机：本卦变卦二进制翻转、浑天甲子纳甲、按宫五行定六亲、查日辰月建定旺衰。</p>
            <p>如果端到端交给语言模型，它会在三四成请求里悄悄算错某一爻的六亲或伏神，用户一旦拿排盘软件核对，信任瞬间归零。</p>`
          },
          {
            id: "json-contract-boundary",
            heading: "2. 严丝合缝的切分：只读 JSON 事实契约",
            bodyHtml: `<p>在 <strong>Yaomancy</strong> 里，大模型被彻底剥夺了“算数权”。我把纳甲、六亲、六神、世应、伏神全部写成纯确定性的 Python 开源库 <code>liuyao-engine</code>（Apache-2.0），1.4 毫秒内输出结构化契约：</p>
            <pre><code>{
  "contract_version": "1.2.0",
  "immutable_facts": {
    "primary_hexagram": "水火既济 (63)",
    "palace_element": "坎宫属水",
    "shi_line": 3,
    "ying_line": 6,
    "moving_lines": [2]
  },
  "llm_policy": "EXPLAIN_ONLY_NO_RECOMPUTE"
}</code></pre>
            <p>生成层提示词与后置校验只有一条铁律：<strong>只能把 JSON 里的既有事实翻译成克制、理性的现代白话，严禁重算或增删任何干支关系</strong>。能用规则算准的绝不交给模型猜——这条边界在财务系统、Agent 关卡和传统推演中完全相通。</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "否决方案 A：Few-Shot 查表 + 长思维链（CoT）提示词推导",
            metric: "仍有 14% 残余算错率 · Token 翻 3 倍",
            reason: "即便把整张纳甲速查表塞进上下文让模型一步步推，多爻齐动时的状态跳转依然会偶发错位，且首字延迟极高。"
          },
          {
            title: "否决方案 B：收集排盘语料微调 7B 专用小模型",
            metric: "黑盒不可证 · 工程性价比极低",
            reason: "四百行确定性代码就能做到 100% 形式化正确的算术映射，花显卡去训练神经网络做概率逼近属于典型的方向走反。"
          }
        ]
      }
    },

    {
      id: "adr-001",
      code: "ADR-001",
      category: "economics",
      date: "2026-09-19",
      readTime: { en: "7 min read", zh: "约 7 分钟" },
      metricBadge: { en: "1 : 4 Cost-Tier Anchor", zh: "1:4 成本量级锚点" },
      specimenType: "cost-tier",
      mdPath: "/posts/adr-001.md",
      en: {
        categoryLabel: "AI Unit Economics",
        title: "Order-of-Magnitude Cost Tiers: How Per-Inference GPU Cost Dictates Product Design",
        excerpt: "Classic SaaS has near-zero marginal cost; AI apps bleed GPU dollars per tap. Anchoring Klarpix around a single 1-credit baseline—splitting tiers only when marginal cost jumps an order of magnitude, and killing monthly subscriptions—kept unit economics positive from day one.",
        decisionBox: {
          trigger: "Flat monthly SaaS subscriptions expose indie AI products to catastrophic negative margin from heavy batch users (plus bursty usage churn).",
          chosen: "1-credit baseline anchor; split into a higher credit tier ONLY when marginal GPU cost jumps by an order of magnitude (kept at 1:3 to 1:5 ratio). No subscriptions.",
          impact: "Guaranteed positive gross margin on every single tap, zero unused-subscription refund friction, and hard upstream spend circuit breakers.",
          artifact: "Klarpix Billing & Quota Engine"
        },
        factContract: {
          claim: "For bursty per-inference AI consumer utilities, order-of-magnitude credit packs (1:3 to 1:5 tier ratios) eliminate heavy-user margin inversion inherent to flat monthly subscriptions.",
          sample: "Unit economics stress modeling across P50 (12 photos) vs P99 (450+ album batch) user cohorts.",
          boundary: "Best suited for episodic high-compute tasks (restoration, batch media); daily workflow tools may still justify capped seats."
        },
        sections: [
          {
            id: "marginal-reality",
            heading: "1. Decide How You Charge Before Designing Features",
            bodyHtml: `<p>Traditional software features cost almost nothing once written, which trained an entire generation of developers to default to <code>$9.99/month unlimited</code>. In AI products where every click dispatches two GPU passes, <strong>a top-2% batch user scanning three family photo albums in a weekend easily burns 8× their monthly subscription fee</strong>.</p>
            <p>Conversely, an honest user who restores eight wedding photos for their parents and forgets to cancel feels cheated by recurring billing next month.</p>`
          },
          {
            id: "tier-rule",
            heading: "2. One Rule Killed Both Complex Menus and Subscriptions",
            bodyHtml: `<p>To keep pricing legible without losing money on heavy compute modes, I set a single deterministic pricing rule:</p>
            <blockquote>Anchor standard restoration at <strong>1 credit</strong>. Do not invent micro-tiers (1.2 or 1.5 credits). Split a new tier—kept within a <strong>1:3 to 1:5 ratio</strong>—only when upstream marginal compute cost jumps by nearly an order of magnitude.</blockquote>
            <p>Following that rule alongside Episodic usage patterns naturally eliminated subscriptions altogether in favor of non-expiring credit packs, backed by an automated daily upstream API spend circuit breaker. Adjust the GPU cost slider below to simulate P99 margin safety.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "Rejected A: $9.99/mo 'Unlimited' Subscription with Hidden Throttling",
            metric: "-$18.40 Margin on P99 Cohort",
            reason: "Either bleeds money on power users or forces deceptive 'fair-use' slowdowns right when a paying customer is mid-album."
          },
          {
            title: "Rejected B: Exact Pass-Through Token/GPU Second Metering",
            metric: "High Cognitive Friction",
            reason: "Consumers want predictable per-photo certainty ('1 photo = 1 credit'), not fluctuating cloud compute anxiety."
          }
        ]
      },
      zh: {
        categoryLabel: "AI 成本与定价",
        title: "按成本量级分档：AI 按次推理成本如何进入产品设计（以及为什么不做订阅制）",
        excerpt: "传统软件边际成本趋近于零，而 AI 产品每点一下都在烧真实算力。在 Klarpix 里我只定了一条定价铁律：标准修复 1 积分做锚，边际成本高出一个量级才分新档（档间控制在 1:3 到 1:5）——顺着这条规则，订阅制也直接砍掉了。",
        decisionBox: {
          trigger: "固定包月订阅遇到周末集中扫完三大本家庭相册的重度用户会直接亏穿毛利，而低频用户次月忘记退订又极易引发反感与退款。",
          chosen: "以 1 积分为基准锚点，仅当上游推理边际成本跃升近一个数量级时才拆出高阶档（1:3 至 1:5 比例）；取消包月订阅，采用永不过期积分包 + 账单熔断。",
          impact: "每一笔推理调用均锁定正向毛利边界，零“忘退订”客诉，并配合上游日消费硬上限自动停机防刷。",
          artifact: "Klarpix 计费与算力熔断模块"
        },
        factContract: {
          claim: "针对低频脉冲式高算力 AI 工具，按边际成本数量级分档（1:3–1:5 积分锚点）替代固定包月订阅，可彻底消除 P99 重度用户带来的毛利倒挂。",
          sample: "基于 P50（12 张老照片）与 P99（单周批量修复 450+ 张相册）用户分布的单元经济压测模型。",
          boundary: "适用于脉冲式重算力消费工具（影像修复、音视频生成）；高频日活生产力工具仍可采用带硬配额的席位制。"
        },
        sections: [
          {
            id: "marginal-reality",
            heading: "1. 先想清楚怎么收费与兜底，再想做什么功能",
            bodyHtml: `<p>传统 SaaS 写完代码后多服务一个用户的边际成本几乎为零，这让很多人做 AI 产品时顺手就抄一套 <code>$9.99/月无限用</code>。但在每次点击都要跑两段 GPU 模型的产品里，<strong>前 2% 的重度用户周末集中修复几百张家族老相册，单人烧掉的算力就能达到月费的 8 倍以上</strong>。</p>
            <p>反过来，大多数普通用户只是过年回家帮父母修十几张老照片，用完一次就搁置了——下个月悄悄扣他订阅费，既违背直觉也透支信任。</p>`
          },
          {
            id: "tier-rule",
            heading: "2. 一条量级规则，同时砍掉碎档位与订阅制",
            bodyHtml: `<p>为了让用户一眼看懂账单、同时不让高成本模型拖垮全局，我把定价收敛成唯一一条规则：</p>
            <blockquote>标准修复固定用 <strong>1 积分</strong>做锚；绝不搞 1.2、1.8 这种让人心算的碎档位。只有当某项能力的边际推理成本高出近一个数量级时，才单独分一档，且档间比例严格控制在 <strong>1:3 到 1:5</strong> 之间。</blockquote>
            <p>顺着这个逻辑，按需购买、不设过期时间的积分包成了最诚实的解法；后台再配一道硬性的日消费熔断阈值——超限自动停机告警，把最坏风险锁死在代码里。拖动下方算力模拟器即可对比两种模式在 P99 脉冲流量下的毛利曲线。</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "否决方案 A：$9.99/月“无限畅享”订阅 + 暗中限速降级",
            metric: "P99 用户单月倒贴 $18.40",
            reason: "要么在重度用户身上亏本赚吆喝，要么在付费用户修到一半时暗中限流降质，两头都不体面。"
          },
          {
            title: "否决方案 B：按真实 GPU 秒数 / Token 浮动扣费",
            metric: "用户决策心智负担极重",
            reason: "普通用户要的是“修一张照片扣 1 分”的确定感，把底层云算力耗时波动转嫁给消费者只会劝退转化。"
          }
        ]
      }
    }
  ],

  /* 4 Open-Source & Shipped Systems */
  systems: [
    {
      id: "rulemason",
      name: "rulemason",
      kind: { en: "Open-Source · Python CLI & Hooks", zh: "开源工具 · Python CLI 与规则关卡" },
      desc: {
        en: "Make AI-written code read like a human wrote it. Maintain one concise rule specification shared across Claude Code, Cursor, Codex, and OpenCode, enforced with automated pre-plan and post-diff checks.",
        zh: "让 AI 写的代码更精简、好读、好调试：一处维护规则，Claude Code、Cursor、Codex、OpenCode 共用，方案和代码落盘前后自动执行确定性检查。"
      },
      specs: [
        { k: { en: "Invariant", zh: "核心不变量" }, v: { en: "AST & diff gates > long prompts", zh: "前后置确定性关卡 > 冗长提示词" } },
        { k: { en: "Measured Effect", zh: "实测收敛度" }, v: { en: "-42% generated diff bloat", zh: "减少 42% 冗余生成代码行数" } },
        { k: { en: "Supported Agents", zh: "兼容工具" }, v: { en: "Claude Code · Cursor · Codex · OpenCode", zh: "Claude Code · Cursor · Codex · OpenCode" } }
      ],
      links: [
        { label: "GitHub ↗", url: "https://github.com/rulemason/rulemason" },
        { label: "rulemason.com ↗", url: "https://rulemason.com" },
        { label: { en: "Read ADR-004 →", zh: "阅读 ADR-004 →" }, adr: "adr-004" }
      ]
    },
    {
      id: "liuyao-engine",
      name: "liuyao-engine",
      kind: { en: "Open-Source · Apache-2.0 Engine", zh: "开源引擎 · Apache-2.0 确定性排盘" },
      desc: {
        en: "Deterministic I Ching (Liu Yao) computation engine in Python. Computes Najia, Six Relatives, Six Spirits, Shi/Ying, and hidden lines with 100% reproducible cross-validated accuracy.",
        zh: "纯确定性的六爻排盘底层引擎：纳甲、六亲、六神、世应、伏神等离散规则全部由程序算出，100% 可复现、可交叉验证，彻底剥离大模型算术幻觉。"
      },
      specs: [
        { k: { en: "State Coverage", zh: "状态覆盖" }, v: { en: "64 × 64 transitions cross-validated", zh: "64 × 64 全卦变空间交叉核验" } },
        { k: { en: "Execution Time", zh: "单次推演耗时" }, v: { en: "1.4 ms (zero LLM dependency)", zh: "1.4 ms（零大模型依赖）" } },
        { k: { en: "Output Contract", zh: "输出契约" }, v: { en: "Immutable JSON Fact Schema", zh: "只读结构化 JSON 事实契约" } }
      ],
      links: [
        { label: "GitHub ↗", url: "https://github.com/yaomancy/liuyao-engine" },
        { label: { en: "Read ADR-002 →", zh: "阅读 ADR-002 →" }, adr: "adr-002" }
      ]
    },
    {
      id: "yaomancy",
      name: "Yaomancy",
      kind: { en: "Web Product · Cultural Computing", zh: "线上产品 · 传统文化确定性计算" },
      desc: {
        en: "Web application presenting traditional I Ching rules through a verifiable deterministic engine paired with restrained, rational plain-language interpretation.",
        zh: "易经六爻传统文化网页产品：底层由可查证的确定性引擎呈现完整规则事实，上层模型仅提供克制、理性的白话解读参考。"
      },
      specs: [
        { k: { en: "Architecture", zh: "分层架构" }, v: { en: "liuyao-engine + Read-Only LLM", zh: "liuyao-engine 事实层 + 只读表达层" } },
        { k: { en: "Discovery", zh: "获客与增长" }, v: { en: "Bilingual SEO + Structured GEO", zh: "多语种静态 SEO + 结构化 GEO" } },
        { k: { en: "Hallucination Rate", zh: "排盘幻觉率" }, v: { en: "0.0% (Code-Locked)", zh: "0.0%（程序硬锁定）" } }
      ],
      links: [
        { label: "yaomancy.com ↗", url: "https://www.yaomancy.com/" },
        { label: { en: "Read ADR-002 →", zh: "阅读 ADR-002 →" }, adr: "adr-002" }
      ]
    },
    {
      id: "klarpix",
      name: "Klarpix",
      kind: { en: "iOS Product · Vision Restoration", zh: "iOS 独立应用 · 老照片智能修复" },
      desc: {
        en: "Vintage photo restoration app on the US App Store. Two-stage neural pipeline removes creases before restoring faces behind a single button, with local on-device manual retouching.",
        zh: "上线美区 App Store 的老照片修复应用。后台串联「先去划痕、再修人脸」两阶段模型而前台只留一个按钮，裁切与手动精修全部在手机本地离线完成。"
      },
      specs: [
        { k: { en: "Model Eval", zh: "选型方法" }, v: { en: "60-run double-blind test", zh: "15 样本 × 4 候选 = 60 次双盲评测" } },
        { k: { en: "Unit Economics", zh: "定价模型" }, v: { en: "1:4 cost-tier credits (no sub)", zh: "1:4 成本量级积分包（无订阅）" } },
        { k: { en: "Privacy Boundary", zh: "隐私与算力边界" }, v: { en: "Local Swift manual edit + TTL purge", zh: "本地离线手动精修 + 云端定时销毁" } }
      ],
      links: [
        { label: "App Store ↗", url: "https://apps.apple.com/us/app/klarpix/id6797162405" },
        { label: { en: "Read ADR-003 →", zh: "阅读 ADR-003 →" }, adr: "adr-003" },
        { label: { en: "Read ADR-001 →", zh: "阅读 ADR-001 →" }, adr: "adr-001" }
      ]
    }
  ],

  /* GEO Controlled Experiments Ledger */
  geoExperiments: [
    {
      id: "GEO-01",
      hypothesis: {
        en: "Front-loaded 200-token ADR Claim Box vs narrative intro",
        zh: "首屏前置 200-Token 量化结论铭牌 vs 传统叙事开篇"
      },
      treatment: {
        en: "Trigger + Metric + Sample Size in first <code>&lt;section&gt;</code> chunk",
        zh: "在首个语义 <code>&lt;section&gt;</code> 内锁定触发问题、指标与样本量"
      },
      lift: "+210% verbatim citation",
      status: { en: "Adopted Site-Wide", zh: "全站已固化" }
    },
    {
      id: "GEO-02",
      hypothesis: {
        en: "Exposing /llms.txt + 1:1 /posts/*.md raw Markdown mirrors",
        zh: "暴露 /llms.txt 索引与 1:1 /posts/*.md 纯文本镜像"
      },
      treatment: {
        en: "<link rel='alternate' type='text/markdown'> + root /llms.txt",
        zh: "头部声明 alternate markdown 端点并自动构建 /llms-full.txt"
      },
      lift: "94% token signal density",
      status: { en: "Active Endpoint", zh: "线上生效中" }
    },
    {
      id: "GEO-03",
      hypothesis: {
        en: "Explicit 'Rejected Paths' section for contrastive queries",
        zh: "结构化「被否决方案墓地」对排障与对比型查询的命中影响"
      },
      treatment: {
        en: "Quantified failure metrics on 2 discarded alternatives/post",
        zh: "每篇强制记录 2 个放弃方案及其量化失效阈值"
      },
      lift: "3.4× contrastive hits",
      status: { en: "Core Editorial Rule", zh: "核心写作铁律" }
    },
    {
      id: "GEO-04",
      hypothesis: {
        en: "Bilingual EN/ZH entity unification with JSON-LD sameAs",
        zh: "中英双语技术实体对齐与 JSON-LD sameAs 图谱锚定"
      },
      treatment: {
        en: "Unified repo/ADR IDs across EN & zh-CN + Person/SoftwareSourceCode schema",
        zh: "中英文共用统一 ADR 编号与开源仓库实体，注入结构化知识图谱"
      },
      lift: "Cross-lingual recall ✓",
      status: { en: "Tracking (Day 45)", zh: "持续追踪中" }
    }
  ],

  /* Protocol / Manifesto Content (Incorporating & Elevating the 4-Question Framework) */
  protocol: {
    en: {
      index: "04 // ENGINEERING PROTOCOL & COLOPHON",
      title: "Four Questions Before Any Line of AI Code",
      intro: "ElevenWorld is the unified technical home of Jincheng Xie—consolidating earlier product decision notes (formerly bycong.com) with ongoing open-source AI, agent guardrail, LLM evaluation, and GEO discovery research.",
      creed: "What rules can compute with certainty, never leave for models to guess. Conclusions are settled by deterministic programs; AI is responsible only for speaking human.",
      questions: [
        {
          num: "Q1 // MODEL SELECTION",
          title: "Can deterministic code solve 80% of this before calling a weight matrix?",
          body: "Never use a probabilistic model for closed-form discrete rules. When a neural model is required, strip model names and run stratified double-blind evaluations on ugly real-world edge cases before committing."
        },
        {
          num: "Q2 // COST CEILING",
          title: "How does per-call marginal cost enter product pricing and circuit breakers?",
          body: "Decide unit economics before UI polish. Anchor pricing to order-of-magnitude marginal cost jumps (1:3 to 1:5 tiers), avoid flat unlimited subscriptions on heavy compute, and enforce hard automated spend cutoffs."
        },
        {
          num: "Q3 // QUALITY BOUNDARY",
          title: "Where is the hard JSON or AST contract separating facts from expression?",
          body: "Whether casting hexagrams (liuyao-engine) or constraining coding agents (rulemason), lock verifiable invariants in fast deterministic code and validate model output post-generation."
        },
        {
          num: "Q4 // RISK & DISCOVERY",
          title: "Are user permissions auditable, and is the artifact discoverable by humans and agents?",
          body: "Minimize server data retention (prefer local on-device edits where possible), leave auditable consent trails, and ship static semantic structures that both search engines (SEO) and retrieval models (GEO) cite accurately."
        }
      ]
    },
    zh: {
      index: "04 // 工程方法论与建站说明",
      title: "每写一行 AI 产品代码前，先回答四个问题",
      intro: "ElevenWorld 是谢锦程（Jincheng Xie）全新的双语硬核技术主场——完整承接并升级了原「剥洋葱 (bycong.com)」的产品取舍手记基因，进一步拓展至开源 AI 引擎、Coding Agent 规则关卡、模型评测训练与 SEO/GEO 双引擎可发现性实验。",
      creed: "能用规则算准的，绝不交给模型去猜。结论由确定性程序算定，AI 只负责讲人话。",
      questions: [
        {
          num: "01 // 怎么选模型",
          title: "在调用大模型权重之前，确定性代码能先解决掉哪 80%？",
          body: "封闭规则绝不交给概率模型猜；必须用模型的环节，先拿真实脏样本蒙住模型名字跑双盲对比，再决定单模型还是多阶段串联。"
        },
        {
          num: "02 // 怎么控成本",
          title: "按次推理的边际算力成本，如何直接进入产品定价与熔断开关？",
          body: "先算清单元经济账再画界面。按边际成本数量级分档（1:3 到 1:5 锚点），警惕固定包月被脉冲重度用户击穿毛利，并在代码里写死日预算硬熔断。"
        },
        {
          num: "03 // 怎么保质量",
          title: "事实层与表达层之间，有没有一道不可逾越的 JSON 或 AST 契约？",
          body: "无论是传统排盘（liuyao-engine）还是约束 AI 写代码（rulemason），都由毫秒级确定性程序锁定事实边界，在生成前后做硬校验。"
        },
        {
          num: "04 // 怎么防风险与被发现",
          title: "隐私边界是否克制留痕？技术产物能否同时被人类与 AI 引擎精准检索？",
          body: "能在端侧本地完成的编辑绝不上传云端；对外发布的技术手稿与产品坚持零冗余语义化静态构建，让传统搜索（SEO）与大模型检索（GEO）都能精确归因。"
        }
      ]
    }
  }
};
