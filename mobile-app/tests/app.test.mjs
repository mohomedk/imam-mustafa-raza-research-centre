import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const [catalogSource, html, script, styles] = await Promise.all([
  readFile(resolve(root, "www/catalog.js"), "utf8"),
  readFile(resolve(root, "www/index.html"), "utf8"),
  readFile(resolve(root, "www/app.js"), "utf8"),
  readFile(resolve(root, "www/styles.css"), "utf8"),
]);
const catalog = JSON.parse(catalogSource.match(/^window\.NOORI_CATALOG = (.*);\s*$/s)?.[1] ?? "null");

test("the complete Noori catalogue is bundled", () => {
  assert.equal(catalog.books.length, 358);
  assert.equal(new Set(catalog.books.map((book) => book.id)).size, 358);
  assert.equal(catalog.books.filter((book) => book.category === "Dutch Work").length, 44);
  assert.deepEqual(
    catalog.books.filter((book) => book.category === "Misguided Sects").map((book) => book.id).sort((a, b) => a - b),
    [108, 109, 110, 111, 112],
  );
  assert.equal(catalog.books.filter((book) => book.format === "pdf").length, 352);
  assert.equal(catalog.books.filter((book) => book.format === "docx").length, 1);
  assert.equal(catalog.books.filter((book) => book.format === "none").length, 5);
  assert.ok(catalog.books.filter((book) => book.download).every((book) => book.download.startsWith("https://noori.org/")));
});

test("the approved nine-track kalaam collection is bundled", () => {
  assert.equal(catalog.naats.length, 9);
  assert.equal(new Set(catalog.naats.map((track) => track.id)).size, 9);
  assert.ok(catalog.naats.every((track) => track.url.startsWith("https://data2.dawateislami.net/")));
  assert.ok(catalog.naats.some((track) => track.id === "959" && track.title === "Sab Se Aula O Aala Hamara Nabi"));
  assert.ok(catalog.naats.some((track) => track.id === "154684" && /Mustafa Jaan-e-Rahmat/.test(track.title)));
});

test("offline reading and listening controls are present", () => {
  assert.match(html, /Download complete library/);
  assert.match(html, /id="pdf-viewer"/);
  assert.match(html, /Save all 9 for offline listening/);
  assert.match(script, /FileTransfer\.downloadFile/);
  assert.match(script, /books\/\$\{book\.id\}\.\$\{book\.format\}/);
  assert.match(script, /naats\/\$\{track\.id\}\.mp3/);
  assert.match(html, /mammoth\.browser\.min\.js/);
});

test("the Android interface is people-free and has no video player", () => {
  assert.doesNotMatch(html, /<(?:iframe|video)\b/i);
  assert.doesNotMatch(script, /youtube|youtu\.be|vimeo/i);
  assert.doesNotMatch(styles, /fonts\.googleapis|fonts\.gstatic/i);
  assert.match(styles, /assets\/fonts\/inter\.woff2/);
});
