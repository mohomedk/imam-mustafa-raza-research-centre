"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { allNooriBooks } from "./books-data";

type Book = {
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

const books: Book[] = [
  {
    title: "22 Reflections from Fataawa Razviyyah",
    category: "Aqeedah & Scholarship",
    language: "English",
    description: "Honouring Sayyiduna Abu Bakr, the first Khalifa.",
    cover: "https://noori.org/images/resources/1673718937-70397.jpg",
    href: "https://noori.org/books/view/388/22-reflections-from-fataawa-razviyyah-honouring-abu-bakr-the-first-khalifa",
  },
  {
    title: "Sayyidi Ala Hazrat — The Qaadiri Gem",
    category: "Ala Hazrat",
    language: "English",
    description: "A luminous introduction to the life and legacy of Ala Hazrat.",
    cover: "https://noori.org/images/resources/1715818770-42125.jpg",
    href: "https://noori.org/books/view/220/sayyidi-aala-hazrat-the-qaadiri-gem-vol-1",
  },
  {
    title: "An Umrah Manual for the Hanafis",
    category: "Fiqh & Worship",
    language: "English",
    description: "Clear Hanafi guidance for the blessed journey of Umrah.",
    cover: "https://noori.org/images/resources/1702236449-21178.jpg",
    href: "https://noori.org/books/view/403/an-umrah-manual-for-the-hanafis",
  },
  {
    title: "Ahkaam-e-Shariat — Volume 01",
    category: "Fataawa",
    language: "English",
    description: "Questions and answers on essential matters of the Shari‘ah.",
    cover: "https://noori.org/images/resources/46-1379512567.jpg",
    href: "https://noori.org/books/view/41/ahkaam-e-shariat-volume-01",
  },
  {
    title: "25 Important Lessons for Sunni Children",
    category: "Children & Families",
    language: "English",
    description: "Foundational lessons presented for young Sunni learners.",
    cover: "https://noori.org/images/resources/1755670219-27393.jpg",
    href: "https://noori.org/books/view/415/25-important-lessons-for-sunni-children",
  },
  {
    title: "Kanzul Imaan with Khazain-ul-Irfan — First Para",
    category: "Qur’an & Tafsir",
    language: "English",
    description: "The treasured translation of Ala Hazrat with explanatory notes.",
    cover: "https://noori.org/images/resources/1541396810-26645.jpg",
    href: "https://noori.org/books/view/194/kanzul-imaan-khazain-ul-irfan-first-para",
  },
  {
    title: "50 Rays of Luminosity from Sayyidi Taajush Shariah’s Poetry",
    category: "Taajush Shariah",
    language: "English",
    description: "Reflections upon selected couplets from Safina-e-Bakhshish.",
    cover: "https://noori.org/images/resources/1678204473-77187.jpg",
    href: "https://noori.org/books/view/391/50-rays-of-luminosity-from-sayyidi-taajush-shariahs-poetry",
  },
  {
    title: "Huzoor Mufti-e-Azam Hind",
    category: "Mufti-e-Azam Hind",
    language: "English",
    description: "The life of Ghaus-ul-Waqt Imam Mustafa Raza Khan رضي الله عنه.",
    cover: "https://noori.org/images/resources/54-1379513748.jpg",
    href: "https://noori.org/resources/view/48/huzoor-mufti-e-azam-hind",
  },
  {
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
  "Dutch Books",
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
    duration: "05:49",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2002/620.mp3",
    source: "https://www.dawateislami.net/medialibrary/620",
  },
  {
    title: "Wah Kya Jood-o-Karam Hai Shah-e-Batha Tera",
    urdu: "واہ کیا جود و کرم ہے شاہِ بطحہ تیرا",
    duration: "11:48",
    audio: "https://data2.dawateislami.net/download/short-clips/ur/mp3/2021/89468.mp3",
    source: "https://www.dawateislami.net/medialibrary/89468",
  },
  {
    title: "Mustafa Jaan-e-Rehmat Pe Laakhon Salaam",
    urdu: "مصطفیٰ جانِ رحمت پہ لاکھوں سلام",
    duration: "06:27",
    audio: "https://data2.dawateislami.net/download/short-clips/ur/mp3/2019/70441.mp3",
    source: "https://www.dawateislami.net/medialibrary/70441",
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
    title: "Arsh-e-Haq Hai Masnad-e-Rif‘at Rasoolullah ﷺ Ki",
    urdu: "عرشِ حق ہے مسندِ رفعت رسول اللہ ﷺ کی",
    duration: "06:28",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2013/9839.mp3",
    source: "https://www.dawateislami.net/medialibrary/9839",
  },
  {
    title: "Sarwar Kahun Ke Malik-o-Maula Kahun Tujhe",
    urdu: "سرور کہوں کہ مالک و مولا کہوں تجھے",
    duration: "07:16",
    audio: "https://data2.dawateislami.net/download/naat/ur/mp3/2022/111505.mp3",
    source: "https://www.dawateislami.net/medialibrary/111505",
  },
];

function inferBookCategory(title: string) {
  const value = title.toLowerCase();
  if (/bahaar|bahar[ -]?e[ -]?shariat/.test(value)) return "Bahaar-e-Shariat";
  if (/taaj|tajush|akhtar raza|azhari/.test(value)) return "Taajush Shariah";
  if (/mufti[ -]?e[ -]?azam|mustafa raza/.test(value)) return "Mufti-e-Azam Hind";
  if (/aala hazrat|ala hazrat|ahmad raza|raza khan|fataawa raz/.test(value)) return "Ala Hazrat";
  if (/qur|kanzul|kanz ul|tafsir|tafseer|khazain/.test(value)) return "Qur’an & Tafsir";
  if (/hadith|hadees|bukhari|muslim shareef/.test(value)) return "Hadith";
  if (/hajj|umrah|salaah|salah|namaz|wudu|zakaat|ramadan|fast|nikaah|nikah|talaaq|fiqh|shariat|shari'at|fatwa|fatawa/.test(value)) return "Fiqh & Worship";
  if (/child|children|madressa|madrasa|student|parent/.test(value)) return "Children & Families";
  if (/dutch|nederland|weg naar madinah|de weg/.test(value)) return "Dutch Books";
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
  if (curated) return curated;

  return {
    title: book.title,
    category: inferBookCategory(book.title),
    language: /dutch|nederland|de weg/i.test(book.title) ? "Dutch" : "English / Urdu",
    description: "A free publication from the complete Noori digital archive.",
    cover: new URL(book.img, "https://noori.org/").toString(),
    href,
  };
});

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
    image: "https://noori.org/images/elements/slider/1742457547-11539.jpg",
    position: "50% center",
  },
  {
    index: "03",
    place: "Bareilly Sharif",
    title: "The legacy of Ala Hazrat",
    text: "We preserve and share the scholarship of Imam Ahmad Raza Khan رحمه الله and the Maslak-e-Ala Hazrat.",
    image: "https://noori.org/images/elements/slider/1742457547-11539.jpg",
    position: "0% center",
  },
];

