const catalog = window.NOORI_CATALOG;
const cap = window.Capacitor;
const plugins = cap?.Plugins ?? {};
const Filesystem = plugins.Filesystem;
const FileTransfer = plugins.FileTransfer;
const Preferences = plugins.Preferences;
const Browser = plugins.Browser;
const DATA = "DATA";
const state = {
  savedBooks: new Set(),
  savedNaats: new Set(),
  visibleBooks: 30,
  filteredBooks: catalog.books,
  syncRunning: false,
  cancelSync: false,
  currentBook: null,
  pdf: null,
  pdfPage: 1,
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const toast = $("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function updateNetwork() {
  const online = navigator.onLine;
  const pill = $("#network-pill");
  pill.textContent = online ? "Online" : "Offline ready";
  pill.dataset.online = String(online);
}

function openTab(name) {
  $$("[data-screen]").forEach((screen) => screen.classList.toggle("active", screen.dataset.screen === name));
  $$(".bottom-nav [data-tab]").forEach((button) => {
    const active = button.dataset.tab === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

async function readSavedState() {
  if (!Preferences) return;
  const [books, naats] = await Promise.all([
    Preferences.get({ key: "savedBooks" }),
    Preferences.get({ key: "savedNaats" }),
  ]);
  try { state.savedBooks = new Set(JSON.parse(books.value || "[]")); } catch { state.savedBooks = new Set(); }
  try { state.savedNaats = new Set(JSON.parse(naats.value || "[]")); } catch { state.savedNaats = new Set(); }
}

async function persistSavedState() {
  if (!Preferences) return;
  await Promise.all([
    Preferences.set({ key: "savedBooks", value: JSON.stringify([...state.savedBooks]) }),
    Preferences.set({ key: "savedNaats", value: JSON.stringify([...state.savedNaats]) }),
  ]);
}

async function ensureFolders() {
  if (!Filesystem) return;
  await Promise.allSettled([
    Filesystem.mkdir({ path: "books", directory: DATA, recursive: true }),
    Filesystem.mkdir({ path: "naats", directory: DATA, recursive: true }),
  ]);
}

async function downloadFile(url, path) {
  if (!Filesystem || !FileTransfer) throw new Error("Offline downloads are available in the Android app.");
  if (!navigator.onLine) throw new Error("Connect to the internet to download this item.");
  const destination = await Filesystem.getUri({ path, directory: DATA });
  await FileTransfer.downloadFile({ url, path: destination.uri, progress: false });
}

async function downloadBook(book, quiet = false) {
  if (book.format === "none") throw new Error("No downloadable file is attached to this record on the original Noori site.");
  if (state.savedBooks.has(book.id)) return true;
  if (!quiet) showToast(`Downloading “${book.title}”…`);
  await downloadFile(book.download, bookPath(book));
  state.savedBooks.add(book.id);
  await persistSavedState();
  if (!quiet) {
    showToast("Book saved for offline reading.");
    renderBooks();
  }
  return true;
}

async function downloadNaat(track, quiet = false) {
  if (state.savedNaats.has(track.id)) return true;
  if (!quiet) showToast(`Saving “${track.title}”…`);
  await downloadFile(track.url, `naats/${track.id}.mp3`);
  state.savedNaats.add(track.id);
  await persistSavedState();
  if (!quiet) {
    showToast("Recording saved for offline listening.");
    renderTracks();
  }
  return true;
}

async function fileSource(path) {
  const result = await Filesystem.getUri({ path, directory: DATA });
  return cap.convertFileSrc(result.uri);
}

function bookPath(book) {
  return `books/${book.id}.${book.format}`;
}

function categoryOptions() {
  const categories = [...new Set(catalog.books.map((book) => book.category))].sort();
  const select = $("#category-filter");
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.append(option);
  }
}

function applyBookFilters() {
  const term = $("#book-search").value.trim().toLowerCase();
  const category = $("#category-filter").value;
  state.filteredBooks = catalog.books.filter((book) => {
    const categoryMatch = category === "all" || book.category === category;
    const textMatch = !term || `${book.title} ${book.category}`.toLowerCase().includes(term);
    return categoryMatch && textMatch;
  });
  state.visibleBooks = 30;
  renderBooks();
}

function renderBooks() {
  const grid = $("#book-grid");
  grid.textContent = "";
  const books = state.filteredBooks.slice(0, state.visibleBooks);
  books.forEach((book, index) => {
    const saved = state.savedBooks.has(book.id);
    const sourceOnly = book.format === "none";
    const card = document.createElement("article");
    card.className = `book-card${saved ? " saved" : ""}`;
    card.innerHTML = `
      <span class="book-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="book-category">${escapeHtml(book.category)}</span>
      <h2>${escapeHtml(book.title)}</h2>
      <div class="book-actions">
        <button class="read-book" type="button">${sourceOnly ? "View source record" : saved ? "Read offline" : "Download & read"}</button>
        <button class="save-book${sourceOnly ? " hidden" : ""}" type="button" aria-label="${saved ? "Saved offline" : "Save book offline"}">${saved ? "✓" : "↓"}</button>
      </div>`;
    $(".read-book", card).addEventListener("click", () => openBook(book));
    $(".save-book", card).addEventListener("click", async () => {
      if (saved) return showToast("This book is already saved offline.");
      try { await downloadBook(book); } catch (error) { showToast(error.message || "Book download failed."); }
    });
    grid.append(card);
  });
  $("#book-result-count").textContent = `${state.filteredBooks.length} publication${state.filteredBooks.length === 1 ? "" : "s"}`;
  $("#book-offline-count").textContent = `${state.savedBooks.size} saved offline`;
  $("#load-more").classList.toggle("hidden", state.visibleBooks >= state.filteredBooks.length);
}

function renderTracks() {
  const list = $("#track-list");
  list.textContent = "";
  catalog.naats.forEach((track, index) => {
    const saved = state.savedNaats.has(track.id);
    const row = document.createElement("article");
    row.className = `track${saved ? " saved" : ""}`;
    row.innerHTML = `
      <button class="track-play" type="button" aria-label="Play ${escapeHtml(track.title)}">▶</button>
      <div><h3>${escapeHtml(track.title)}</h3><p>${String(index + 1).padStart(2, "0")} · ${escapeHtml(track.subtitle)}</p></div>
      <div class="track-actions"><span>${track.duration}</span><button class="save-track" type="button" aria-label="${saved ? "Saved offline" : "Save recording offline"}">${saved ? "✓" : "↓"}</button></div>`;
    $(".track-play", row).addEventListener("click", () => playTrack(track));
    $(".save-track", row).addEventListener("click", async () => {
      if (saved) return showToast("This recording is already saved offline.");
      try { await downloadNaat(track); } catch (error) { showToast(error.message || "Recording download failed."); }
    });
    list.append(row);
  });
}

async function playTrack(track) {
  const player = $("#audio-player");
  try {
    if (state.savedNaats.has(track.id)) {
      player.src = await fileSource(`naats/${track.id}.mp3`);
    } else if (navigator.onLine) {
      player.src = track.url;
    } else {
      showToast("Save this recording while online before listening offline.");
      return;
    }
    $("#now-title").textContent = track.title;
    $("#now-subtitle").textContent = `${track.subtitle} · ${state.savedNaats.has(track.id) ? "playing offline" : "streaming"}`;
    await player.play();
  } catch {
    showToast("This recording could not be played. Try saving it offline first.");
  }
}

let pdfjs;
async function loadPdfJs() {
  if (!pdfjs) {
    pdfjs = await import("./vendor/pdfjs/pdf.mjs");
    pdfjs.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdfjs/pdf.worker.mjs", import.meta.url).toString();
  }
  return pdfjs;
}

async function openBook(book) {
  if (book.format === "none") {
    if (!navigator.onLine) return showToast("This source record has no attached file and needs an internet connection.");
    if (Browser) await Browser.open({ url: book.page });
    else window.open(book.page, "_blank", "noopener");
    return;
  }
  state.currentBook = book;
  $("#pdf-title").textContent = book.title;
  $("#pdf-viewer").classList.remove("hidden");
  $("#pdf-message").classList.remove("hidden");
  $("#pdf-message").textContent = state.savedBooks.has(book.id) ? "Opening saved book…" : "Downloading book for offline reading…";
  document.body.style.overflow = "hidden";
  try {
    if (!state.savedBooks.has(book.id)) await downloadBook(book, true);
    const source = await fileSource(bookPath(book));
    if (book.format === "docx") await renderDocx(source);
    else {
      $("#pdf-viewer").classList.remove("docx-mode");
      $("#docx-content").classList.add("hidden");
      $("#pdf-canvas").classList.remove("hidden");
      const lib = await loadPdfJs();
      state.pdf = await lib.getDocument(source).promise;
      state.pdfPage = 1;
      await renderPdfPage();
    }
    $("#pdf-message").classList.add("hidden");
    renderBooks();
  } catch (error) {
    $("#pdf-message").textContent = error.message || "This book could not be opened.";
  }
}

async function renderDocx(source) {
  const response = await fetch(source);
  const arrayBuffer = await response.arrayBuffer();
  const result = await window.mammoth.convertToHtml({ arrayBuffer });
  const parsed = new DOMParser().parseFromString(result.value, "text/html");
  parsed.querySelectorAll("script, iframe, object, embed").forEach((node) => node.remove());
  parsed.querySelectorAll("*").forEach((node) => {
    [...node.attributes].forEach((attribute) => {
      if (/^on/i.test(attribute.name) || (/^(?:href|src)$/i.test(attribute.name) && /^javascript:/i.test(attribute.value))) node.removeAttribute(attribute.name);
    });
  });
  const container = $("#docx-content");
  container.replaceChildren(...parsed.body.childNodes);
  container.classList.remove("hidden");
  $("#pdf-canvas").classList.add("hidden");
  $("#pdf-viewer").classList.add("docx-mode");
  $("#pdf-page-status").textContent = "Offline document";
}

async function renderPdfPage() {
  if (!state.pdf) return;
  const page = await state.pdf.getPage(state.pdfPage);
  const stage = $("#pdf-stage");
  const canvas = $("#pdf-canvas");
  const baseViewport = page.getViewport({ scale: 1 });
  const scale = Math.min(2.2, Math.max(1, (stage.clientWidth - 32) / baseViewport.width));
  const viewport = page.getViewport({ scale });
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(viewport.width * ratio);
  canvas.height = Math.floor(viewport.height * ratio);
  canvas.style.width = `${viewport.width}px`;
  canvas.style.height = `${viewport.height}px`;
  const context = canvas.getContext("2d");
  await page.render({ canvasContext: context, viewport, transform: ratio === 1 ? null : [ratio, 0, 0, ratio, 0, 0] }).promise;
  $("#pdf-page-status").textContent = `Page ${state.pdfPage} of ${state.pdf.numPages}`;
  $("#pdf-prev").disabled = state.pdfPage <= 1;
  $("#pdf-next").disabled = state.pdfPage >= state.pdf.numPages;
  stage.scrollTo(0, 0);
}

function closePdf() {
  $("#pdf-viewer").classList.add("hidden");
  document.body.style.overflow = "";
  state.pdf?.destroy?.();
  state.pdf = null;
  $("#docx-content").replaceChildren();
  $("#pdf-viewer").classList.remove("docx-mode");
}

async function downloadCompleteLibrary(includeBooks = true, includeNaats = true) {
  if (state.syncRunning) return;
  if (!Filesystem) return showToast("Install the Android app to use offline downloads.");
  state.syncRunning = true;
  state.cancelSync = false;
  const items = [
    ...(includeBooks ? catalog.books.filter((book) => book.format !== "none" && !state.savedBooks.has(book.id)).map((item) => ({ type: "book", item })) : []),
    ...(includeNaats ? catalog.naats.filter((track) => !state.savedNaats.has(track.id)).map((item) => ({ type: "naat", item })) : []),
  ];
  const total = items.length;
  let complete = 0;
  let failures = 0;
  $("#sync-progress").classList.remove("hidden");
  $("#pause-download").classList.remove("hidden");
  $("#sync-bar").max = Math.max(total, 1);
  $("#sync-bar").value = 0;
  $("#sync-count").textContent = `0 / ${total}`;
  for (const entry of items) {
    if (state.cancelSync) break;
    $("#sync-label").textContent = entry.type === "book" ? `Saving book: ${entry.item.title}` : `Saving kalaam: ${entry.item.title}`;
    try {
      if (entry.type === "book") await downloadBook(entry.item, true);
      else await downloadNaat(entry.item, true);
    } catch {
      failures += 1;
    }
    complete += 1;
    $("#sync-bar").value = complete;
    $("#sync-count").textContent = `${complete} / ${total}`;
  }
  state.syncRunning = false;
  $("#pause-download").classList.add("hidden");
  renderBooks();
  renderTracks();
  if (state.cancelSync) {
    $("#sync-label").textContent = "Paused. Tap download again to continue.";
    showToast("Offline download paused. Your progress is saved.");
  } else {
    $("#sync-label").textContent = failures ? `Finished with ${failures} item${failures === 1 ? "" : "s"} to retry.` : "Your complete Noori library is available offline.";
    showToast(failures ? "Download finished. Tap again later to retry missing items." : "The complete library is ready offline.");
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
}

async function openOnlineSite() {
  const url = "https://noori-research-centre.mohomedk.chatgpt.site/?app=android";
  if (Browser) await Browser.open({ url });
  else window.open(url, "_blank", "noopener");
}

function wireEvents() {
  $$('[data-tab]').forEach((button) => button.addEventListener("click", () => openTab(button.dataset.tab)));
  window.addEventListener("online", updateNetwork);
  window.addEventListener("offline", updateNetwork);
  $("#book-search").addEventListener("input", applyBookFilters);
  $("#category-filter").addEventListener("change", applyBookFilters);
  $("#load-more").addEventListener("click", () => { state.visibleBooks += 30; renderBooks(); });
  $("#open-site").addEventListener("click", openOnlineSite);
  $("#download-all").addEventListener("click", () => $("#offline-dialog").showModal());
  $$('[data-close-dialog]').forEach((button) => button.addEventListener("click", () => $("#offline-dialog").close()));
  $("#confirm-download-all").addEventListener("click", () => { $("#offline-dialog").close(); downloadCompleteLibrary(true, true); });
  $("#pause-download").addEventListener("click", () => { state.cancelSync = true; $("#sync-label").textContent = "Pausing after the current file…"; });
  $("#download-all-naats").addEventListener("click", () => downloadCompleteLibrary(false, true));
  $("#close-pdf").addEventListener("click", closePdf);
  $("#pdf-prev").addEventListener("click", async () => { if (state.pdfPage > 1) { state.pdfPage -= 1; await renderPdfPage(); } });
  $("#pdf-next").addEventListener("click", async () => { if (state.pdf && state.pdfPage < state.pdf.numPages) { state.pdfPage += 1; await renderPdfPage(); } });
  $("#pdf-download").addEventListener("click", () => showToast("This book is saved securely inside the app."));
  document.addEventListener("backbutton", (event) => {
    event.preventDefault();
    if (!$("#pdf-viewer").classList.contains("hidden")) closePdf();
    else openTab("home");
  });
}

async function init() {
  updateNetwork();
  categoryOptions();
  wireEvents();
  await ensureFolders();
  await readSavedState();
  renderBooks();
  renderTracks();
}

init();
