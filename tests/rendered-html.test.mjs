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
  assert.match(html, /Tu Zinda Hai, Wallah/);
  assert.match(html, /Maslak-e-Ala Hazrat Zinda Baad/);
  assert.match(html, /Taajush Shariah Forever/);
  assert.match(html, /Huzoor Taajush Shariah/);
  assert.match(html, /Open Taajush Shariah’s story &amp; kalam/);
  assert.match(html, /The Noori Digital Library/);
  assert.doesNotMatch(html, /dome/i);
  assert.match(html, /Sab Se Awla O Aala Hamara Nabi/);
  assert.match(html, /2010\/959\.mp3/);
  assert.match(html, /autoplay/i);
  assert.match(html, /Messages from the heart/);
  assert.match(html, /Small notes/);
  assert.match(html, /Foundation · Service · Identity/);
  assert.match(html, /Why Noori exists/);
  assert.match(html, /Rooted in scholarship/);
  assert.match(html, /Service with sincerity/);
  assert.match(html, /Devoted, peaceful, clear/);
  assert.match(html, /Ala Hazrat kalam playlist/i);
  assert.match(html, /Track.*1.*of.*9/s);
  assert.match(html, /44.*Dutch publications/s);
  assert.match(html, /42.*Newsletter issues/s);
  assert.match(html, /5.*original resources/s);
  assert.match(html, /Publications department/);
  assert.match(html, /Noori Mehfil/);
  assert.match(html, /Propagational lecture tours/);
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
  assert.match(page, /154684\.mp3/);
  assert.match(page, /2010\/959\.mp3/);
  assert.match(page, /180455\.mp3/);
  assert.match(page, /180438\.mp3/);
  assert.match(page, /180440\.mp3/);
  assert.match(page, /Hamari Hai Dua, Shah-e-Ghaus-ul-Wara/);
  assert.match(page, /Shah Turab-ul-Haq Piya/);
  assert.doesNotMatch(page, /70681/);
  assert.doesNotMatch(page, /<iframe/);
  assert.doesNotMatch(page, /Recording source ↗|Image source ↗/);
  assert.doesNotMatch(page, /px-0G6eN4ew/);
  assert.doesNotMatch(page, /70441|9533|9536|174300|2002\/620|2021\/89468|2013\/9839/);
  assert.match(page, /Tomb_of_Abdul_Qadir_Jilani/);
  assert.match(page, /Dargah_of_Alahazrat/);
  assert.doesNotMatch(page, /1742457547-11539/);
  assert.match(page, /const taajushShariah: LineageFigure/);
  assert.match(page, /function TaajushCrownArtwork/);
  assert.match(page, /\/noori-taajush-emblem\.png/);
  assert.match(page, /\/noori-heritage-wheel\.png/);
  assert.match(page, /\/noori-minimum-resources\.png/);
  assert.match(page, /openTaajushStory/);
  assert.match(page, /nobleChain\.map[\s\S]*?<button[\s\S]*?aria-haspopup="dialog"/);
  assert.match(page, /Video has been removed/);
  assert.match(page, /added tazmeen by Owais Raza Qadri/);
  assert.match(page, /key=\{book\.sourceId\}/);
  assert.doesNotMatch(page, /key=\{book\.title\}/);
  assert.match(page, /role="group"/);
  assert.match(page, /aria-pressed=/);
  assert.match(page, /tabIndex=\{-1\}/);
  assert.match(page, /setAttribute\("inert"/);
  assert.match(page, /trigger\?\.isConnected/);
  assert.match(page, /message-controls button\[aria-current='true'\]/);
  assert.match(page, /menuToggleRef/);
  assert.match(page, /event\.key === "Escape"/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media \(max-width:\s*560px\)/);
  assert.match(css, /\.hero\s*\{[\s\S]*?min-height:\s*clamp\(860px,\s*100vh,\s*960px\)/);
  assert.match(css, /\.hero\s*\{[\s\S]*?1742457547-11539/);
  assert.match(css, /\.sacred-modal-visual\s*\{[\s\S]*?max-height:\s*94vh[\s\S]*?overflow-y:\s*auto/);
  assert.match(css, /@media \(max-width:\s*820px\)[\s\S]*?\.sacred-modal-visual\s*\{[\s\S]*?max-height:\s*none[\s\S]*?overflow:\s*visible/);
  assert.match(layout, /summary_large_image/);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(booksData, /export const allNooriBooks/);
  assert.equal((booksData.match(/"id":/g) ?? []).length, 358);
  await access(new URL("../public/og.png", import.meta.url));
  await access(new URL("../public/noori-heritage-wheel.png", import.meta.url));
  await access(new URL("../public/noori-minimum-resources.png", import.meta.url));
  await access(new URL("../public/noori-taajush-emblem.png", import.meta.url));
  await access(new URL("../public/ghaus-interior-zarih.jpg", import.meta.url));
  await access(new URL("../public/ghaus-interior-sanctuary.jpg", import.meta.url));
  await access(new URL("../public/ghaus-interior-threshold.jpg", import.meta.url));
});
