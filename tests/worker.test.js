const { after, before, test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { unstable_dev } = require("wrangler");

let worker;
before(async () => {
  worker = await unstable_dev("worker/index.ts", {
    config: "wrangler.jsonc",
    local: true,
    port: 0,
    inspectorPort: 0,
    persist: false,
    envFiles: [],
    vars: { DATABASE_URL: "", ADMIN_TOKEN: "test-only" },
    experimental: { disableExperimentalWarning: true, watch: false },
    logLevel: "error",
  });
});
after(async () => worker?.stop());

test("homepage edition is selected before JavaScript and never cached across readers", async () => {
  for (const [path, lang, cookie, expected] of [
    ["/", "de", "", "en"],
    ["/", "zh-TW, en;q=0.5", "", "zh-CN"],
    ["/", "zh;q=0.2,en-US;q=0.9", "", "en"],
    ["/", "en", "other=1; ew_lang=zh", "zh-CN"],
    ["/?lang=en", "zh", "ew_lang=zh", "en"],
    ["/?lang=zh-CN", "en", "ew_lang=en", "zh-CN"],
  ]) {
    const res = await worker.fetch(path, { headers: { "Accept-Language": lang, Cookie: cookie } });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Content-Language"), expected);
    assert.match(res.headers.get("Cache-Control"), /private/);
    assert.match(res.headers.get("Vary"), /Accept-Language, Cookie/i);
    assert.equal(await res.text(), readFileSync(expected === "en" ? "index.html" : "index.zh.html", "utf8"));
  }
});

test("public mirrors and feeds retain their content and MIME types", async () => {
  for (const [path, type] of [
    ["posts/adr-005.md", "text/markdown"], ["llms.txt", "text/plain"],
    ["feed.xml", "application/rss+xml"], ["sitemap.xml", "application/xml"],
    ["styles/index.css", "text/css"],
  ]) {
    const res = await worker.fetch("/" + path);
    assert.equal(res.status, 200, path);
    assert.ok(res.headers.get("content-type").startsWith(type), path);
    assert.equal(await res.text(), readFileSync(path, "utf8"));
  }
  for (const path of ["/worker/index.ts", "/scripts/build_assets.py", "/data/events.jsonl",
    "/.dev.vars", "/render.yaml", "/posts/missing.md"]) {
    assert.equal((await worker.fetch(path)).status, 404, path);
  }
});

test("admin requires the secret and stats cannot fall back to local storage", async () => {
  assert.equal((await worker.fetch("/admin")).status, 200);
  for (const [token, status] of [["", 403], ["wrong", 403], ["test-only", 503]]) {
    const res = await worker.fetch("/admin/stats", { headers: { "X-Admin-Token": token } });
    assert.equal(res.status, status);
    assert.equal(res.headers.get("Cache-Control"), "no-store");
  }
});

test("health and the reader UI work even without a database", async () => {
  const data = await (await worker.fetch("/health")).json();
  assert.equal(data.runtime, "cloudflare-workers");
  assert.equal(data.storage, "unconfigured");
  assert.equal(data.monographs, (readFileSync("sitemap.xml", "utf8").match(/\.md<\/loc>/g) || []).length);
  const head = await worker.fetch("/", { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
});

test("events reject invalid or oversized payloads and only acknowledge durable writes", async () => {
  const send = body => worker.fetch("/api/events", {
    method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "application/json" },
  });
  assert.equal((await worker.fetch("/api/events")).status, 405);
  assert.equal((await send({ event_type: "x" })).status, 422);
  assert.equal((await send({ event_type: "page_view", meta: [] })).status, 422);
  assert.equal((await send({ event_type: "page_view", meta: { value: "x".repeat(16384) } })).status, 413);
  assert.equal((await send({ event_type: "page_view", path: "#/", lang: "en" })).status, 503);
});

test("analytics assets load, but dashboard queries stay protected and demo data is absent", async () => {
  for (const path of ["/admin", "/scripts/admin.js", "/scripts/analytics.js", "/styles/admin.css"]) {
    const response = await worker.fetch(path);
    assert.equal(response.status, 200, path);
  }
  for (const path of ["/admin/preview-data", "/scripts/admin-preview.mjs"]) {
    assert.equal((await worker.fetch(path)).status, 404);
  }
  for (const [token, status] of [["", 403], ["wrong", 403], ["test-only", 503]]) {
    const res = await worker.fetch("/admin/stats?view=analytics", { headers: { "X-Admin-Token": token } });
    assert.equal(res.status, status);
    assert.equal(res.headers.get("Cache-Control"), "no-store");
  }
});
