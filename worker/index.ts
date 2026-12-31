import english from "../index.html";
import chinese from "../index.zh.html";
import admin from "../app/api/admin.html";
import sitemap from "../sitemap.xml";
import { analytics, record, summarize, track, type Settings, type Visit } from "./telemetry";

const monographs = (sitemap.match(/\/posts\/adr-\d+\.md<\/loc>/g) ?? []).length;

function language(request: Request, url: URL) {
  const explicit = url.searchParams.get("lang")?.toLowerCase().split("-")[0];
  if (explicit === "zh" || explicit === "en") return explicit;
  const cookie = request.headers.get("Cookie")?.match(/(?:^|;\s*)ew_lang=(zh|en)(?:;|$)/);
  if (cookie) return cookie[1];
  let best = "en", weight = 0;
  for (const item of (request.headers.get("Accept-Language") ?? "").toLowerCase().split(",")) {
    const [tag, q] = item.split(";");
    const lang = tag.trim().split("-")[0];
    const score = q === undefined ? 1 : Number(q.trim().replace(/^q=/, ""));
    if ((lang === "zh" || lang === "en") && score > weight && score <= 1) {
      best = lang;
      weight = score;
    }
  }
  return best;
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function error(status: number, detail: string) {
  return json({ detail }, status);
}

function home(request: Request, url: URL, env: Settings) {
  const zh = language(request, url) === "zh";
  const response = new Response(zh ? chinese : english, { headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Language": zh ? "zh-CN" : "en",
    "Vary": "Accept-Language, Cookie",
    "Cache-Control": "private, no-cache",
    "X-Elevenworld-Runtime": "workers",
  } });
  const src = env.ANALYTICS_SRC, id = env.ANALYTICS_WEBSITE_ID;
  if (!(src && id)) return response;
  return new HTMLRewriter().on("head", {
    element(head) {
      const escape = (s: string) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
      head.append(`<script defer src="${escape(src)}" data-website-id="${escape(id)}"></script>`, { html: true });
    },
  }).transform(response);
}

function parseVisit(data: unknown): Visit | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const { event_type, path = "/", lang, meta = {} } = data as Record<string, unknown>;
  if (typeof event_type !== "string" || event_type.length < 2 || event_type.length > 48 ||
      typeof path !== "string" || path.length > 200 ||
      (lang != null && (typeof lang !== "string" || lang.length > 12)) ||
      !meta || typeof meta !== "object" || Array.isArray(meta)) return null;
  return { event_type, path, lang, meta: meta as Record<string, unknown> };
}

async function events(request: Request, env: Settings, key: string) {
  if (request.method !== "POST") return error(405, "POST required");
  if (!(await env.EVENT_LIMITER.limit({ key })).success) return json({ status: "throttled" }, 429);
  const maxBytes = 16384;
  const bytes = new Uint8Array(maxBytes);
  let size = 0;
  if (!request.body) return error(422, "Missing event");
  for await (const chunk of request.body) {
    if (size + chunk.byteLength > maxBytes) return error(413, "Event too large");
    bytes.set(chunk, size);
    size += chunk.byteLength;
  }
  let visit;
  try {
    visit = parseVisit(JSON.parse(new TextDecoder().decode(bytes.subarray(0, size))));
  } catch { visit = null; }
  if (!visit) return error(422, "Invalid event");
  if (!env.DATABASE_URL) return error(503, "Storage unavailable");
  await record(env.DATABASE_URL, visit);
  return json({ status: "recorded" });
}

async function stats(request: Request, env: Settings, key: string) {
  if (!env.ADMIN_TOKEN?.trim()) return error(503, "Admin unavailable");
  if (!(await env.ADMIN_LIMITER.limit({ key })).success) return error(429, "Try again later");
  const token = request.headers.get("X-Admin-Token")?.trim();
  const hash = (s: string) => crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  if (!token || !crypto.subtle.timingSafeEqual(await hash(token), await hash(env.ADMIN_TOKEN.trim()))) {
    return error(403, "Invalid ADMIN_TOKEN");
  }
  if (!env.DATABASE_URL) return error(503, "Storage unavailable");
  if (new URL(request.url).searchParams.get("view") === "analytics") {
    return json(await analytics(env.DATABASE_URL));
  }
  return json(await summarize(env.DATABASE_URL));
}

async function handle(request: Request, env: Settings, ctx: ExecutionContext) {
  const url = new URL(request.url);
  if (url.hostname === "www.elevenworld.dev") {
    url.hostname = "elevenworld.dev";
    url.protocol = "https:";
    return Response.redirect(url.href, 301);
  }
  const path = url.pathname;
  const key = request.headers.get("CF-Connecting-IP") || "local";
  if (path === "/api/events") return events(request, env, key);
  if (request.method !== "GET" && request.method !== "HEAD") return error(405, "GET required");
  switch (path) {
    case "/":
      track(request, env, ctx, false);
      return home(request, url, env);
    case "/health":
      return json({ status: "ok", service: "elevenworld-site", runtime: "cloudflare-workers",
        storage: env.DATABASE_URL ? "neon_postgres" : "unconfigured", monographs });
    case "/admin":
      return new Response(admin, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
    case "/admin/stats":
      return stats(request, env, key);
  }
  const response = await env.ASSETS.fetch(request);
  if (!response.ok) return response;
  const md = path.startsWith("/posts/") && path.endsWith(".md");
  const mirror = md || path === "/llms.txt" || path === "/llms-full.txt";
  if (mirror) track(request, env, ctx, true);
  const mime = md ? "text/markdown" : mirror ? "text/plain"
    : path === "/feed.xml" ? "application/rss+xml" : path === "/sitemap.xml" ? "application/xml" : null;
  if (!mime) return response;
  const result = new Response(response.body, response);
  result.headers.set("Content-Type", mime + "; charset=utf-8");
  return result;
}

export default {
  async fetch(request, env, ctx) {
    try {
      const result = await handle(request, env, ctx);
      return request.method === "HEAD" ? new Response(null, result) : result;
    } catch {
      console.error("Request failed in elevenworld Worker");
      return error(503, "Service temporarily unavailable");
    }
  },
} satisfies ExportedHandler<Settings>;