const sacredExperiences = [
  {
    place: "Madinah al-Munawwarah",
    heading: "In the presence of the Beloved ﷺ",
    description: "A reverent visual journey through the Rawdah al-Sharifah and the historic interior of Masjid an-Nabawi.",
    notice: "The Sacred Chamber itself is enclosed and is not open for interior photography. These are authentic views of the Rawdah and Masjid an-Nabawi—not false claims of showing inside the blessed chamber.",
    audioTitle: "Mustafa Jaan-e-Rehmat Pe Laakhon Salaam",
    audio: "https://data2.dawateislami.net/download/short-clips/ur/mp3/2019/70441.mp3",
    audioSource: "https://www.dawateislami.net/medialibrary/70441",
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
    audioTitle: "Nazara Ho Darbar Ka Ghaus-e-Azam",
    audio: "https://data2.dawateislami.net/download/manqabat/ur/mp3/2013/9536.mp3",
    audioSource: "https://www.dawateislami.net/medialibrary/9536",
    tour: "https://www.360cities.net/en/image/7-125",
    tourLabel: "Open the 360° shrine tour",
    gallery: [
      {
        image: "https://pbs.twimg.com/media/GFbcCySXcAIEUn8.jpg",
        alt: "Mirrored interior and chandelier above the shrine of Shaykh Abd al-Qadir al-Jilani",
        caption: "The luminous interior beneath the sanctuary",
        source: "https://x.com/iraq_places/status/1753831050554302966",
      },
      {
        image: "https://upload.wikimedia.org/wikipedia/commons/b/b0/Tomb_of_Abdul_Qadir_Jilani%2C_Baghdad.jpg",
        alt: "The blue-tiled sanctuary of Shaykh Abd al-Qadir al-Jilani in Baghdad",
        caption: "The Qadiriyyah sanctuary in Baghdad Sharif",
        source: "https://commons.wikimedia.org/wiki/Category:Mausoleum_of_Abdul-Qadir_Gilani",
      },
      {
        image: "https://noori.org/images/elements/slider/1742457547-11539.jpg",
        alt: "A devotional view featuring the Baghdad sanctuary",
        caption: "Baghdad Sharif in Noori’s original visual heritage",
        source: "https://noori.org/",
        position: "50% center",
      },
    ],
  },
  {
    place: "Bareilly Sharif",
    heading: "In the city of Ala Hazrat",
    description: "A respectful view of the resting place and spiritual home of Imam Ahmad Raza Khan رحمه الله in Bareilly Sharif.",
    notice: "Every selected image is focused on the sanctuary and its architecture, with no photographs of people displayed.",
    audioTitle: "Maslak-e-Ala Hazrat Salamat Rahe",
    audio: "https://data2.dawateislami.net/download/manqabat/ur/mp3/2013/9533.mp3",
    audioSource: "https://www.dawateislami.net/medialibrary/9533",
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
      {
        image: "https://noori.org/images/elements/slider/1742457547-11539.jpg",
        alt: "A devotional view featuring the Bareilly Sharif sanctuary",
        caption: "Bareilly Sharif in Noori’s original visual heritage",
        source: "https://noori.org/",
        position: "0% center",
      },
    ],
  },
];

