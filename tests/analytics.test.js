const { test } = require('node:test');
const assert = require('node:assert/strict');
const { report, catalog, shift } = require('../scripts/analytics.js');

global.window = {};
require('../scripts/content.js');
require('../scripts/life-notes.js');

const articles = catalog(window.ELEVEN_DATA, 'zh');
const as_of = '2028-03-01';
const event = (type, path, n=1, age=0, lang='zh') => ({
  event_type:type, day:shift(as_of,-age), path, n, lang
});
const run = (series, span=7) => report({as_of, series}, span, articles);

test('UTC+8 reporting dates include today, fill missing days and compare equal periods', () => {
  for (const period of [7,30,90]) {
    const r = run([event('page_view','/',7), event('page_view','/',3,period-1),
      event('page_view','/',9,period), event('page_view','/',8,period*2-1),
      event('page_view','/',100,period*2),event('page_view','/',10,-1)],period);
    assert.equal(r.days.length, period);
    assert.equal(r.days.at(-2).date,'2028-02-29');
    assert.equal(r.days.at(-2).views,0);
    assert.equal(r.now.views,10);
    assert.equal(r.before.views,17);
    assert.equal(r.pages[0].previous,17);
    assert.equal(r.pages[0].views,10);
  }
});

test('article reads, agent shortcuts and mirror crawls share identity, not counters', () => {
  const r = run([
    event('page_view','/archive',10), event('monograph_open','/essay/adr-005',3),
    event('monograph_open','#/essay/adr-005',2,7),event('monograph_open','/life/brush/lanting',2,0,'en-US'),
    event('agent_contract_view','#/essay/adr-005',2),event('agent_contract_view','/agent/adr-005'),
    event('agent_contract_view','/agent'),event('agent_contract_view','/agent/life/brush/lanting'),
    event('geo_mirror_fetch','/posts/adr-005.md',4),
    {...event('ai_bot_crawl','/posts/adr-005.md',5),bot_name:'GPTBot'},
    {...event('ai_bot_crawl','/posts/adr-005.md',2),bot_name:'ClaudeBot'},
    {...event('ai_bot_crawl','/llms.txt',1,9),bot_name:'OtherBot'}
  ]);
  assert.deepEqual(r.now,{views:15,opens:5,contracts:5,bots:7,mirrors:4});
  assert.deepEqual(r.languages,{zh:3,en:2,other:0});
  assert.deepEqual(r.sections,{essay:3,life:2,other:0});
  assert.deepEqual(r.bots,[['GPTBot',5],['ClaudeBot',2]]);
  assert.equal(r.endpoints[0].sources.GPTBot,5);
  assert.equal(r.articles[0].contracts,3);
  assert.equal(r.articles[0].previous,2);
  assert.equal(r.articles[0].bots,7);
  assert.equal(r.articles[1].contracts,1);
  assert.equal(r.topics[0].name,'GEO');
  assert.equal(r.topics[0].opens,3);
  assert.equal(r.pages[0].path,'/archive');
});

test('unmatched historical articles stay in totals without inventing an attribution', () => {
  const r = run([event('monograph_open','/removed',8,0,null),event('unknown','/',99)]);
  assert.equal(r.now.opens,8);
  assert.equal(r.languages.other,8);
  assert.equal(r.sections.other,8);
  assert.equal(r.articles[0].opens,0);
  const empty = run([]);
  assert.equal(empty.now.views,0);
  assert.equal(empty.pages.length,0);
  assert.equal(empty.bots.length,0);
});
