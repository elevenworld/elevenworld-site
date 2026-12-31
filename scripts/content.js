/* ==========================================================================
   elevenworld — Bilingual Technical Monograph Repository (EN / zh-CN)
   Replaces bycong.com and establishes elevenworld's global R&D flagship.
   ========================================================================== */

const ELEVEN_AUTHOR = "elevenworld";

window.ELEVEN_DATA = {
  meta: {
    author: ELEVEN_AUTHOR,
    handle: ELEVEN_AUTHOR,
    github: "https://github.com/elevenworld",
    location: { en: "Hangzhou · 30.27°N", zh: "杭州 · 30.27°N" },
    email: "hello@elevenworld.dev"
  },

  ui: {
    en: {
      siteTitle: "elevenworld — Design, Technology & Life",
      jobTitle: "Product designer and creator of AI products",
      skip: "Skip to main content",
      indexTitle: "elevenworld LLM Index",
      corpusTitle: "elevenworld engineering essays in English and Chinese",
      feedTitle: "elevenworld engineering decisions RSS",
      commandTitle: "Command Palette",
      commandKeys: ["↑↓ navigate", "↵ open", "esc close"],
      siteDesc: `I’m ${ELEVEN_AUTHOR}, a product designer and creator of AI products. I share my experiences in AI development, open source and GEO, alongside reflections on everyday life.`,
      nav: {
        archive: "Decisions",
        systems: "Projects",
        geo: "GEO Lab",
        manifesto: "Methods",
        life: "Life Notes"
      },
      intros: {
        archive: "The problems behind my engineering decisions, what I measured and what I ruled out.",
        systems: "How ideas become open-source tools and independent products.",
        geo: "Controlled experiments on how page structure and language affect AI search citations.",
        manifesto: "Four questions about models, costs, quality and risk to ask before writing code.",
        life: "Reflections on life from reading, practicing tai chi and studying calligraphy."
      },
      cmdPlaceholder: "Search essays, projects, life notes and commands…",
      libraryTitle: "Contract library",
      libraryIntro: "Browse the site index and facts, or open an article to see its full Markdown and JSON.",
      hero: {
        titleHtml: "If rules can calculate it,<br><em>never</em> let a model guess.",
        identityHtml: `I’m <span class="hero-name">${ELEVEN_AUTHOR}</span>, <span class="hero-role">a product designer</span> and <span class="hero-role">creator of AI products.</span>`,
        journey: "From visuals to experiences, from ideas to code, I explore how design and technology shape our lives."
      },
      heroSpecimen: {
        barLabel: "Compare approaches",
        lanes: {
          naive: "Language model alone",
          naiveBadge: "Risk of drift and hallucinations",
          det: "elevenworld’s two layers",
          detBadge: "Rule checks passed ✓"
        }
      },
      writingSection: {
        filters: { all: "All", geo: "GEO", agents: "Agents", llm: "Models", economics: "Cost" }
      },
      systemsSection: {
        title: "Rule checks, deterministic engines and independent products",
        sub: "In every project, reproducible code sets the state and enforces the rules. Models handle language or generate specific parts of an image."
      },
      geoSection: {
        openFullLab: "Explore GEO Lab →"
      },
      article: {
        back: "← Back to decisions",
        tocHeading: "On this page",
        machineHeading: "Article tools",
        viewRawMd: "Agent contract",
        returnToReading: "Back to reading",
        copyForLlm: "Copy for AI",
        copyFull: "Copy full text",
        copyJson: "Copy JSON",
        summaryLabels: {
          trigger: "Problem",
          chosen: "Decision",
          impact: "Measured results",
          artifact: "Implementation"
        },
        rejectedIndex: "Rejected approaches",
        rejectedHeading: "What we tested and why we ruled it out",
        sealTitle: `RESULTS VERIFIED // ${ELEVEN_AUTHOR}`,
        sealSub: "Scripts or double-blind tests verified the key measurements and limits. Read the Markdown version at ",
        nextEssay: "Next essay →",
        prevEssay: "← Previous essay"
      },
      toastCopied: "Copied to clipboard."
    },

    zh: {
      siteTitle: "elevenworld — 设计、技术与生活",
      jobTitle: "产品设计师、AI 产品创造者",
      skip: "跳到主要内容",
      indexTitle: "elevenworld 大模型索引",
      corpusTitle: "elevenworld 中英文工程手稿全文",
      feedTitle: "elevenworld 决策档案 RSS",
      commandTitle: "命令面板",
      commandKeys: ["↑↓ 选择", "↵ 打开", "esc 关闭"],
      siteDesc: `我是 ${ELEVEN_AUTHOR}，产品设计师，也是 AI 产品创造者。这里记录我在产品设计、AI 研发、开源实践与 GEO 实验中的探索，也分享生活感悟。`,
      nav: {
        archive: "决策档案",
        systems: "开源与产品",
        geo: "GEO 实验室",
        manifesto: "工程方法论",
        life: "生命科学"
      },
      intros: {
        archive: "记录工程选择背后的问题、实测结果与放弃的方案。",
        systems: "从开源工具到独立产品，记录想法落地的过程。",
        geo: "用对照实验观察页面结构和语言如何影响 AI 搜索引用。",
        manifesto: "动手写代码前，先想清楚模型、成本、质量与风险。",
        life: "在读书、练拳与习字之间，记录对生命的观察与感悟。"
      },
      cmdPlaceholder: "搜索手稿、开源项目、生命手记或快捷指令…",
      libraryTitle: "全站契约库",
      libraryIntro: "查看全站索引和事实清单，或选择手稿查看完整的 Markdown 与 JSON。",
      hero: {
        titleHtml: "能用规则算准的，<br><em>绝不</em>交给模型去猜。",
        identityHtml: `我是 <span class="hero-name">${ELEVEN_AUTHOR}</span>，<span class="hero-role">产品设计师，也是 AI 产品创造者。</span>`,
        journey: "从视觉到体验，从创意到代码，探索设计、技术与人的关系。"
      },
      heroSpecimen: {
        barLabel: "工程方案对照",
        lanes: {
          naive: "纯大模型概率猜测路径",
          naiveBadge: "多轮漂移 / 幻觉风险",
          det: "elevenworld 双层契约路径",
          detBadge: "确定性关卡验讫 ✓"
        }
      },
      writingSection: {
        filters: { all: "全部", geo: "GEO", agents: "Agent", llm: "模型", economics: "成本" }
      },
      systemsSection: {
        title: "规则关卡、确定性引擎与独立产品",
        sub: "所有项目遵循同一条不变量：由可复现的程序锁定状态与边界，大模型只负责人类自然语言或局部视觉生成。"
      },
      geoSection: {
        openFullLab: "进入 GEO 实验室 →"
      },
      article: {
        back: "← 返回档案",
        tocHeading: "本篇目录",
        machineHeading: "文章工具",
        viewRawMd: "查看 Agent 契约",
        returnToReading: "返回阅读",
        copyForLlm: "复制给 AI",
        copyFull: "复制全文",
        copyJson: "复制 JSON",
        summaryLabels: {
          trigger: "触发问题",
          chosen: "最终架构决策",
          impact: "实测指标变化",
          artifact: "复现载体 / 仓库"
        },
        rejectedIndex: "否决方案",
        rejectedHeading: "实测过但最终放弃的路径及量化原因",
        sealTitle: `确定性复现验讫 // ${ELEVEN_AUTHOR} 研发印章`,
        sealSub: "本文核心指标与边界均经脚本或双盲样本实测，原生机器镜像同步发布于 ",
        nextEssay: "下一篇手稿 →",
        prevEssay: "← 上一篇手稿"
      },
      toastCopied: "已复制到剪贴板"
    }
  },

  /* Hero Dual-Layer Architecture Scenarios */
  heroScenarios: [
    {
      id: "rulemason",
      tab: { en: "01 · Coding rules (rulemason)", zh: "01 · Coding Agent 关卡 (rulemason)" },
      naive: {
        code: {
          en: "System prompt: “Write concise, readable code. Avoid redundant wrappers…”\n→ Turn 5 changes 312 lines, with four nested try/catch blocks and many unused helpers.",
          zh: "System Prompt: “请写精简的人类风格代码，不要冗余包装……”\n→ 第 5 轮输出：312 行变更，4 层防御性 try/catch 套娃，大量无用辅助函数。"
        },
        metrics: {
          en: "<span class='metric-unit'>Average change: <strong>312 lines</strong></span> · <span class='metric-unit'>Drift: <strong>after turn 4</strong></span> · <span class='metric-unit'>Overhead: <strong>+1.8k tokens/turn</strong></span>",
          zh: "<span class='metric-unit'>平均变更：<strong>312 行</strong></span> · <span class='metric-unit'>规则失效：<strong>第 4 轮后</strong></span> · <span class='metric-unit'>上下文税：<strong>+1.8k tok/轮</strong></span>"
        }
      },
      det: {
        code: {
          en: "rulemason checks the plan first, then checks AST complexity and the number of changed lines.\n→ It flags the exact lines to revise. The final change takes 181 lines.",
          zh: "前置方案关卡 + 后置 AST 复杂度与行数预算自动拦截 (rulemason)\n→ 精确报出违规行并打回收敛，最终稳定在 181 行清晰人类代码。"
        },
        metrics: {
          en: "<span class='metric-unit'>Average change: <strong>181 lines (−42%)</strong></span> · <span class='metric-unit'>Rule drift: <strong>0%</strong></span> · <span class='metric-unit'>Shared across <strong>4 tools</strong></span>",
          zh: "<span class='metric-unit'>平均变更：<strong>181 行 (-42%)</strong></span> · <span class='metric-unit'>规则漂移：<strong>0% (硬拦截)</strong></span> · <span class='metric-unit'>跨 <strong>4 款工具</strong>共用</span>"
        }
      }
    },
    {
      id: "liuyao",
      tab: { en: "02 · Symbolic rules (liuyao-engine)", zh: "02 · 符号推理引擎 (liuyao-engine)" },
      naive: {
        code: {
          en: "Ask the model to assign the stems and branches (Najia), the Six Relatives and the Shi and Ying lines, then interpret the hexagram.\n→ In 38% of samples, it gets the fourth line’s Earthly Branch and the Shi line’s position wrong.",
          zh: "直接让大模型排盘：“按干支排出本卦纳甲、六亲、世应并解读”\n→ 语气极具说服力，但在 38% 的采样中第四爻纳甲地支与世爻位置算错。"
        },
        metrics: {
          en: "Chart accuracy: <strong>62%</strong> · Reproducible: <strong>No</strong> · Cross-checks: <strong>None</strong>",
          zh: "排盘准确率：<strong>62%</strong> · 可复现性：<strong>无</strong> · 可交叉核验：<strong>零</strong>"
        }
      },
      det: {
        code: {
          en: "liuyao-engine calculates the chart and returns a JSON fact contract. All cross-checks pass.\n→ The model explains the read-only facts in plain language. The system prevents it from recalculating stems or branches.",
          zh: "liuyao-engine 确定性算出结构化 JSON 事实契约（100% 交叉验证）\n→ 语言模型仅接收只读事实做白话拆解，系统级禁止重算任何干支。"
        },
        metrics: {
          en: "Fact accuracy: <strong>100%</strong> · Engine time: <strong>1.4 ms</strong> · Calculation errors: <strong>0%</strong>",
          zh: "事实准确率：<strong>100%</strong> · 引擎耗时：<strong>1.4 ms</strong> · 算术幻觉：<strong>彻底归零</strong>"
        }
      }
    },
    {
      id: "geo",
      tab: { en: "03 · AI search (GEO)", zh: "03 · AI 搜索可发现性契约 (GEO)" },
      naive: {
        code: {
          en: "A client-rendered blog buries the conclusion at the end of a 3,000-character essay.\n→ Hydration scripts fill the retrieval window. AI summaries often attribute results to the wrong source.",
          zh: "客户端渲染 SPA 博客 + 把结论埋在三千字散文末尾\n→ AI 检索爬虫被 Hydration 脚本挤占窗口，摘要引用时频繁张冠李戴。"
        },
        metrics: {
          en: "DOM noise: <strong>4,820 tokens</strong> · Useful content: <strong>18%</strong> · Citation accuracy: <strong>Low</strong>",
          zh: "DOM 噪音：<strong>4,820 tok</strong> · 有效信息密度：<strong>18%</strong> · 精确归因率：<strong>低</strong>"
        }
      },
      det: {
        code: {
          en: "Lean semantic HTML, a summary of the decision and results at the top, /llms.txt and Markdown mirrors\n→ The first chunk gives AI search the measured result, sample size and canonical source.",
          zh: "零冗余语义化 HTML + 顶部 ADR 事实铭牌 + /llms.txt 与 .md 纯净镜像\n→ AI 检索管线在首块 Chunk 内直接命中量化结论、样本量与规范出处。"
        },
        metrics: {
          en: "Contract size: <strong>240 tokens</strong> · Useful content: <strong>94%</strong> · Citation rate: <strong>3.1×</strong>",
          zh: "契约体积：<strong>240 tok</strong> · 有效信息密度：<strong>94%</strong> · 引用命中提升：<strong>3.1×</strong>"
        }
      }
    }
  ],

  /* 5 Full Bilingual ADR Technical Essays */
  essays: [
    {
      id: "adr-005",
      shortTitle: { zh: "AI 搜索如何引用技术文章", en: "How AI search cites technical articles" },
      question: { zh: "同一份技术结论，为什么搜索引擎能找到，AI 回答却经常漏引？", en: "Why can a search engine find a technical result that an AI answer leaves out?" },
      result: { value: "3.1×", zh: "精确数字归因率", en: "Numeric citation accuracy" },
      code: "ADR-005",
      category: "geo",
      date: "2026-12-18",
      readTime: { en: "9 min read", zh: "约 9 分钟" },
      metricBadge: { en: "3.1× AI citation rate", zh: "AI 引用率 3.1×" },
      specimenType: "geo-crawler",
      chart: {
        title: { zh: "首块有效信息密度", en: "Useful information in the first chunk" },
        labels: ["SPA", "Markdown"], values: [18, 94], unit: "%", max: 100
      },
      mdPath: "/posts/adr-005.md",
      en: {
        categoryLabel: "SEO & GEO",
        title: "Writing for search engines and AI answers — 90 days of GEO experiments",
        excerpt: "Traditional SEO focuses on where a link ranks. Generative engine optimization (GEO) focuses on whether a search retrieves the right passage and can verify its claims. With semantic HTML and matching Markdown pages, Perplexity and ChatGPT Search cited our original findings accurately 3.1 times as often.",
        decisionBox: {
          trigger: "Our technical reports ranked in the first two pages of Google results, but AI answers often left them out or misstated key figures.",
          chosen: "Use lean, semantic HTML with a summary of the decision and its measurements at the top. Add TechArticle JSON-LD, an /llms.txt index and a matching .md file for each article.",
          impact: "Useful information rose from 18% to 94% of the first chunk. Across 40 comparison queries, AI answers credited the correct source for a figure 3.1 times as often.",
          artifact: "elevenworld’s static GEO build (/llms.txt)"
        },
        factContract: {
          claim: "In our test, putting verifiable figures at the top of semantic HTML pages and publishing /posts/*.md mirrors yielded 3.1 times the accurate AI citation rate of conventional narrative blog posts.",
          sample: "We tracked 24 original engineering articles and 40 technical comparison queries for 90 days across Google Search Console, Perplexity and ChatGPT Search.",
          boundary: "We saw this effect in articles with original measurements or open-source work. Tutorials that repeated existing material saw almost no gain."
        },
        sections: [
          {
            id: "retrieval-bottleneck",
            heading: "1. How AI search breaks a page into chunks",
            bodyHtml: `<p>Engineers using a search engine scan titles, follow a link and read the page. When someone asks Perplexity, ChatGPT Search or Google AI to compare architectures, the retrieval system fetches candidate pages and tries to strip out boilerplate. It then cuts the remaining text into <strong>chunks of a fixed number of tokens</strong> and sends them to a reranker.</p>
            <p>In my review of independent product sites and technical blogs, two problems stood out. <strong>Serialized data for client-side hydration</strong> pushed key findings beyond the first 2,500 bytes. <strong>Long introductions</strong> often put 1,500 Chinese characters of background before the first measurement. The question and its answer ended up in separate chunks.</p>`
          },
          {
            id: "fact-first-contract",
            heading: "2. A readable page and a machine-readable copy",
            bodyHtml: `<p>Keyword stuffing hurts credibility with experienced developers and modern rerankers alike. I give each article <strong>two ways in</strong>, a page for readers and a clean copy for agents.</p>
            <blockquote><strong>Rule 1. Make the first chunk self-contained.</strong> In the first 220 tokens of the DOM, state the problem, the approach you chose, the sample size and at least one alternative you ruled out.</blockquote>
            <p>Alongside the high-contrast reading view, the build script generates a Markdown copy at <code>/posts/adr-005.md</code> and collects the quantitative claims in <code>/llms.txt</code>. Switch between the two examples below to see what a crawler retrieves from each format.</p>`
          },
          {
            id: "negative-claims",
            heading: "3. Why AI search cites evidence of what failed",
            bodyHtml: `<p>The most surprising finding in 90 days of tracking was how often AI search cited <strong>evidence of what failed and by how much</strong>. Most developer questions involved a comparison or a problem to solve. For example, <em>“Should I enforce Cursor rules with a long prompt or an AST check?”</em> or <em>“Why does GFPGAN leave creases in old photos?”</em></p>
            <pre><code>&lt;!-- Declare the Markdown mirror in &lt;head&gt; --&gt;
&lt;link rel="alternate" type="text/markdown" href="/posts/adr-005.md" title="LLM Fact Contract" /&gt;</code></pre>
            <p>Mass-produced AI tutorials tend to cover only what worked. A report that names the alternatives it ruled out and puts numbers on their failures faces little competition when the reranker compares passages.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "A. Generate long-tail FAQ pages from templates",
            metric: "0% valid citations · Risk of lower rankings",
            reason: "We generated 30 FAQ pages from templates. Google’s helpful content system and AI rerankers both gave little weight to pages without original benchmarks or supporting code repositories."
          },
          {
            title: "B. Render MDX entirely in the browser",
            metric: "38% of edge fetches cut short",
            reason: "Tying article text to interactive components filled the initial HTML with serialized JSON. Fast crawlers often stopped reading before the article appeared."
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
          artifact: "elevenworld 静态 GEO 构建管线 (/llms.txt)"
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
      shortTitle: { zh: "代码规范为什么会漂移", en: "Why coding rules drift" },
      question: { zh: "工具输出越来越长，写进提示词的代码规范还能坚持几轮？", en: "As tool output grows, how many turns can a coding agent stick to the rules in its prompt?" },
      result: { value: "−42%", zh: "冗余代码行数", en: "Redundant lines of code" },
      code: "ADR-004",
      category: "agents",
      date: "2026-11-26",
      readTime: { en: "8 min read", zh: "约 8 分钟" },
      metricBadge: { en: "42% fewer redundant lines", zh: "冗余代码 -42%" },
      specimenType: "rulemason-diff",
      chart: {
        title: { zh: "平均变更行数", en: "Average lines changed" },
        labels: ["Prompt", "rulemason"], values: [312, 181], unit: "", max: 312
      },
      mdPath: "/posts/adr-004.md",
      en: {
        categoryLabel: "AI Agents & Rules",
        title: "Why coding rules drift after turn four and how rulemason checks them",
        excerpt: "Putting 2,000 characters of coding conventions in AGENTS.md or .cursorrules seems easy. After several rounds of tool calls, terminal logs compete with those instructions for the model’s attention. Checking the plan and enforcing limits on code complexity and changed lines cut redundant changes by 42%.",
        decisionBox: {
          trigger: "After several turns of editing multiple files, agents such as Claude Code, Cursor and Codex went back to nesting try/catch blocks and writing wrappers they used just once.",
          chosen: "Use rulemason to generate tool configurations from a single short set of rules. Check the plan before approval, then check the syntax tree and the size of the diff after each edit.",
          impact: "Across 15 real refactoring tasks and 60 runs, the average number of changed lines fell by 42%. The unit test pass rate held steady.",
          artifact: "github.com/rulemason/rulemason"
        },
        factContract: {
          claim: "After four or more rounds of tool calls, post-edit checks on the abstract syntax tree (AST) and the size of the diff reduced redundant generated lines by 42% on average compared with AGENTS.md instructions alone.",
          sample: "Four coding agents each completed 15 production Python and TypeScript refactoring tasks, for 60 controlled runs.",
          boundary: "The checks catch redundant structures, excessive cyclomatic complexity and unnecessary wrappers. Engineers still need to review the domain model."
        },
        sections: [
          {
            id: "attention-decay",
            heading: "1. Why a 2,000-character rules file stops working",
            bodyHtml: `<p>Almost everyone who writes code with AI eventually keeps a growing list of instructions. <em>“Don’t write a helper for a single call. Don’t swallow exceptions you can’t handle. Leave unrelated comments alone.”</em> On the first turn, the model usually follows them.</p>
            <p>By turn four, three code searches and two stack traces have brought the context to 20,000 tokens. <strong>Recency bias and habits learned from human feedback (RLHF) take over.</strong> Training rewards the appearance of thoroughness. In the code, that shows up as pointless null checks, repeated type assertions and comments that echo variable names.</p>`
          },
          {
            id: "gate-architecture",
            heading: "2. One set of rules and two automated checks",
            bodyHtml: `<p>That is why I open-sourced <strong>rulemason</strong>. I cut the instructions sent to the model to at most 350 tokens. Deterministic checks run before a plan is approved and again as soon as the code is written.</p>
            <blockquote>If parsing an AST or a diff hunk can catch a violation in 12 milliseconds, relying on a model to remember the rule is a design mistake.</blockquote>
            <p>Move the slider below to compare two versions of the same function. The first comes from the prompt alone. The second shows what remained after <code>rulemason</code> flagged the redundant code and the agent revised it.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "A. One shared 2,400-token system prompt",
            metric: "+1.8k tokens per turn · Drift after turn 4",
            reason: "The prompt took up context on every tool call. Once terminal output exceeded 12k tokens, compliance still fell below 45%."
          },
          {
            title: "B. A second model to review the code",
            metric: "2.4× the wait · Conflicting reviews",
            reason: "A smaller model reviewing the code more than doubled the wait. It could also invent issues and ask for mutually contradictory changes."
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
      shortTitle: { zh: "一个按钮背后的双盲评测", en: "Double-blind tests behind one button" },
      question: { zh: "老照片里的人脸、折痕与霉点，能交给同一个修复模型吗？", en: "Can one model restore faces and remove creases and mildew from old photos?" },
      result: { value: "60", zh: "次双盲评测", en: "Double-blind evaluations" },
      code: "ADR-003",
      category: "llm",
      date: "2026-10-14",
      readTime: { en: "7 min read", zh: "约 7 分钟" },
      metricBadge: { en: "60 outputs · 15/15 wins", zh: "60 次双盲全胜" },
      specimenType: "blind-test",
      mdPath: "/posts/adr-003.md",
      en: {
        categoryLabel: "Model evaluation and training",
        title: "One button, 60 double-blind tests — how Klarpix chose a two-stage restoration process",
        excerpt: "Models that top academic benchmarks can struggle with creases and mildew in family albums. I ran four models on 15 photos in three categories. GFPGAN won every blind comparison for natural-looking faces. Then a crease showed why I needed a second stage.",
        decisionBox: {
          trigger: "On real family photos, leading models smoothed skin until it looked like plastic or changed an older relative’s expression beyond recognition.",
          chosen: "Compare 60 outputs with the model names hidden. On the server, remove scratches first, then restore faces with GFPGAN. Keep manual retouching on the iPhone.",
          impact: "GFPGAN won all 15 face comparisons. Removing scratches first eliminated the facial artifacts caused by creases in the test photos. The user still sees one button.",
          artifact: "Klarpix for iOS (US App Store)"
        },
        factContract: {
          claim: "In our tests, a dedicated scratch removal model running before GFPGAN eliminated false facial details caused by creases. The user could still restore a photo with one tap.",
          sample: "Four models processed 15 damaged photos across three categories, producing 60 randomly labeled outputs for double-blind evaluation.",
          boundary: "Compute-intensive restoration runs in the cloud and incurs a charge per request. Cropping, tonal adjustments and spot repairs run entirely offline on the phone."
        },
        sections: [
          {
            id: "blind-protocol",
            heading: "1. Hide the model names before comparing results",
            bodyHtml: `<p>Knowing which image came from a newer paper or a more expensive API can bias your judgment. Before writing the first line of client code for <strong>Klarpix</strong>, I chose 15 old photos across three categories — individual portraits, group photos and badly creased prints. Four candidate models produced 60 images. A script randomized the filenames for blind review.</p>
            <p><strong>GFPGAN produced the most natural-looking face in every set.</strong> It preserved skin texture and facial structure with a light touch. More aggressive diffusion upscalers sometimes changed the look in a relative’s eyes until it felt unfamiliar.</p>`
          },
          {
            id: "two-stage-chain",
            heading: "2. Why two stages still need only one button",
            bodyHtml: `<p>Stress tests before launch exposed a problem. When a white crease crossed the bridge of a nose or the corner of an eye, GFPGAN treated the high-contrast line as part of the face and made it permanent. I tested two ways to remove scratches before restoring the face.</p>
            <blockquote>Giving people separate switches for scratch removal and face restoration leaves them to work out the order. Run both steps in the right order behind a single button.</blockquote>
            <p>Choose the more convincing result below, then see how the two approaches scored in the original blind comparisons.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "A. End-to-end diffusion upscaling",
            metric: "Facial structure changed in 40% of samples",
            reason: "The images looked sharp at first glance, but the model invented eyelid folds and details in the teeth. A restored portrait needs to look like the person in the original."
          },
          {
            title: "B. Let users choose the order of the two steps",
            metric: "Reversing the order makes flaws permanent",
            reason: "If face restoration runs first, the crease becomes part of the skin texture and scratch removal can no longer separate it. The software must enforce the order."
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
      shortTitle: { zh: "让程序算数，让 AI 讲话", en: "Code computes, AI explains" },
      question: { zh: "如何让复杂的离散规则得到可重复的结果？", en: "How can complex sets of discrete rules give the same result every time?" },
      result: { value: "1.4 ms", zh: "单次推演用时", en: "Time per calculation" },
      code: "ADR-002",
      category: "agents",
      date: "2026-09-28",
      readTime: { en: "8 min read", zh: "约 8 分钟" },
      metricBadge: { en: "0% calculation errors", zh: "算术幻觉归零" },
      specimenType: "fact-contract",
      mdPath: "/posts/adr-002.md",
      en: {
        categoryLabel: "Deterministic AI architecture",
        title: "How liuyao-engine calculates the facts and AI explains them with a JSON contract",
        excerpt: "Language models write fluent sentences but struggle to apply discrete rules reliably. In Yaomancy, I separated the open-source calculation engine, liuyao-engine, from the model that explains its read-only output. That eliminated arithmetic and rule errors in the chart. I use the same approach to manage quality across my AI products.",
        decisionBox: {
          trigger: "When asked to derive Najia, the Six Relatives, the Shi and Ying lines and their strength, leading models sounded certain but assigned the wrong Earthly Branch to a line in nearly 40% of samples.",
          chosen: "Put all calculations in the open-source liuyao-engine so they can be cross-checked. Pass the model a read-only JSON fact contract to explain in plain language.",
          impact: "The engine passed 100% of unit tests across all 64 × 64 hexagram transitions and took 1.4 ms per calculation. This removed the risk of a fluent explanation built on a miscalculated chart.",
          artifact: "github.com/yaomancy/liuyao-engine"
        },
        factContract: {
          claim: "Using a deterministic engine for discrete rules and giving the model a read-only JSON fact contract reduced rule calculation errors to 0% without lengthy reasoning prompts.",
          sample: "Unit tests cross-checked every combination of 64 initial and 64 resulting hexagrams in liuyao-engine.",
          boundary: "The approach applies to well-defined rules, including accounting entries, static code checks, calendar calculations and tiered billing."
        },
        sections: [
          {
            id: "fluency-trap",
            heading: "1. The danger of a convincing explanation built on a calculation error",
            bodyHtml: `<p>One of the hardest errors to spot in an AI product is <strong>a wrong intermediate result followed by a perfectly coherent explanation</strong>. The traditional six-line I Ching method, Liu Yao, uses a discrete set of rules. Changing lines flip between two states. Najia assigns stems and branches. The element of the hexagram’s palace determines the Six Relatives, and the day and month determine the strength of each line.</p>
            <p>When a language model handles every step, it misidentifies a line’s relationship or a hidden line in 30–40% of requests. A single check against charting software can cost you the user’s trust.</p>`
          },
          {
            id: "json-contract-boundary",
            heading: "2. A read-only JSON fact contract",
            bodyHtml: `<p>In <strong>Yaomancy</strong>, the model does no calculations. I put the rules for Najia, the Six Relatives, the Six Spirits, the Shi and Ying lines and the hidden lines into <code>liuyao-engine</code>, an open-source Python library under Apache-2.0. It returns a structured contract in 1.4 milliseconds.</p>
            <pre><code>{
  "contract_version": "1.2.0",
  "immutable_facts": {
    "primary_hexagram": "Water over Fire, Jiji (63)",
    "palace_element": "Kan Palace, Water",
    "shi_line": 3,
    "ying_line": 6,
    "moving_lines": [2]
  },
  "llm_policy": "EXPLAIN_ONLY_NO_RECOMPUTE"
}</code></pre>
            <p>The prompt and the final check enforce one rule. <strong>Explain only the facts in the JSON in measured, everyday language. Never recalculate, add or remove relationships between stems and branches.</strong> If rules can calculate it, never let a model guess. I draw the same line in financial software, coding agent checks and traditional chart calculations.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "A. Lookup tables, worked examples and long reasoning prompts",
            metric: "14% error rate · 3× as many tokens",
            reason: "Even with the entire Najia table in context, the model sometimes lost track of the state when several lines changed at once. The wait for the first token was also long."
          },
          {
            title: "B. Fine-tune a 7B model on hexagram charts",
            metric: "Hard to verify and costly to train",
            reason: "Just 400 lines of deterministic code can implement the mapping exactly. Spending GPU time training a neural network to approximate it makes little engineering sense."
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
      shortTitle: { zh: "推理成本与定价", en: "Inference cost and pricing" },
      question: { zh: "每次修复的算力成本不同，如何让用户知道要花多少钱？", en: "When restoration costs vary, how can people tell what each photo will cost?" },
      result: { value: "1:4", zh: "成本量级锚点", en: "Credit tier ratio" },
      code: "ADR-001",
      category: "economics",
      date: "2026-09-19",
      readTime: { en: "7 min read", zh: "约 7 分钟" },
      metricBadge: { en: "1:4 credit tiers", zh: "1:4 成本量级锚点" },
      specimenType: "cost-tier",
      mdPath: "/posts/adr-001.md",
      en: {
        categoryLabel: "AI costs and pricing",
        title: "Pricing AI by the cost of each run — why Klarpix uses credits instead of subscriptions",
        excerpt: "Serving one more user costs traditional software very little. Every tap in an AI product uses computing power. For Klarpix, I set standard restoration at one credit. A separate tier is justified only when inference costs rise nearly tenfold, and the credit ratio stays between 1:3 and 1:5. That rule led me to drop subscriptions.",
        decisionBox: {
          trigger: "Someone restoring three family albums in a weekend can wipe out the margin on a flat monthly plan. Occasional users who forget to cancel may feel let down and ask for a refund.",
          chosen: "Sell credits that never expire. Charge one credit for standard restoration and add a higher tier only when marginal inference costs rise nearly tenfold. Keep the credit ratio between 1:3 and 1:5 and enforce a spending limit.",
          impact: "Each inference call kept a positive gross margin. There were no complaints about forgotten cancellations. A hard daily spending cap stops calls automatically to prevent abuse.",
          artifact: "Klarpix billing and spending controls"
        },
        factContract: {
          claim: "For compute-intensive AI tools used in occasional bursts, credit tiers priced at a ratio of 1:3 to 1:5 based on marginal cost prevented losses on heavy users at the 99th percentile in our stress test.",
          sample: "The model compared a median user (P50, 12 old photos) with a heavy user (P99, 450+ photos restored in a single week).",
          boundary: "This applies to occasional, compute-intensive tasks such as photo restoration and audio or video generation. Daily productivity tools may still suit per-seat pricing with hard usage limits."
        },
        sections: [
          {
            id: "marginal-reality",
            heading: "1. Decide how to charge and limit losses before designing features",
            bodyHtml: `<p>Once the code is written, serving another user in a traditional SaaS product costs very little. Many developers carry a <code>$9.99/month unlimited</code> plan straight over to AI products. But when each tap runs two GPU models, <strong>a user in the top 2% can restore hundreds of family photos in a weekend and run up compute costs of eight times the monthly fee or more</strong>.</p>
            <p>Most people might restore a dozen or so old photos for their parents over the Lunar New Year and then put the app aside. An unexpected charge the next month erodes their trust.</p>`
          },
          {
            id: "tier-rule",
            heading: "2. How one rule did away with fractional credits and subscriptions",
            bodyHtml: `<p>I wanted people to understand the bill at a glance while keeping expensive models from swallowing the margin. I settled on one rule.</p>
            <blockquote>Standard restoration costs <strong>1 credit</strong>. Avoid fractions like 1.2 or 1.8 credits that make people do mental arithmetic. Add a tier only when marginal inference costs rise nearly tenfold. Keep the credit ratio strictly between <strong>1:3 and 1:5</strong>.</blockquote>
            <p>That led to credit packs people could buy as needed and keep indefinitely. The backend stops requests and sends an alert when spending reaches the daily limit. Move the GPU cost slider below to compare gross profit under both plans for a burst of usage at the 99th percentile.</p>`
          }
        ],
        rejectedPaths: [
          {
            title: "A. A $9.99 unlimited monthly plan with hidden throttling",
            metric: "$18.40 monthly loss per P99 user",
            reason: "The service either loses money on heavy users or quietly slows down and reduces quality halfway through a paying customer’s album."
          },
          {
            title: "B. Charge for actual GPU seconds or tokens",
            metric: "Hard to predict the price",
            reason: "People want to know that restoring one photo costs one credit. Passing fluctuations in cloud computing time on to them makes them less likely to buy."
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
      kind: { en: "Open source · Python CLI and rule checks", zh: "开源工具 · Python CLI 与规则关卡" },
      desc: {
        en: "Keep AI-generated code concise, readable and easy to debug. Maintain one set of rules for Claude Code, Cursor, Codex and OpenCode. Automated checks run before plan approval and after each edit.",
        zh: "让 AI 写的代码更精简、好读、好调试：一处维护规则，Claude Code、Cursor、Codex、OpenCode 共用，方案和代码落盘前后自动执行确定性检查。"
      },
      specs: [
        { k: { en: "Core rule", zh: "核心不变量" }, v: { en: "Check plans and code changes with deterministic rules", zh: "前后置确定性关卡 > 冗长提示词" } },
        { k: { en: "Measured result", zh: "实测收敛度" }, v: { en: "42% fewer redundant lines of code", zh: "减少 42% 冗余生成代码行数" } },
        { k: { en: "Supported tools", zh: "兼容工具" }, v: { en: "Claude Code · Cursor · Codex · OpenCode", zh: "Claude Code · Cursor · Codex · OpenCode" } }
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
      kind: { en: "Open source · Apache-2.0 chart engine", zh: "开源引擎 · Apache-2.0 确定性排盘" },
      desc: {
        en: "A deterministic Python engine for Liu Yao charts. Code calculates Najia, the Six Relatives, the Six Spirits, the Shi and Ying lines and hidden lines. The results are fully reproducible and can be cross-checked without relying on a model for arithmetic.",
        zh: "纯确定性的六爻排盘底层引擎：纳甲、六亲、六神、世应、伏神等离散规则全部由程序算出，100% 可复现、可交叉验证，彻底剥离大模型算术幻觉。"
      },
      specs: [
        { k: { en: "Test coverage", zh: "状态覆盖" }, v: { en: "All 64 × 64 hexagram transitions cross-checked", zh: "64 × 64 全卦变空间交叉核验" } },
        { k: { en: "Time per calculation", zh: "单次推演耗时" }, v: { en: "1.4 ms without a language model", zh: "1.4 ms（零大模型依赖）" } },
        { k: { en: "Output", zh: "输出契约" }, v: { en: "Read-only JSON fact contract", zh: "只读结构化 JSON 事实契约" } }
      ],
      links: [
        { label: "GitHub ↗", url: "https://github.com/yaomancy/liuyao-engine" },
        { label: { en: "Read ADR-002 →", zh: "阅读 ADR-002 →" }, adr: "adr-002" }
      ]
    },
    {
      id: "yaomancy",
      name: "Yaomancy",
      kind: { en: "Web app · I Ching calculations", zh: "线上产品 · 传统文化确定性计算" },
      desc: {
        en: "Yaomancy calculates six-line I Ching charts with a verifiable rule engine. A language model offers a measured, plain-language reading of the results.",
        zh: "易经六爻传统文化网页产品：底层由可查证的确定性引擎呈现完整规则事实，上层模型仅提供克制、理性的白话解读参考。"
      },
      specs: [
        { k: { en: "Architecture", zh: "分层架构" }, v: { en: "liuyao-engine calculations and a read-only explanation layer", zh: "liuyao-engine 事实层 + 只读表达层" } },
        { k: { en: "Growth", zh: "获客与增长" }, v: { en: "Static SEO in multiple languages and structured GEO", zh: "多语种静态 SEO + 结构化 GEO" } },
        { k: { en: "Chart calculation errors", zh: "排盘幻觉率" }, v: { en: "0.0% with rules enforced in code", zh: "0.0%（程序硬锁定）" } }
      ],
      links: [
        { label: "yaomancy.com ↗", url: "https://www.yaomancy.com/" },
        { label: { en: "Read ADR-002 →", zh: "阅读 ADR-002 →" }, adr: "adr-002" }
      ]
    },
    {
      id: "klarpix",
      name: "Klarpix",
      kind: { en: "Independent iOS app · Photo restoration", zh: "iOS 独立应用 · 老照片智能修复" },
      desc: {
        en: "Restore old photos with one tap. The server removes scratches before restoring faces. Cropping and manual retouching work entirely offline on your phone. Available on the US App Store.",
        zh: "上线美区 App Store 的老照片修复应用。后台串联「先去划痕、再修人脸」两阶段模型而前台只留一个按钮，裁切与手动精修全部在手机本地离线完成。"
      },
      specs: [
        { k: { en: "Model selection", zh: "选型方法" }, v: { en: "15 photos × 4 models = 60 double-blind evaluations", zh: "15 样本 × 4 候选 = 60 次双盲评测" } },
        { k: { en: "Pricing", zh: "定价模型" }, v: { en: "1:4 credit packs, no subscription", zh: "1:4 成本量级积分包（无订阅）" } },
        { k: { en: "Privacy", zh: "隐私与算力边界" }, v: { en: "Offline retouching and scheduled deletion of cloud files", zh: "本地离线手动精修 + 云端定时销毁" } }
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
      title: { zh: "结论前置", en: "Lead with the claim" },
      result: { value: "+210%", zh: "精确引用增幅", en: "Increase in accurate citations" },
      hypothesis: {
        en: "Does putting the conclusion in the first 200 tokens improve citation accuracy?",
        zh: "把结论放进前 200 个 Token，AI 引用会更准确吗？"
      },
      treatment: {
        en: "Put the problem, measurement and sample size in the first <code>&lt;section&gt;</code>.",
        zh: "在首个语义 <code>&lt;section&gt;</code> 内锁定触发问题、指标与样本量"
      },
      status: { en: "Adopted sitewide", zh: "全站采用" }
    },
    {
      id: "GEO-02",
      title: { zh: "Markdown 镜像", en: "Markdown mirrors" },
      result: { value: "94%", zh: "有效信息密度", en: "Useful information per chunk" },
      hypothesis: {
        en: "Do Markdown mirrors help search engines retrieve more useful content per token?",
        zh: "提供 Markdown 镜像能提高检索信息密度吗？"
      },
      treatment: {
        en: "Declare the Markdown version with <code>rel='alternate'</code> in the page head and generate <code>/llms-full.txt</code> automatically.",
        zh: "头部声明 alternate markdown 端点并自动构建 /llms-full.txt"
      },
      status: { en: "Live", zh: "线上生效中" }
    },
    {
      id: "GEO-03",
      title: { zh: "否决方案", en: "Rejected approaches" },
      result: { value: "3.4×", zh: "对比查询命中倍数", en: "Hit rate for comparison queries" },
      hypothesis: {
        en: "Does explaining why we rejected an approach help AI search find the article for comparison queries?",
        zh: "写明否决原因，能提高对比查询的命中率吗？"
      },
      treatment: {
        en: "Record two rejected alternatives per article and the measured threshold at which each failed.",
        zh: "每篇强制记录 2 个放弃方案及其量化失效阈值"
      },
      status: { en: "Editorial standard", zh: "写作规范" }
    },
    {
      id: "GEO-04",
      title: { zh: "双语实体对齐", en: "Shared identifiers" },
      result: { value: null, zh: "跨语言召回", en: "Cross-language recall" },
      hypothesis: {
        en: "Does sharing entity identifiers across English and Chinese improve retrieval across languages?",
        zh: "中英文共用实体标记，能改善跨语言召回吗？"
      },
      treatment: {
        en: "Use the same decision IDs and repository identifiers in both languages and link them in structured data.",
        zh: "中英文共用统一 ADR 编号与开源仓库实体，注入结构化知识图谱"
      },
      status: { en: "Ongoing", zh: "持续追踪" }
    }
  ],

  /* Protocol / Manifesto Content (Incorporating & Elevating the 4-Question Framework) */
  protocol: {
    en: {
      title: "Four questions to ask before writing code for an AI product",
      intro: "elevenworld is a bilingual home for the product decisions I first wrote about at bycong.com. I now also cover open-source AI engines, checks for coding agents, model evaluation and training, and experiments in how search engines and AI systems find and cite content.",
      creed: "If rules can calculate it, never let a model guess. Code determines the result. AI explains it in plain language.",
      questions: [
        {
          num: "01 // MODEL SELECTION",
          title: "Which 80% of the work can code handle before we call a model?",
          body: "Use deterministic code for closed sets of rules. For tasks that need a model, hide the model names and run double-blind comparisons on messy real-world samples. Then decide whether to use one model or several in sequence."
        },
        {
          num: "02 // COST CONTROL",
          title: "How should the cost of each inference shape pricing and spending limits?",
          body: "Work out the unit economics before designing the interface. Use price tiers in the 1:3 to 1:5 range when costs jump. A burst of heavy use can wipe out the margin on a flat monthly plan. Enforce a hard daily spending limit in code."
        },
        {
          num: "03 // QUALITY CONTROL",
          title: "Can a JSON contract or an AST check stop the model from changing the facts?",
          body: "For both Liu Yao charts (liuyao-engine) and code generated by agents (rulemason), deterministic code sets the boundaries in milliseconds. Run mandatory checks before and after generation."
        },
        {
          num: "04 // RISK AND DISCOVERY",
          title: "How little user data can we retain? Can people and AI systems find the right work?",
          body: "Keep every edit that can run on the device off the cloud. Publish technical articles and product pages as lean, static, semantic HTML so search engines (SEO) and AI retrieval systems (GEO) can attribute findings to the right source."
        }
      ]
    },
    zh: {
      title: "每写一行 AI 产品代码前，先回答四个问题",
      intro: "elevenworld 是全新的双语硬核技术主场——完整承接并升级了原「剥洋葱 (bycong.com)」的产品取舍手记基因，进一步拓展至开源 AI 引擎、Coding Agent 规则关卡、模型评测训练与 SEO/GEO 双引擎可发现性实验。",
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