const services = [
  {
    number: "01",
    title: "Publications",
    text: "Researching, translating and publishing authentic Sunni scholarship for readers around the world.",
  },
  {
    number: "02",
    title: "Welfare",
    text: "Serving families and communities with dignity, compassion and sincere concern for the Ummah.",
  },
  {
    number: "03",
    title: "Judicial guidance",
    text: "Providing access to qualified guidance on matters of Islamic law and everyday religious practice.",
  },
  {
    number: "04",
    title: "Education & Dawah",
    text: "Teaching the beauty of Islam through lessons, outreach, prison work and educational programmes.",
  },
];

const nobleChain = [
  "Huzoor Ghaus-e-Azam Shaykh Abd al-Qadir al-Jilani",
  "Sultan-ul-Hind Khwaja Ghareeb Nawaz",
  "Hazrat Sayyid Aal-e-Rasool Marahrawi",
  "Ala Hazrat Imam Ahmad Raza Khan",
  "Hujjat-ul-Islam Huzoor Hamid Raza Khan",
  "Ghaus-ul-Waqt Huzoor Mufti-e-Azam Hind",
  "Huzoor Sadrush Shariah Allama Amjad Ali Azmi",
  "Huzoor Muhaddith-e-Kabeer Allama Zia-ul-Mustafa Qaadiri",
  "Hazrat Allama Tehseen Raza Khan",
  "Mujahid-e-Ahl-e-Sunnat Sayyid Shah Turab-ul-Haq Qaadiri",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleBookCount, setVisibleBookCount] = useState(18);
  const [activeMessage, setActiveMessage] = useState(0);
  const [activeTrack, setActiveTrack] = useState(0);
  const [activeExperience, setActiveExperience] = useState<number | null>(null);
  const [activeGalleryImage, setActiveGalleryImage] = useState(0);
  const naatAudioRef = useRef<HTMLAudioElement>(null);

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

  const closeMenu = () => setMenuOpen(false);
  const openExperience = (index: number) => {
    naatAudioRef.current?.pause();
    setActiveGalleryImage(0);
    setActiveExperience(index);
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
    setVisibleBookCount(18);
  }, [activeCategory, query]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setActiveMessage((current) => (current + 1) % messages.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeExperience === null) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveExperience(null);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeExperience]);

  useEffect(() => {
    const audio = naatAudioRef.current;
    if (!audio) return;

    audio.volume = 0.75;

    const removeFallbackListeners = () => {
      document.removeEventListener("pointerdown", startPlayback);
      document.removeEventListener("keydown", startPlayback);
    };

    const startPlayback = () => {
      void audio.play().then(removeFallbackListeners).catch(() => undefined);
    };

    void audio.play().then(removeFallbackListeners).catch(() => {
      document.addEventListener("pointerdown", startPlayback, { once: true });
      document.addEventListener("keydown", startPlayback, { once: true });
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
        <nav className={menuOpen ? "main-nav open" : "main-nav"} aria-label="Primary navigation">
          <a href="#library" onClick={closeMenu}>Library</a>
          <a href="#messages" onClick={closeMenu}>Messages</a>
          <a href="#heritage" onClick={closeMenu}>Our heritage</a>
          <a href="#services" onClick={closeMenu}>Our work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-donate" href="#support" onClick={closeMenu}>Support Noori</a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-shade" />
        <div className="hero-pattern" />
        <div className="hero-content" id="main-content">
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
        <span className="star">✦</span>
        <p>Maslak-e-Ala Hazrat Zinda Baad</p>
        <span className="star">✦</span>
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
            <span>Track {activeTrack + 1} of {alaHazratPlaylist.length} · {selectedTrack.duration} · Autoplay enabled</span>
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

      <section className="messages-section section-pad" id="messages" data-reveal aria-labelledby="messages-title">
        <div className="messages-copy">
          <p className="eyebrow gold">Messages from the heart</p>
          <h2 id="messages-title">Small notes.<br />Enduring truths.</h2>
          <p>
            The beloved messages from the original Noori website, preserved as part of the Centre’s spiritual voice.
          </p>
          <div className="message-controls" aria-label="Choose a message">
            {messages.map((message, index) => (
              <button
                type="button"
                key={message.image}
                className={index === activeMessage ? "active" : ""}
                aria-label={`Show message ${index + 1}: ${message.label}`}
                aria-current={index === activeMessage ? "true" : undefined}
                onClick={() => setActiveMessage(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {message.label}
              </button>
            ))}
          </div>
        </div>
        <div className="message-stage" aria-live="polite">
          <img
            key={messages[activeMessage].image}
            src={messages[activeMessage].image}
            alt={messages[activeMessage].alt}
          />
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
                  style={{ objectPosition: selectedExperience.gallery[activeGalleryImage].position ?? "center" }}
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

              <div className="sacred-thumbnails" aria-label="Choose a gallery image">
                {selectedExperience.gallery.map((image, index) => (
                  <button
                    key={image.image}
                    type="button"
                    className={index === activeGalleryImage ? "active" : ""}
                    onClick={() => setActiveGalleryImage(index)}
                    aria-label={`Show image ${index + 1}: ${image.caption}`}
                    aria-current={index === activeGalleryImage ? "true" : undefined}
                  >
                    <img src={image.image} alt="" style={{ objectPosition: image.position ?? "center" }} />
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
                <audio controls autoPlay preload="metadata" src={selectedExperience.audio}>
                  Your browser does not support audio playback.
                </audio>
                <a href={selectedExperience.audioSource} target="_blank" rel="noreferrer">
                  Recording source ↗
                </a>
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
          <p className="eyebrow green">The living chain</p>
          <h2>Guided by the Awliya.<br />Nurtured by the Akabir.</h2>
          <p>
            Noori follows the Deen-e-Mustafa ﷺ as transmitted through the Sahaba, the great Imams and the Awliya-e-Kamileen—especially the noble Masha’ikh of the Qadiri Razvi tradition.
          </p>
        </div>

        <article className="taajush-feature" data-reveal>
          <div className="taajush-monogram" aria-hidden="true">ت</div>
          <div className="taajush-copy">
            <p>Rahbar-e-Tariqat · Murshid-e-Kareem</p>
            <h3>Huzoor Taajush Shariah</h3>
            <h4>Allama Mufti Muhammad Akhtar Raza Khan Qaadiri Azhari رحمه الله</h4>
            <span>
              The founder of the Centre is the mureed of Huzoor Taajush Shariah and was blessed with Khilaafat and Wikaalat by him. His duas, scholarship and spiritual guidance are central to Noori’s story.
            </span>
            <a href="https://noori.org/resources/view/49/huzoor-taajush-shariah" target="_blank" rel="noreferrer">
              Explore his legacy <b>↗</b>
            </a>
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
          {nobleChain.map((name, index) => (
            <div key={name}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{name}</p>
            </div>
          ))}
        </div>
        <p className="chain-note">
          With reverence for all the Awliya-e-Kamileen and Masha’ikh-e-Izaam represented in Noori’s approved teachings, publications and history.
        </p>
      </section>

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
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, topic or collection…"
            />
            <span className="search-count">{filteredBooks.length.toLocaleString()} titles</span>
          </div>
          <div className="category-row" aria-label="Filter books by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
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
              key={book.title}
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
              <button type="button" onClick={() => { setQuery(""); setActiveCategory("All"); }}>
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
