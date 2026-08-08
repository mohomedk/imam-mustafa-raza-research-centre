import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const mobileRoot = resolve(scriptDir, "..");
const projectRoot = resolve(mobileRoot, "..");
const source = await readFile(resolve(projectRoot, "app/books-data.ts"), "utf8");
const match = source.match(/export const allNooriBooks\s*=\s*(\[[\s\S]*\])\s+as const;?\s*$/);

if (!match) {
  throw new Error("Unable to read the Noori book catalogue.");
}

const sourceBooks = JSON.parse(match[1]);
const dutchIds = new Set([
  172, 229, 233, 234, 250, 251, 253, 255, 256, 258, 261, 266, 269, 272, 274,
  277, 280, 282, 291, 297, 299, 302, 310, 312, 317, 319, 345, 347, 351, 354,
  357, 360, 362, 363, 371, 374, 376, 380, 386, 390, 393, 395, 401, 416,
]);
const misguidedIds = new Set([108, 109, 110, 111, 112]);
const sourceOnlyIds = new Set([56, 107, 117, 253, 340]);
const docxIds = new Set([116]);

function categoryFor(title, id) {
  const value = title.toLowerCase();
  if (dutchIds.has(id)) return "Dutch Work";
  if (misguidedIds.has(id)) return "Misguided Sects";
  if (/bahaar|bahar[ -]?e[ -]?shariat/.test(value)) return "Bahaar-e-Shariat";
  if (/taaj|tajush|akhtar raza|azhari/.test(value)) return "Taajush Shariah";
  if (/mufti[ -]?e[ -]?azam|mustafa raza/.test(value)) return "Mufti-e-Azam Hind";
  if (/aala hazrat|ala hazrat|ahmad raza|raza khan|fataawa raz/.test(value)) return "Ala Hazrat";
  if (/qur|kanzul|kanz ul|tafsir|tafseer|khazain/.test(value)) return "Qur’an & Tafsir";
  if (/hadith|hadees|bukhari|muslim shareef/.test(value)) return "Hadith";
  if (/hajj|umrah|salaah|salah|namaz|wudu|zakaat|ramadan|fast|nikaah|nikah|talaaq|fiqh|shariat|shari'at|fatwa|fatawa/.test(value)) return "Fiqh & Worship";
  if (/child|children|madressa|madrasa|student|parent/.test(value)) return "Children & Families";
  if (/newsletter|way to madinah|way to madina/.test(value)) return "Newsletters";
  if (/seerah|sirah|rasool|prophet|madinah|madina|naat|milad|meelad|durood|salaam|salam/.test(value)) return "Seerah & Devotion";
  if (/life|sketch|guardian|ghaus|jilani|kabeer|sadrush|awliya|wali|shah turab/.test(value)) return "Akabir-e-Ahl-e-Sunnat";
  return "Aqeedah & Scholarship";
}

const books = sourceBooks.map((book) => {
  const format = sourceOnlyIds.has(book.id) ? "none" : docxIds.has(book.id) ? "docx" : "pdf";
  return {
    id: book.id,
    title: book.title,
    category: categoryFor(book.title, book.id),
    cover: new URL(book.img, "https://noori.org/").toString(),
    page: new URL(book.link, "https://noori.org/").toString(),
    format,
    download: format === "none" ? null : `https://noori.org/packages/resources/processors/resources.php?download&resource-id=${book.id}&resource-no=1`,
  };
});

const naats = [
  { id: "959", title: "Sab Se Aula O Aala Hamara Nabi", subtitle: "Kalam-e-Ala Hazrat", duration: "06:47", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2010/959.mp3" },
  { id: "180455", title: "Un Ki Mahak Ne Dil Ke Ghunchay Khila Diye Hain", subtitle: "Kalam-e-Ala Hazrat", duration: "09:42", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180455.mp3" },
  { id: "180438", title: "Pesh-e-Haq Muzda Shafaat Ka Sunatay Jayen Gay", subtitle: "Kalam-e-Ala Hazrat", duration: "08:41", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180438.mp3" },
  { id: "154684", title: "Mustafa Jaan-e-Rahmat Pe Lakhon Salam", subtitle: "Salam-e-Raza", duration: "05:14", url: "https://data2.dawateislami.net/download/salam/ur/mp3/2024/154684.mp3" },
  { id: "126954", title: "Lam Yaati Nazeeruka Fi Nazarin", subtitle: "Kalam-e-Ala Hazrat", duration: "07:37", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2023/126954.mp3" },
  { id: "129277", title: "Ajab Rang Par Hai Bahaar-e-Madinah", subtitle: "Kalam-e-Ala Hazrat", duration: "06:10", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2023/129277.mp3" },
  { id: "169014", title: "Phir Ke Gali Gali Tabah", subtitle: "Kalam-e-Ala Hazrat", duration: "07:32", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2025/169014.mp3" },
  { id: "180440", title: "Bheeni Suhani Subh Mein Thandak Jigar Ki Hai", subtitle: "Kalam-e-Ala Hazrat", duration: "10:55", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180440.mp3" },
  { id: "111505", title: "Sarwar Kahon Ke Malik-o-Maula Kahon Tujhay", subtitle: "Kalam-e-Ala Hazrat", duration: "07:16", url: "https://data2.dawateislami.net/download/naat/ur/mp3/2022/111505.mp3" },
];

const output = `window.NOORI_CATALOG = ${JSON.stringify({ books, naats })};\n`;
await mkdir(resolve(mobileRoot, "www/assets"), { recursive: true });
await mkdir(resolve(mobileRoot, "www/assets/fonts"), { recursive: true });
await mkdir(resolve(mobileRoot, "www/vendor/pdfjs"), { recursive: true });
await mkdir(resolve(mobileRoot, "www/vendor/mammoth"), { recursive: true });
await writeFile(resolve(mobileRoot, "www/catalog.js"), output, "utf8");
await copyFile(resolve(projectRoot, "public/noori-minimum-resources.png"), resolve(mobileRoot, "www/assets/noori-seal.png"));
await copyFile(resolve(projectRoot, "public/noori-heritage-wheel.png"), resolve(mobileRoot, "www/assets/heritage-wheel.png"));
await copyFile(resolve(projectRoot, "public/noori-taajush-emblem.png"), resolve(mobileRoot, "www/assets/taajush-emblem.png"));
await copyFile(resolve(mobileRoot, "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"), resolve(mobileRoot, "www/assets/fonts/inter.woff2"));
await copyFile(resolve(mobileRoot, "node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2"), resolve(mobileRoot, "www/assets/fonts/cormorant-garamond.woff2"));
await copyFile(resolve(mobileRoot, "node_modules/pdfjs-dist/build/pdf.mjs"), resolve(mobileRoot, "www/vendor/pdfjs/pdf.mjs"));
await copyFile(resolve(mobileRoot, "node_modules/pdfjs-dist/build/pdf.worker.mjs"), resolve(mobileRoot, "www/vendor/pdfjs/pdf.worker.mjs"));
await copyFile(resolve(mobileRoot, "node_modules/mammoth/mammoth.browser.min.js"), resolve(mobileRoot, "www/vendor/mammoth/mammoth.browser.min.js"));

console.log(`Prepared ${books.length} books and ${naats.length} recordings for the Android app.`);
