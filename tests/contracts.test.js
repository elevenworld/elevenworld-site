const test = require("node:test");
const assert = require("node:assert/strict");

global.window = {};
require("../scripts/content.js");
require("../scripts/life-notes.js");
require("../scripts/contracts.js");
require("../scripts/specimens.js");
const data = window.ELEVEN_DATA;
const { pageDocument, asMarkdown } = window.ELEVEN_CONTRACTS;

test("An English link overrides a saved preference until the reader chooses a language", () => {
  const { readFileSync } = require("node:fs");
  const { runInNewContext } = require("node:vm");
  const saved = new Map([["ew_lang", "zh"]]);
  const page = {
    window: {}, document: { cookie: "" }, URL, URLSearchParams, navigator: { language: "en-US" },
    location: new URL("https://elevenworld.dev/?ref=rss&lang=en#/essay/adr-003"),
    localStorage: { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) },
    history: { replaceState: (_, __, url) => { page.location = url; } }
  };
  runInNewContext(readFileSync(require.resolve("../scripts/language.js"), "utf8"), page);
  const language = page.window.ELEVEN_LANGUAGE;
  assert.equal(language.current(), "en");
  assert.equal(saved.get("ew_lang"), "zh");
  assert.equal(page.document.cookie, "");
  language.select("zh");
  assert.match(page.document.cookie, /^ew_lang=zh;.*SameSite=Lax; Secure$/);
  assert.equal(page.location.href, "https://elevenworld.dev/?ref=rss&lang=zh#/essay/adr-003");
  assert.equal(language.current(), "zh");
  page.location.search = "";
  language.select("en");
  assert.equal(page.location.search, "");
  assert.equal(saved.get("ew_lang"), "en");
  assert.equal(language.current(), "en");
  saved.clear();
  assert.equal(language.current("zh-CN"), "zh");
  assert.equal(language.current("en"), "en");
  saved.set("ew_lang", "zh");
  assert.equal(language.current("en"), "zh");
  assert.match(page.document.cookie, /^ew_lang=zh;/);
});

test("English contracts only keep the author's original name and the characters studied in calligraphy", () => {
  const pages = [
    ...["home", "archive", "systems", "geo", "manifesto", "life"].map(route => ({ route })),
    ...data.essays.map(e => ({ route: "essay", essayId: e.id })),
    ...data.life.notes.map(n => ({ route: "note", noteId: n.id }))
  ];
  for (const page of pages) {
    const doc = pageDocument({ ...page, lang: "en", filter: "all" });
    for (const text of [JSON.stringify(doc), asMarkdown(doc)]) {
      const words = text.match(/\p{Script=Han}+/gu) || [];
      const allowed = ["life", "note"].includes(page.route)
        ? ["妙喜莲慈", "人", "人人有之", "有", "往", "家", "人人", "往往"] : [];
      assert.deepEqual(words.filter(word => !allowed.includes(word)), [], doc.title);
      assert.doesNotMatch(text, /\bundefined\b|\[object Object\]/);
    }
  }
});

test("Translated measurements and dates retain the units of the original", () => {
  const article = essayId => asMarkdown(pageDocument({ route: "essay", essayId, lang: "en" }));
  const klarpix = article("adr-003");
  assert.match(klarpix, /60 randomly labeled outputs/);
  assert.match(klarpix, /won all 15 face comparisons/);
  assert.doesNotMatch(klarpix, /60\s*\/\s*60|3× user confusion/i);
  assert.match(article("adr-004"), /20,000 tokens/);
  const dui = data.life.notes.find(n => n.topic === "changes");
  assert.match(dui.en.paragraphs.join(" "), /day of Yin/);
  assert.match(data.geoExperiments.find(g => g.id === "GEO-02").treatment.en, /llms-full\.txt/);
});

