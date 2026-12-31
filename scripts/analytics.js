// A single reporting calendar for the chart, comparisons, rankings and CSV.
// The server supplies only daily aggregates. No session or visitor IDs are used.
(function () {
  const DAY = 86400000;
  const shift = (iso, n) => new Date(Date.parse(iso) + n * DAY).toISOString().slice(0, 10);

  function canonical(path) {
    return path.split('?')[0].replace(/^#/, '')
      .replace(/^\/agent\/life\//, '/life/')
      .replace(/^\/agent\/(adr-\d+)$/, '/essay/$1')
      .replace(/^\/posts\/(adr-\d+)\.md$/, '/essay/$1');
  }

  function catalog(data, lang) {
    const topics = data.ui[lang].writingSection.filters;
    return [
      ...data.essays.map(e => ({
        path: '/essay/' + e.id, type: 'essay', code: e.code, title: e.shortTitle[lang],
        full: e[lang].title, topic: topics[e.category]
      })),
      ...data.life.notes.map(n => ({
        path: data.life.path(n).slice(1), type: 'life', code: data.life.topics[n.topic][lang],
        title: n[lang].title, full: n[lang].title, topic: data.life.topics[n.topic][lang]
      }))
    ];
  }

  const metrics = ['views', 'opens', 'contracts', 'bots', 'mirrors'];
  const fresh = () => Object.fromEntries(metrics.map(k => [k, 0]));
  const sum = (obj, k, n) => { obj[k] = (obj[k] || 0) + n; };
  function report(snapshot, length, list) {
    const end = snapshot.as_of;
    const start = shift(end, 1 - length);
    const days = Array.from({ length: length * 2 }, (_, i) => ({
      date: shift(start, i - length), ...fresh()
    }));
    const index = new Map(days.map((d, i) => [d.date, i]));
    const now = fresh(), before = fresh();
    const articles = new Map(list.map(a => [a.path, { ...a, ...fresh(), previous: 0 }]));
    const languages = { zh: 0, en: 0, other: 0 }, sections = { essay: 0, life: 0, other: 0 };
    const bots = Object.create(null), endpoints = new Map(), pages = new Map();
    for (const row of snapshot.series) {
      const i = index.get(row.day);
      const n = Number(row.n);
      if (i === undefined || !Number.isSafeInteger(n) || n <= 0) continue;
      const current = i >= length;
      const today = days[i];
      const count = k => { today[k] += n; (current ? now : before)[k] += n; };
      const article = articles.get(canonical(row.path));
      switch (row.event_type) {
        case 'page_view':
        case 'monograph_open':
          count('views');
          const route = canonical(row.path);
          const page = pages.get(route) || { path: route, views: 0, previous: 0, zh: 0, en: 0 };
          const lang = (row.lang || '').toLowerCase().split('-')[0];
          page[current ? 'views' : 'previous'] += n;
          if (current && (lang === 'zh' || lang === 'en')) page[lang] += n;
          pages.set(route, page);
          if (row.event_type === 'monograph_open') {
            count('opens');
            if (article) article[current ? 'opens' : 'previous'] += n;
            if (current) {
              sum(languages, lang === 'zh' || lang === 'en' ? lang : 'other', n);
              sum(sections, article?.type || 'other', n);
            }
          }
          break;
        case 'agent_contract_view':
          count('contracts');
          if (current && article) article.contracts += n;
          break;
        case 'ai_bot_crawl':
        case 'geo_mirror_fetch': {
          const crawler = row.event_type === 'ai_bot_crawl';
          const key = crawler ? 'bots' : 'mirrors';
          count(key);
          if (!current) break;
          const name = row.bot_name || '—';
          if (crawler) sum(bots, name, n);
          if (article) article[key] += n;
          const endpoint = endpoints.get(row.path) || { path: row.path, bots: 0, mirrors: 0, sources: Object.create(null) };
          if (crawler) sum(endpoint.sources, name, n);
          endpoint[key] += n;
          endpoints.set(row.path, endpoint);
          break;
        }
      }
    }
    const topics = new Map();
    for (const item of articles.values()) {
      const bucket = topics.get(item.topic) || { name: item.topic, ...fresh(), previous: 0, articles: [] };
      for (const field of ['opens','previous','contracts','bots']) bucket[field] += item[field];
      bucket.articles.push(item);
      topics.set(item.topic, bucket);
    }
    return {
      start, end, now, before, languages, sections,
      days: days.slice(length), previous: days.slice(0, length),
      articles: [...articles.values()].sort((a,b) => b.opens - a.opens),
      pages: [...pages.values()].filter(p => p.views).sort((a,b) => b.views - a.views),
      bots: Object.entries(bots).sort((a,b) => b[1] - a[1]),
      endpoints: [...endpoints.values()].sort((a,b) => (b.bots + b.mirrors) - (a.bots + a.mirrors)),
      topics: [...topics.values()].sort((a,b) => b.opens - a.opens)
    };
  }
  const api = { shift, canonical, catalog, report };
  if (typeof module !== 'undefined') module.exports = api;
  else window.ELEVEN_ANALYTICS = api;
})();
