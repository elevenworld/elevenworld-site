/* A page has one localized document. The inspector and clipboard use the same
   serialization, independent of scrolling, text selection and live controls. */
(function () {
  const DATA = window.ELEVEN_DATA;

  // Convert the small set of elements used in content.js. Decode entities last
  // so example tags such as <link> survive the conversion.
  function markdown(html) {
    return html
      .replace(/<pre><code>([\s\S]*?)<\/code><\/pre>\s*/g, '\n\n```\n$1\n```\n\n')
      .replace(/<blockquote>/g, "\n\n> ")
      .replace(/<\/(?:p|blockquote)>\s*/g, "\n\n")
      .replace(/<\/?code>/g, "`")
      .replace(/<\/?strong>/g, "**")
      .replace(/<\/?em>/g, "*")
      .replace(/<\/span>\s*<span[^>]*>/g, " · ")
      .replace(/<br\s*\/?>/g, " ")
      .replace(/<[^>]+>/g, "")
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
      .replace(/\n{3,}/g, "\n\n").trim();
  }

  function pageDocument({ route, essayId, noteId, lang, filter, lifeFilter = "all" }) {
    const ui = DATA.ui[lang];
    const url = path => new URL(path.startsWith("#/") ? `?lang=${lang}${path}` : path, "https://elevenworld.dev/").href;
    const entry = e => ({
      heading: `${e.code} · ${e.shortTitle[lang]}`,
      body: `${e.question[lang]}\n\n${e.date} · ${ui.writingSection.filters[e.category]} · ${e.readTime[lang]}\n\n` +
        `${e.result.value} ${e.result[lang]}\n\n[${e[lang].title}](${url(e.mdPath)})`
    });
    const system = s => ({
      heading: s.name,
      body: [s.kind[lang], s.desc[lang], s.specs.map(p => `- ${p.k[lang]} — ${p.v[lang]}`).join("\n"),
        s.links.map(l => `[${l.label[lang] || l.label}](${l.url || url('#/essay/' + l.adr)})`).join(" · ")].join("\n\n")
    });
    const experiment = g => ({
      id: g.id,
      heading: `${g.id} · ${g.title[lang]}`,
      body: [g.hypothesis[lang], markdown(g.treatment[lang]),
        [g.result.value, g.result[lang], g.status[lang]].filter(Boolean).join(" · ")].join("\n\n")
    });
    const page = { lang, author: DATA.meta.author };
    switch (route) {
      case "essay": {
        const e = DATA.essays.find(item => item.id === essayId);
        const loc = e[lang];
        return {
          ...page, id: e.code, title: loc.title, date: e.date, mirror: url(e.mdPath),
          category: loc.categoryLabel, readTime: e.readTime[lang], verified_metric: e.metricBadge[lang],
          excerpt: loc.excerpt, ...loc.factContract, decision: loc.decisionBox,
          evidence: e.chart && {
            title: e.chart.title[lang],
            measurements: Object.fromEntries(e.chart.labels.map((label, i) => [label, e.chart.values[i] + e.chart.unit]))
          },
          sections: loc.sections.map(s => ({ id: s.id, heading: s.heading, body: markdown(s.bodyHtml) })),
          rejectedPaths: loc.rejectedPaths
        };
      }
      case "archive":
        return { ...page, title: ui.nav.archive, excerpt: ui.intros.archive, filter,
          sections: DATA.essays.filter(e => filter === "all" || e.category === filter).map(entry) };
      case "systems":
        return { ...page, title: ui.nav.systems, excerpt: [ui.intros.systems, ui.systemsSection.title, ui.systemsSection.sub].join("\n\n"), sections: DATA.systems.map(system) };
      case "manifesto": {
        const p = DATA.protocol[lang];
        return { ...page, title: ui.nav.manifesto, excerpt: [ui.intros.manifesto, p.title, "> " + p.creed, p.intro].join("\n\n"),
          sections: p.questions.map(q => ({ heading: q.num, body: q.title + "\n\n" + q.body })) };
      }
      case "geo": {
        const study = DATA.essays.find(e => e.specimenType === "geo-crawler");
        const sections = DATA.geoExperiments.map(experiment);
        sections.push({ heading: ui.nav.archive, body: DATA.essays.map(e =>
          `- [${e.code} · ${e.shortTitle[lang]}](${url(e.mdPath)})`).join("\n") });
        return { ...page, title: ui.nav.geo, excerpt: ui.intros.geo, sections,
          study: url(study.mdPath), index: url("/llms.txt"), corpus: url("/llms-full.txt"),
          ...study[lang].factContract, rejectedPaths: study[lang].rejectedPaths };
      }
      case "note":
      case "life": {
        const { notes, topics, path } = DATA.life;
        const parts = note => DATA.life.sections(note, lang).map(({ id, heading, date, paragraphs }) => ({
          id, heading, date,
          body: paragraphs.map(p => typeof p === "string" ? p : "> " + p.quote).join("\n\n")
        }));
        const details = note => ({
          topic: topics[note.topic][lang], credit: note[lang].credit, url: url(path(note)),
          plate: note.plate && { caption: note.plate[lang], url: url(note.plate.path) },
          sources: note.sources.map(source => ({ title: source[lang], url: source.url }))
        });
        if (route === "note") {
          const note = notes.find(n => n.id === noteId);
          const { plate, sources, ...meta } = details(note);
          const sections = parts(note);
          if (plate) sections[0].plate = plate;
          sections.push({ id: "note-sources", heading: lang === "zh" ? "出处" : "Sources", sources });
          return {
            lang, ...meta, title: note[lang].title, textLanguage: lang,
            excerpt: note[lang].sections ? undefined : note[lang].lead, sections
          };
        }
        const selected = notes.filter(n => lifeFilter === "all" || n.topic === lifeFilter);
        return {
          lang, title: ui.nav.life, excerpt: ui.intros.life, filter: lifeFilter,
          sections: selected.map(note => {
            const { title, lead } = note[lang];
            const meta = details(note);
            const body = parts(note).map(s => s.date ? `### ${s.date}\n\n${s.body}` : s.body);
            if (!note[lang].sections) body.unshift(lead);
            return { id: note.id, ...meta, sample: false,
              heading: `${meta.topic} · ${title}`, body: body.join("\n\n") };
          })
        };
      }
      case "home": {
        const comparisons = DATA.heroScenarios.map(s => ({
          heading: s.tab[lang],
          body: ["naive", "det"].map(k => [ui.heroSpecimen.lanes[k], s[k].code[lang],
            markdown(s[k].metrics[lang])].join("\n\n")).join("\n\n")
        }));
        return { ...page, title: markdown(ui.hero.titleHtml), excerpt: [markdown(ui.hero.identityHtml), ui.hero.journey].join("\n\n"),
          sections: [...DATA.essays.slice(0, 3).map(entry), ...comparisons,
            ...DATA.systems.map(system), ...DATA.geoExperiments.map(experiment)] };
      }
    }
  }

  function asMarkdown(doc) {
    const { title, excerpt, claim, sample, boundary, decision, evidence, sections, rejectedPaths, ...meta } = doc;
    const frontmatter = Object.entries(meta).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join("\n");
    const parts = [`---\n${frontmatter}\n---`, `# ${doc.id ? doc.id + ": " : ""}${title}`, excerpt];
    if (claim) {
      parts.push('## Deterministic Fact Contract\n```json\n' + JSON.stringify({ claim, sample, boundary }, null, 2) + '\n```');
    }
    if (decision) {
      const labels = DATA.ui[doc.lang].article.summaryLabels;
      parts.push("## Decision Summary\n" + Object.entries(decision).map(([key, value]) =>
        `- **${labels[key]}** ${value}`).join("\n"));
    }
    if (evidence) {
      parts.push(`## ${evidence.title}\n` + Object.entries(evidence.measurements)
        .map(([label, value]) => `- ${label} — ${value}`).join("\n"));
    }
    for (const s of sections) {
      parts.push(`## ${s.heading}`, s.credit, s.url, s.body);
      if (s.plate) parts.push(`[${s.plate.caption}](${s.plate.url})`);
      if (s.sources) {
        const label = doc.lang === "zh" ? "出处" : "Sources";
        parts.push((s.heading === label ? "" : `### ${label}\n\n`) + s.sources.map(source =>
          source.url ? `- [${source.title}](${source.url})` : `- ${source.title}`).join("\n"));
      }
    }
    if (rejectedPaths) {
      parts.push(`## ${DATA.ui[doc.lang].article.rejectedHeading}\n` + rejectedPaths.map(r =>
        `- [REJECTED] ${r.title} (${r.metric}): ${r.reason}`).join("\n"));
    }
    return parts.filter(Boolean).join("\n\n") + "\n";
  }

  window.ELEVEN_CONTRACTS = { pageDocument, asMarkdown };
})();
