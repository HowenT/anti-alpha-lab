import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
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

test("server-renders the Anti-Alpha Lab research contract", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Anti-Alpha Lab/i);
  assert.match(html, /worst traders/i);
  assert.match(html, /PAPER ONLY/i);
  assert.match(html, /Version 0\.1 is a watchlist, not proof of alpha/i);
  assert.match(html, /Not financial advice/i);
  assert.doesNotMatch(html, /react-loading-skeleton/i);
});

test("does not publish raw wallet addresses in rendered HTML", async () => {
  const response = await render();
  const html = await response.text();
  assert.doesNotMatch(html, /0x[a-f0-9]{40}/i);
});
