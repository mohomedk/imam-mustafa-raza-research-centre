import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://preview.noori.org/", {
      headers: { accept: "text/html", host: "preview.noori.org" },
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

test("server-renders the complete Noori experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Noori \| Imam Mustafa Raza Research Centre<\/title>/i);
  assert.match(html, /Sacred knowledge/);
  assert.match(html, /Maslak-e-Ala Hazrat Zinda Baad/);
  assert.match(html, /Huzoor Taajush Shariah/);
  assert.match(html, /The Noori Digital Library/);
  assert.doesNotMatch(html, /dome/i);
  assert.match(html, /Sab Se Awla O Aala Hamara Nabi/);
  assert.match(html, /959\.mp3/);
  assert.match(html, /autoplay/i);
  assert.match(html, /Messages from the heart/);
  assert.match(html, /Small notes/);
  assert.match(html, /Ala Hazrat kalam playlist/i);
  assert.match(html, /Track.*1.*of.*9/s);
  assert.match(html, /358.*titles/s);
  assert.match(html, /preview\.noori\.org\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Building your site/);
});

test("ships responsive, accessible product code without starter artifacts", async () => {
  const [page, css, layout, packageJson, booksData] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/books-data.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /className="skip-link"/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /aria-expanded=\{menuOpen\}/);
  assert.match(page, /IntersectionObserver/);
  assert.match(page, /data-reveal/);
  assert.match(page, /preload="auto"/);
  assert.match(page, /naatAudioRef/);
  assert.match(page, /alaHazratPlaylist/);
  assert.match(page, /visibleBookCount/);
  assert.match(page, /1742457853-94822\.jpg/);
  assert.match(page, /sacredExperiences/);
  assert.match(page, /role="dialog"/);
  assert.match(page, /360cities\.net/);
  assert.match(page, /Taajush Shariah/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media \(max-width:\s*560px\)/);
  assert.match(layout, /summary_large_image/);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(booksData, /export const allNooriBooks/);
  assert.equal((booksData.match(/"id":/g) ?? []).length, 358);
  await access(new URL("../public/og.png", import.meta.url));
});
