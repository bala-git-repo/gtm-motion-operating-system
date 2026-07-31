import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete GTM operating map", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>GTM Motion Operating System<\/title>/i);
  assert.match(html, /From growth motion/);
  assert.match(html, /GTM is a decision system/);
  assert.match(html, /There is no universal funnel/);
  assert.match(html, /The handoff is an operating contract/);
  assert.match(html, /Metrics reveal whether the motion works/);
  assert.match(html, /Evidence <span>11<\/span>/);
  assert.match(html, /http:\/\/localhost:3000\/og\.png/);
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|react-loading-skeleton/i,
  );
});

test("source keeps the eight-stage interaction and removes the preview shell", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.equal((page.match(/number: "0[1-8]"/g) ?? []).length, 8);
  assert.match(page, /IntersectionObserver/);
  assert.match(page, /data-testid="full-map"/);
  assert.match(page, /data-testid="sources-drawer"/);
  assert.match(layout, /export const metadata: Metadata/);
  assert.match(layout, /const socialImage = `\$\{siteUrl\}\$\{basePath\}\/og\.png`/);
  assert.doesNotMatch(page, /_sites-preview|SkeletonPreview/);
  assert.doesNotMatch(layout, /codex-preview|Starter Project/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
