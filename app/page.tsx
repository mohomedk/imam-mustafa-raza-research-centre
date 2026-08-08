"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { allNooriBooks } from "./books-data";

type Book = {
  sourceId: number;
  title: string;
  category: string;
  language: string;
  description: string;
  cover: string;
  href: string;
};

type PlaylistTrack = {
  title: string;
  urdu: string;
  duration: string;
  audio: string;
  source: string;
};

type LineageFigure = {
  name: string;
  honour: string;
  monogram: string;
  context: string;
  story: string;
  legacy: string;
  biographySource: string;
  audioTitle: string;
  audio: string | null;
  videoEmbed: string | null;
  audioSource: string;
  audioNote?: string;
  gallery?: Array<{
    image: string;
    alt: string;
    caption: string;
    source: string;
  }>;
};

const books: Book[] = [
  {
    sourceId: 388,
    title: "22 Reflections from Fataawa Razviyyah",
    category: "Aqeedah & Scholarship",
    language: "English",
    description: "Honouring Sayyiduna Abu Bakr, the first Khalifa.",
    cover: "https://noori.org/images/resources/1673718937-70397.jpg",
    href: "https://noori.org/books/view/388/22-reflections-from-fataawa-razviyyah-honouring-abu-bakr-the-first-khalifa",
  },
  {
    sourceId: 220,
    title: "Sayyidi Ala Hazrat — The Qaadiri Gem",
    category: "Ala Hazrat",
    language: "English",
    description: "A luminous introduction to the life and legacy of Ala Hazrat.",
    cover: "https://noori.org/images/resources/1715818770-42125.jpg",
    href: "https://noori.org/books/view/220/sayyidi-aala-hazrat-the-qaadiri-gem-vol-1",
  },
  {
    sourceId: 403,
    title: "An Umrah Manual for the Hanafis",
    category: "Fiqh & Worship",
    language: "English",
    description: "Clear Hanafi guidance for the blessed journey of Umrah.",
    cover: "https://noori.org/images/resources/1702236449-21178.jpg",
    href: "https://noori.org/books/view/403/an-umrah-manual-for-the-hanafis",
  },
  {
    sourceId: 41,
    title: "Ahkaam-e-Shariat — Volume 01",
    category: "Fataawa",
    language: "English",
    description: "Questions and answers on essential matters of the Shari‘ah.",
    cover: "https://noori.org/images/resources/46-1379512567.jpg",
    href: "https://noori.org/books/view/41/ahkaam-e-shariat-volume-01",
  },
  {
    sourceId: 415,
    title: "25 Important Lessons for Sunni Children",
    category: "Children & Families",
    language: "English",
    description: "Foundational lessons presented for young Sunni learners.",
    cover: "https://noori.org/images/resources/1755670219-27393.jpg",
    href: "https://noori.org/books/view/415/25-important-lessons-for-sunni-children",
  },
  {
    sourceId: 194,
    title: "Kanzul Imaan with Khazain-ul-Irfan — First Para",
    category: "Qur’an & Tafsir",
    language: "English",
    description: "The treasured translation of Ala Hazrat with explanatory notes.",
    cover: "https://noori.org/images/resources/1541396810-26645.jpg",
    href: "https://noori.org/books/view/194/kanzul-imaan-khazain-ul-irfan-first-para",
  },
  {
    sourceId: 391,
    title: "50 Rays of Luminosity from Sayyidi Taajush Shariah’s Poetry",
    category: "Taajush Shariah",
    language: "English",
    description: "Reflections upon selected couplets from Safina-e-Bakhshish.",
    cover: "https://noori.org/images/resources/1678204473-77187.jpg",
    href: "https://noori.org/books/view/391/50-rays-of-luminosity-from-sayyidi-taajush-shariahs-poetry",
  },
  {
    sourceId: 48,
    title: "Huzoor Mufti-e-Azam Hind",
    category: "Mufti-e-Azam Hind",
    language: "English",
    description: "The life of Ghaus-ul-Waqt Imam Mustafa Raza Khan رضي الله عنه.",
    cover: "https://noori.org/images/resources/54-1379513748.jpg",
    href: "https://noori.org/resources/view/48/huzoor-mufti-e-azam-hind",
  },
  {
    sourceId: 264,
    title: "A Brief Life Sketch of Huzoor Sadrush Shariah",
    category: "Akabir-e-Ahl-e-Sunnat",
    language: "English",
    description: "Introducing Allama Mufti Amjad Ali Azmi, author of Bahaar-e-Shariat.",
    cover: "https://noori.org/images/resources/1593008040-94201.jpg",
    href: "https://noori.org/books/view/264/a-brief-life-sketch-of-huzoor-sayyidi-sadrush-shariah",
  },
];

const categories = [
  "All",
  "Bahaar-e-Shariat",
  "Ala Hazrat",
  "Taajush Shariah",
  "Mufti-e-Azam Hind",
  "Aqeedah & Scholarship",
  "Fiqh & Worship",
  "Qur’an & Tafsir",
  "Seerah & Devotion",
  "Hadith",
  "Children & Families",
  "Dutch Work",
  "Misguided Sects",
  "Newsletters",
  "Akabir-e-Ahl-e-Sunnat",
];

const messages = [
  {
    image: "https://noori.org/images/elements/slider/1742457853-94822.jpg",
    alt: "Our Guiding Lights — Huzoor Taajush Shariah and Huzoor Muhaddith-e-Kabeer",
    label: "Our guiding lights",
  },
  {
    image: "https://noori.org/images/elements/slider/1742457856-33398.jpg",
    alt: "Maslak-e-Ala Hazrat Zinda Baad",
    label: "Our enduring identity",
  },
  {
    image: "https://noori.org/images/elements/slider/1742457859-95663.jpg",
    alt: "Love for Rasoolullah is the soul of Imaan",
    label: "The soul of Imaan",
  },
];

const alaHazratPlaylist: PlaylistTrack[] = [
  {
    title: "Sab Se Awla O Aala Hamara Nabi ﷺ",
    urdu: "سب سے اولیٰ و اعلیٰ ہمارا نبی ﷺ",
    duration: "06:47",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2010/959.mp3",
    source: "https://www.dawateislami.net/medialibrary/959",
  },
  {
    title: "Un Ki Mehak Ne Dil Ke Ghunche Khila Diye Hain",
    urdu: "ان کی مہک نے دل کے غنچے کھلا دیے ہیں",
    duration: "09:42",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180455.mp3",
    source: "https://www.dawateislami.net/medialibrary/180455",
  },
  {
    title: "Pesh-e-Haq Muzda Shafa‘at Ka Sunate Jayenge",
    urdu: "پیشِ حق مژدہ شفاعت کا سناتے جائیں گے",
    duration: "08:41",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180438.mp3",
    source: "https://www.dawateislami.net/medialibrary/180438",
  },
  {
    title: "Mustafa Jaan-e-Rehmat Pe Laakhon Salaam",
    urdu: "مصطفیٰ جانِ رحمت پہ لاکھوں سلام",
    duration: "05:14",
    audio: "https://data2.dawateislami.net/download/salam/ur/mp3/2024/154684.mp3?fn=Mustafa%20Jaan%20e%20Rahmat%20Pe%20Lakhon%20Salam",
    source: "https://www.dawateislami.net/medialibrary/154684",
  },
  {
    title: "Lam Yaati Nazeeruka Fi Nazarin",
    urdu: "لم یأت نظیرک فی نظر",
    duration: "07:37",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2023/126954.mp3",
    source: "https://www.dawateislami.net/medialibrary/126954",
  },
  {
    title: "Ajab Rang Par Hai Bahaar-e-Madinah",
    urdu: "عجب رنگ پر ہے بہارِ مدینہ",
    duration: "06:10",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2023/129277.mp3",
    source: "https://www.dawateislami.net/medialibrary/129277",
  },
  {
    title: "Phir Ke Gali Gali Tabah",
    urdu: "پھر کے گلی گلی تباہ",
    duration: "07:32",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2025/169014.mp3",
    source: "https://www.dawateislami.net/medialibrary/169014",
  },
  {
    title: "Bheeni Suhani Subh Mein Thandak Jigar Ki Hai",
    urdu: "بھینی سہانی صبح میں ٹھنڈک جگر کی ہے",
    duration: "10:55",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180440.mp3",
    source: "https://www.dawateislami.net/medialibrary/180440",
  },
  {
    title: "Sarwar Kahun Ke Malik-o-Maula Kahun Tujhe",
    urdu: "سرور کہوں کہ مالک و مولا کہوں تجھے",
    duration: "07:16",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2022/111505.mp3",
    source: "https://www.dawateislami.net/medialibrary/111505",
  },
];

const dutchWorkResourceIds = new Set([
  172, 229, 233, 234, 250, 251, 253, 255, 256, 258, 261, 266, 269, 272, 274,
  277, 280, 282, 291, 297, 299, 302, 310, 312, 317, 319, 345, 347, 351, 354,
  357, 360, 362, 363, 371, 374, 376, 380, 386, 390, 393, 395, 401, 416,
]);

