// Local-only entry for npm run dev:admin. Never bundled by worker/index.ts.
// Exercise the report without reading or writing telemetry, even with local secrets.
import worker from '../worker/index.ts';

function example() {
  const as_of = new Date(Date.now() + 28800000).toISOString().slice(0, 10);
  const series = [];
  const posts = ['adr-005','adr-004','adr-003','adr-002','adr-001'].map(id => '/essay/' + id)
    .concat(['/life/taiji/taijiquan-lun','/life/brush/lanting','/life/changes/dui','/life/dharma/what-is-dharma']);
  const bots = ['GPTBot','Googlebot','ClaudeBot','PerplexityBot','OAI-SearchBot','Bingbot'];
  let seed = 465;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 180; i++) {
    const day = new Date(Date.parse(as_of) - (179 - i)*86400000).toISOString().slice(0,10);
    const emit = (event_type, path, n, lang = null, bot_name = null) => {
      if (Math.round(n)) series.push({day, event_type, path, lang, bot_name, n: Math.round(n)});
    };
    const scale = (.64 + i/235) * (1 + .18*Math.sin(i*1.14) + .13*Math.cos(i*.63) + (random()-.5)*.44)
      * ([154,165,172,177].includes(i) ? 1.53 : 1);
    const nonArticle = scale*(85+random()*95);
    for (const [route, share] of [['/',.46],['/archive',.22],['/life',.16],['/systems',.09],['/geo-lab',.07]]) {
      emit('page_view',route,nonArticle*share*.68,'zh');
      emit('page_view',route,nonArticle*share*.32,'en');
    }
    posts.forEach((path,j) => {
      const opens = [35,19,11,7,4,14,21,7,12][j] * (random()+.48) * scale * (j===6 && i>149 ? 1.45 : 1);
      emit('monograph_open',path,opens*.71,'zh');
      emit('monograph_open',path,opens*.29,'en');
      emit('agent_contract_view','#'+path,opens*random()*(j<5 ? .38 : .14),'zh');
    });
    bots.forEach((bot,k) => {
      const path = ['/llms.txt','/llms-full.txt','/','/posts/adr-005.md','/posts/adr-004.md','/posts/adr-003.md'][Math.floor(random()*6)];
      emit('ai_bot_crawl',path,random()*[16,11,8,6,4,2][k]*scale,null,bot);
    });
    emit('geo_mirror_fetch','/llms.txt',random()*9*scale);
    emit('geo_mirror_fetch','/posts/adr-005.md',random()*5*scale);
  }
  return {storage_backend:'demo', as_of, series};
}

export default {
  fetch(request, env, ctx) {
    const {pathname} = new URL(request.url);
    if (pathname === '/admin/preview-data') return Response.json(example(),{headers:{'Cache-Control':'no-store'}});
    return worker.fetch(request, {...env, DATABASE_URL:'', ADMIN_TOKEN:''}, ctx);
  }
};
