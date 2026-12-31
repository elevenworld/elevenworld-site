import { neon } from "@neondatabase/serverless";

export type Settings = Env & {
  ANALYTICS_SRC?: string;
  ANALYTICS_WEBSITE_ID?: string;
};

export type Visit = {
  event_type: string;
  path: string;
  lang?: string | null;
  bot_name?: string | null;
  meta: Record<string, unknown>;
};

const bots = [
  "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "Perplexity-User",
  "ClaudeBot", "Anthropic-AI", "Google-Extended", "GoogleOther", "Googlebot", "Bingbot",
];

export function track(request: Request, env: Settings, ctx: ExecutionContext, mirror: boolean) {
  const ua = request.headers.get("User-Agent") || "";
  const lower = ua.toLowerCase();
  const bot = bots.find(name => lower.includes(name.toLowerCase()));
  if (request.method !== "GET" || !(bot || mirror) || !env.DATABASE_URL) return;
  ctx.waitUntil(record(env.DATABASE_URL, {
    event_type: bot ? "ai_bot_crawl" : "geo_mirror_fetch",
    path: new URL(request.url).pathname,
    bot_name: bot,
    meta: { ua_excerpt: ua.slice(0, 120) },
  }).catch(() => console.error("Mirror or bot telemetry write failed")));
}

function connection(url: string) {
  return neon(url, { fetchOptions: { signal: AbortSignal.timeout(10000) } });
}

export async function record(url: string, visit: Visit) {
  const sql = connection(url);
  const { event_type, path, lang, bot_name, meta } = visit;
  await sql`INSERT INTO ew_telemetry_events (event_type, path, bot_name, lang, meta)
    VALUES (${event_type}, ${path}, ${bot_name ?? null}, ${lang || null}, ${JSON.stringify(meta)}::jsonb)`;
}

export async function summarize(url: string) {
  const sql = connection(url);
  // Match the existing dashboard's rolling window, including its tie order.
  const rows = await sql`
    SELECT to_char(created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD') AS day,
           event_type, path, bot_name
    FROM ew_telemetry_events ORDER BY created_at DESC LIMIT 5000`;
  function counts(key: string, limit: number) {
    const tally = new Map<string, number>();
    for (const row of rows) {
      const value = row[key];
      if (value != null) tally.set(value, (tally.get(value) || 0) + 1);
    }
    const pairs = [...tally];
    if (key !== "day") pairs.sort((a, b) => b[1] - a[1]);
    return Object.fromEntries(pairs.slice(0, limit));
  }
  return {
    storage_backend: "neon_postgres",
    total_events: rows.length,
    by_type: counts("event_type", 20),
    by_ai_bot: counts("bot_name", 20),
    top_paths: counts("path", 15),
    daily_trend: counts("day", 14),
  };
}