const misguidedSectResourceIds = new Set([108, 109, 110, 111, 112]);

const originalResourceDescriptions = new Map<number, string>([
  [108, "A note of caution on sectarian deviation and the true way of salvation."],
  [109, "The beliefs and methods of the Ghair Muqallideen examined from Noori’s Sunni perspective."],
  [110, "Qadiani beliefs examined and answered from Noori’s Sunni perspective."],
  [111, "Raafdi-Shia beliefs and practices examined from Noori’s Sunni perspective."],
  [112, "Wahabi and Deobandi beliefs examined and answered from Noori’s Sunni perspective."],
  [172, "The Centre’s Durood Shareef collection translated into Dutch."],
  [416, "Forty fragrant Hadith lessons presented for Dutch-speaking readers."],
]);

function inferBookCategory(title: string, sourceId: number) {
  const value = title.toLowerCase();
  if (dutchWorkResourceIds.has(sourceId)) return "Dutch Work";
  if (misguidedSectResourceIds.has(sourceId)) return "Misguided Sects";
  if (/bahaar|bahar[ -]?e[ -]?shariat/.test(value)) return "Bahaar-e-Shariat";
  if (/taaj|tajush|akhtar raza|azhari/.test(value)) return "Taajush Shariah";
  if (/mufti[ -]?e[ -]?azam|mustafa raza/.test(value)) return "Mufti-e-Azam Hind";
  if (/aala hazrat|ala hazrat|ahmad raza|raza khan|fataawa raz/.test(value)) return "Ala Hazrat";
  if (/qur|kanzul|kanz ul|tafsir|tafseer|khazain/.test(value)) return "Qur’an & Tafsir";
  if (/hadith|hadees|bukhari|muslim shareef/.test(value)) return "Hadith";
  if (/hajj|umrah|salaah|salah|namaz|wudu|zakaat|ramadan|fast|nikaah|nikah|talaaq|fiqh|shariat|shari'at|fatwa|fatawa/.test(value)) return "Fiqh & Worship";
  if (/child|children|madressa|madrasa|student|parent/.test(value)) return "Children & Families";
  if (/dutch|nederland|weg naar madinah|weg naar madina|de weg|veertig rozen/.test(value)) return "Dutch Work";
  if (/newsletter|way to madinah|way to madina/.test(value)) return "Newsletters";
  if (/seerah|sirah|rasool|prophet|madinah|madina|naat|milad|meelad|durood|salaam|salam/.test(value)) return "Seerah & Devotion";
  if (/life|sketch|guardian|ghaus|jilani|kabeer|sadrush|awliya|wali|shah turab/.test(value)) return "Akabir-e-Ahl-e-Sunnat";
  return "Aqeedah & Scholarship";
}

const curatedBooksByPath = new Map(
  books.map((book) => [new URL(book.href).pathname, book]),
);

const completeBooks: Book[] = allNooriBooks.map((book) => {
  const href = new URL(book.link, "https://noori.org/").toString();
  const curated = curatedBooksByPath.get(new URL(href).pathname);
  if (curated) return { ...curated, sourceId: book.id };

  return {
    sourceId: book.id,
    title: book.title,
    category: inferBookCategory(book.title, book.id),
    language: dutchWorkResourceIds.has(book.id) ? "Dutch" : "English / Urdu",
    description: originalResourceDescriptions.get(book.id) ?? "A free publication from the complete Noori digital archive.",
    cover: new URL(book.img, "https://noori.org/").toString(),
    href,
  };
});

const dutchWorkBooks = completeBooks.filter((book) => dutchWorkResourceIds.has(book.sourceId));
const misguidedSectBooks = [108, 109, 110, 111, 112]
  .map((sourceId) => completeBooks.find((book) => book.sourceId === sourceId))
  .filter((book): book is Book => Boolean(book));
const dutchWorkHighlights = [416, 172, 401]
  .map((sourceId) => dutchWorkBooks.find((book) => book.sourceId === sourceId))
  .filter((book): book is Book => Boolean(book));

const sacredPlaces = [
  {
    index: "01",
    place: "Madinah al-Munawwarah",
    title: "The city of the Beloved ﷺ",
    text: "Our centre is rooted in love, honour and reverence for the Final Messenger of Allah, Sayyiduna Muhammad Mustafa ﷺ.",
    image: "https://noori.org/images/elements/slider/1742457552-99065.jpg",
    position: "18% center",
  },
  {
    index: "02",
    place: "Baghdad Sharif",
    title: "The path of Ghaus-e-Azam",
    text: "We cherish the spiritual inheritance of Shaykh Abd al-Qadir al-Jilani رحمه الله and the noble Qadiri tradition.",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Tomb_of_Abdul_Qadir_Jilani%2C_Baghdad.jpg",
    position: "center",
  },
  {
    index: "03",
    place: "Bareilly Sharif",
    title: "The legacy of Ala Hazrat",
    text: "We preserve and share the scholarship of Imam Ahmad Raza Khan رحمه الله and the Maslak-e-Ala Hazrat.",
    image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Dargah_of_Alahazrat.jpg",
    position: "center",
  },
];

const sacredExperiences = [
  {
    place: "Madinah al-Munawwarah",
    heading: "In the presence of the Beloved ﷺ",
    description: "A reverent visual journey through the Rawdah al-Sharifah and the historic interior of Masjid an-Nabawi.",
    notice: "The Sacred Chamber itself is enclosed and is not open for interior photography. These are authentic views of the Rawdah and Masjid an-Nabawi—not false claims of showing inside the blessed chamber.",
    audioTitle: "Mustafa Jaan-e-Rehmat Pe Laakhon Salaam",
    audio: "https://data2.dawateislami.net/download/salam/ur/mp3/2024/154684.mp3?fn=Mustafa%20Jaan%20e%20Rahmat%20Pe%20Lakhon%20Salam",
    videoEmbed: null,
    audioSource: "https://www.dawateislami.net/medialibrary/154684",
    tour: "https://madainproject.com/riyad_ul_jannah_%28masjid_al_nabawi%29",
    tourLabel: "Explore the Rawdah guide",
    gallery: [
      {
        image: "https://www.aljazeeramubasher.net/wp-content/uploads/2022/04/%D8%A7%D9%84%D8%B1%D9%88%D8%B6%D8%A9.png?quality=80&resize=1200%2C800",
        alt: "The empty Rawdah al-Sharifah with green carpet, decorated columns and hanging lamps",
        caption: "The blessed Rawdah al-Sharifah",
        source: "https://www.aljazeeramubasher.net/news/miscellaneous/2022/4/28/%D8%A7%D9%84%D8%B3%D8%B9%D9%88%D8%AF%D9%8A%D8%A9-%D8%AA%D8%B9%D9%84%D9%82-%D8%B2%D9%8A%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%B1%D9%88%D8%B6%D8%A9-%D8%A7%D9%84%D8%B4%D8%B1%D9%8A%D9%81%D8%A9",
      },
      {
        image: "https://www.arabnews.pk/sites/default/files/styles/n_670_395/public/2020/05/29/2125606-2142691360.jpg?itok=iAnu6LXx",
        alt: "An empty green-carpeted historic corridor inside Masjid an-Nabawi",
        caption: "The historic prayer hall of Masjid an-Nabawi",
        source: "https://www.arabnews.pk/node/1681896/saudi-arabia",
      },
      {
        image: "https://cdn.jugantor.com/assets/news_photos/2020/05/30/image-310786-1590821049.jpg",
        alt: "A serene empty interior passage in Masjid an-Nabawi",
        caption: "A passage of tranquillity and light",
        source: "https://www.jugantor.com/international/310786",
      },
    ],
  },
  {
    place: "Baghdad Sharif",
    heading: "At the threshold of Ghaus-e-Azam",
    description: "A glimpse of the Qadiriyyah sanctuary and the luminous artistry surrounding the resting place of Shaykh Abd al-Qadir al-Jilani رحمه الله.",
    notice: "The gallery is limited to architecture and the sacred interior; no portraits or photographs of people are included.",
    audioTitle: "Hamari Hai Dua, Shah-e-Ghaus-ul-Wara",
    audio: null,
    videoEmbed: "https://www.youtube-nocookie.com/embed/li8ZPZZ86kA?autoplay=1&rel=0&playsinline=1",
    audioSource: "https://www.youtube.com/watch?v=li8ZPZZ86kA",
    tour: "https://www.360cities.net/en/image/7-125",
    tourLabel: "Open the 360° shrine tour",
    gallery: [
      {
        image: "https://archives.saltresearch.org/bitstream/123456789/90132/31/TASUH0561020.jpg",
        alt: "The empty historic colonnaded prayer hall within the shrine complex of Shaykh Abd al-Qadir al-Jilani",
        caption: "The historic interior colonnade of the Qadiriyyah sanctuary",
        source: "https://archives.saltresearch.org/handle/123456789/90132",
      },
      {
        image: "https://archives.saltresearch.org/bitstream/123456789/90132/13/TASUH0561011.jpg",
        alt: "The empty historic mihrab and calligraphic interior within the shrine complex of Shaykh Abd al-Qadir al-Jilani",
        caption: "The historic mihrab, minbar and sacred calligraphy",
        source: "https://archives.saltresearch.org/handle/123456789/90132",
      },
      {
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Tomb_of_Abdul_Qadir_Jilani%2C_Baghdad.jpg",
        alt: "The blue-tiled sanctuary of Shaykh Abd al-Qadir al-Jilani in Baghdad",
        caption: "The Qadiriyyah sanctuary in Baghdad Sharif",
        source: "https://commons.wikimedia.org/wiki/Category:Mausoleum_of_Abdul-Qadir_Gilani",
      },
    ],
  },
  {
    place: "Bareilly Sharif",
    heading: "In the city of Ala Hazrat",
    description: "A respectful view of the resting place and spiritual home of Imam Ahmad Raza Khan رحمه الله in Bareilly Sharif.",
    notice: "Every selected image is focused on the sanctuary and its architecture, with no photographs of people displayed.",
    audioTitle: "Bheeni Suhani Subh Mein Thandak Jigar Ki Hai · Kalam-e-Ala Hazrat",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2026/180440.mp3",
    videoEmbed: null,
    audioSource: "https://www.dawateislami.net/medialibrary/180440",
    tour: "https://www.tripadvisor.co.za/Attraction_Review-g1162490-d8630896-Reviews-Dargah_E_Aalahazrat_Bareilly_Sharif-Bareilly_Bareilly_District_Uttar_Pradesh.html",
    tourLabel: "View the Bareilly Sharif gallery",
    gallery: [
      {
        image: "https://cms.patrika.com/wp-content/uploads/2019/08/11/fb_img_1565504281303_4958554-m.jpg",
        alt: "The flower-covered resting place of Ala Hazrat in Bareilly Sharif",
        caption: "The resting place of Ala Hazrat رحمه الله",
        source: "https://www.patrika.com/bareilly-news/dus-ka-dum-10-interesting-facts-related-to-dargah-ala-hazrat-4958554",
      },
      {
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Dargah_of_Alahazrat.jpg",
        alt: "The illuminated sanctuary of Ala Hazrat in Bareilly Sharif",
        caption: "The sanctuary illuminated at night",
        source: "https://commons.wikimedia.org/wiki/File:Dargah_of_Alahazrat.jpg",
      },
    ],
  },
];

const services = [
  {
    number: "01",
    title: "Publications department",
    text: "Researching, translating and freely publishing authentic Sunni scholarship for readers around the world.",
  },
  {
    number: "02",
    title: "Welfare department",
    text: "Serving families and communities with dignity, compassion and sincere concern for the needs of the Ummah.",
  },
  {
    number: "03",
    title: "Judicial department",
    text: "Providing access to qualified Sunni Hanafi guidance on Islamic law, religious practice and community matters.",
  },
  {
    number: "04",
    title: "Da‘wah outreach to non-Muslims",
    text: "Presenting the teachings and beauty of Islam with wisdom, clarity, good character and respect—preserving the original Centre service known as ‘Dawah amongst unbelievers.’",
  },
  {
    number: "05",
    title: "Prisons",
    text: "Offering spiritual support, Islamic learning and compassionate outreach to people in correctional facilities.",
  },
  {
    number: "06",
    title: "Other educational efforts",
    text: "Extending Deeni education through lessons, study programmes, community teaching and accessible learning resources.",
  },
  {
    number: "07",
    title: "Our pilot project",
    text: "Developing focused community initiatives that can be tested, strengthened and expanded where they serve the Ummah best.",
  },
  {
    number: "08",
    title: "Website",
    text: "Maintaining a free digital home for books, fatawa, newsletters, poetry, guidance and the Centre’s growing archive.",
  },
  {
    number: "09",
    title: "Noori Mehfil",
    text: "Gathering hearts through Qur’an, zikr, naat, sacred learning and remembrance within the Sunni Razvi tradition.",
  },
  {
    number: "10",
    title: "Propagational lecture tours",
    text: "Taking qualified teaching and the message of Ahl-e-Sunnat to communities through organised lectures and outreach visits.",
  },
];

const taajushShariah: LineageFigure = {
  name: "Huzoor Taajush Shariah",
  honour: "Allama Mufti Muhammad Akhtar Raza Khan Qaadiri Azhari رحمه الله",
  monogram: "تاج",
  context: "Rahbar-e-Tariqat · Murshid-e-Kareem · The central guide in Noori’s story",
  story: "Born into the noble Razvi household, Taajush Shariah was the great-grandson of Ala Hazrat and the maternal grandson, student, mureed and spiritual successor of Mufti-e-Azam Hind Imam Mustafa Raza Khan Noori. After graduating with distinction from al-Azhar, he carried that Noori-Razvi trust through decades of fatawa, teaching, spiritual guidance and the establishment of Jami‘at al-Raza.",
  legacy: "Noori’s founder is his mureed and received both khilafat and wikaalat from him; his duas, scholarship and spiritual guidance therefore stand at the heart of the Centre—not at its margins.",
  biographySource: "https://muftiakhtarrazakhan.com/introduction/",
  audioTitle: "Sambhal Ja Aye Dil-e-Muztar, Madina Aane Wala Hai",
  audio: null,
  videoEmbed: "https://www.youtube-nocookie.com/embed/FJPzv4hijoo?autoplay=1&rel=0&playsinline=1",
  audioSource: "https://muftiakhtarrazakhan.com/sanbhal-ja-aye-dil-e-muztar/",
  audioNote: "Written and recited by Taajush Shariah himself under his poetic name, Akhtar.",
  gallery: [
    {
      image: "https://pbs.twimg.com/media/EdXaZZYVAAE-_kq.jpg",
      alt: "The flower-covered resting place of Huzoor Taajush Shariah within its decorated enclosure",
      caption: "The rose-covered resting place within the sacred enclosure",
      source: "https://x.com/SHAIKAZHERRAZVI/status/1285173401493975040",
    },
    {
      image: "https://pbs.twimg.com/media/D-y150CUwAAWE-9.jpg",
      alt: "A people-free view of the decorated interior of the shrine of Huzoor Taajush Shariah",
      caption: "The illuminated interior prepared with flowers and sacred colour",
      source: "https://x.com/razarazachannel/status/1147492042282422272",
    },
    {
      image: "https://i0.wp.com/www.allrightsmagazine.com/wp-content/uploads/2021/06/0d0d7332-bb79-4862-9f8a-dc86cd2fca48.jpg?resize=640%2C800&ssl=1",
      alt: "The glass and metal enclosure inside Dargah Taajush Shariah without people",
      caption: "A tranquil view of the completed inner sanctuary",
      source: "https://www.allrightsmagazine.com/urs-e-tajushshariya-appeal-to-imams-across-india-from-dargah-aala-hazrat-to-announce-urs-in-homes-neighborhoods-and-shops-salman-mian/",
    },
  ],
};

function TaajushCrownArtwork({ className }: { className: string }) {
  return (
    <img className={className} src="/noori-taajush-emblem.png" alt="" aria-hidden="true" />
  );
}

const nobleChain: LineageFigure[] = [
  {
    name: "Huzoor Ghaus-e-Azam",
    honour: "Shaykh Abd al-Qadir al-Jilani رحمه الله",
    monogram: "غوث",
    context: "Baghdad Sharif · Fountainhead of the Qadiri path",
    story: "Shaykh Abd al-Qadir al-Jilani travelled to Baghdad as a young seeker, mastered the sacred sciences and received spiritual training and authorisation from the great teachers of his age. Remembered as Ghaus-e-Azam and Muhy al-Din, his public teaching joined exact fidelity to the Shari‘ah with purification of the heart, service to creation and fearless moral reform.",
    legacy: "His Qadiri inheritance is the spiritual fountain from which Noori’s Razvi-Noori chain continues to drink.",
    biographySource: "https://www.dawateislami.net/events/en/abdul-qadir-jilani",
    audioTitle: "Hamari Hai Dua, Shah-e-Ghaus-ul-Wara",
    audio: null,
    videoEmbed: "https://www.youtube-nocookie.com/embed/li8ZPZZ86kA?autoplay=1&rel=0&playsinline=1",
    audioSource: "https://www.youtube.com/watch?v=li8ZPZZ86kA",
  },
  {
    name: "Sultan-ul-Hind Khwaja Ghareeb Nawaz",
    honour: "Khwaja Mu‘in al-Din Hasan Chishti رحمه الله",
    monogram: "معین",
    context: "Ajmer Sharif · Mercy, hospitality and service",
    story: "After study in Samarqand and Bukhara, Khwaja Mu‘in al-Din Chishti entered the Chishti path under Khwaja ‘Uthman Harwani and eventually made Ajmer his home. His humility, teaching, care for the poor and open kitchen won hearts across India, earning him the beloved name Ghareeb Nawaz—the benefactor of the poor.",
    legacy: "Ajmer Sharif remains a living symbol of mercy: feed the hungry, welcome the stranger and bring hearts nearer to Allah.",
    biographySource: "https://www.dawateislami.net/events/en/khwaja-gharib-nawaz",
    audioTitle: "Ya Khwaja, Jholi Bhar Do",
    audio: "https://data2.dawateislami.net/download/short-clips/ur/mp3/2023/124405.mp3",
    videoEmbed: null,
    audioSource: "https://www.dawateislami.net/medialibrary/124405",
  },
  {
    name: "Hazrat Sayyid Aal-e-Rasool Marahrawi",
    honour: "Khatam al-Akabir رحمه الله",
    monogram: "آل",
    context: "Marehra Sharif · The Barakati bridge to the Razvi tradition",
    story: "Sayyid Shah Aal-e-Rasool of Marehra Sharif was a master of the outward and inward sciences and a guide in the Qadiri-Barakati chain. When the young Imam Ahmad Raza came to Marehra, he accepted his bay‘ah and granted him khilafat and ijazat, becoming the vital spiritual bridge through which the noble Barakati inheritance entered the Razvi tradition.",
    legacy: "Through Marehra, scholarship, love and spiritual permission flowed into the chain that Noori honours today.",
    biographySource: "https://alahazrat.net/personalities/hazrat-shah-aale-rasool-marehrwi/",
    audioTitle: "Noor-e-Ahmad Ki Ziya Hai · Murshid-e-Marehra",
    audio: null,
    videoEmbed: "https://www.youtube-nocookie.com/embed/Utf8Liq0UH4?autoplay=1&rel=0&playsinline=1",
    audioSource: "https://www.youtube.com/watch?v=Utf8Liq0UH4",
  },
  {
    name: "Ala Hazrat Imam Ahmad Raza Khan",
    honour: "Mujaddid-e-Deen-o-Millat رحمه الله",
    monogram: "رضا",
    context: "Bareilly Sharif · Scholarship illuminated by prophetic love",
    story: "Imam Ahmad Raza Khan was a towering Hanafi jurist, theologian, translator and poet whose scholarship was inseparable from profound love and adab for the Messenger of Allah ﷺ. His vast legacy includes Fatawa Razawiyyah, the Kanz al-Iman translation of the Qur’an and Hada’iq-e-Bakhshish, alongside hundreds of works across the Islamic sciences.",
    legacy: "Maslak-e-Ala Hazrat names a way of holding sound Sunni belief, sacred law and ardent love for the Beloved Prophet ﷺ together.",
    biographySource: "https://www.dawateislami.net/events/en/imam-ahmed-raza-khan",
    audioTitle: "Sab Se Aula O Aala Hamara Nabi ﷺ",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2010/959.mp3",
    videoEmbed: null,
    audioSource: "https://www.dawateislami.net/medialibrary/959",
  },
  {
    name: "Hujjat-ul-Islam Huzoor Hamid Raza Khan",
    honour: "Shahzada-e-Ala Hazrat رحمه الله",
    monogram: "حامد",
    context: "Bareilly Sharif · Jurist, teacher and poet of devotion",
    story: "The eldest son and scholarly successor of Ala Hazrat, Hujjat-ul-Islam Hamid Raza Khan was educated directly by his noble father and attained mastery in Hadith, fiqh, tafsir and Arabic. He carried the Razvi mission through teaching, writing, fatawa, public service and deeply devotional na‘t collected in Bayaz-e-Pak.",
    legacy: "His life joined inheritance with renewal: he preserved his father’s trust and gave it his own scholarly and poetic voice.",
    biographySource: "https://www.jamatrazaemustafa.org/personalities/Maulana-Hamid-Raza-Khan",
    audioTitle: "Muhammad Mustafa Noor-e-Khuda · Kalam of Hujjat-ul-Islam",
    audio: "https://p.scdn.co/mp3-preview/87f42ba73e8a8fcb25b758551472d52f58e9f60d",
    videoEmbed: null,
    audioSource: "https://open.spotify.com/track/5ByrkSk2OmZBzCg86EGbGI",
    audioNote: "Licensed preview · the full 6:28 recording opens on Spotify.",
  },
  {
    name: "Ghaus-ul-Waqt Huzoor Mufti-e-Azam Hind",
    honour: "Imam Mustafa Raza Khan ‘Noori’ رحمه الله",
    monogram: "نوری",
    context: "The blessed personality after whom this Centre is named",
    story: "The distinguished son of Ala Hazrat, Imam Mustafa Raza Khan studied under his father and elder brother Hujjat-ul-Islam, began issuing fatawa under Ala Hazrat’s supervision and became revered as Mufti-e-Azam Hind. Through Fatawa Mustafawiyyah, teaching, spiritual guidance and poetry under the pen-name Noori, he carried the Razvi inheritance across the world.",
    legacy: "The Imam Mustafa Raza Research Centre bears his name so that his service, generosity and steadfastness remain a living trust.",
    biographySource: "https://noori.org/resources/view/48/huzoor-mufti-e-azam-hind",
    audioTitle: "Tu Sham-e-Risalat Hai · Kalam of Mufti-e-Azam Hind",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2023/124105.mp3",
    videoEmbed: null,
    audioSource: "https://www.dawateislami.net/medialibrary/124105",
  },
  {
    name: "Huzoor Sadrush Shariah Allama Amjad Ali Azmi",
    honour: "Badr-ut-Tariqah رحمه الله",
    monogram: "امجد",
    context: "Author of Bahaar-e-Shariat · Pillar of Hanafi guidance",
    story: "A devoted student and khalifa of Ala Hazrat, Sadrush Shariah remained in his teacher’s service for many years and became renowned for extraordinary scholarly industry. His monumental Bahaar-e-Shariat brought a vast body of Hanafi law into accessible Urdu, while Fatawa Amjadiyyah preserved his juristic guidance for later generations.",
    legacy: "Through writing, teaching and students, he made the everyday practice of sacred law clear and enduring for the Ummah.",
    biographySource: "https://noori.org/books/view/264/a-brief-life-sketch-of-huzoor-sayyidi-sadrush-shariah",
    audioTitle: "Urs-e-Amjad Ali Mein Chale · Manqabat-e-Sadrush Shariah",
    audio: null,
    videoEmbed: "https://www.youtube-nocookie.com/embed/D21dbxaUlaY?autoplay=1&rel=0&playsinline=1",
    audioSource: "https://www.youtube.com/watch?v=D21dbxaUlaY",
  },
  {
    name: "Huzoor Muhaddith-e-Kabeer",
    honour: "Allama Zia-ul-Mustafa Qaadiri Amjadi حفظه الله",
    monogram: "ضیا",
    context: "A living inheritance of Hadith, fiqh and teaching",
    story: "The son and scholarly heir of Sadrush Shariah, Muhaddith-e-Kabeer represents the living continuation of the Amjadi and Razvi tradition. Celebrated for service to Hadith and fiqh, he has taught generations of scholars; Noori has carried his lessons to English readers through works including Luminous Elucidations on the Exalted Virtues of Nabi Muhammad ﷺ.",
    legacy: "He is central to Noori’s own chain: the Centre’s founder received khilafat from him and continues to value his duas and guidance.",
    biographySource: "https://noori.org/books/view/107/the-sword-of-raza",
    audioTitle: "Jahan Mein Faiz-e-Amjadi, Muhaddith-e-Kabeer Hain",
    audio: null,
    videoEmbed: "https://www.youtube-nocookie.com/embed/jQwpsau1m2I?autoplay=1&rel=0&playsinline=1",
    audioSource: "https://www.youtube.com/watch?v=jQwpsau1m2I",
  },
  {
    name: "Hazrat Allama Tehseen Raza Khan",
    honour: "Sadr-ul-Ulama · Muhaddith-e-Bareilly رحمه الله",
    monogram: "تحسین",
    context: "Teacher of teachers · A direct bond in Noori’s story",
    story: "Allama Tehseen Raza Khan belonged to the noble Razvi scholarly household and became a disciple and khalifa of Mufti-e-Azam Hind. His teaching across Bareilly’s great institutions extended over five decades, joining expertise in Hadith and fiqh with humility, spiritual training and steadfast service to Ahl-e-Sunnat.",
    legacy: "He granted khilafat to Noori’s founder, making his scholarship and spiritual care part of the Centre’s direct inheritance.",
    biographySource: "https://kanzuliman.org/pages/about-us",
    audioTitle: "Manqabat-e-Huzoor Tehseen-e-Millat",
    audio: null,
    videoEmbed: "https://www.youtube-nocookie.com/embed/lNqMcdGllLw?autoplay=1&rel=0&playsinline=1",
    audioSource: "https://www.youtube.com/watch?v=lNqMcdGllLw",
  },
  {
    name: "Mujahid-e-Ahl-e-Sunnat Sayyid Shah Turab-ul-Haq",
    honour: "Allama Qaadiri Razvi رحمه الله",
    monogram: "تراب",
    context: "Karachi · Scholarship, leadership and defence of Ahl-e-Sunnat",
    story: "Sayyid Shah Turab-ul-Haq Qaadiri migrated from Hyderabad Deccan to Karachi, studied at Darul Uloom Amjadia and became a disciple and khalifa of Mufti-e-Azam Hind. He devoted his life to teaching, writing, spiritual guidance and public leadership, serving institutions and communities of Ahl-e-Sunnat across Pakistan and beyond.",
    legacy: "Because Noori’s founder also received khilafat from him, his Karachi service remains joined to the Centre’s work in Durban.",
    biographySource: "https://noori.org/about-us",
    audioTitle: "Mard-e-Haq Turab-ul-Haq",
    audio: "https://data2.dawateislami.net/download/short-clips/ur/mp3/2019/70681.mp3",
    videoEmbed: null,
    audioSource: "https://www.dawateislami.net/medialibrary/70681",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleBookCount, setVisibleBookCount] = useState(18);
  const [activeMessage, setActiveMessage] = useState(0);
  const [messagesPaused, setMessagesPaused] = useState(false);
  const [activeTrack, setActiveTrack] = useState(0);
  const [activeExperience, setActiveExperience] = useState<number | null>(null);
  const [activeGalleryImage, setActiveGalleryImage] = useState(0);
  const [doctrinalOpen, setDoctrinalOpen] = useState(false);
  const [activeLineage, setActiveLineage] = useState<number | "taajush" | null>(null);
  const naatAudioRef = useRef<HTMLAudioElement>(null);
  const modalTriggerRef = useRef<HTMLElement | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  const filteredBooks = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return completeBooks.filter((book) => {
      const matchesCategory =
        activeCategory === "All" || book.category === activeCategory;
      const haystack = `${book.title} ${book.category} ${book.language} ${book.description}`.toLowerCase();
      return matchesCategory && (!needle || haystack.includes(needle));
    });
  }, [activeCategory, query]);

  const visibleBooks = filteredBooks.slice(0, visibleBookCount);
  const selectedTrack = alaHazratPlaylist[activeTrack];
  const selectedExperience = activeExperience === null ? null : sacredExperiences[activeExperience];
  const selectedLineage = activeLineage === null
    ? null
    : activeLineage === "taajush"
      ? taajushShariah
      : nobleChain[activeLineage];
  const modalOpen = activeExperience !== null || doctrinalOpen || activeLineage !== null;

  const closeMenu = () => setMenuOpen(false);
  const openExperience = (index: number) => {
    naatAudioRef.current?.pause();
    modalTriggerRef.current = document.activeElement as HTMLElement;
    setActiveGalleryImage(0);
    setActiveExperience(index);
  };
  const openDoctrinalCollection = () => {
    naatAudioRef.current?.pause();
    modalTriggerRef.current = document.activeElement as HTMLElement;
    setMenuOpen(false);
    setDoctrinalOpen(true);
  };
  const openLineageStory = (index: number) => {
    naatAudioRef.current?.pause();
    modalTriggerRef.current = document.activeElement as HTMLElement;
    setActiveLineage(index);
  };
  const openTaajushStory = () => {
    naatAudioRef.current?.pause();
    modalTriggerRef.current = document.activeElement as HTMLElement;
    setActiveLineage("taajush");
  };
  const openLibraryCollection = (category: string) => {
    setQuery("");
    setActiveCategory(category);
    setVisibleBookCount(18);
    setMenuOpen(false);
    window.requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.querySelector("#library")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  };

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeCategory, query, visibleBookCount]);

  useEffect(() => {
    if (messagesPaused || modalOpen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActiveMessage((current) => (current + 1) % messages.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [messagesPaused, modalOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const nav = document.querySelector<HTMLElement>("#primary-navigation");
    if (!nav) return;
    const previousOverflow = document.body.style.overflow;
    const focusable = Array.from(
      nav.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
    );

    const handleMenuKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuToggleRef.current?.focus());
        return;
      }
      if (event.key !== "Tab" || !focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleMenuKeyboard);
    window.requestAnimationFrame(() => focusable[0]?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleMenuKeyboard);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (activeExperience === null && !doctrinalOpen && activeLineage === null) return;
    const previousOverflow = document.body.style.overflow;
    const backdrop = document.querySelector<HTMLElement>(".sacred-modal-backdrop, .knowledge-modal-backdrop");
    const dialog = backdrop?.querySelector<HTMLElement>("[role='dialog']");
    const mainChildren = Array.from(document.querySelector("main")?.children ?? []).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && element !== backdrop,
    );
    const hiddenStates = mainChildren.map((element) => ({
      element,
      ariaHidden: element.getAttribute("aria-hidden"),
      inert: element.hasAttribute("inert"),
    }));

    mainChildren.forEach((element) => {
      element.setAttribute("inert", "");
      element.setAttribute("aria-hidden", "true");
    });

    const closeModal = () => {
      setActiveExperience(null);
      setDoctrinalOpen(false);
      setActiveLineage(null);
    };

    const handleModalKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
        return;
      }

      if (event.key === "Tab" && dialog) {
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled]), audio[controls], iframe, [tabindex]:not([tabindex='-1'])",
          ),
        ).filter((element) => !element.hasAttribute("inert"));
        if (!focusable.length) {
          event.preventDefault();
          dialog.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleModalKeyboard);
    window.requestAnimationFrame(() => dialog?.focus());
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleModalKeyboard);
      hiddenStates.forEach(({ element, ariaHidden, inert }) => {
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
        if (!inert) element.removeAttribute("inert");
      });
      window.requestAnimationFrame(() => {
        const trigger = modalTriggerRef.current;
        if (trigger?.isConnected) trigger.focus();
        else document.querySelector<HTMLElement>(".message-controls button[aria-current='true']")?.focus();
      });
    };
  }, [activeExperience, doctrinalOpen, activeLineage]);

  useEffect(() => {
    const audio = naatAudioRef.current;
    if (!audio) return;

    audio.volume = 0.75;

    const removeFallbackListeners = () => {
      document.removeEventListener("pointerdown", startPlayback);
    };

    const startPlayback = () => {
      void audio.play().then(removeFallbackListeners).catch(() => undefined);
    };

    void audio.play().then(removeFallbackListeners).catch(() => {
      document.addEventListener("pointerdown", startPlayback, { once: true });
    });

    return removeFallbackListeners;
  }, [activeTrack]);

  return (
    <main>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Noori home">
          <img
            src="https://noori.org/images/ui/logo.png"
            alt="Imam Mustafa Raza Research Centre"
          />
        </a>
        <nav id="primary-navigation" className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Primary navigation">
          <a href="#library" onClick={closeMenu}>Library</a>
          <a href="#dutch-work" onClick={closeMenu}>Dutch work</a>
          <button type="button" onClick={openDoctrinalCollection}>Misguided Sects</button>
          <a href="#messages" onClick={closeMenu}>Messages</a>
          <a href="#heritage" onClick={closeMenu}>Our heritage</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-donate" href="#support" onClick={closeMenu}>Support Noori</a>
        </nav>
        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-shade" />
        <div className="hero-pattern" />
        <div className="hero-content" id="main-content" tabIndex={-1}>
          <p className="eyebrow light">Ahl-e-Sunnat wa Jama‘at · Durban, South Africa</p>
          <p className="hero-arabic" lang="ar" dir="rtl">نُورٌ عَلَىٰ نُورٍ</p>
          <h1>Sacred knowledge.<br />A living tradition.<br />A path of love.</h1>
          <p className="hero-copy">
            Serving the Ummah through authentic scholarship, free publications and devotion to the Beloved Prophet Muhammad Mustafa ﷺ.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#library">Explore the free library <span>↗</span></a>
            <a className="text-link light-link" href="#heritage">Discover our spiritual heritage <span>↓</span></a>
          </div>
        </div>
        <div className="hero-side-note" aria-hidden="true">
          <span>Since its founding</span>
          <strong>In service of Deen</strong>
        </div>
        <div className="hero-footer">
          <span>Madinah al-Munawwarah</span>
          <i />
          <span>Bareilly Sharif</span>
          <i />
          <span>Baghdad Sharif</span>
        </div>
      </section>

      <section className="devotion-band" aria-label="Statement of devotion">
        <div className="devotion-statement">
          <span lang="ur" dir="rtl">عقیدۂ حیات النبی ﷺ</span>
          <strong>Tu Zinda Hai, Wallah</strong>
          <small>Our Beloved Prophet Muhammad Mustafa ﷺ</small>
        </div>
        <div className="devotion-emblem" aria-hidden="true">
          <span className="star">✦</span>
          <i />
        </div>
        <div className="devotion-statement devotion-path">
          <span>Our enduring path</span>
          <strong>Maslak-e-Ala Hazrat Zinda Baad</strong>
          <small>Taajush Shariah Forever</small>
        </div>
      </section>

      <section className="naat-section" data-reveal aria-labelledby="naat-title">
        <div className="naat-art" aria-hidden="true">
          <span lang="ur" dir="rtl" key={selectedTrack.urdu}>{selectedTrack.urdu}</span>
          <i>کلامِ اعلیٰ حضرت</i>
        </div>
        <div className="naat-content">
          <p className="eyebrow gold">Listen · The Kalam of Ala Hazrat</p>
          <h2 id="naat-title">{selectedTrack.title}</h2>
          <p>
            A growing playlist of the celebrated poetry of Ala Hazrat Imam Ahmad Raza Khan رحمه الله in praise of the Beloved Prophet Muhammad ﷺ.
          </p>
          {/* Devotional recitation has no separate dialogue track. */}
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <audio
            ref={naatAudioRef}
            controls
            autoPlay
            preload="auto"
            src={selectedTrack.audio}
            onEnded={() => setActiveTrack((current) => (current + 1) % alaHazratPlaylist.length)}
          >
            Your browser does not support audio playback.
          </audio>
          <div className="audio-meta">
            <span>Track {activeTrack + 1} of {alaHazratPlaylist.length} · {selectedTrack.duration} · Tap play if your browser pauses audio</span>
            <a href={selectedTrack.source} target="_blank" rel="noreferrer">
              Recording source ↗
            </a>
          </div>
          <ol className="naat-playlist" aria-label="Ala Hazrat kalam playlist">
            {alaHazratPlaylist.map((track, index) => (
              <li key={track.audio}>
                <button
                  type="button"
                  className={index === activeTrack ? "active" : ""}
                  aria-current={index === activeTrack ? "true" : undefined}
                  onClick={() => setActiveTrack(index)}
                >
                  <span className="playlist-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="playlist-title">{track.title}</span>
                  <span className="playlist-duration">{track.duration}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">Imam Mustafa Raza Research Centre</div>
        <div className="intro-grid" data-reveal>
          <h2>Knowledge that illuminates the mind and softens the heart.</h2>
          <div className="intro-copy">
            <p>
              Founded by Hazrat Allama Maulana Afthab Cassim al-Qaadiri Razvi Noori, the Centre is a Sunni Sahih-ul-Aqida, non-political Islamic non-profit organisation.
            </p>
            <p>
              With sincerity and limited resources, it serves Deen through publications, education, welfare, judicial guidance and outreach—all for the pleasure of Almighty Allah and His Beloved Rasool ﷺ.
            </p>
            <a className="text-link dark-link" href="https://noori.org/about-us" target="_blank" rel="noreferrer">
              Read our full story <span>↗</span>
            </a>
          </div>
        </div>
        <div className="intro-principles" data-reveal>
          <div><span>01</span><strong>Authentic scholarship</strong></div>
          <div><span>02</span><strong>Love of Rasoolullah ﷺ</strong></div>
          <div><span>03</span><strong>Service to the Ummah</strong></div>
        </div>
      </section>

      <section className="foundation-section section-pad" id="foundation" aria-labelledby="foundation-title">
        <header className="foundation-heading" data-reveal>
          <div>
            <p className="eyebrow gold">Foundation · Service · Identity</p>
            <h2 id="foundation-title">Why Noori exists.</h2>
          </div>
          <p>
            Three original emblems from the Centre’s history—given a place of honour as a record of its founding, its sincere service and its enduring Noori-Razvi identity.
          </p>
        </header>

        <div className="foundation-grid" data-reveal>
          <article className="foundation-card foundation-founded">
            <figure className="foundation-emblem">
              <span aria-hidden="true">01</span>
              <img src="/noori-heritage-wheel.png" alt="The original Noori spiritual heritage emblem" />
            </figure>
            <div className="foundation-card-copy">
              <p>Founded</p>
              <h3>Rooted in scholarship</h3>
              <span>
                The Centre was founded by Hazrat Allama Maulana Afthab Cassim al-Qaadiri Razvi Noori—an Islamic scholar, theologian, jurist, writer, orator and teacher.
              </span>
            </div>
          </article>

          <article className="foundation-card foundation-service">
            <figure className="foundation-emblem">
              <span aria-hidden="true">02</span>
              <img src="/noori-minimum-resources.png" alt="The original Imam Mustafa Raza Research Centre seal" />
            </figure>
            <div className="foundation-card-copy">
              <p>Minimum resources</p>
              <h3>Service with sincerity</h3>
              <span>
                With limited resources, the organisation strives to serve Deen to the best of its ability—through the Grace of Almighty Allah and the blessings of our Beloved Prophet Muhammad Mustafa ﷺ.
              </span>
            </div>
          </article>

          <article className="foundation-card foundation-devotion">
            <figure className="foundation-emblem">
              <span aria-hidden="true">03</span>
              <img src="/noori-taajush-emblem.png" alt="The original Noori crown and hearts emblem devoted to Huzoor Taajush Shariah" />
            </figure>
            <div className="foundation-card-copy">
              <p>Non-political</p>
              <h3>Devoted, peaceful, clear</h3>
              <span>
                A Sunni Sahih-ul-Aqida, non-political Islamic non-profit, serving the Deen and rejecting every act contrary to the commands of Allah Almighty and His Beloved Rasool ﷺ.
              </span>
            </div>
          </article>
        </div>

        <a className="foundation-source" href="https://noori.org/about-us" target="_blank" rel="noreferrer">
          Read the Centre’s original account <span>↗</span>
        </a>
      </section>

      <section className="messages-section section-pad" id="messages" data-reveal aria-labelledby="messages-title">
        <div className="messages-copy">
          <p className="eyebrow gold">Messages from the heart</p>
          <h2 id="messages-title">Small notes.<br />Enduring truths.</h2>
          <p>
            The beloved messages from the original Noori website, preserved as part of the Centre’s spiritual voice.
          </p>
          <div className="message-controls" role="group" aria-label="Choose a message">
            {messages.map((message, index) => (
              <button
                type="button"
                key={message.image}
                className={index === activeMessage ? "active" : ""}
                aria-label={`Show message ${index + 1}: ${message.label}`}
                aria-current={index === activeMessage ? "true" : undefined}
                onClick={() => {
                  setActiveMessage(index);
                  setMessagesPaused(true);
                }}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {message.label}
              </button>
            ))}
          </div>
          <button
            className="message-motion-toggle"
            type="button"
            aria-pressed={messagesPaused}
            onClick={() => setMessagesPaused((paused) => !paused)}
          >
            {messagesPaused ? "Resume message rotation" : "Pause message rotation"}
          </button>
        </div>
        <div className="message-stage">
          {activeMessage === 0 ? (
            <button
              className="message-stage-open"
              type="button"
              onClick={openTaajushStory}
              aria-haspopup="dialog"
              aria-label="Open the story and kalam of Huzoor Taajush Shariah"
            >
              <img
                key={messages[activeMessage].image}
                src={messages[activeMessage].image}
                alt={messages[activeMessage].alt}
              />
              <span>Open Taajush Shariah’s story & kalam <b aria-hidden="true">↗</b></span>
            </button>
          ) : (
            <img
              key={messages[activeMessage].image}
              src={messages[activeMessage].image}
              alt={messages[activeMessage].alt}
            />
          )}
          <div className="message-counter">
            <span>{String(activeMessage + 1).padStart(2, "0")}</span>
            <i />
            <span>{String(messages.length).padStart(2, "0")}</span>
          </div>
        </div>
      </section>

      <section className="heritage section-pad" id="heritage">
        <div className="heritage-heading" data-reveal>
          <div>
            <p className="eyebrow gold">Our spiritual heritage</p>
            <h2>Three sacred horizons.<br />One enduring devotion.</h2>
          </div>
          <p>
            The imagery of Noori is a declaration of spiritual belonging: love for Madinah, connection to the Qadiri silsila and fidelity to the scholarship of Bareilly Sharif.
          </p>
        </div>
        <div className="heritage-grid">
          {sacredPlaces.map((item, index) => (
            <article
              className="heritage-card"
              key={item.place}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            >
              <button
                className="heritage-card-button"
                type="button"
                onClick={() => openExperience(index)}
                aria-label={`Open the ${item.place} gallery and recitation`}
              >
                <div
                  className="heritage-image"
                  role="img"
                  aria-label={`Sacred view associated with ${item.place}`}
                  style={{ backgroundImage: `url(${item.image})`, backgroundPosition: item.position }}
                >
                  <span>{item.index}</span>
                  <i>Open gallery + recitation</i>
                </div>
                <div className="heritage-card-copy">
                  <p>{item.place}</p>
                  <h3>{item.title}</h3>
                  <div className="gold-rule" />
                  <span>{item.text}</span>
                  <b>Enter the experience <span aria-hidden="true">↗</span></b>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      {selectedExperience && (
        <div
          className="sacred-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveExperience(null);
          }}
        >
          <section
            className="sacred-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sacred-modal-title"
            tabIndex={-1}
          >
            <button
              className="sacred-modal-close"
              type="button"
              onClick={() => setActiveExperience(null)}
              aria-label="Close the sacred gallery"
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="sacred-modal-visual">
              <figure>
                <img
                  key={selectedExperience.gallery[activeGalleryImage].image}
                  src={selectedExperience.gallery[activeGalleryImage].image}
                  alt={selectedExperience.gallery[activeGalleryImage].alt}
                />
                <figcaption>
                  <span>{selectedExperience.gallery[activeGalleryImage].caption}</span>
                  <a
                    href={selectedExperience.gallery[activeGalleryImage].source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Image source ↗
                  </a>
                </figcaption>
              </figure>

              <div className="sacred-thumbnails" role="group" aria-label="Choose a gallery image">
                {selectedExperience.gallery.map((image, index) => (
                  <button
                    key={image.image}
                    type="button"
                    className={index === activeGalleryImage ? "active" : ""}
                    onClick={() => setActiveGalleryImage(index)}
                    aria-label={`Show image ${index + 1}: ${image.caption}`}
                    aria-current={index === activeGalleryImage ? "true" : undefined}
                  >
                    <img src={image.image} alt="" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="sacred-modal-copy">
              <p className="eyebrow gold">A sacred visual journey · {selectedExperience.place}</p>
              <h2 id="sacred-modal-title">{selectedExperience.heading}</h2>
              <p className="sacred-description">{selectedExperience.description}</p>
              <p className="sacred-notice">{selectedExperience.notice}</p>

              <div className="sacred-recitation">
                <span>Now playing</span>
                <h3>{selectedExperience.audioTitle}</h3>
                {selectedExperience.videoEmbed ? (
                  <iframe
                    className="sacred-video-player"
                    src={selectedExperience.videoEmbed}
                    title={`${selectedExperience.audioTitle} recitation`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : selectedExperience.audio ? (
                  /* Devotional recitation has no separate dialogue track. */
                  /* eslint-disable-next-line jsx-a11y/media-has-caption */
                  <audio controls autoPlay preload="metadata" src={selectedExperience.audio}>
                    Your browser does not support audio playback.
                  </audio>
                ) : (
                  <p className="audio-verification-note">
                    Playback is paused while a voice-only, instrument-free rendition is verified.
                  </p>
                )}
                {selectedExperience.audioSource && (
                  <a href={selectedExperience.audioSource} target="_blank" rel="noreferrer">
                    Recording source ↗
                  </a>
                )}
              </div>

              <a className="sacred-tour-link" href={selectedExperience.tour} target="_blank" rel="noreferrer">
                {selectedExperience.tourLabel} <span>↗</span>
              </a>
            </div>
          </section>
        </div>
      )}

      <section className="lineage section-pad" id="lineage">
        <div className="lineage-intro" data-reveal>
          <p className="eyebrow green">Our honoured inheritance</p>
          <h2>Guided by the Awliya.<br />Nurtured by the Akabir.</h2>
          <p>
            Noori follows the Deen-e-Mustafa ﷺ as transmitted through the Sahaba, the great Imams and the Awliya-e-Kamileen—especially the noble Masha’ikh of the Qadiri Razvi tradition.
          </p>
        </div>

        <article className="taajush-feature" data-reveal>
          <TaajushCrownArtwork className="taajush-crown" />
          <div className="taajush-monogram" aria-hidden="true">ت</div>
          <div className="taajush-copy">
            <p>Rahbar-e-Tariqat · Murshid-e-Kareem</p>
            <h3>Huzoor Taajush Shariah</h3>
            <h4>Allama Mufti Muhammad Akhtar Raza Khan Qaadiri Azhari رحمه الله</h4>
            <span>
              The founder of the Centre is the mureed of Huzoor Taajush Shariah and was blessed with Khilaafat and Wikaalat by him. His duas, scholarship and spiritual guidance are central to Noori’s story.
            </span>
            <button type="button" onClick={openTaajushStory} aria-haspopup="dialog">
              Open his story & listen <b>↗</b>
            </button>
          </div>
          <div className="taajush-seal">
            <span>تاج الشريعة</span>
            <small>Taajush Shariah</small>
          </div>
        </article>

        <div className="chain-heading">
          <span>Our honoured spiritual and scholarly inheritance</span>
          <span>رضي الله تعالى عنهم أجمعين</span>
        </div>
        <div className="chain-grid" data-reveal>
          {nobleChain.map((figure, index) => (
            <button
              key={figure.name}
              type="button"
              aria-haspopup="dialog"
              aria-label={`Read the story of ${figure.name} and listen`}
              onClick={() => openLineageStory(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{figure.name}<small>{figure.context}</small></p>
              <b aria-hidden="true">↗</b>
            </button>
          ))}
        </div>
        <p className="chain-note">
          With reverence for all the Awliya-e-Kamileen and Masha’ikh-e-Izaam represented in Noori’s approved teachings, publications and history.
        </p>
      </section>

      {selectedLineage && activeLineage !== null && (
        <div
          className="knowledge-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveLineage(null);
          }}
        >
          <section
            className={`knowledge-modal lineage-story-modal ${activeLineage === "taajush" ? "taajush-story-modal" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lineage-story-title"
            tabIndex={-1}
          >
            <button className="knowledge-modal-close" type="button" onClick={() => setActiveLineage(null)} aria-label="Close heritage story">
              <span aria-hidden="true">×</span>
            </button>
            <div className="lineage-story-mark" aria-hidden="true">
              {activeLineage === "taajush" && <TaajushCrownArtwork className="lineage-crown" />}
              {activeLineage !== "taajush" && <span>{selectedLineage.monogram}</span>}
              <small>
                {activeLineage === "taajush"
                  ? "Featured guide · The Crown of Sacred Law"
                  : `${String(activeLineage + 1).padStart(2, "0")} · Our honoured inheritance`}
              </small>
            </div>
            <div className="lineage-story-copy">
              <p className="eyebrow green">The story behind the name</p>
              <h2 id="lineage-story-title">{selectedLineage.name}</h2>
              <p className="lineage-honour">{selectedLineage.honour}</p>
              <p className="lineage-story">{selectedLineage.story}</p>
              <p className="lineage-legacy">{selectedLineage.legacy}</p>
              {selectedLineage.gallery && (
                <div className="lineage-gallery" role="group" aria-label={`${selectedLineage.name} shrine interior gallery`}>
                  {selectedLineage.gallery.map((image) => (
                    <a key={image.image} href={image.source} target="_blank" rel="noreferrer">
                      <img src={image.image} alt={image.alt} />
                      <span>{image.caption}<b aria-hidden="true">↗</b></span>
                    </a>
                  ))}
                </div>
              )}
              <div className="lineage-listen">
                <span>Selected devotional listening</span>
                <h3>{selectedLineage.audioTitle}</h3>
                {selectedLineage.videoEmbed ? (
                  <iframe
                    src={selectedLineage.videoEmbed}
                    title={`${selectedLineage.audioTitle} recitation`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : selectedLineage.audio ? (
                  /* Devotional recitation has no separate dialogue track. */
                  /* eslint-disable-next-line jsx-a11y/media-has-caption */
                  <audio controls autoPlay preload="metadata" src={selectedLineage.audio}>
                    Your browser does not support audio playback.
                  </audio>
                ) : (
                  <p className="audio-verification-note">
                    Playback is paused while a voice-only, instrument-free rendition is verified.
                  </p>
                )}
                {selectedLineage.audioNote && <p className="lineage-audio-note">{selectedLineage.audioNote}</p>}
                <div className="lineage-listen-links">
                  <a href={selectedLineage.biographySource} target="_blank" rel="noreferrer">Read the biographical source ↗</a>
                  {selectedLineage.audioSource && (
                    <a href={selectedLineage.audioSource} target="_blank" rel="noreferrer">Recording source ↗</a>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      <section className="special-collections section-pad" id="dutch-work">
        <div className="collections-heading" data-reveal>
          <p className="eyebrow gold">Distinctive Noori collections</p>
          <h2>Work that crosses languages.<br />Scholarship that guards belief.</h2>
          <p>
            Two important parts of the original Noori archive—its Dutch-language service and its defence of Sunni Aqeedah—now have a clear home of their own.
          </p>
        </div>

        <div className="collections-grid">
          <article className="collection-feature dutch-feature" data-reveal>
            <div className="collection-copy">
              <span className="collection-index">01 · Nederlands</span>
              <h3>Dutch work</h3>
              <p>
                Forty-two issues of <em>De Weg Naar Madinah</em>, a Dutch Durood collection and <em>Veertig Rozen uit de Tuinen van Madinah</em>—all preserved and freely available.
              </p>
              <dl>
                <div><dt>{dutchWorkBooks.length}</dt><dd>Dutch publications</dd></div>
                <div><dt>42</dt><dd>Newsletter issues</dd></div>
              </dl>
              <button className="button button-gold" type="button" onClick={() => openLibraryCollection("Dutch Work")}>
                Browse every Dutch work <span>↓</span>
              </button>
            </div>
            <div className="dutch-cover-stack" role="group" aria-label="Selected Dutch publication covers">
              {dutchWorkHighlights.map((book, index) => (
                <a
                  key={book.sourceId}
                  href={book.href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ "--cover-index": index } as CSSProperties}
                  aria-label={`Open ${book.title}`}
                >
                  <img src={book.cover} alt={`Cover of ${book.title}`} />
                </a>
              ))}
            </div>
          </article>

          <button className="collection-feature doctrinal-feature" type="button" onClick={openDoctrinalCollection} data-reveal>
            <span className="collection-index">02 · Sunni Aqeedah</span>
            <span className="doctrinal-mark" lang="ar" dir="rtl" aria-hidden="true">حق</span>
            <span className="collection-copy">
              <strong>Misguided Sects</strong>
              <span>
                Enter Noori’s original “Who are they?” collection: five source publications, their doctrinal context and the requested polemical kalām.
              </span>
              <span className="collection-count">{misguidedSectBooks.length} original resources · Open + listen ↗</span>
            </span>
          </button>
        </div>
      </section>

      {doctrinalOpen && (
        <div
          className="knowledge-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDoctrinalOpen(false);
          }}
        >
          <section className="knowledge-modal doctrinal-modal" role="dialog" aria-modal="true" aria-labelledby="doctrinal-title" tabIndex={-1}>
            <button className="knowledge-modal-close" type="button" onClick={() => setDoctrinalOpen(false)} aria-label="Close Misguided Sects collection">
              <span aria-hidden="true">×</span>
            </button>
            <div className="doctrinal-intro">
              <p className="eyebrow gold">Noori’s doctrinal safeguarding collection</p>
              <h2 id="doctrinal-title">Misguided Sects</h2>
              <p>
                Noori’s original “Who are they?” collection gathers five concise publications written to identify and answer beliefs the Centre regards as contrary to Ahl-e-Sunnat wa Jama‘at and Maslak-e-Ala Hazrat. Each source text is available directly below.
              </p>
              <div className="doctrinal-recitation">
                <span>Requested tazmeen excerpt</span>
                <h3>Ye Najdi Munafiq Hai, Ganda Hai Wallah</h3>
                <p>The requested line is an added tazmeen by Owais Raza Qadri, whose poetic name is Ubaid-e-Raza, upon Ala Hazrat’s “Chamak Tujhse Paate Hain Sab Paane Wale”.</p>
                <div className="doctrinal-player">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/qQCeWBO2VW8?autoplay=1&rel=0&playsinline=1"
                    title="Requested Ye Najdi Munafiq Hai tazmeen excerpt"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                  <div className="doctrinal-player-mask" aria-hidden="true">
                    <span lang="ur" dir="rtl">چمک تجھ سے پاتے ہیں سب پانے والے</span>
                    <small>Audio-first presentation · portrait intentionally concealed</small>
                  </div>
                </div>
                <a href="https://www.youtube.com/shorts/qQCeWBO2VW8" target="_blank" rel="noreferrer">Recording source ↗</a>
              </div>
            </div>
            <div className="doctrinal-resources">
              <p className="eyebrow green">Read the original source texts</p>
              {misguidedSectBooks.map((book, index) => (
                <a key={book.sourceId} href={book.href} target="_blank" rel="noreferrer">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span><strong>{book.title}</strong><small>{book.description}</small></span>
                  <b aria-hidden="true">↗</b>
                </a>
              ))}
            </div>
          </section>
        </div>
      )}

      <section className="library section-pad" id="library">
        <div className="library-heading" data-reveal>
          <div>
            <p className="eyebrow green">The Noori Digital Library</p>
            <h2>A treasury of knowledge,<br />freely shared.</h2>
          </div>
          <p>
            Explore trusted publications across Aqeedah, Fiqh, Seerah, spirituality, poetry and the Razvi tradition. Every resource is offered free of charge.
          </p>
        </div>

        <div className="search-panel" data-reveal>
          <label htmlFor="book-search">Search the library</label>
          <div className="search-box">
            <span aria-hidden="true">⌕</span>
            <input
              id="book-search"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setVisibleBookCount(18);
              }}
              placeholder="Search by title, topic or collection…"
            />
            <span className="search-count">{filteredBooks.length.toLocaleString()} titles</span>
          </div>
          <div className="category-row" role="group" aria-label="Filter books by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleBookCount(18);
                }}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="book-grid" aria-live="polite">
          {visibleBooks.map((book, index) => (
            <article
              className="book-card"
              key={book.sourceId}
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 70}ms` } as CSSProperties}
            >
              <a className="cover-wrap" href={book.href} target="_blank" rel="noreferrer" aria-label={`View ${book.title}`}>
                <img src={book.cover} alt={`Cover of ${book.title}`} />
                <span className="free-mark">Free PDF</span>
              </a>
              <div className="book-meta">
                <span>{book.category}</span>
                <span>{book.language}</span>
              </div>
              <h3>{book.title}</h3>
              <p>{book.description}</p>
              <a className="book-link" href={book.href} target="_blank" rel="noreferrer">
                View & download <span>↗</span>
              </a>
            </article>
          ))}
          {filteredBooks.length === 0 && (
            <div className="empty-state">
              <p>No titles match this search yet.</p>
              <button type="button" onClick={() => {
                setQuery("");
                setActiveCategory("All");
                setVisibleBookCount(18);
              }}>
                Clear search
              </button>
            </div>
          )}
        </div>

        {visibleBooks.length < filteredBooks.length && (
          <div className="load-more-wrap">
            <p>Showing {visibleBooks.length.toLocaleString()} of {filteredBooks.length.toLocaleString()} matching titles</p>
            <button
              className="button button-green"
              type="button"
              onClick={() => setVisibleBookCount((count) => count + 18)}
            >
              Load 18 more books <span>↓</span>
            </button>
          </div>
        )}

        <div className="library-footer">
          <p><strong>The complete Noori catalogue.</strong> Hundreds of publications in one searchable, freely accessible archive.</p>
          <a className="button button-green" href="https://noori.org/books/subcat/3/library" target="_blank" rel="noreferrer">
            Browse the complete library <span>↗</span>
          </a>
        </div>
      </section>

      <section className="quote-section" data-reveal>
        <div className="quote-ornament" aria-hidden="true">۞</div>
        <blockquote>
          “Islam is a nation of knowledge and wisdom. It is incumbent upon us to impart this knowledge of Deen to those around us.”
        </blockquote>
        <p>— The mission of the Imam Mustafa Raza Research Centre</p>
      </section>

      <section className="services section-pad" id="services">
        <div className="services-title" data-reveal>
          <p className="eyebrow gold">Our work</p>
          <h2>Service is part of<br />our scholarship.</h2>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article
              key={service.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
            >
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="https://noori.org/our-services" target="_blank" rel="noreferrer" aria-label={`Learn about ${service.title}`}>↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="nurpath section-pad" data-reveal>
        <div className="nurpath-mark" aria-hidden="true">
          <span>ن</span>
        </div>
        <div>
          <p className="eyebrow light">The path ahead</p>
          <h2>NurPath</h2>
          <p>
            A future guided journey through Aqeedah, Fiqh, Seerah and spiritual development—built upon Noori’s approved scholarship and authentic source material.
          </p>
        </div>
        <span className="coming-soon">Coming in a future phase</span>
      </section>

      <section className="support section-pad" id="support" data-reveal>
        <div>
          <p className="eyebrow green">Support the mission</p>
          <h2>Help sacred knowledge<br />travel further.</h2>
        </div>
        <div>
          <p>
            Noori’s services and publications are offered free of charge. Your support helps the Centre research, publish, teach and serve more people around the world.
          </p>
          <a className="button button-red" href="https://noori.org/donate" target="_blank" rel="noreferrer">
            Contribute to Noori <span>↗</span>
          </a>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="https://noori.org/images/ui/logo.png" alt="Imam Mustafa Raza Research Centre" />
            <p>Preserving sacred knowledge. Serving the Ummah.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="#library">Digital Library</a>
            <a href="#heritage">Our Heritage</a>
            <a href="#services">Our Work</a>
            <a href="https://noori.org/poems" target="_blank" rel="noreferrer">Poems</a>
          </div>
          <div>
            <h3>Organisation</h3>
            <a href="https://noori.org/about-us" target="_blank" rel="noreferrer">About Noori</a>
            <a href="https://noori.org/gallery" target="_blank" rel="noreferrer">Gallery</a>
            <a href="https://noori.org/donate" target="_blank" rel="noreferrer">Donate</a>
            <a href="https://noori.org/contact-us" target="_blank" rel="noreferrer">Contact</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="tel:+27312081045">031 208 1045</a>
            <a href="mailto:noori@noori.org">noori@noori.org</a>
            <address>28 Clayton Road<br />Overport, Durban<br />South Africa</address>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Imam Mustafa Raza Research Centre</span>
          <span>Sunni Sahih-ul-Aqida · Non-political · Non-profit</span>
        </div>
      </footer>
    </main>
  );
}
