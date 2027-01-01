'use strict';
(() => {
  const A = window.ELEVEN_ANALYTICS;
  const data = window.ELEVEN_DATA;
  const $ = id => document.getElementById(id);
  const localDemo = ['localhost','127.0.0.1','[::1]'].includes(location.hostname)
    && new URLSearchParams(location.search).get('demo') === '1';
  const views = ['overview','articles','crawlers','topics'];
  const state = {
    lang: window.ELEVEN_LANGUAGE.current(), tab: views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview',
    period: 30, metric: 'views', mix: 'sections', compare: true,
    query: '', category: 'all', sort: 'opens', topic: '', bot: ''
  };
  let snapshot, report, token = '', busy = false, request, timer, updated;
  const t = (zh, en) => state.lang === 'zh' ? zh : en;
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const fmt = n => n.toLocaleString('en-US');
  const icons = {
    overview:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    articles:'M6 3h9l4 4v14H5V3z M14 3v5h5 M9 12h6 M9 16h5',
    crawlers:'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z M12 7V3H9 M8.5 12v2 M15.5 12v2 M1 12v3 M23 12v3',
    topics:'M9 18v-2c0-2-4-3-4-8a7 7 0 1 1 14 0c0 5-4 6-4 8v2z M10 21h4',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M2 12h20 M12 2c-5 5-5 15 0 20 5-5 5-15 0-20z',
    lock:'M6 10h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z M7 10V7a5 5 0 0 1 10 0v3 M12 15v2',
    moon:'M21 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10z',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.5 1.5 M17.5 17.5L19 19 M5 19l1.5-1.5 M17.5 6.5L19 5',
    link:'M5 19 19 5 M6 5h13v13',
    next:'M4 12h16 M14 6l6 6-6 6',
    reload:'M20 4v6h-6 M20 10a8.5 8.5 0 1 0 0 5',
    download:'M12 3v12 M7 10l5 5 5-5 M4 15v5h16v-5',
    views:'M2 12Q12-3 22 12 12 27 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0z',
    opens:'M2 4c4-1 7-1 10 2 3-3 6-3 10-2v15c-4-1-7-1-10 2-3-3-6-3-10-2z M12 6v15',
    contracts:'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
    info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0z M12 11v5 M12 7v.3',
    close:'M6 6l12 12 M18 6 6 18',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0z M15 15l6 6',
    date:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2 M3 10h18 M8 3v4 M16 3v4',
    up:'M5 16l10-10M6 6h9v9',
    down:'M5 6l10 10M6 16h9V7',
    show:'M6 9l6 6 6-6'
  };
  const icon = (name,w=18) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
  const tabName = key => ({
    overview:t('总览','Overview'), articles:t('内容分析','Content'),
    crawlers:t('爬虫与 GEO','Crawlers & GEO'),topics:t('选题参考','Topics')
  })[key];
  const label = key => ({
    views:t('页面浏览','Page views'), opens:t('文章打开','Article opens'), contracts:t('契约查看','Contract views'),
    bots:t('爬虫抓取','Crawler requests'), mirrors:t('镜像访问','Mirror requests')
  })[key];
  const colors = {views:'var(--red)', opens:'var(--teal)', contracts:'var(--blue)', bots:'var(--ochre)', mirrors:'var(--teal)'};
  const date = (s,short=false) => {
    const [,m,d] = s.split('-').map(Number);
    return short ? m + '/' + d : t(m+'月'+d+'日',new Date(s).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}));
  };
  function button(action, name, text, cls='square') {
    return `<button type="button" class="${cls}" data-act="${action}" aria-label="${text}" title="${text}">${icon(name)}</button>`;
  }
  function notice(text) {
    clearTimeout(timer);
    $('notice').textContent = text;
    timer = setTimeout(() => $('notice').textContent = '', 3600);
  }
  function header() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('top').innerHTML = `<div class="wrap topbar">
      <a href="/?lang=${state.lang}" class="brand"><img width="33" height="33" alt="" src="/assets/brand/elevenworld-avatar.svg">elevenworld</a>
      ${snapshot ? `<nav aria-label="${t('数据分析','Analytics')}">${views.map(k => `<a href="#${k}" ${state.tab===k?'aria-current="page"':''}>${icon(k,17)}${tabName(k)}</a>`).join('')}</nav>` : ''}
      <div class="tools">
        <a class="site" href="/?lang=${state.lang}" target="_blank" rel="noopener">${t('访问前台','View site')} ${icon('link',14)}</a>
        <button data-act="lang" class="lang">${icon('globe',16)}${t('EN','中文')}</button>
        ${button('theme',dark?'sun':'moon',t('切换明暗模式','Toggle theme'))}
        ${snapshot ? button('lock','lock',t('锁定后台','Lock dashboard')) : ''}
      </div>
    </div>`;
  }
  function renderLogin(error='') {
    $('main').innerHTML = `<div class="login"><div class="panel">
      <span class="login-mark">${icon('lock',24)}</span>
      <h1>${t('数据分析中心','Site analytics')}</h1>
      <p>${t('使用管理员令牌查看站点的访问与内容数据。','Enter your admin token to view site and content activity.')}</p>
      <form id="admin-form">
        <label for="token-input">${t('管理员令牌','Admin token')}</label>
        <input id="token-input" name="token" placeholder="ADMIN_TOKEN" required type="password" autocomplete="off">
        <button class="dark" ${busy?'disabled':''}>${busy?t('查询中…','Loading…'):t('查看数据','View analytics')} ${icon('next')}</button>
      </form>
      <div class="error" role="alert">${error}</div>
      <small>${t('令牌仅在本页内存中使用，刷新页面后需重新输入。','The token stays in memory for this page only.')}</small>
      ${localDemo ? `<button class="text-link" data-act="demo">${t('打开本地演示','View local demo')}${icon('next',16)}</button>` : ''}
    </div></div>`;
  }
  async function load(demo=false) {
    if (busy) return;
    busy = true;
    const controller = request = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    if (!snapshot && demo) $('main').innerHTML = `<div class="loading">${t('加载演示数据…','Loading demo…')}</div>`;
    if ($('admin-form')) $('admin-form').querySelector('button').disabled = true;
    if ($('refresh')) $('refresh').setAttribute('aria-busy','true');
    try {
      const res = await fetch(demo ? '/admin/preview-data' : '/admin/stats?view=analytics',{
        cache:'no-store', redirect:'error', signal:controller.signal,
        headers:demo ? {} : {'X-Admin-Token':token}
      });
      if (res.status === 403) throw new Error('403');
      if (res.status === 429) throw new Error('429');
      if (!res.ok) throw new Error('unavailable');
      const next = await res.json();
      if (!Array.isArray(next.series) || !next.as_of) throw new Error('unavailable');
      if (controller !== request) return;
      snapshot = next;
      updated = new Date();
      busy = false;
      render();
    } catch (e) {
      if (controller !== request) return;
      busy = false;
      const message = e.message === '403' ? t('令牌有误，请重新输入。','Invalid token. Please try again.')
        : e.message === '429' ? t('查询过于频繁，请稍后重试。','Too many requests. Try again in a minute.')
        : t('统计暂时无法读取，请检查服务配置或网络。','Statistics unavailable. Check your network and configuration.');
      if (snapshot && e.message !== '403') {
        $('refresh')?.removeAttribute('aria-busy');
        notice(message + t(' 仍显示上一次结果。',' Showing the previous results.'));
      } else lock(message);
    } finally { clearTimeout(timeout); }
  }
  function lock(error='') {
    request?.abort();
    request = null;
    token = '';
    busy = false;
    snapshot = report = null;
    state.query = state.topic = state.bot = '';
    $('guide').close();
    $('guide').innerHTML = '';
    header();
    renderLogin(error);
  }
  function delta(n, prev) {
    if (!prev) return `<span class="delta neutral">${n?t('上期为零','No prior data'):'—'}</span>`;
    const change = (n / prev - 1) * 100;
    const dir = change>0 ? 'up' : change<0 ? 'down' : 'neutral';
    return `<span class="delta ${dir}">${change?icon(dir,14):''}${Math.abs(change).toFixed(1)}%</span>`;
  }

  // Tangents flatten at extrema to keep the curve inside the measured range.
  function curve(points) {
    let path = 'M' + points[0].join(',');
    const slope = i => {
      if (i===0 || i===points.length-1) return 0;
      const left = points[i][1] - points[i-1][1], right = points[i+1][1] - points[i][1];
      return left * right <= 0 ? 0 : 2*left*right/(left+right);
    };
    points.slice(1).forEach(([x,y],i) => {
      const [u,v] = points[i], dx = (x-u)/3;
      path += ` C${u+dx},${v+slope(i)/3} ${x-dx},${y-slope(i+1)/3} ${x},${y}`;
    });
    return path;
  }
  function spark(key) {
    const all = report.days.map(d => d[key]);
    const step = Math.ceil(all.length/18);
    const values = [];
    for (let i=0; i<all.length; i+=step) {
      const group = all.slice(i,i+step);
      values.push(group.reduce((a,b)=>a+b,0)/group.length);
    }
    const min = Math.min(...values), range = Math.max(1,Math.max(...values)-min);
    const path = curve(values.map((n,i) => [1+96*i/(values.length-1),34-(n-min)*29/range]));
    return `<svg class="spark" aria-hidden="true" viewBox="0 0 98 43"><defs><linearGradient id="fade-${key}" x2="0" y2="1">
       <stop stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
       <path d="${path}V43H1Z" fill="url(#fade-${key})"/><path d="${path}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/></svg>`;
  }
  function cards() {
    return `<div class="metrics">${['views','opens','contracts','bots'].map(k => `
      <button data-metric="${k}" class="panel kpi" aria-pressed="${state.metric===k}" style="--tone:${colors[k]}">
      <span class="metric-label"><i>${icon(k==='bots'?'crawlers':k,17)}</i>${label(k)}</span>
      <b>${fmt(report.now[k])}</b>
      <span class="small">${delta(report.now[k],report.before[k])}${t('较上期','vs prior')}</span>
      ${spark(k)}</button>`).join('')}</div>`;
  }
  const noData = () => `<p class="empty">${t('本期暂无数据','No data for this period')}</p>`;
  const seg = (action, value, options) => `<div class="seg">${options.map(([key,text]) => `<button data-${action}="${key}" aria-pressed="${key===value}">${text}</button>`).join('')}</div>`;
  function mixPanel() {
    const lang = state.mix==='languages';
    const items = lang ? {zh:t('中文','Chinese'),en:t('英文','English')} : {essay:t('决策档案','Decisions'),life:t('生命科学','Life Notes')};
    const values = report[state.mix];
    if (values.other) items.other = t('其他','Other');
    const total = report.now.opens;
    let offset = 0;
    const rows=Object.entries(items).map(([key,title],i)=>{
      const n = values[key], pct = total ? n/total*100 : 0;
      const row = {n,title,pct,offset,color:['var(--red)','var(--teal)','var(--ochre)'][i]};
      offset += pct;
      return row;
    });
    return `<section class="panel mix">
      <div class="panel-head"><h2>${t('阅读分布','Readership')}</h2>
      ${seg('mix',state.mix,[['sections',t('栏目','Section')],['languages',t('语言','Language')]])}</div>
      <div class="donut-area"><div class="donut">
      <svg viewBox="0 0 160 160" aria-hidden="true">
        <circle cx="80" cy="80" r="68" stroke="var(--rule)" />
        ${rows.filter(r=>r.n).map(r=>`<circle cx="80" cy="80" r="68" pathLength="100" stroke="${r.color}"
            stroke-dasharray="${r.pct===100 ? 100 : Math.max(r.pct*.7,r.pct-.7)} 100" stroke-dashoffset="-${r.offset}" />`).join('')}
      </svg>
      <div><b>${fmt(total)}</b><small>${label('opens')}</small></div></div></div>
      ${rows.map(r=>`<div class="mix-row"><span class="dot" style="background:${r.color}"></span>${r.title}<b>${fmt(r.n)}</b><span>${r.pct.toFixed(1)}%</span></div>`).join('')}
    </section>`;
  }
  function trendPanel(key) {
    return `<section class="panel trend" style="--tone:${colors[key]}">
      <div class="panel-head"><h2>${label(key)}${t('趋势',' · trend')}</h2>
      <div class="legend"><span>${t('本期','Current')}</span><button data-act="compare" aria-pressed="${state.compare}">${t('上期','Previous')}</button></div></div>
      <div id="plot" tabindex="0" role="slider" aria-label="${label(key)}" aria-valuemin="1" aria-valuemax="${state.period}"></div>
    </section>`;
  }

  function drawPlot() {
    const plot = $('plot');
    if (!plot || !report || !plot.clientWidth) return;
    const key = state.tab === 'crawlers' ? 'bots' : state.metric;
    const w = plot.clientWidth, h = plot.clientHeight;
    const {days,previous} = report;
    const top=12, bottom=h-30;
    const peak=Math.max(1,...days.map(d=>d[key]),...(state.compare?previous.map(d=>d[key]):[]));
    const unit=10**Math.floor(Math.log10(peak/4));
    const step=Math.max(1,Math.ceil(peak/4/unit)*unit);
    const left=fmt(step*4).length*7.5+12, right=w-17;
    const x=i=>left + i/(days.length-1)*(right-left);
    const y=n=>bottom-n/(step*4)*(bottom-top);
    const ticks=w<470 ? 4 : 7;
    const line=arr=>curve(arr.map((d,i)=>[x(i),y(d[key])]));
    plot.innerHTML=`<svg width="${w}" height="${h}" aria-hidden="true">
      <defs><linearGradient id="tint" x2="0" y2="1"><stop stop-color="var(--tone)" stop-opacity=".19"/><stop offset="1" stop-color="var(--tone)" stop-opacity=".012"/></linearGradient></defs>
      ${[4,3,2,1,0].map(i=>`<text x="${left-12}" y="${y(step*i)+4}" text-anchor="end">${fmt(step*i)}</text>
        <path d="M${left},${y(step*i)}H${right}" stroke="var(--rule)" stroke-dasharray="${i?'3 4':'none'}"/>`).join('')}
      ${Array.from({length:ticks},(_,k)=>Math.round(k*(days.length-1)/(ticks-1))).map(i=>`<text x="${x(i)}" y="${h-3}" text-anchor="middle">${date(days[i].date,true)}</text>`).join('')}
      <path fill="url(#tint)" d="${line(days)} V${bottom} H${left}Z"/>
      ${state.compare?`<path fill="none" stroke="var(--compare)" stroke-width="1.8" stroke-dasharray="5 5" d="${line(previous)}"/>`:''}
      <path fill="none" stroke="var(--tone)" stroke-width="2.6" stroke-linecap="round" d="${line(days)}"/>
      <g id="cursor" visibility="hidden"><path d="M0,${top}V${bottom}" stroke="var(--sub)" stroke-dasharray="3 3"/>
      <circle r="5" stroke="var(--panel)" stroke-width="2" fill="var(--tone)"/></g>
      </svg><div class="tooltip" hidden></div>`;
    const tip=plot.querySelector('.tooltip'), cursor=$('cursor');
    let index=days.length-1;
    const show = i=>{
      index = Math.max(0, Math.min(i,days.length-1));
      const current = days[index], prev = previous[index];
      cursor.setAttribute('visibility','visible');
      cursor.setAttribute('transform', 'translate('+x(index)+',0)');
      cursor.querySelector('circle').setAttribute('cy',y(current[key]));
      tip.hidden=false;
      tip.innerHTML=`<span>${date(current.date)}<b>${fmt(current[key])}</b></span>`+
        (state.compare?`<span>${date(prev.date)}<b>${fmt(prev[key])}</b></span>`:'');
      tip.style.left=Math.min(w-tip.offsetWidth,Math.max(0,x(index)+(x(index)>w*.63?-tip.offsetWidth-12:12)))+'px';
      tip.style.top=Math.min(bottom-tip.offsetHeight,Math.max(0,y(current[key])-36))+'px';
      plot.setAttribute('aria-valuenow',index+1);
      plot.setAttribute('aria-valuetext',tip.innerText);
    };
    const hide=()=>{tip.hidden=true;cursor.setAttribute('visibility','hidden');};
    plot.setAttribute('aria-valuenow',index+1);
    plot.onpointermove=plot.onpointerdown=e=>show(Math.round((e.clientX-plot.getBoundingClientRect().left-left)/(right-left)*(days.length-1)));
    plot.onfocus=()=>show(index);
    plot.onpointerleave=plot.onblur=hide;
    plot.onkeydown=e=>{
      if (!['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return;
      e.preventDefault();
      show(e.key==='Home'?0:e.key==='End'?days.length-1:index+(e.key==='ArrowRight'?1:-1));
    };
  }
  const more = tab => `<a href="#${tab}" class="more">${t('查看全部','View all')}${icon('next',15)}</a>`;
  const typeName = k=>k==='life'?t('生命科学','Life Notes'):t('决策档案','Decisions');
  function articleList(all=false) {
    const rows=report.articles.filter(a=>all
      ? (state.category==='all'||state.category===a.type) &&
        (state.topic ? a.topic === state.topic : [a.title,a.full,a.topic,a.code].join(' ').toLowerCase().includes(state.query.toLowerCase().trim()))
      : a.opens>0);
    const key=all ? state.sort : 'opens';
    rows.sort((a,b)=>b[key]-a[key]);
    if (!rows.length) return noData();
    const max=rows[0][key];
    return `<div class="table-wrap"><table class="articles ${all?'full':''}">
      <thead><tr><th>#</th><th>${t('文章标题','Article')}</th>
      <th class="topic">${t('主题','Topic')}</th>
      <th>${t('打开次数','Opens')}</th>
      <th>${t('较上期','vs prior')}</th>
      ${all?`<th>${t('契约','Contracts')}</th><th>${t('抓取','Crawls')}</th>`:''}</tr></thead>
      <tbody>${rows.slice(0,all?undefined:5).map((a,i)=>`
        <tr><td>${String(i+1).padStart(2,'0')}</td>
        <td><a target="_blank" rel="noopener" title="${esc(a.full)}" href="/?lang=${state.lang}#${esc(a.path)}">${esc(a.title)}${icon('link',13)}</a></td>
        <td class="topic"><span>${esc(a.topic)}</span></td>
        <td data-label="${t('打开','Opens')}"><div class="numeric">${key==='opens'&&max?`<i style="--w:${a.opens*100/max}%"></i>`:''}${fmt(a.opens)}</div></td>
        <td data-label="${t('较上期','vs prior')}">${delta(a.opens,a.previous)}</td>
        ${all?`<td data-label="${t('契约','Contracts')}">${fmt(a.contracts)}</td><td data-label="${t('抓取','Crawls')}">${a.type==='essay'?fmt(a.bots):'—'}</td>`:''}</tr>`).join('')}</tbody></table></div>`;
  }
  function pageName(path) {
    const nav = data.ui[state.lang].nav;
    const pages = new Map([['/',t('首页','Homepage')],['/life',nav.life],['/archive',nav.archive],
      ['/systems',nav.systems],['/protocol',nav.manifesto],['/geo-lab',nav.geo]]);
    return pages.get(path) || report.articles.find(a=>a.path===path)?.title || path;
  }
  function pagesPanel() {
    return `<section class="panel rank pages">
      <div class="panel-head"><h2>${t('页面浏览排行','Top pages')}</h2><span class="small">${t('全部页面 · 含文章','All pages including articles')}</span></div>
      ${report.pages.length?`<div class="table-wrap"><table class="full"><thead><tr>
        <th>${t('页面','Page')}</th><th>${label('views')}</th><th>${t('中文','Chinese')}</th><th>${t('英文','English')}</th><th>${t('较上期','vs prior')}</th>
        </tr></thead><tbody>${report.pages.map(p=>`
        <tr><td>${esc(pageName(p.path))}</td>
          <td data-label="${t('浏览','Views')}">${fmt(p.views)}</td>
          <td data-label="${t('中文','Chinese')}">${fmt(p.zh)}</td>
          <td data-label="${t('英文','English')}">${fmt(p.en)}</td>
          <td data-label="${t('较上期','vs prior')}">${delta(p.views,p.previous)}</td></tr>`).join('')}</tbody></table></div>`:noData()}
      </section>`;
  }
  function articles() {
    return `<section class="panel rank content">
      <div class="panel-head"><h2>${t('文章表现','Article performance')}</h2>
      <div class="filters"><label class="search">${icon('search',16)}<input type="search" id="query" placeholder="${t('搜索标题或主题','Search titles or topics')}" aria-label="${t('搜索文章','Search articles')}" value="${esc(state.query)}"></label>
      ${seg('category',state.category,[['all',t('全部','All')],['essay',typeName('essay')],['life',typeName('life')]])}
      <select aria-label="${t('排序','Sort by')}" id="sort">${['opens','contracts','bots'].map(k=>`<option value="${k}" ${state.sort===k?'selected':''}>${label(k)} ↓</option>`).join('')}</select>
      </div></div><div id="results">${articleList(true)}</div>
      <p class="footnote">${t('文章打开次数按阅读页统计。抓取列仅计入已识别爬虫对文章 Markdown 的请求，生命手记没有单独镜像。','Opens count reading pages. Crawls count recognized bots fetching a Markdown article. Life Notes have no individual mirrors.')}</p>
      </section>${pagesPanel()}`;
  }
  function bots(all=false) {
    return `<section class="panel bots">
      <div class="panel-head"><h2>${t('爬虫来源','Crawler sources')}</h2>${all?`<span class="small">${fmt(report.now.bots)} ${t('次','requests')}</span>`:more('crawlers')}</div>
      ${report.bots.length?report.bots.slice(0,all?undefined:5).map(([bot,n],i)=>`
        <div class="bot"><span class="bot-name">${esc(bot)}</span><i style="--w:${100*n/report.bots[0][1]}%;--color:var(--${['teal','blue','ochre','clay','slate'][i%5]})"></i><b>${fmt(n)}</b></div>`).join(''):noData()}
    </section>`;
  }
  function crawlers() {
    const {now,endpoints}=report;
    if (!report.bots.some(([bot])=>bot===state.bot)) state.bot='';
    const selected = state.bot;
    const rows = selected ? endpoints.filter(e=>e.sources[selected]).sort((a,b)=>b.sources[selected]-a.sources[selected]) : endpoints;
    return `<div class="grid">${trendPanel('bots')}${bots(true)}</div>
      <section class="panel rank">
      <div class="panel-head"><h2>${t('抓取与镜像请求','Crawls and mirror traffic')}</h2><select id="bot" aria-label="${t('按爬虫筛选资源','Filter paths by crawler')}">
        <option value="">${t('全部来源','All sources')}</option>
        ${report.bots.map(([bot])=>`<option ${bot===selected?'selected':''}>${esc(bot)}</option>`).join('')}</select></div>
      ${rows.length?`<div class="table-wrap"><table><thead><tr><th>${t('资源路径','Path')}</th><th>${label('bots')}</th>${selected?'':`<th>${t('其他镜像访问','Other requests')}</th>`}</tr></thead>
      <tbody>${rows.map(e=>`<tr><td class="path">${esc(e.path)}</td><td>${fmt(selected?e.sources[selected]:e.bots)}</td>${selected?'':`<td>${fmt(e.mirrors)}</td>`}</tr>`).join('')}</tbody></table></div>`:noData()}
      <p class="footnote">${t('通过请求中的 User-Agent 识别 AI 与搜索爬虫，身份可能被模拟。其他镜像访问来自未匹配爬虫的请求。抓取量无法证明内容已被索引或引用。','User-Agent matches include AI and search bots and may be spoofed. Other mirror requests exclude recognized bots. Requests do not prove indexing or citation.')}</p></section>`;
  }
  function topics() {
    const items = report.topics.filter(a=>a.opens||a.previous||a.contracts||a.bots);
    const top = items.find(a=>a.opens);
    const growth = items.filter(a=>a.previous && a.opens>a.previous).sort((a,b)=>(b.opens-b.previous)-(a.opens-a.previous))[0];
    const interest = [...items].sort((a,b)=>b.contracts-a.contracts).find(a=>a.contracts);
    const card = (title,a,detail) => `<div class="panel suggestion"><small>${title}</small><h2>${a?esc(a.name):'—'}</h2>
      <p>${a?detail:t('暂时没有足够的记录。','Not enough data yet.')}</p></div>`;
    return `<div class="ideas">
      ${card(t('读者关注最多','Most read'),top,top&&t(`本期打开 ${fmt(top.opens)} 次。可围绕同一问题补充新的实践案例。`,`${fmt(top.opens)} opens this period. Consider a follow-up with another example.`))}
      ${card(t('打开次数增长最多','Largest increase'),growth,growth&&t(`比上期增加 ${fmt(growth.opens-growth.previous)} 次。可回顾近期变化，更新旧文或补一篇后续。`,`${fmt(growth.opens-growth.previous)} more opens. Consider updating a piece or revisiting recent developments.`))}
      ${card(t('契约查看最多','Most contract views'),interest,interest&&t(`文章契约被查看 ${fmt(interest.contracts)} 次。建议检查出处和证据，方便后续引用。`,`${fmt(interest.contracts)} contract views. Check that sources and evidence are easy to reference.`))}
      </div>
      <section class="panel rank"><div class="panel-head"><h2>${t('按主题比较','Topics compared')}</h2></div>
      ${items.length?`<div class="table-wrap"><table class="full"><thead><tr><th>${t('主题','Topic')}</th><th>${t('篇数','Articles')}</th><th>${label('opens')}</th><th>${t('较上期','vs prior')}</th><th>${label('contracts')}</th></tr></thead>
      <tbody>${items.map(a=>`<tr><td><button class="text-link" data-topic="${esc(a.name)}">${esc(a.name)}${icon('next',15)}</button></td>
        <td data-label="${t('篇数','Articles')}">${a.articles.length}</td>
        <td data-label="${t('打开','Opens')}">${fmt(a.opens)}</td>
        <td data-label="${t('较上期','vs prior')}">${delta(a.opens,a.previous)}</td>
        <td data-label="${t('契约','Contracts')}">${fmt(a.contracts)}</td></tr>`).join('')}</tbody></table></div>`:noData()}
      <p class="footnote">${t('按已发布文章的主题汇总。多篇文章的主题可能有更高的总数，增长比较仅含上期有阅读的主题。点击主题查看文章。','Totals may favor topics with more articles. Growth requires opens in the previous period. Select a topic to see its articles.')}</p></section>`;
  }
  function render() {
    document.documentElement.lang = t('zh-CN','en');
    document.title = t('数据分析中心','Analytics')+' · elevenworld';
    header();
    if (!snapshot) return renderLogin();
    report = A.report(snapshot,state.period,A.catalog(data,state.lang));
    const demo = snapshot.storage_backend==='demo';
    const title=state.tab==='overview'?t('数据概览','Overview'):tabName(state.tab);
    $('main').innerHTML=`<div class="toolbar">
      <div><div class="title"><h1>${title}</h1>${button('help','info',t('统计口径','Metric definitions'))}</div>
      <div class="subtitle"><span class="source ${demo?'demo':''}">${demo?t('演示数据','Demo data'):snapshot.storage_backend==='neon_postgres'?'Neon':t('本地数据','Local data')}</span>
      <span>${date(report.start)} – ${date(report.end)}</span>
      <span class="time">${t('更新于','Updated')} ${updated.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit', timeZone:'Asia/Shanghai'})}</span></div>
      </div>
      <div class="actions">${seg('period',state.period,[7,30,90].map(d=>[d,t('近 '+d+' 天',d+' days')]))}
      <button class="square box" id="refresh" data-act="refresh" title="${t('刷新','Refresh')}" aria-label="${t('刷新','Refresh')}">${icon('reload')}</button>
      <button class="dark" data-act="export" title="CSV">${icon('download',17)}${t('导出数据','Export CSV')}</button></div>
      </div>
      ${state.tab==='overview' ? cards()+`<div class="grid">${trendPanel(state.metric)}${mixPanel()}</div>
        <div class="grid"><section class="panel rank"><div class="panel-head"><h2>${t('热门文章','Top articles')}</h2>${more('articles')}</div>${articleList()}</section>${bots()}</div>`
       :state.tab==='articles'?articles():state.tab==='crawlers'?crawlers():topics()}
      <footer><span>elevenworld &nbsp; / &nbsp; ${t('数据分析中心','Site analytics')}</span><button class="text-link" data-act="help">${t('北京时间 · 统计口径','UTC+8 · Metric definitions')} ${icon('info',14)}</button></footer>`;
    drawPlot();
  }

  function help() {
    const terms = [
      [t('时间与基准','Time and comparison'),t('按北京时间统计，含今天截至查询时的部分数据。上期是紧邻本期、天数相同的一段时间。点击指标切换曲线，点击「上期」可隐藏对比。','Days use UTC+8 and include today so far. The previous period immediately precedes this one and has the same length. Choose a metric or toggle the previous line.')],
      [label('views'),t('页面浏览事件加上文章打开事件。同一人多次访问会重复计数。仅查看契约的事件单独统计。','Page events plus article opens. Repeated views count again. Contract views are separate.')],
      [label('opens'),t('打开决策档案或生命科学文章详情的次数。栏目和语言分布基于这些打开事件。','Views of individual essays and Life Notes. The breakdown uses these opens.')],
      [label('contracts'),t('包括单篇契约、栏目契约与契约库。文章表只计入能对应到具体文章的契约。','Includes articles, sections and the library. Article tables count only matched articles.')],
      [label('bots'),t('首页和镜像文件上识别到的 AI 及搜索爬虫请求。按 User-Agent 判断，无法推断实际引用量。','AI and search requests to the homepage and mirrors, based on User-Agent. This cannot establish citations.')],
      [t('导出范围','CSV scope'),t('导出本期每日统计、文章、爬虫、资源和主题汇总。统计仅涵盖成功记录的事件。','Exports daily totals, articles, bots, resources and topics for this period. Only recorded events are counted.')]
    ];
    $('guide').innerHTML=`<div class="panel-head"><h2>${t('统计口径','Metric definitions')}</h2>${button('close','close',t('关闭','Close'))}</div>
      <dl>${terms.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
    $('guide').setAttribute('aria-label',t('统计口径','Metric definitions'));
    $('guide').showModal();
  }
  function exportFile() {
    const keys=['views','opens','contracts','bots','mirrors'];
    const rows=[
      [snapshot.storage_backend,report.start,report.end,'UTC+8'],
      [t('日期','Day'),...keys.map(label)],
      ...report.days.map(d=>[d.date,...keys.map(k=>d[k])]),[],
      [t('文章','Article'),t('主题','Topic'),label('opens'),t('上期打开','Previous opens'),label('contracts'),label('bots')],
      ...report.articles.map(a=>[a.full,a.topic,a.opens,a.previous,a.contracts,a.type==='essay'?a.bots:'']),[],
      [t('页面','Page'),label('views'),t('上期','Previous'),t('中文','Chinese'),t('英文','English')],
      ...report.pages.map(p=>[p.path,p.views,p.previous,p.zh,p.en]),[],
      [t('爬虫','Bot'),label('bots')],...report.bots,[],
      [t('资源','Resource'),label('bots'),label('mirrors')],
      ...report.endpoints.map(e=>[e.path,e.bots,e.mirrors]),[],
      [t('主题','Topic'),label('opens'),t('上期打开','Previous opens'),label('contracts')],
      ...report.topics.map(a=>[a.name,a.opens,a.previous,a.contracts])
    ];
    const quote = v => {
      const value = String(v).replace(/"/g,'""');
      return '"' + (/^\s*[=+@-]|^[\t\r\n]/.test(value)?"'":"") + value + '"';
    };
    const csv = '\uFEFF'+rows.map(row=>row.map(quote).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    a.download = 'elevenworld-'+(snapshot.storage_backend==='demo'?'demo-':'')+report.start+'_'+report.end+'.csv';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  document.addEventListener('submit',event=>{
    if (event.target.id!=='admin-form') return;
    event.preventDefault();
    if (busy) return;
    token=$('token-input').value.trim();
    if (token) load();
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if (!b) return;
    const d=b.dataset;
    if (d.act==='help') return help();
    if (d.act==='close') return $('guide').close();
    if (d.act==='lock') return lock();
    if (d.act==='demo') return load(true);
    if (d.act==='refresh') return load(snapshot.storage_backend==='demo');
    if (d.act==='export') return exportFile();
    if (d.act==='theme') {
      const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
      document.documentElement.dataset.theme=theme;
      localStorage.setItem('ew_admin_theme',theme);
      return header();
    }
    if (d.act==='lang') {
      state.lang=t('en','zh');
      const url=new URL(location.href);
      url.searchParams.set('lang',state.lang);
      history.replaceState(null,'',url);
      state.query=state.topic='';
    } else if (d.act==='compare') {
      state.compare=!state.compare;
      b.setAttribute('aria-pressed',String(state.compare));
      return drawPlot();
    } else if (d.period) state.period=Number(d.period);
    else if (d.metric) state.metric=d.metric;
    else if (d.mix) state.mix=d.mix;
    else if (d.category) state.category=d.category;
    else if (d.topic) {
      state.query=state.topic=d.topic;
      state.category='all';
      state.sort='opens';
      location.hash='articles';
      return;
    } else return;
    render();
    const attr=['period','metric','mix','category'].find(k=>d[k]);
    if (attr) document.querySelector(`[data-${attr}="${d[attr]}"]`)?.focus({preventScroll:true});
  });
  document.addEventListener('input',e=>{
    if (e.target.id==='query') {
      state.topic='';
      state.query=e.target.value;
      $('results').innerHTML=articleList(true);
    }
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='bot') {
      state.bot=e.target.value;
      render();
      $('bot').focus({preventScroll:true});
    }
    if(e.target.id==='sort') {
      state.sort=e.target.value;
      $('results').innerHTML=articleList(true);
    }
  });
  window.addEventListener('hashchange',()=>{
    state.tab = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
    if (state.tab!=='articles') { state.category='all'; state.query=state.topic=''; state.sort='opens'; }
    if (snapshot) render();
    window.scrollTo(0,0);
  });
  window.addEventListener('resize',drawPlot);
  window.addEventListener('pagehide',()=>{ if (token) lock(); });
  document.documentElement.dataset.theme=localStorage.getItem('ew_admin_theme')||'light';
  render();
  if (localDemo) load(true);
})();