test("English interactive examples stay localized when their controls change", () => {
  const samples = window.ELEVEN_SPECIMENS;
  for (const changes of [{}, {
    geoMode: "spa", ruleLevel: 0, blindPick: "B", blindRevealed: true, factTamper: true, gpuCostCents: 5.2
  }]) {
    const view = { ...samples, state: { ...samples.state, ...changes } };
    for (const essay of data.essays) {
      const html = view.render(essay.specimenType, "en");
      assert.ok(html.length > 0, essay.id);
      assert.doesNotMatch(html, /\p{Script=Han}|\bundefined\b|\[object Object\]/u, essay.id);
    }
    if (changes.blindRevealed) assert.match(view.render("blind-test", "en"), /15 of 15 wins/);
  }
});

for (const lang of ["zh", "en"]) {
  test(`Homepage contracts include the localized introduction (${lang})`, () => {
    const { journey } = data.ui[lang].hero;
    const identity = lang === "zh"
      ? "我是 elevenworld，产品设计师，也是 AI 产品创造者。"
      : "I’m elevenworld, a product designer and creator of AI products.";
    const doc = pageDocument({ route: "home", lang });
    assert.equal(doc.author, "elevenworld");
    assert.match(data.ui[lang].siteTitle, /^elevenworld — /);
    assert.match(data.ui[lang].article.sealTitle, /\/\/ elevenworld\b/);
    assert.ok(journey);
    assert.equal(doc.excerpt, `${identity}\n\n${journey}`);
    assert.ok(asMarkdown(doc).includes(doc.excerpt));
  });

  test(`Both article formats contain the complete localized document (${lang})`, () => {
    for (const essay of data.essays) {
      const source = essay[lang];
      const doc = pageDocument({ route: "essay", essayId: essay.id, lang });
      const json = JSON.parse(JSON.stringify(doc));
      const md = asMarkdown(doc);
      assert.equal(json.title, source.title);
      assert.deepEqual(json.decision, source.decisionBox);
      assert.deepEqual(json.rejectedPaths, source.rejectedPaths);
      assert.equal(json.sections.length, source.sections.length);
      for (const [key, value] of Object.entries(source.factContract)) {
        assert.equal(json[key], value);
        assert.ok(md.includes(JSON.stringify(value)));
      }
      json.sections.forEach(({ heading, body }, i) => {
        assert.equal(heading, source.sections[i].heading);
        assert.ok(body.length > 0 && md.includes(body));
        assert.ok(md.includes("## " + heading));
      });
      for (const path of json.rejectedPaths) assert.ok(md.includes(path.reason));
      if (essay.chart) {
        for (const label of essay.chart.labels) {
          assert.ok(md.includes(json.evidence.measurements[label]));
        }
      }
    }
  });

  test(`Life notes retain credits, quotations and sources when filtered (${lang})`, () => {
    const { notes, topics } = data.life;
    assert.deepEqual(Object.keys(topics).sort(), ["brush", "changes", "dharma", "taiji"]);
    const all = pageDocument({ route: "life", lang });
    assert.equal(all.sections.length, notes.length);
    assert.doesNotMatch(asMarkdown(all), /中国传统文化|示例手记|Sample note|\/Users\//);
    for (const lifeFilter of Object.keys(topics)) {
      const page = pageDocument({ route: "life", lang, lifeFilter });
      const matches = notes.filter(n => n.topic === lifeFilter);
      assert.ok(matches.length);
      assert.deepEqual(page.sections.map(s => s.id), matches.map(n => n.id));
      const md = asMarkdown(page);
      matches.forEach((note, i) => {
        const section = page.sections[i];
        assert.equal(section.sample, false);
        assert.ok(section.credit && md.includes(section.credit));
        assert.ok(section.sources.length > 0);
        for (const source of section.sources) {
          assert.ok(source.title && md.includes(source.title));
          if (source.url) assert.ok(md.includes(source.url));
        }
        const blocks = note[lang].sections?.flatMap(part => part.paragraphs) ?? note[lang].paragraphs;
        for (const p of blocks) {
          const line = typeof p === "string" ? p : "> " + p.quote;
          assert.ok(section.body.includes(line) && md.includes(line));
        }
        if (note.plate) assert.ok(md.includes(section.plate.url) && md.includes(note.plate[lang]));
      });
      if (lifeFilter === "dharma") assert.match(md, /妙喜莲慈/);
      if (lifeFilter === "taiji") assert.match(md, /张三丰（传）|Attributed to Zhang Sanfeng/);
    }
  });

  test(`Each note has a unique URL and exports just its own complete text (${lang})`, () => {
    const { notes, path } = data.life;
    assert.equal(new Set(notes.map(path)).size, notes.length);
    for (const note of notes) {
      const doc = pageDocument({ route: "note", noteId: note.id, lang, lifeFilter: "all" });
      const md = asMarkdown(doc);
      assert.equal(doc.title, note[lang].title);
      assert.ok(doc.url.endsWith(path(note)));
      assert.ok(md.includes(note[lang].credit));
      assert.equal(doc.textLanguage, lang);
      for (const other of notes.filter(n => n !== note)) assert.ok(!md.includes(other[lang].title));
      for (const source of note.sources) assert.ok(md.includes(source[lang]));
      if (note.plate) {
        assert.ok(md.includes(note.plate.path));
        assert.ok(!md.includes(note.plate.preview));
      }
      if (note[lang].sections) {
        assert.equal(doc.excerpt, undefined);
        assert.equal(doc.sections.length, note[lang].sections.length + 1);
        note[lang].sections.forEach((part, i) => {
          const text = part.paragraphs.join("\n\n");
          assert.equal(doc.sections[i].body, text);
          assert.ok(md.includes(text));
          if (part.date) assert.ok(md.includes(part.date));
        });
        assert.doesNotMatch(md, /读记|节选整理|已发|Translated excerpts|Adapted from/);
      } else {
        assert.ok(md.includes(note[lang].lead));
        assert.ok(md.includes(note[lang].paragraphs.at(-1)));
      }
    }
  });

  test(`Page contracts use their own records and the selected archive filter (${lang})`, () => {
    const page = (route, filter = "all") => pageDocument({ route, lang, filter });
    assert.equal(page("archive").sections.length, data.essays.length);
    assert.equal(page("archive", "geo").sections.length, data.essays.filter(e => e.category === "geo").length);
    for (const system of data.systems) assert.ok(asMarkdown(page("systems")).includes(system.desc[lang]));
    for (const g of data.geoExperiments) assert.ok(asMarkdown(page("geo")).includes(g.hypothesis[lang]));
    const protocol = data.protocol[lang];
    const manifesto = page("manifesto");
    assert.equal(manifesto.excerpt, [data.ui[lang].intros.manifesto, protocol.title, "> " + protocol.creed].join("\n\n"));
    for (const q of protocol.questions) assert.ok(asMarkdown(manifesto).includes(q.body));
    for (const demo of data.heroScenarios) assert.ok(asMarkdown(page("home")).includes(demo.det.code[lang]));
  });
}

test("The two English translations follow the Chinese texts paragraph by paragraph", () => {
  const dates = {
    taiji: [undefined],
    dharma: ["17 March 2022 22:07", "7 March 2021 10:14", "19 December 2020 15:17"]
  };
  for (const [topic, expectedDates] of Object.entries(dates)) {
    const note = data.life.notes.find(n => n.topic === topic);
    const zh = data.life.sections(note, "zh");
    const en = data.life.sections(note, "en");
    assert.deepEqual(en.map(s => s.date), expectedDates);
    assert.equal(en.length, zh.length);
    assert.ok(en[0].paragraphs[0].startsWith(note.en.lead));
    assert.doesNotMatch(note.en.lead, /\p{Script=Han}/u);
    en.forEach((part, i) => {
      const original = zh[i].paragraphs;
      assert.equal(part.paragraphs.length, original.length);
      part.paragraphs.forEach((p, j) => {
        if (["---", "......"].includes(original[j])) {
          assert.equal(p, original[j]);
        } else {
          assert.match(original[j], /\p{Script=Han}/u);
          assert.match(p, /[a-z]/i);
          assert.doesNotMatch(p, /\p{Script=Han}/u);
        }
      });
    });
  }
});

test("Fenced examples retain literal HTML and the following paragraph stays outside the code block", () => {
  const doc = pageDocument({ route: "essay", essayId: "adr-005", lang: "zh" });
  const md = asMarkdown(doc);
  assert.match(md, /```\n<!-- .*<head>.*\n<link rel="alternate".*\n```\n\n全网/);
});
