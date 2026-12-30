/* =====================================================================
   Windrad Start – Logik (v1.1)
   Einstellungen liegen in browser.storage.local.
   ===================================================================== */
"use strict";

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
};
const uid = () => Math.random().toString(36).slice(2, 10);

/* --- Übersetzungen --------------------------------------------------- */
const I18N = {
  en: {
    tabTitle: "New tab", search: "Search", searchPlaceholder: "Search with {engine} or enter address",
    searchSwitch: "Switch search engine", searchClear: "Clear search",
    quickLinks: "Quick links", newNote: "New note", openSettings: "Open settings", closeSettings: "Close settings",
    settings: "Settings", general: "General", language: "Language", yourName: "Your name", showSeconds: "Show seconds",
    widgets: "Widgets", resetPositions: "Reset widget positions",
    w_clock: "Clock", w_greeting: "Greeting and date", w_search: "Search bar", w_links: "Quick links",
    w_notes: "Notes", w_todo: "To-do list", w_shields: "Tracker statistics",
    shieldsTitle: "Tracker statistics", shieldsBlocked: "Trackers blocked", shieldsSaved: "Data saved", shieldsTime: "Time saved",
    shieldsSettings: "Configure tracker statistics", shieldsShowTitle: "Show title",
    shModalSub: "Live breakdown", shCatTitle: "Breakdown by category", shLiveCap: "live",
    shCatTrackers: "Trackers & analytics", shCatAds: "Ads", shCatSocial: "Social & widgets", shCatOther: "Scripts & other",
    shWeekTitle: "Last 7 days", sh30dTitle: "Last 30 days", sh90dTitle: "Last 90 days (weekly)", shAllTrendTitle: "Recent activity (30 days)",
    shRangeLbl: "Timeframe", shRangeAll: "All time",
    shTopHosts: "Top blocked domains",
    shEmptyNote: "Category data fills in automatically as live blocks are recorded.",
    shClickHint: "Click for details · drag to move",
    tabFavicon: "Tab icon", tabFaviconUpload: "Upload icon", tabFaviconEmoji: "Emoji icon",
    tileSize: "Tile size", showNames: "Show names", category: "Category", categoryName: "Category name",
    addCategory: "Add category", deleteCategory: "Delete category", newCategory: "New category",
    confirmDeleteCat: "Delete the category “{name}” and its {n} quick links?",
    perRow: "Per row", maxLinks: "Max. quick links", name: "Name", address: "Address", addLink: "Add quick link",
    remove: "Remove {name}", shownOf: "{shown} of {total} shown",
    noLinks: "No quick links in this category yet. Add some in the settings.",
    background: "Background", chooseImage: "Choose image", useGradient: "Use theme gradient", dim: "Dim", blur: "Blur",
    notePlaceholder: "Write something …", deleteNote: "Delete note", moveHint: "Drag to move",
    todoTitle: "To-do", todoAdd: "New task + Enter", todoEmpty: "Nothing to do.", deleteTask: "Delete task",
    greetNight: "Good night", greetMorning: "Good morning", greetDay: "Good afternoon", greetEvening: "Good evening",
    today: ". Today is {date}.",
    gearHover: "Show settings button only on hover", favorites: "Favorites",
    tileDesign: "Tile design", shape: "Shape", style: "Style",
    st_glass: "Glass", st_dock: "Dock", st_pill: "Pill", st_bento: "Bento",
    st_elevated: "Elevated", st_solid: "Solid", st_outline: "Outline", st_minimal: "Minimal",
    sh_card: "Card", sh_circle: "Circle", sh_squircle: "Squircle", sh_cloud: "Cloud",
    sh_clover: "Clover", sh_flower: "Flower", sh_burst: "Burst", sh_hexagon: "Hexagon",
    glassStrength: "Glass strength", glassBlur: "Glass blur", tileBgAlpha: "Background opacity", tileBgBlur: "Background blur", glassBorder: "Border",
    showAddTile: "Show “+” tile", addTile: "Add", toggleLink: "Show {name}",
    listEmpty: "No quick links yet. Add your first one below.",
    backup: "Backup", backupHint: "Saves all settings, quick links, notes and to-dos to a file.",
    colors: "Colors", color1: "Color 1", color2: "Color 2", resetColors: "Reset to pink / teal",
    ownIcon: "Own icon", ownIconHint: "Own icon (optional). Without one, the site's icon is used.",
    removeIcon: "Remove own icon", changeIcon: "Change icon of {name}",
    linksPos: "Position", pos_below: "Below search", pos_above: "Above search", pos_free: "Free",
    posFreeHint: "Hover over the quick links and drag them by the handle on the left.",
    copyLink: "Copy link", shortcut: "Shortcut", reset: "Reset", pressKeys: "Press keys …",
    shortcutSaved: "Shortcut saved.", shortcutInvalid: "Use Ctrl or Alt plus a letter, number or F-key, e.g. Ctrl+Alt+C.",
    shortcutNeedsExt: "Only works when installed as an extension.",
    shortcutConflict: "{key} is also used by Firefox ({what}). Firefox may ignore it, better pick another one.",
    showToast: "Show “Link copied”", toastPos: "Notification position",
    tp_tr: "Top right", tp_t: "Top", tp_br: "Bottom right", tp_b: "Bottom",
    cleanUrl: "Remove tracking parameters (utm_ …)", preview: "Preview", linkCopied: "Link copied",
    moveUp: "Move {name} up", moveDown: "Move {name} down", dragToSort: "Drag to reorder",
    clock: "Clock", clockSize: "Size", clockLock: "Lock clock",
    clockHint: "Unlocked: drag the clock anywhere. Locked: it stays put and can't be clicked.",
    clockReset: "Move clock back to the top", copyOn: "Copy the page address with a shortcut",
    version: "Version {v}",
    export: "Export", import: "Import", imported: "Backup imported.", importFailed: "This file is not a valid backup.",
  },
  de: {
    tabTitle: "Neuer Tab", search: "Suchen", searchPlaceholder: "Mit {engine} suchen oder Adresse eingeben",
    searchSwitch: "Suchmaschine wechseln", searchClear: "Suche leeren",
    quickLinks: "Schnellzugriff", newNote: "Neue Notiz", openSettings: "Einstellungen öffnen", closeSettings: "Einstellungen schließen",
    settings: "Einstellungen", general: "Allgemein", language: "Sprache", yourName: "Dein Name", showSeconds: "Sekunden anzeigen",
    widgets: "Widgets", resetPositions: "Widget-Positionen zurücksetzen",
    w_clock: "Uhr", w_greeting: "Begrüßung und Datum", w_search: "Suchleiste", w_links: "Schnellzugriff",
    w_notes: "Notizen", w_todo: "To-do-Liste", w_shields: "Tracker-Statistik",
    shieldsTitle: "Tracker-Statistik", shieldsBlocked: "Tracker blockiert", shieldsSaved: "Daten gespart", shieldsTime: "Zeit gespart",
    shieldsSettings: "Tracker-Statistik konfigurieren", shieldsShowTitle: "Titel anzeigen",
    shModalSub: "Live-Auswertung", shCatTitle: "Aufschlüsselung nach Kategorie", shLiveCap: "live",
    shCatTrackers: "Tracker & Analyse", shCatAds: "Werbung", shCatSocial: "Social & Widgets", shCatOther: "Skripte & Sonstiges",
    shWeekTitle: "Letzte 7 Tage", sh30dTitle: "Letzte 30 Tage", sh90dTitle: "Letzte 90 Tage (Wochen)", shAllTrendTitle: "Aktivität (letzte 30 Tage)",
    shRangeLbl: "Zeitraum", shRangeAll: "Gesamt",
    shTopHosts: "Häufigste blockierte Domains",
    shEmptyNote: "Die Kategorien füllen sich automatisch, sobald neue Blocks live erkannt werden.",
    shClickHint: "Klicken für Details · Ziehen zum Verschieben",
    tabFavicon: "Tab-Icon", tabFaviconUpload: "Icon hochladen", tabFaviconEmoji: "Emoji-Icon",
    tileSize: "Kachelgröße", showNames: "Namen anzeigen", category: "Kategorie", categoryName: "Name der Kategorie",
    addCategory: "Kategorie hinzufügen", deleteCategory: "Kategorie löschen", newCategory: "Neue Kategorie",
    confirmDeleteCat: "Kategorie „{name}“ mit {n} Schnellzugriffen löschen?",
    perRow: "Pro Reihe", maxLinks: "Max. Schnellzugriffe", name: "Name", address: "Adresse", addLink: "Schnellzugriff hinzufügen",
    remove: "{name} entfernen", shownOf: "{shown} von {total} angezeigt",
    noLinks: "Noch keine Schnellzugriffe in dieser Kategorie. Füge in den Einstellungen welche hinzu.",
    background: "Hintergrund", chooseImage: "Bild wählen", useGradient: "Theme-Verlauf nutzen", dim: "Abdunkeln", blur: "Unschärfe",
    notePlaceholder: "Schreib etwas …", deleteNote: "Notiz löschen", moveHint: "Ziehen zum Verschieben",
    todoTitle: "To-do", todoAdd: "Neue Aufgabe + Enter", todoEmpty: "Nichts zu tun.", deleteTask: "Aufgabe löschen",
    greetNight: "Gute Nacht", greetMorning: "Guten Morgen", greetDay: "Guten Tag", greetEvening: "Guten Abend",
    today: ". Heute ist {date}.",
    gearHover: "Einstellungs-Knopf nur beim Drüberfahren zeigen", favorites: "Favoriten",
    tileDesign: "Kachel-Design", shape: "Form", style: "Stil",
    st_glass: "Glas", st_dock: "Dock", st_pill: "Pille", st_bento: "Bento",
    st_elevated: "Erhaben", st_solid: "Deckend", st_outline: "Umriss", st_minimal: "Minimal",
    sh_card: "Karte", sh_circle: "Kreis", sh_squircle: "Squircle", sh_cloud: "Wolke",
    sh_clover: "Kleeblatt", sh_flower: "Blume", sh_burst: "Stern", sh_hexagon: "Sechseck",
    glassStrength: "Glas-Stärke", glassBlur: "Glas-Unschärfe", tileBgAlpha: "Hintergrund-Deckkraft", tileBgBlur: "Hintergrund-Unschärfe", glassBorder: "Rahmen",
    showAddTile: "„+“-Kachel anzeigen", addTile: "Hinzufügen", toggleLink: "{name} anzeigen",
    listEmpty: "Noch keine Schnellzugriffe. Füge unten den ersten hinzu.",
    backup: "Sicherung", backupHint: "Speichert alle Einstellungen, Schnellzugriffe, Notizen und To-dos in eine Datei.",
    colors: "Farben", color1: "Farbe 1", color2: "Farbe 2", resetColors: "Auf Pink / Teal zurücksetzen",
    ownIcon: "Eigenes Icon", ownIconHint: "Eigenes Icon (optional). Ohne wird das Icon der Seite genutzt.",
    removeIcon: "Eigenes Icon entfernen", changeIcon: "Icon von {name} ändern",
    linksPos: "Position", pos_below: "Unter der Suche", pos_above: "Über der Suche", pos_free: "Frei",
    posFreeHint: "Fahr über den Schnellzugriff und zieh ihn am Griff links an die gewünschte Stelle.",
    copyLink: "Link kopieren", shortcut: "Tastenkürzel", reset: "Zurücksetzen", pressKeys: "Tasten drücken …",
    shortcutSaved: "Tastenkürzel gespeichert.", shortcutInvalid: "Nimm Strg oder Alt plus Buchstabe, Zahl oder F-Taste, z. B. Strg+Alt+C.",
    shortcutNeedsExt: "Funktioniert nur, wenn die Erweiterung installiert ist.",
    shortcutConflict: "{key} nutzt auch Firefox ({what}). Firefox ignoriert es eventuell, nimm besser ein anderes.",
    showToast: "„Link kopiert“ anzeigen", toastPos: "Position des Hinweises",
    tp_tr: "Oben rechts", tp_t: "Oben", tp_br: "Unten rechts", tp_b: "Unten",
    cleanUrl: "Tracking-Parameter entfernen (utm_ …)", preview: "Vorschau", linkCopied: "Link kopiert",
    moveUp: "{name} nach oben", moveDown: "{name} nach unten", dragToSort: "Ziehen zum Sortieren",
    clock: "Uhr", clockSize: "Größe", clockLock: "Uhr fixieren",
    clockHint: "Nicht fixiert: Uhr an eine beliebige Stelle ziehen. Fixiert: Sie bleibt stehen und lässt sich nicht anklicken.",
    clockReset: "Uhr wieder nach oben setzen", copyOn: "Seitenadresse per Tastenkürzel kopieren",
    version: "Version {v}",
    export: "Exportieren", import: "Importieren", imported: "Sicherung importiert.", importFailed: "Diese Datei ist keine gültige Sicherung.",
  },
};
function t(key, vars = {}) {
  let s = (I18N[S.lang] || I18N.en)[key] ?? I18N.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}
function applyI18n() {
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t(e.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((e) => { e.placeholder = t(e.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach((e) => { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
  document.querySelectorAll("[data-i18n-title]").forEach((e) => { e.title = t(e.dataset.i18nTitle); });
  if (typeof syncSearchUi === "function") syncSearchUi();
}

/* --- Speicher -------------------------------------------------------- */
const hasExt = typeof browser !== "undefined" && browser.storage && browser.storage.local;
// inside Windrad Flow "notes" are Flow's notes per page -> Start keeps its own key
const SKEY = (k) => (k === "notes" ? "startNotes" : k);
const store = {
  async get(key, fallback) {
    key = SKEY(key);
    try {
      if (hasExt) {
        const r = await browser.storage.local.get(key);
        return r[key] !== undefined ? r[key] : fallback;
      }
      const v = localStorage.getItem(key);
      return v !== null ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  async set(key, value) {
    key = SKEY(key);
    try {
      if (hasExt) await browser.storage.local.set({ [key]: value });
      else localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { console.error("Save failed:", e); }
  },
};
// Werte, die sofort beim Öffnen gebraucht werden, zusätzlich im schnellen
// localStorage zwischenspeichern -> Uhr, Begrüßung, Suche & Schnellzugriffe ohne Wartezeit
const QUICK_KEYS = [
  "lang", "name", "seconds", "widgets", "dim", "blur", "clockSize", "clockLock",
  "positions", "linksPos", "searchEngine",
  "shieldsStyle", "shieldsRange", "shieldsSize", "shieldsAlpha", "shieldsBlur", "shieldsBorder", "shieldsShowTitle",
  "tileSize", "tileShape", "tileStyle", "glass", "tileBgAlpha", "tileBlur", "tileBorder", "showNames", "addTile", "activeCat",
];
function compactQuickCategories(cats) {
  if (!Array.isArray(cats)) return undefined;
  return cats.map((c) => ({
    id: c.id, name: c.name, perRow: c.perRow, max: c.max,
    links: Array.isArray(c.links) ? c.links.map((l) => {
      const out = { name: l.name, url: l.url };
      if (l.off) out.off = true;
      if (l.icon && l.icon.length <= 24000) out.icon = l.icon;
      return out;
    }) : [],
  }));
}
function saveQuick() {
  try {
    const q = {};
    for (const k of QUICK_KEYS) q[k] = S[k];
    q.categories = compactQuickCategories(S.categories);
    localStorage.setItem("windrad-quick", JSON.stringify(q));
  } catch {}
}
const save = (key) => {
  if (QUICK_KEYS.includes(key) || key === "categories") saveQuick();
  return store.set(key, S[key]);
};

/* --- Standardwerte --------------------------------------------------- */
const DEFAULTS = {
  lang: "en",
  name: "",
  seconds: false,
  widgets: { clock: true, greeting: true, search: true, links: true, notes: true, todo: false, shields: true },
  color1: "#ff7a95",   // Pink
  color2: "#4fe3e0",   // Teal
  dim: 35,
  blur: 0,
  tileSize: "m",
  tileShape: "card",
  tileStyle: "glass",
  glass: 6,
  tileBgAlpha: 72,
  tileBlur: 18,
  tileBorder: true,
  showNames: true,
  addTile: true,
  gearHover: false,
  linksPos: "below",        // below | above | free
  searchEngine: "google",
  copyToast: true,
  toastPos: "top-right",
  copyClean: true,
  copyEnabled: true,
  copyShortcut: "",          // gemerkt, solange "Link kopieren" aus ist
  clockSize: 160,
  clockLock: false,
  shieldsStyle: "glass",
  shieldsRange: "all",
  shieldsSize: "m",
  shieldsAlpha: 52,
  shieldsBlur: 18,
  shieldsBorder: true,
  shieldsShowTitle: true,
  tabFavicon: "",
  // Standard: keine Schnellzugriffe, der Nutzer legt sie selbst an
  categories: [{ id: "main", name: "", perRow: 6, max: 12, links: [] }],
  activeCat: "main",
  notes: [],
  todo: [],
  positions: {},
};
const S = {};

async function loadSettings() {
  // Alle Einstellungen, Theme, Favicon-Cache und Legacy-Tiles mit EINEM einzigen
  // storage.local.get-Aufruf lesen (statt 4 seriellen Round-Trips beim Tab-Start)
  const keys = [...Object.keys(DEFAULTS), "city", "weatherCache"];
  const extraKeys = ["tiles", "startFavCache", "theme", "customThemes", "shieldStats"];
  let all = {};
  let rawExt = {};
  try {
    if (hasExt) {
      rawExt = await browser.storage.local.get([...keys.map(SKEY), ...extraKeys]);
      for (const k of keys) if (rawExt[SKEY(k)] !== undefined) all[k] = rawExt[SKEY(k)];
    } else {
      for (const k of keys) { const v = localStorage.getItem(k); if (v !== null) all[k] = JSON.parse(v); }
      const legacyTiles = localStorage.getItem("tiles");
      if (legacyTiles !== null) rawExt.tiles = JSON.parse(legacyTiles);
    }
  } catch {}
  for (const k of Object.keys(DEFAULTS)) S[k] = all[k] !== undefined ? all[k] : structuredClone(DEFAULTS[k]);
  if (all.tabFavicon === undefined) {
    try {
      const cachedFav = localStorage.getItem("sora-tab-favicon");
      if (cachedFav) S.tabFavicon = cachedFav;
    } catch {}
  }
  S.widgets = { ...DEFAULTS.widgets, ...S.widgets };
  delete S.widgets.weather;
  if (hasExt) {
    S.theme = rawExt.theme || "windrad";
    S.customThemes = Array.isArray(rawExt.customThemes) ? rawExt.customThemes : [];
    S.shieldStats = rawExt.shieldStats && typeof rawExt.shieldStats === "object" ? rawExt.shieldStats : null;
    if (rawExt.startFavCache && typeof rawExt.startFavCache === "object") {
      favCache = { ...rawExt.startFavCache, ...favCache };
      try { localStorage.setItem(FAV_CACHE_LS, JSON.stringify(favCache)); } catch {}
    }
  }
  // Reste aus alten Versionen nur einmal wegräumen
  if (hasExt && ("city" in all || "weatherCache" in all)) browser.storage.local.remove(["city", "weatherCache"]);

  // Übernahme aus v1.0 (eine einzige Kachel-Liste)
  const old = rawExt.tiles;
  if (old && Array.isArray(old)) {
    S.categories = [{ id: uid(), name: "", perRow: 6, max: 24, links: old }];
    S.activeCat = S.categories[0].id;
    await save("categories"); await save("activeCat");
    await store.set("tiles", null);
  }
  if (!S.categories.length) S.categories = structuredClone(DEFAULTS.categories);
  if (!S.categories.some((c) => c.id === S.activeCat)) S.activeCat = S.categories[0].id;
  saveQuick();
}

/* --- Sichtbarkeit der Widgets ---------------------------------------- */
function applyWidgets() {
  const w = S.widgets;
  $("clock").classList.toggle("hidden", !w.clock);
  $("greeting").classList.toggle("hidden", !w.greeting);
  $("search").classList.toggle("hidden", !w.search);
  $("links").classList.toggle("hidden", !w.links);
  $("add-note").classList.toggle("hidden", !w.notes);
  requestAnimationFrame(layoutFree);
  renderFloating();
}

/* --- Uhr & Begrüßung ------------------------------------------------- */
function greetingFor(h) {
  if (h < 5)  return t("greetNight");
  if (h < 11) return t("greetMorning");
  if (h < 18) return t("greetDay");
  return t("greetEvening");
}
function tick() {
  const locale = S.lang === "de" ? "de-DE" : "en-GB";
  const now = new Date();
  const opts = { hour: "2-digit", minute: "2-digit", hour12: false };
  if (S.seconds) opts.second = "2-digit";
  $("clock").textContent = now.toLocaleTimeString(locale, opts);

  const date = now.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" });
  const g = $("greeting");
  g.textContent = "";
  const hello = el("strong", "", S.name ? `${greetingFor(now.getHours())}, ${S.name}` : greetingFor(now.getHours()));
  g.append(hello, document.createTextNode(t("today", { date })));
}
let clockTimer = null;
function scheduleClock() {
  if (clockTimer) { clearTimeout(clockTimer); clockTimer = null; }
  if (document.hidden) return;
  const now = Date.now();
  const delay = S.seconds ? (1000 - (now % 1000)) : (60000 - (now % 60000));
  clockTimer = setTimeout(() => {
    clockTimer = null;
    if (!document.hidden) { tick(); scheduleClock(); }
  }, Math.max(50, delay));
}
function startClock() {
  tick();
  scheduleClock();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (clockTimer) { clearTimeout(clockTimer); clockTimer = null; }
  } else {
    tick();
    scheduleClock();
  }
});

/* --- Suche ------------------------------------------------------------ */
const SEARCH_ENGINES = [
  { id: "google",    name: "Google",     url: "https://www.google.com/search?q=%s" },
  { id: "ddg",       name: "DuckDuckGo", url: "https://duckduckgo.com/?q=%s" },
  { id: "brave",     name: "Brave",      url: "https://search.brave.com/search?q=%s" },
  { id: "youtube",   name: "YouTube",    url: "https://www.youtube.com/results?search_query=%s" },
  { id: "startpage", name: "Startpage",  url: "https://www.startpage.com/do/search?q=%s" },
  { id: "bing",      name: "Bing",       url: "https://www.bing.com/search?q=%s" },
  { id: "ecosia",    name: "Ecosia",     url: "https://www.ecosia.org/search?q=%s" },
];
const activeEngine = () => SEARCH_ENGINES.find((e) => e.id === S.searchEngine) || SEARCH_ENGINES[0];

function syncSearchUi() {
  const eng = activeEngine();
  const qEl = $("q");
  const form = $("search");
  const lbl = $("search-engine-label");
  const engBtn = $("search-engine");
  const clearBtn = $("search-clear");
  if (lbl) lbl.textContent = eng.name;
  if (engBtn) {
    engBtn.title = `${eng.name} · ${t("searchSwitch")}`;
    engBtn.setAttribute("aria-label", `${eng.name} – ${t("searchSwitch")}`);
  }
  if (qEl) qEl.placeholder = t("searchPlaceholder", { engine: eng.name });
  const hasVal = !!(qEl && qEl.value.trim().length);
  if (form) form.classList.toggle("has-value", hasVal);
  if (clearBtn) {
    clearBtn.classList.toggle("hidden", !hasVal);
    clearBtn.setAttribute("aria-label", t("searchClear"));
  }
}

function looksLikeUrl(text) {
  return /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/i.test(text) && !/\s/.test(text);
}
$("search").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("q").value.trim();
  if (!q) return;
  if (looksLikeUrl(q)) {
    location.href = /^https?:\/\//i.test(q) ? q : `https://${q}`;
    return;
  }
  location.href = activeEngine().url.replace("%s", encodeURIComponent(q));
});
$("q").addEventListener("input", syncSearchUi);
if ($("search-clear")) {
  $("search-clear").addEventListener("click", () => {
    $("q").value = "";
    syncSearchUi();
    $("q").focus();
  });
}
if ($("search-engine")) {
  $("search-engine").addEventListener("click", () => {
    const idx = SEARCH_ENGINES.findIndex((e) => e.id === activeEngine().id);
    S.searchEngine = SEARCH_ENGINES[(idx + 1) % SEARCH_ENGINES.length].id;
    save("searchEngine");
    syncSearchUi();
    $("q").focus();
  });
}
document.addEventListener("keydown", (e) => {
  const typing = e.target.closest("input, textarea, select");
  if (e.key === "/" && !typing && S.widgets.search) { e.preventDefault(); $("q").focus(); }
  if (e.key === "Escape") closeSettings();
});

/* --- Schnellzugriff --------------------------------------------------- */
const normalizeUrl = (u) => (/^https?:\/\//i.test(u.trim()) ? u.trim() : `https://${u.trim()}`);
function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } }
const catName = (c) => c.name || (S.categories.indexOf(c) <= 0 ? t("favorites") : t("newCategory"));
const activeCat = () => S.categories.find((c) => c.id === S.activeCat) || S.categories[0];

function renderLinks() {
  renderLinksInner();
  if (S.linksPos === "free" && document.querySelector(".links.free")) layoutFree();
}
function renderLinksInner() {
  // Kategorie-Tabs (nur ab 2 Kategorien)
  const tabs = $("cat-tabs");
  tabs.textContent = "";
  if (S.categories.length > 1) {
    for (const c of S.categories) {
      const b = el("button", "cat-tab", catName(c));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", c.id === S.activeCat);
      b.onclick = () => { S.activeCat = c.id; save("activeCat"); renderLinks(); syncCategoryEditor(); };
      tabs.append(b);
    }
  }

  const cat = activeCat();
  const nav = $("tiles");
  nav.textContent = "";
  nav.dataset.size = S.tileSize;
  nav.dataset.shape = S.tileShape;
  nav.classList.toggle("no-names", !S.showNames);
  applyTileStyle(nav);

  const visible = cat.links.filter((l) => !l.off).slice(0, cat.max);
  const showAdd = S.addTile && visible.length < cat.max;
  const count = visible.length + (showAdd ? 1 : 0);

  if (!count) {
    nav.style.setProperty("--per-row", 1);
    nav.append(el("p", "empty", t("noLinks")));
    return;
  }
  nav.style.setProperty("--per-row", Math.max(1, Math.min(cat.perRow, count)));

  for (const l of visible) {
    const a = el("a", "tile");
    a.href = l.url;
    a.title = S.showNames ? hostOf(l.url) : l.name;
    const fav = el("span", "fav");
    fav.append(iconFor(l));
    a.append(fav, el("span", "name", l.name));
    makeSortable(a, l, cat, true);
    nav.append(a);
  }
  if (showAdd) {
    const b = el("button", "tile add");
    b.type = "button";
    b.title = t("addLink");
    const fav = el("span", "fav");
    fav.append(el("span", "letter", "+"));
    b.append(fav, el("span", "name", t("addTile")));
    b.onclick = () => {
      openSettings();
      $("s-links-section").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => $("s-tile-name").focus(), 300);
    };
    nav.append(b);
  }
}

/* ======================================================================
   Zuverlässiger Favicon-Resolver mit lokalem Data-URL-Cache
   1. Eigenes Icon -> 2. Lokaler Cache (0 ms, offlinefähig) ->
   3. Direkte <link rel="...icon...">-Analyse der Zielseite (inkl. Redirects) ->
   4. Direkte Origin-Pfade (/apple-touch-icon.png, /favicon.svg/.png/.ico) ->
   5. Fallback-Icon-Dienste (Google high-res / DuckDuckGo) -> 6. Initiale
   ====================================================================== */
const FAV_CACHE_LS = "windrad-fav-cache-v1";
const FAV_CACHE_MAX = 100;
let favCache = {};
try { favCache = JSON.parse(localStorage.getItem(FAV_CACHE_LS) || "{}") || {}; } catch { favCache = {}; }
const favInflight = new Map();
let favPersistTimer = null;

function favCacheKey(rawUrl) {
  try {
    const u = new URL(normalizeUrl(rawUrl));
    const host = u.hostname.toLowerCase().replace(/^www\./, "");
    return `${u.protocol}//${host}${u.port ? `:${u.port}` : ""}`;
  } catch {
    return hostOf(rawUrl).toLowerCase();
  }
}

function persistFavCache() {
  const keys = Object.keys(favCache);
  while (keys.length > FAV_CACHE_MAX) {
    delete favCache[keys.shift()];
  }
  try {
    localStorage.setItem(FAV_CACHE_LS, JSON.stringify(favCache));
  } catch {
    // Bei engem localStorage-Kontingent älteste Einträge abwerfen und einmal neu versuchen
    const trimKeys = Object.keys(favCache);
    for (let i = 0; i < 20 && trimKeys.length > 10; i++) delete favCache[trimKeys.shift()];
    try { localStorage.setItem(FAV_CACHE_LS, JSON.stringify(favCache)); } catch {}
  }
  clearTimeout(favPersistTimer);
  favPersistTimer = setTimeout(() => {
    if (hasExt) browser.storage.local.set({ startFavCache: favCache }).catch(() => {});
  }, 400);
}

async function hydrateFavCache() {
  if (!hasExt) return;
  try {
    const { startFavCache } = await browser.storage.local.get("startFavCache");
    if (startFavCache && typeof startFavCache === "object") {
      favCache = { ...startFavCache, ...favCache };
      try { localStorage.setItem(FAV_CACHE_LS, JSON.stringify(favCache)); } catch {}
    }
  } catch {}
}

function parseHtmlIcons(html, baseUrl) {
  const out = [];
  const seen = new Set();
  const linkRe = /<link\b[^>]*>/gi;
  let m;
  while ((m = linkRe.exec(html)) !== null) {
    const tag = m[0];
    const relM = tag.match(/\brel\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (!relM) continue;
    const rel = (relM[1] || relM[2] || relM[3] || "").toLowerCase();
    if (!/\b(icon|apple-touch-icon|apple-touch-icon-precomposed|fluid-icon|mask-icon)\b/.test(rel)) continue;
    const hrefM = tag.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (!hrefM) continue;
    const rawHref = (hrefM[1] || hrefM[2] || hrefM[3] || "").trim();
    if (!rawHref || rawHref.startsWith("#")) continue;
    let abs = "";
    try { abs = new URL(rawHref, baseUrl).href; } catch { continue; }
    if (!/^(https?:|data:image\/)/i.test(abs) || seen.has(abs)) continue;
    seen.add(abs);

    const typeM = tag.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const type = (typeM ? (typeM[1] || typeM[2] || typeM[3] || "") : "").toLowerCase();
    const sizesM = tag.match(/\bsizes\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const sizesStr = sizesM ? (sizesM[1] || sizesM[2] || sizesM[3] || "") : "";
    let maxDim = 0;
    for (const sm of sizesStr.matchAll(/(\d+)\s*x\s*(\d+)/gi)) {
      maxDim = Math.max(maxDim, parseInt(sm[1], 10) || 0, parseInt(sm[2], 10) || 0);
    }

    let score = 20;
    if (rel.includes("mask-icon")) {
      score = -100;
    } else {
      if (type.includes("svg") || /\.svg(\?|#|$)/i.test(abs)) score += 95;
      if (rel.includes("apple-touch-icon")) score += 40;
      if (/\.png(\?|#|$)|\.webp(\?|#|$)/i.test(abs)) score += 22;
      if (maxDim >= 128) score += 85;
      else if (maxDim >= 64) score += 70;
      else if (maxDim >= 32) score += 45;
      else if (maxDim >= 16) score += 15;
    }
    out.push({ url: abs, score });
  }
  out.sort((a, b) => b.score - a.score);
  return out.map((x) => x.url);
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = reject;
    r.onload = () => resolve(r.result);
    r.readAsDataURL(blob);
  });
}

async function fetchIconDataUrl(url, { minSize = 16, timeoutMs = 2600 } = {}) {
  if (!url) return null;
  if (/^data:image\//i.test(url)) return url.length <= 65000 ? url : null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, credentials: "omit", redirect: "follow" });
    if (!res.ok) return null;
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    if (ct.includes("text/html") || ct.includes("application/json") || ct.includes("text/plain")) return null;
    const blob = await res.blob();
    if (!blob || blob.size < 32 || blob.size > 380000) return null;

    const isSvg = ct.includes("image/svg") || /\.svg(\?|#|$)/i.test(url);
    if (isSvg && blob.size <= 45000) {
      const txt = await blob.text();
      if (/<svg[\s>]/i.test(txt)) {
        return await blobToDataUrl(new Blob([txt], { type: "image/svg+xml" }));
      }
      return null;
    }

    const objUrl = URL.createObjectURL(blob);
    try {
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = objUrl;
      });
      const w = img.naturalWidth || 0, h = img.naturalHeight || 0;
      if (w < minSize || h < minSize) return null;
      const side = Math.min(96, Math.max(w, h));
      const scale = Math.min(1, side / Math.max(w, h));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w * scale));
      c.height = Math.max(1, Math.round(h * scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const data = c.toDataURL("image/png");
      return data.length <= 65000 ? data : null;
    } finally {
      URL.revokeObjectURL(objUrl);
    }
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function discoverHtmlIcons(pageUrl) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 1800);
  try {
    const res = await fetch(pageUrl, { signal: ctrl.signal, credentials: "omit", redirect: "follow" });
    if (!res.ok) return { finalOrigin: "", icons: [], blocked: false };
    const ct = (res.headers.get("content-type") || "").toLowerCase();
    const finalOrigin = (() => { try { return new URL(res.url).origin; } catch { return ""; } })();
    if (!ct.includes("text/html")) return { finalOrigin, icons: [], blocked: false };
    let html = "";
    if (res.body && res.body.getReader) {
      const reader = res.body.getReader();
      const dec = new TextDecoder("utf-8", { fatal: false });
      while (html.length < 96000) {
        const { done, value } = await reader.read();
        if (done) break;
        html += dec.decode(value, { stream: true });
        if (/<\/head>/i.test(html)) break;
      }
      try { reader.cancel(); } catch {}
    } else {
      html = (await res.text()).slice(0, 96000);
    }
    return { finalOrigin, icons: parseHtmlIcons(html, res.url || pageUrl), blocked: false };
  } catch (e) {
    return { finalOrigin: "", icons: [], blocked: e?.name === "TypeError" };
  } finally {
    clearTimeout(timer);
  }
}


/* CORS-freier Fallback: <img> darf fremde Icons laden, auch wenn fetch() blockiert ist
   (z. B. fehlende Host-Berechtigung bei temporär geladenem Add-on). Liefert Data-URL,
   falls das Canvas nicht "tainted" ist, sonst die Remote-URL selbst. */
function probeImage(url, { minSize = 16, timeoutMs = 2200 } = {}) {
  return new Promise((resolve) => {
    const im = new Image();
    let done = false;
    const finish = (v) => { if (done) return; done = true; clearTimeout(timer); im.onload = im.onerror = null; resolve(v); };
    const timer = setTimeout(() => finish(null), timeoutMs);
    im.referrerPolicy = "no-referrer";
    im.decoding = "async";
    im.onerror = () => finish(null);
    im.onload = () => {
      const w = im.naturalWidth || 0, h = im.naturalHeight || 0;
      const isSvg = /\.svg(\?|#|$)/i.test(url);
      if (!isSvg && (w < minSize || h < minSize)) return finish(null);
      if (isSvg && w === 0) return finish(url);
      try {
        const side = Math.min(96, Math.max(w, h));
        const scale = Math.min(1, side / Math.max(w, h));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(w * scale));
        c.height = Math.max(1, Math.round(h * scale));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        const data = c.toDataURL("image/png");
        finish(data.length <= 65000 ? data : url);
      } catch {
        finish(url);   // tainted canvas -> Remote-URL direkt verwenden
      }
    };
    im.src = url;
  });
}

async function probeFallbackIcons(origins, exactHost, bareHost, finalOrigin, origin) {
  const cands = [];
  for (const org of origins.slice(0, 2)) {
    cands.push(
      [`${org}/apple-touch-icon.png`, 16],
      [`${org}/favicon.svg`, 16],
      [`${org}/favicon.png`, 16],
      [`${org}/favicon.ico`, 16],
    );
  }
  cands.push(
    [`https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(finalOrigin || origin)}`, 24],
    [`https://icons.duckduckgo.com/ip3/${encodeURIComponent(exactHost)}.ico`, 16],
    [`https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(bareHost)}`, 17],
  );
  const results = await Promise.all(cands.map(([u, m]) => probeImage(u, { minSize: m })));
  return results.find(Boolean) || null;
}

function resolveSiteFavicon(rawUrl) {
  const key = favCacheKey(rawUrl);
  if (favInflight.has(key)) return favInflight.get(key);

  const task = (async () => {
    const norm = normalizeUrl(rawUrl);
    let u;
    try { u = new URL(norm); } catch { return null; }
    const origin = u.origin;
    const exactHost = u.hostname.toLowerCase();
    const bareHost = exactHost.replace(/^www\./, "");

    // 1. Direct HTML <link rel="...icon..."> discovery (parallel fetch of top 3 ranked hits)
    const { finalOrigin, icons, blocked } = await discoverHtmlIcons(norm);
    if (icons.length) {
      const topHits = await Promise.all(icons.slice(0, 3).map((ic) => fetchIconDataUrl(ic, { minSize: 16, timeoutMs: 1800 })));
      const best = topHits.find(Boolean);
      if (best) return best;
    }

    const origins = [...new Set([
      finalOrigin,
      origin,
      exactHost.startsWith("www.") ? `${u.protocol}//${bareHost}` : `${u.protocol}//www.${bareHost}`,
    ].filter(Boolean))];

    // 2. Direct origin icon paths in parallel (skipped immediately if fetch() hit a CORS/network TypeError)
    if (!blocked) {
      const rootUrls = [];
      for (const org of origins.slice(0, 2)) {
        for (const p of ["/apple-touch-icon.png", "/favicon.svg", "/favicon.png", "/favicon.ico"]) {
          rootUrls.push(`${org}${p}`);
        }
      }
      const rootHits = await Promise.all(rootUrls.map((url) => fetchIconDataUrl(url, { minSize: 16, timeoutMs: 1500 })));
      const bestRoot = rootHits.find(Boolean);
      if (bestRoot) return bestRoot;

      // 3. Fallback icon providers in parallel (preserves priority: Google high-res > DDG > Google 64)
      const fbHits = await Promise.all([
        fetchIconDataUrl(`https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(finalOrigin || origin)}`, { minSize: 24, timeoutMs: 1800 }),
        fetchIconDataUrl(`https://icons.duckduckgo.com/ip3/${encodeURIComponent(exactHost)}.ico`, { minSize: 16, timeoutMs: 1800 }),
        fetchIconDataUrl(`https://www.google.com/s2/favicons?sz=64&domain=${encodeURIComponent(bareHost)}`, { minSize: 16, timeoutMs: 1800 }),
      ]);
      const bestFb = fbHits.find(Boolean);
      if (bestFb) return bestFb;
    }

    // 4. CORS-free last resort: load icons directly via <img> (instant when host permission isn't granted)
    return await probeFallbackIcons(origins, exactHost, bareHost, finalOrigin, origin);
  })().then((data) => {
    if (data) {
      favCache[key] = data;
      persistFavCache();
    }
    return data;
  }).finally(() => {
    favInflight.delete(key);
  });

  favInflight.set(key, task);
  return task;
}

function iconFor(l) {
  if (l.icon) {
    const img = el("img");
    img.alt = "";
    img.decoding = "async";
    img.src = l.icon;
    return img;
  }
  const key = favCacheKey(l.url);
  const cached = favCache[key];
  if (cached) {
    const img = el("img");
    img.alt = "";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.src = cached;
    img.onerror = () => {
      delete favCache[key];
      persistFavCache();
      img.replaceWith(iconFor(l));
    };
    return img;
  }

  // Clean monogram placeholder while resolving asynchronously (never shows broken image)
  const ph = el("span", "letter", (l.name || hostOf(l.url) || "?").charAt(0).toUpperCase());
  resolveSiteFavicon(l.url).then((data) => {
    if (!data || !ph.isConnected) return;
    const img = el("img", "fav-fade");
    img.alt = "";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.onload = () => requestAnimationFrame(() => img.classList.add("fav-ready"));
    img.onerror = () => {
      const k = favCacheKey(l.url);
      if (favCache[k] === data) { delete favCache[k]; persistFavCache(); }
      if (img.isConnected) img.replaceWith(ph);
    };
    img.src = data;
    ph.replaceWith(img);
  });
  return ph;
}

/* Bild verkleinern (max. 128 px) und als PNG speichern */
function fileToIcon(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, 128 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.width * scale));
        c.height = Math.max(1, Math.round(img.height * scale));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/png"));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* Reihenfolge: Link "from" vor/hinter Link "to" schieben */
function moveLink(cat, from, to, after) {
  if (from === to) return;
  const list = cat.links;
  list.splice(list.indexOf(from), 1);
  let idx = list.indexOf(to);
  if (after) idx += 1;
  list.splice(idx, 0, from);
  save("categories");
  renderLinks();
  if ($("settings").classList.contains("open")) syncCategoryEditor();
}
// Drag & Drop für eine Liste von Elementen (Kacheln oder Einträge)
let dragLink = null;
function makeSortable(node, link, cat, horizontal) {
  node.draggable = true;
  node.addEventListener("dragstart", (e) => {
    dragLink = link;
    node.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/uri-list", link.url);
    e.dataTransfer.setData("text/plain", link.url);
  });
  node.addEventListener("dragend", () => {
    dragLink = null;
    node.classList.remove("dragging");
    document.querySelectorAll(".drop-before, .drop-after").forEach((n) => n.classList.remove("drop-before", "drop-after"));
  });
  const side = (e) => {
    const r = node.getBoundingClientRect();
    return horizontal ? e.clientX > r.left + r.width / 2 : e.clientY > r.top + r.height / 2;
  };
  node.addEventListener("dragover", (e) => {
    if (!dragLink || dragLink === link) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const after = side(e);
    node.classList.toggle("drop-after", after);
    node.classList.toggle("drop-before", !after);
  });
  node.addEventListener("dragleave", () => node.classList.remove("drop-before", "drop-after"));
  node.addEventListener("drop", (e) => {
    if (!dragLink || dragLink === link) return;
    e.preventDefault();
    moveLink(cat, dragLink, link, side(e));
  });
}

/* Stil der Kacheln (Glas / Dock / Pille / Bento / Erhaben / Deckend / Umriss / Minimal) */
function applyTileStyle(nav) {
  const g = S.glass / 100;
  const st = S.tileStyle || "glass";
  const a = Math.max(0, Math.min(100, Number.isFinite(+S.tileBgAlpha) ? +S.tileBgAlpha : 72));
  const ah = Math.min(100, a + 10);
  const blurPx = `${S.tileBlur || 0}px`;
  nav.dataset.style = st;
  nav.classList.toggle("has-blur", (S.tileBlur || 0) > 0 && st !== "outline" && st !== "minimal");
  const styles = {
    glass:    { bg: `rgba(255,255,255,${g})`, hover: `rgba(255,255,255,${g + 0.05})`,
                border: S.tileBorder ? "rgba(255,255,255,0.12)" : "transparent", blur: blurPx },
    dock:     { bg: "transparent", hover: "rgba(255,255,255,0.08)",
                border: S.tileBorder ? "rgba(255,255,255,0.12)" : "transparent", blur: blurPx,
                dockBg: `color-mix(in oklab, var(--panel) ${a}%, transparent)` },
    pill:     { bg: `color-mix(in oklab, var(--panel) ${a}%, transparent)`,
                hover: `color-mix(in oklab, color-mix(in oklab, var(--panel) 92%, var(--text) 8%) ${ah}%, transparent)`,
                border: S.tileBorder ? "rgba(255,255,255,0.11)" : "transparent", blur: blurPx },
    bento:    { bg: `color-mix(in oklab, var(--panel) ${a}%, transparent)`,
                hover: `color-mix(in oklab, color-mix(in oklab, var(--panel) 92%, var(--text) 8%) ${ah}%, transparent)`,
                border: S.tileBorder ? "rgba(255,255,255,0.10)" : "transparent", blur: blurPx },
    elevated: { bg: `color-mix(in oklab, color-mix(in oklab, var(--panel) 96%, var(--text) 4%) ${a}%, transparent)`,
                hover: `color-mix(in oklab, color-mix(in oklab, var(--panel) 90%, var(--text) 10%) ${ah}%, transparent)`,
                border: S.tileBorder ? "rgba(255,255,255,0.13)" : "transparent", blur: blurPx },
    solid:    { bg: `color-mix(in oklab, var(--panel) ${a}%, transparent)`,
                hover: `color-mix(in oklab, color-mix(in oklab, var(--panel) 92%, white 8%) ${ah}%, transparent)`,
                border: S.tileBorder ? "rgba(255,255,255,0.12)" : "transparent", blur: blurPx },
    outline:  { bg: "transparent", hover: "rgba(255,255,255,0.05)", border: "rgba(255,255,255,0.28)", blur: "0px" },
    minimal:  { bg: "transparent", hover: "rgba(255,255,255,0.08)", border: "transparent", blur: "0px" },
  }[st] || {};
  nav.style.setProperty("--t-bg", styles.bg);
  nav.style.setProperty("--t-bg-hover", styles.hover);
  nav.style.setProperty("--t-border", styles.border);
  nav.style.setProperty("--t-blur", styles.blur);
  if (styles.dockBg) nav.style.setProperty("--dock-bg", styles.dockBg);
  else nav.style.removeProperty("--dock-bg");
  const hasSurface = st !== "outline" && st !== "minimal";
  $("s-glass-opts")?.classList.toggle("hidden", !hasSurface);
  $("s-glass-row")?.classList.toggle("hidden", st !== "glass");
  $("s-bgalpha-row")?.classList.toggle("hidden", !hasSurface || st === "glass");
}

/* Editor im Panel */
/* eigenes Dropdown im Glas-Stil (statt des System-Menüs) */
const catDropdown = (() => {
  const root = $("s-cat");
  const btn = root.querySelector(".dd-btn");
  const list = root.querySelector(".dd-list");
  let active = -1;
  const items = () => [...list.children];
  const mark = () => items().forEach((li, i) => li.classList.toggle("active", i === active));
  const open = () => {
    list.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    active = items().findIndex((li) => li.getAttribute("aria-selected") === "true");
    mark();
  };
  const close = () => { list.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  const pick = (id) => { close(); S.activeCat = id; save("activeCat"); renderLinks(); syncCategoryEditor(); btn.focus(); };

  btn.addEventListener("click", () => (list.hidden ? open() : close()));
  btn.addEventListener("keydown", (e) => {
    const n = items().length;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (list.hidden) open();
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + n) % n;
      mark();
    } else if (e.key === "Enter" && !list.hidden && active >= 0) {
      e.preventDefault(); pick(items()[active].dataset.id);
    } else if (e.key === "Escape" && !list.hidden) {
      e.stopPropagation(); close();
    }
  });
  document.addEventListener("pointerdown", (e) => { if (!root.contains(e.target)) close(); });

  return {
    render() {
      list.textContent = "";
      for (const c of S.categories) {
        const li = el("li", "", catName(c));
        li.setAttribute("role", "option");
        li.dataset.id = c.id;
        li.setAttribute("aria-selected", c.id === S.activeCat);
        li.onclick = () => pick(c.id);
        list.append(li);
      }
      root.querySelector(".dd-label").textContent = catName(activeCat());
    },
    close,
  };
})();

function maxLabel(cat) {
  const on = cat.links.filter((l) => !l.off).length;
  return `${cat.max} (${t("shownOf", { shown: Math.min(cat.max, on), total: cat.links.length })})`;
}

// nach dem Verschieben mit den Pfeilen den Fokus mitnehmen (Tastatur)
function focusMove(index, dir) {
  const li = $("s-tiles").children[index];
  const btn = li && li.querySelector(`.t-move button:${dir === "up" ? "first-child" : "last-child"}`);
  if (btn && !btn.disabled) btn.focus();
  else if (li) li.querySelector(".t-move button:not(:disabled)")?.focus();
}

function syncCategoryEditor() {
  catDropdown.render();
  const cat = activeCat();
  $("s-cat-name").value = cat.name;
  $("s-cat-name").placeholder = S.categories.indexOf(cat) === 0 ? t("favorites") : t("newCategory");
  $("s-cat-del").disabled = S.categories.length < 2;
  $("s-perrow").value = cat.perRow;
  $("s-perrow-val").textContent = cat.perRow;
  $("s-max").value = cat.max;
  $("s-max-val").textContent = maxLabel(cat);

  const list = $("s-tiles");
  list.textContent = "";
  if (!cat.links.length) list.append(el("li", "empty-hint", t("listEmpty")));
  cat.links.forEach((l, i) => {
    const li = el("li", l.off ? "off" : "");
    const sw = el("input", "mini-switch");
    sw.type = "checkbox";
    sw.checked = !l.off;
    sw.setAttribute("aria-label", t("toggleLink", { name: l.name }));
    sw.onchange = () => { l.off = !sw.checked; save("categories"); renderLinks(); syncCategoryEditor(); };
    const del = el("button", "", "✕");
    del.type = "button";
    del.setAttribute("aria-label", t("remove", { name: l.name }));
    del.onclick = () => { cat.links.splice(i, 1); save("categories"); renderLinks(); syncCategoryEditor(); };

    // Icon: Klick = eigenes Bild hochladen
    const ic = el("label", "t-icon" + (l.icon ? " custom" : ""));
    ic.title = t("changeIcon", { name: l.name });
    ic.setAttribute("aria-label", t("changeIcon", { name: l.name }));
    ic.append(iconFor(l));
    const file = el("input");
    file.type = "file"; file.accept = "image/*"; file.hidden = true;
    file.onchange = async () => {
      if (!file.files[0]) return;
      try { l.icon = await fileToIcon(file.files[0]); save("categories"); renderLinks(); syncCategoryEditor(); } catch {}
    };
    ic.append(file);
    const parts = [sw, ic, el("span", "t-name", l.name), el("span", "t-url", hostOf(l.url))];
    if (l.icon) {
      const rs = el("button", "t-icon-reset", "↺");
      rs.type = "button";
      rs.title = t("removeIcon");
      rs.setAttribute("aria-label", t("removeIcon"));
      rs.onclick = () => { delete l.icon; save("categories"); renderLinks(); syncCategoryEditor(); };
      parts.push(rs);
    }
    const grip = el("span", "t-grip", "⋮⋮");
    grip.title = t("dragToSort");
    grip.setAttribute("aria-hidden", "true");
    const arrows = el("span", "t-move");
    const up = el("button", "", "↑");
    up.type = "button";
    up.disabled = i === 0;
    up.setAttribute("aria-label", t("moveUp", { name: l.name }));
    up.title = t("moveUp", { name: l.name });
    up.onclick = () => { moveLink(cat, l, cat.links[i - 1], false); focusMove(i - 1, "up"); };
    const down = el("button", "", "↓");
    down.type = "button";
    down.disabled = i === cat.links.length - 1;
    down.setAttribute("aria-label", t("moveDown", { name: l.name }));
    down.title = t("moveDown", { name: l.name });
    down.onclick = () => { moveLink(cat, l, cat.links[i + 1], true); focusMove(i + 1, "down"); };
    arrows.append(up, down);
    li.append(grip, ...parts, arrows, del);
    makeSortable(li, l, cat, false);
    list.append(li);
  });
}

$("s-cat-add").addEventListener("click", () => {
  const c = { id: uid(), name: "", perRow: 6, max: 12, links: [] };
  S.categories.push(c);
  S.activeCat = c.id;
  save("categories"); save("activeCat");
  renderLinks(); syncCategoryEditor();
  $("s-cat-name").select();
});
$("s-cat-del").addEventListener("click", () => {
  if (S.categories.length < 2) return;
  const cat = activeCat();
  if (cat.links.length && !confirm(t("confirmDeleteCat", { name: catName(cat), n: cat.links.length }))) return;
  S.categories = S.categories.filter((c) => c.id !== cat.id);
  S.activeCat = S.categories[0].id;
  save("categories"); save("activeCat");
  renderLinks(); syncCategoryEditor();
});
$("s-cat-name").addEventListener("input", (e) => {
  activeCat().name = e.target.value.trim();
  save("categories"); renderLinks(); catDropdown.render();
});
$("s-perrow").addEventListener("input", (e) => {
  activeCat().perRow = +e.target.value;
  $("s-perrow-val").textContent = e.target.value;
  save("categories"); renderLinks();
});
$("s-max").addEventListener("input", (e) => {
  const cat = activeCat();
  cat.max = +e.target.value;
  $("s-max-val").textContent = maxLabel(cat);
  save("categories"); renderLinks();
});
$("s-tile-add").addEventListener("click", () => {
  const url = $("s-tile-url").value.trim();
  if (!url) { $("s-tile-url").focus(); return; }
  const full = normalizeUrl(url);
  let name = $("s-tile-name").value.trim();
  if (!name) name = hostOf(full).split(".")[0].replace(/^./, (c) => c.toUpperCase());
  const link = { name, url: full };
  if (pendingIcon) link.icon = pendingIcon;
  activeCat().links.push(link);
  save("categories");
  $("s-tile-name").value = ""; $("s-tile-url").value = "";
  setPendingIcon(null);
  renderLinks(); syncCategoryEditor();
  $("s-tile-name").focus();
});
let pendingIcon = null;
function setPendingIcon(data) {
  pendingIcon = data;
  const prev = $("s-tile-icon-prev");
  prev.textContent = "";
  if (data) { const img = el("img"); img.src = data; img.alt = ""; prev.append(img); }
  else prev.textContent = "+";
  $("s-tile-icon-clear").classList.toggle("hidden", !data);
  $("s-tile-icon").value = "";
}
$("s-tile-icon").addEventListener("change", async (e) => {
  if (!e.target.files[0]) return;
  try { setPendingIcon(await fileToIcon(e.target.files[0])); } catch {}
});
$("s-tile-icon-clear").addEventListener("click", () => setPendingIcon(null));
$("s-tile-url").addEventListener("keydown", (e) => { if (e.key === "Enter") $("s-tile-add").click(); });

/* Segment-Schalter (Sprache, Kachelgröße) */
function setupSegmented(id, key, onChange) {
  const box = $(id);
  const sync = () => box.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.value === S[key]));
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    S[key] = b.dataset.value; save(key); sync(); onChange();
  });
  sync();
}

/* Formen-Auswahl */
const SHAPES = ["card", "circle", "squircle", "cloud", "clover", "flower", "burst", "hexagon"];
function renderShapePicker() {
  const box = $("s-shape");
  box.textContent = "";
  for (const k of SHAPES) {
    const b = el("button");
    b.type = "button";
    b.setAttribute("aria-pressed", S.tileShape === k);
    b.append(el("span", `preview ${k}`), el("span", "", t(`sh_${k}`)));
    b.onclick = () => { S.tileShape = k; save("tileShape"); renderShapePicker(); renderLinks(); };
    box.append(b);
  }
}
$("s-glass").addEventListener("input", (e) => { S.glass = +e.target.value; $("s-glass-val").textContent = `${S.glass}%`; save("glass"); renderLinks(); });
$("s-bgalpha")?.addEventListener("input", (e) => { S.tileBgAlpha = +e.target.value; $("s-bgalpha-val").textContent = `${S.tileBgAlpha}%`; save("tileBgAlpha"); renderLinks(); });
$("s-tblur").addEventListener("input", (e) => { S.tileBlur = +e.target.value; $("s-tblur-val").textContent = `${S.tileBlur}px`; save("tileBlur"); renderLinks(); });
$("s-border").addEventListener("change", (e) => { S.tileBorder = e.target.checked; save("tileBorder"); renderLinks(); });
$("s-addtile").addEventListener("change", (e) => { S.addTile = e.target.checked; save("addTile"); renderLinks(); });
$("s-gear").addEventListener("change", (e) => { S.gearHover = e.target.checked; save("gearHover"); applyGear(); });
function applyGear() { document.body.classList.toggle("gear-hover", S.gearHover); }

/* --- Link kopieren (Tastenkürzel + Hinweis) -------------------------- */
const hasCommands = typeof browser !== "undefined" && browser.commands && browser.commands.update;
// Kürzel, die Firefox selbst belegt (Auswahl der wichtigsten)
const FIREFOX_KEYS = {
  "Ctrl+Shift+C": ["Inspector", "Inspektor"], "Ctrl+Shift+I": ["Developer Tools", "Entwicklerwerkzeuge"],
  "Ctrl+Shift+K": ["Web Console", "Web-Konsole"], "Ctrl+Shift+J": ["Browser Console", "Browser-Konsole"],
  "Ctrl+Shift+E": ["Network", "Netzwerkanalyse"], "Ctrl+Shift+M": ["Responsive Design Mode", "Bildschirmgrößen testen"],
  "Ctrl+Shift+T": ["Reopen closed tab", "Geschlossenen Tab wiederherstellen"],
  "Ctrl+Shift+N": ["Reopen closed window", "Geschlossenes Fenster wiederherstellen"],
  "Ctrl+Shift+P": ["New private window", "Neues privates Fenster"],
  "Ctrl+Shift+B": ["Bookmarks toolbar", "Lesezeichen-Symbolleiste"], "Ctrl+Shift+H": ["Library", "Bibliothek"],
  "Ctrl+Shift+O": ["Bookmarks", "Lesezeichen"], "Ctrl+Shift+Delete": ["Clear history", "Chronik löschen"],
  "Ctrl+Shift+R": ["Reload", "Neu laden"], "Ctrl+Shift+W": ["Close window", "Fenster schließen"],
  "Ctrl+Shift+Y": ["Downloads", "Downloads"], "Ctrl+Shift+A": ["List all tabs", "Alle Tabs auflisten"],
  "Ctrl+Shift+Z": ["Redo", "Wiederholen"], "Ctrl+Shift+V": ["Paste as plain text", "Als reinen Text einfügen"],
  "Ctrl+Shift+S": ["Screenshot", "Bildschirmfoto"], "Ctrl+Shift+D": ["Bookmark all tabs", "Alle Tabs als Lesezeichen"],
  "Ctrl+Shift+G": ["Find previous", "Vorheriges suchen"], "Ctrl+Shift+X": ["Text direction", "Textrichtung"],
  "Ctrl+Shift+Q": ["Quit", "Beenden"], "Ctrl+Shift+PageUp": ["Move tab", "Tab verschieben"],
  "Ctrl+Shift+PageDown": ["Move tab", "Tab verschieben"], "Ctrl+Shift+Home": ["Move tab", "Tab verschieben"],
  "Ctrl+Shift+End": ["Move tab", "Tab verschieben"], "Ctrl+Shift+Left": ["Select word", "Wort markieren"],
  "Ctrl+Shift+Right": ["Select word", "Wort markieren"], "Alt+Left": ["Back", "Zurück"],
  "Alt+Right": ["Forward", "Vor"], "Alt+Home": ["Home page", "Startseite"],
};
// Strg + einzelne Taste ist fast immer schon belegt (Strg+C, Strg+T, Strg+W …)
function firefoxClash(sc) {
  if (FIREFOX_KEYS[sc]) return FIREFOX_KEYS[sc][S.lang === "de" ? 1 : 0];
  if (/^Ctrl\+[A-Z0-9]$/.test(sc) || /^Ctrl\+(Comma|Period|Space|PageUp|PageDown|Home|End|Left|Right|Up|Down|Delete|Insert)$/.test(sc))
    return S.lang === "de" ? "Standard-Kürzel" : "built-in shortcut";
  return null;
}
const KEY_NAMES = {
  ",": "Comma", ".": "Period", " ": "Space", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left",
  ArrowRight: "Right", Home: "Home", End: "End", PageUp: "PageUp", PageDown: "PageDown",
  Insert: "Insert", Delete: "Delete",
};
function keyToShortcut(e) {
  let key = null;
  if (/^Key[A-Z]$/.test(e.code)) key = e.code.slice(3);
  else if (/^Digit[0-9]$/.test(e.code)) key = e.code.slice(5);
  else if (/^F([1-9]|1[0-2])$/.test(e.key)) key = e.key;
  else if (KEY_NAMES[e.key]) key = KEY_NAMES[e.key];
  if (!key) return null;
  const mods = [];
  if (e.ctrlKey) mods.push("Ctrl");
  if (e.altKey) mods.push("Alt");
  if (e.shiftKey) mods.push("Shift");
  const isF = /^F\d+$/.test(key);
  if (!isF && !e.ctrlKey && !e.altKey) return null;   // Firefox verlangt Strg oder Alt
  return [...mods, key].join("+");
}
function displayKeys(sc) {
  if (S.lang !== "de") return sc;
  return sc.replace(/\bCtrl\b/g, "Strg").replace(/\bShift\b/g, "Umschalt").replace(/\bComma\b/g, "Komma")
    .replace(/\bPeriod\b/g, "Punkt").replace(/\bSpace\b/g, "Leertaste").replace(/\bDelete\b/g, "Entf")
    .replace(/\bInsert\b/g, "Einfg").replace(/\bHome\b/g, "Pos1").replace(/\bEnd\b/g, "Ende")
    .replace(/\bPageUp\b/g, "Bild↑").replace(/\bPageDown\b/g, "Bild↓");
}
async function showShortcut() {
  const btn = $("s-shortcut");
  if (!hasCommands) {
    const c = browser.commands && browser.commands.getAll
      ? (await browser.commands.getAll()).find((x) => x.name === "copy-url") : null;
    btn.textContent = displayKeys((c && c.shortcut) || "–");
    $("s-shortcut-msg").textContent = S.lang === "de"
      ? "In Chromium-Browsern änderst du Kürzel unter chrome://extensions/shortcuts – klick auf das Kürzel, um die Seite zu öffnen."
      : "In Chromium browsers shortcuts are changed at chrome://extensions/shortcuts – click the shortcut to open it.";
    return;
  }
  const cmds = await browser.commands.getAll();
  const c = cmds.find((x) => x.name === "copy-url");
  btn.textContent = displayKeys((c && c.shortcut) || "–");
}
let recording = false;
$("s-shortcut").addEventListener("click", () => {
  if (!hasCommands) { browser.tabs.create({ url: "chrome://extensions/shortcuts" }); return; }
  recording = true;
  const btn = $("s-shortcut");
  btn.classList.add("recording");
  btn.textContent = t("pressKeys");
  $("s-shortcut-msg").textContent = "";
  $("s-shortcut-msg").classList.remove("warn");
});
$("s-shortcut").addEventListener("keydown", async (e) => {
  if (!recording) return;
  if (["Control", "Alt", "Shift", "Meta"].includes(e.key)) return;
  e.preventDefault(); e.stopPropagation();
  const btn = $("s-shortcut");
  const msg = $("s-shortcut-msg");
  if (e.key === "Escape") { recording = false; btn.classList.remove("recording"); showShortcut(); return; }
  const sc = keyToShortcut(e);
  if (!sc) { msg.textContent = t("shortcutInvalid"); msg.classList.add("warn"); return; }
  recording = false;
  btn.classList.remove("recording");
  try {
    await browser.commands.update({ name: "copy-url", shortcut: sc });
    const clash = firefoxClash(sc);
    msg.textContent = clash ? t("shortcutConflict", { key: displayKeys(sc), what: clash }) : t("shortcutSaved");
    msg.classList.toggle("warn", !!clash);
  } catch {
    msg.textContent = t("shortcutInvalid"); msg.classList.add("warn");
  }
  showShortcut();
});
$("s-shortcut").addEventListener("blur", () => {
  if (!recording) return;
  recording = false; $("s-shortcut").classList.remove("recording"); showShortcut();
});
$("s-shortcut-reset").addEventListener("click", async () => {
  if (!hasCommands) return;
  await browser.commands.reset("copy-url");
  $("s-shortcut-msg").textContent = t("shortcutSaved");
  $("s-shortcut-msg").classList.remove("warn");
  showShortcut();
});
$("s-toast").addEventListener("change", (e) => { S.copyToast = e.target.checked; save("copyToast"); });
$("s-clean").addEventListener("change", (e) => { S.copyClean = e.target.checked; save("copyClean"); });
function toastOpts(sub) {
  const T = typeof flowThemeTokens === "function" ? flowThemeTokens(S) : null;
  return {
    text: t("linkCopied"), sub,
    path: "/reel/windrad-preview",
    cleanedLabel: S.copyClean !== false ? (S.lang === "de" ? "Bereinigt" : "Clean") : "",
    favicon: "",
    c1: (T && T.accent) || S.color1,
    c2: (T && T.second) || S.color2,
    panel: T && T.panel,
    surface: T && T.glassSurface,
    glass: T && T.glassSolid,
    textColor: T && T.text,
    muted: T && T.muted,
    faint: T && T.faint,
    line: T && T.line,
    lineStrong: T && T.lineStrong,
    shine: T && T.shine,
    shadow: T && T.shadow,
    accentFg: T && T.accentFg,
    position: S.toastPos,
    duration: 1850,
  };
}
$("s-toast-test").addEventListener("click", () => windradToast(toastOpts("example.com")));
// Nachricht vom Hintergrund, wenn auf dieser Seite selbst kopiert wird
if (typeof browser !== "undefined" && browser.runtime && browser.runtime.onMessage) {
  browser.runtime.onMessage.addListener((m) => { if (m && m.type === "toast") windradToast(m.opts); });
}

/* --- Uhr-Einstellungen -------------------------------------------------- */
$("s-clocksize").addEventListener("input", (e) => {
  S.clockSize = +e.target.value;
  $("s-clocksize-val").textContent = `${S.clockSize}px`;
  applyClock(); save("clockSize"); layoutFree();
});
$("s-clocklock").addEventListener("change", (e) => { S.clockLock = e.target.checked; applyClock(); save("clockLock"); });
$("s-clock-reset").addEventListener("click", () => {
  delete S.positions.clock; save("positions"); saveQuick(); layoutFree();
});

/* --- Link kopieren ein/aus ----------------------------------------------
   Aus: Kürzel wird bei Firefox ausgetragen (die Tasten sind wieder frei)
   und das Hintergrundskript ignoriert den Befehl. An: altes Kürzel zurück. */
async function setCopyEnabled(on) {
  S.copyEnabled = on;
  save("copyEnabled");
  $("copy-opts").classList.toggle("hidden", !on);
  if (!hasCommands) return;
  try {
    const c = (await browser.commands.getAll()).find((x) => x.name === "copy-url");
    if (!on) {
      if (c && c.shortcut) { S.copyShortcut = c.shortcut; save("copyShortcut"); }
      await browser.commands.update({ name: "copy-url", shortcut: "" });
    } else if (!c || !c.shortcut) {
      if (S.copyShortcut) await browser.commands.update({ name: "copy-url", shortcut: S.copyShortcut });
      else await browser.commands.reset("copy-url");
    }
  } catch {}
  showShortcut();
}
$("s-copy-on").addEventListener("change", (e) => setCopyEnabled(e.target.checked));

/* --- Versionsnummer aus dem Manifest ------------------------------------ */
function showVersion() {
  let v = "";
  try { v = browser.runtime.getManifest().version; } catch {}
  $("s-version").textContent = `Windrad Start · ${v ? t("version", { v }) : "–"}`;
}

/* --- Sicherung (Export / Import) ------------------------------------- */
$("s-export").addEventListener("click", async () => {
  const data = { app: "windrad-start", version: 1 };
  for (const k of Object.keys(DEFAULTS)) data[k] = S[k];
  data.bgImage = await store.get("bgImage", null);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = el("a");
  a.href = URL.createObjectURL(blob);
  a.download = `windrad-start-backup-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("s-import").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.app !== "windrad-start") throw new Error("wrong file");
      for (const k of Object.keys(DEFAULTS)) if (k in data) await store.set(k, data[k]);
      if ("bgImage" in data) await store.set("bgImage", data.bgImage);
      $("s-backup-msg").textContent = t("imported");
      setTimeout(() => location.reload(), 600);
    } catch {
      $("s-backup-msg").textContent = t("importFailed");
    }
    e.target.value = "";
  };
  reader.readAsText(file);
});

/* --- Farben ----------------------------------------------------------- */
const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
function fullHex(h) {           // #abc -> #aabbcc (für das Farbfeld)
  h = h.toLowerCase();
  return h.length === 4 ? "#" + [...h.slice(1)].map((c) => c + c).join("") : h;
}
function applyStartThemeVars(T) {
  const root = document.documentElement.style;
  root.setProperty("--night", T.stops[0]);
  root.setProperty("--blue", T.stops[1]);
  root.setProperty("--violet", T.stops[2]);
  root.setProperty("--wine", T.stops[3]);
  root.setProperty("--panel", T.panel);
  root.setProperty("--text", T.text);
  root.setProperty("--muted", T.muted);
  root.setProperty("--faint", T.faint);
  root.setProperty("--glass", T.light ? "rgba(255, 255, 255, 0.56)" : "rgba(255, 255, 255, 0.06)");
  root.setProperty("--glass-hover", T.light ? "rgba(255, 255, 255, 0.78)" : "rgba(255, 255, 255, 0.11)");
  root.setProperty("--glass-border", T.lineStrong);
  root.setProperty("--glass-shine", T.shine);
  root.setProperty("--glass-solid", T.glassSolid);
  root.setProperty("--glass-surface", T.glassSurface);
  root.setProperty("--glass-raised", T.glassRaised);
  root.setProperty("--line", T.line);
  root.setProperty("--line-strong", T.lineStrong);
  root.setProperty("--border-accent", T.borderAccent);
  root.setProperty("--hover", T.hover);
  root.setProperty("--danger", T.danger);
  root.setProperty("--shadow", T.shadow);
  root.setProperty("--accent", T.accent);
  root.setProperty("--accent-fg", T.accentFg || "#10141c");
  root.setProperty("--teal", T.second);
  root.colorScheme = T.scheme;
  if (document.documentElement.dataset) document.documentElement.dataset.flowScheme = T.scheme;
}
function applyColors() {
  if (typeof flowThemeTokens === "function") {
    if (typeof flowSetThemes === "function") flowSetThemes(S.theme, S.customThemes);
    const T = flowThemeTokens(S);
    applyStartThemeVars(T);
    try {
      localStorage.setItem("windrad-theme-cache", JSON.stringify({
        stops: T.stops, panel: T.panel, text: T.text, muted: T.muted, faint: T.faint,
        line: T.line, lineStrong: T.lineStrong, borderAccent: T.borderAccent,
        shine: T.shine, glassSolid: T.glassSolid, glassSurface: T.glassSurface,
        glassRaised: T.glassRaised, hover: T.hover, danger: T.danger, shadow: T.shadow,
        accent: T.accent, accentFg: T.accentFg, second: T.second, light: T.light, scheme: T.scheme,
      }));
    } catch {}
  } else {
    const root = document.documentElement.style;
    root.setProperty("--accent", S.color1);
    root.setProperty("--teal", S.color2);
  }
  try { localStorage.setItem("windrad-colors", JSON.stringify([S.color1, S.color2])); } catch {}
}
// sofort beim Laden, noch bevor die Einstellungen gelesen sind (kein Theme-Blitzen)
if (!window.__windradStartDisabled) try {
  const cached = JSON.parse(localStorage.getItem("windrad-theme-cache") || "null");
  if (cached && Array.isArray(cached.stops) && cached.stops.length === 4) {
    applyStartThemeVars(cached);
  } else {
    const c = JSON.parse(localStorage.getItem("windrad-colors") || "null");
    if (c && HEX.test(c[0]) && HEX.test(c[1])) {
      document.documentElement.style.setProperty("--accent", c[0]);
      document.documentElement.style.setProperty("--teal", c[1]);
    }
  }
} catch {}
function syncColorInputs() {
  for (const n of [1, 2]) {
    $(`s-c${n}`).value = S[`color${n}`];
    $(`s-c${n}`).classList.remove("invalid");
    $(`s-c${n}-pick`).value = fullHex(S[`color${n}`]);
  }
}
for (const n of [1, 2]) {
  const key = `color${n}`;
  $(`s-c${n}`).addEventListener("input", (e) => {
    if (!e.isTrusted) return;
    let v = e.target.value.trim();
    if (v && !v.startsWith("#")) v = "#" + v;
    const ok = HEX.test(v);
    e.target.classList.toggle("invalid", !ok && v.length > 1);
    if (!ok) return;
    S[key] = v.toLowerCase();
    $(`s-c${n}-pick`).value = fullHex(v);
    applyColors(); save(key);
  });
  $(`s-c${n}`).addEventListener("blur", syncColorInputs);
  $(`s-c${n}-pick`).addEventListener("input", (e) => {
    if (!e.isTrusted || !$("settings").classList.contains("open")) return;
    S[key] = e.target.value;
    $(`s-c${n}`).value = e.target.value;
    $(`s-c${n}`).classList.remove("invalid");
    applyColors(); save(key);
  });
}
$("s-colors-reset").addEventListener("click", () => {
  S.color1 = DEFAULTS.color1; S.color2 = DEFAULTS.color2;
  save("color1"); save("color2"); applyColors(); syncColorInputs();
});


/* --- Frei verschiebbare Widgets (Notizen, To-do) ---------------------- */
// Position wird relativ zur Fenstergröße gespeichert (0..1), damit sie
// bei anderer Fenstergröße ungefähr an derselben Stelle bleibt.
function place(node, pos) {
  const maxX = Math.max(0, innerWidth - node.offsetWidth);
  const maxY = Math.max(0, innerHeight - node.offsetHeight);
  node.style.left = `${Math.round(Math.min(maxX, Math.max(0, pos.x * innerWidth)))}px`;
  node.style.top = `${Math.round(Math.min(maxY, Math.max(0, pos.y * innerHeight)))}px`;
}
function makeDraggable(node, handle, getPos, setPos) {
  handle.title = t("moveHint");
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    const startX = e.clientX - node.offsetLeft;
    const startY = e.clientY - node.offsetTop;
    node.classList.add("dragging");
    const move = (ev) => {
      const x = Math.min(innerWidth - node.offsetWidth, Math.max(0, ev.clientX - startX));
      const y = Math.min(innerHeight - node.offsetHeight, Math.max(0, ev.clientY - startY));
      node.style.left = `${x}px`; node.style.top = `${y}px`;
    };
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      node.classList.remove("dragging");
      setPos({ x: node.offsetLeft / innerWidth, y: node.offsetTop / innerHeight });
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  });
  requestAnimationFrame(() => place(node, getPos()));
}
function widgetHead(title, closeLabel, onClose) {
  const head = el("div", "w-head");
  head.append(el("span", "grip", "⋮⋮"), el("span", "title", title));
  if (onClose) {
    const b = el("button", "", "✕");
    b.type = "button";
    b.setAttribute("aria-label", closeLabel);
    b.onclick = onClose;
    head.append(b);
  }
  return head;
}

const floatingObservers = new Set();
function renderFloating() {
  for (const ro of floatingObservers) ro.disconnect();
  floatingObservers.clear();
  const layer = $("widget-layer");
  layer.textContent = "";
  if (S.widgets.shields) layer.append(shieldsWidget());
  if (S.widgets.notes) S.notes.forEach((n) => layer.append(noteWidget(n)));
  if (S.widgets.todo) layer.append(todoWidget());
}

/* Shields-Statistik (Brave / Adblocker) */
function shieldTotals(st) {
  const raw = st && typeof st === "object" ? st : {};
  const num = (v) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0; };
  const totalBlocked = num(raw.blocked) + num(raw.offsetBlocked);
  const totalBytes = num(raw.bytes) + num(raw.offsetBytes);
  return { totalBlocked, totalBytes, savedMs: totalBlocked * 50 };
}
function fmtShieldCount(n) {
  const num = Math.max(0, Math.floor(Number(n) || 0));
  const loc = S.lang === "de" ? "de-DE" : "en-US";
  if (num >= 1e6) return `${(num / 1e6).toLocaleString(loc, { maximumFractionDigits: 2 })}M`;
  return num.toLocaleString(loc);
}
function fmtShieldBytes(bytes) {
  const b = Math.max(0, Number(bytes) || 0);
  const loc = S.lang === "de" ? "de-DE" : "en-US";
  if (b >= 1073741824) return `${(b / 1073741824).toLocaleString(loc, { maximumFractionDigits: 2 })} GB`;
  if (b >= 1048576) return `${(b / 1048576).toLocaleString(loc, { maximumFractionDigits: 1 })} MB`;
  if (b >= 1024) return `${Math.round(b / 1024).toLocaleString(loc)} KB`;
  return `${Math.round(b)} B`;
}
function fmtShieldTime(ms) {
  const sec = Math.max(0, Math.round((Number(ms) || 0) / 1000));
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  if (min < 60) return S.lang === "de" ? `${min} Min.` : `${min}m`;
  const h = Math.floor(min / 60);
  const rem = min % 60;
  if (S.lang === "de") return rem ? `${h} Std. ${rem}m` : `${h} Std.`;
  return rem ? `${h}h ${rem}m` : `${h}h`;
}
function applyShieldsWidgetStyle(w) {
  if (!w) return;
  const st = S.shieldsStyle || "glass";
  const sz = S.shieldsSize || "m";
  const alpha = Math.max(0, Math.min(100, Number.isFinite(+S.shieldsAlpha) ? +S.shieldsAlpha : 52));
  const blur = Math.max(0, Math.min(30, Number.isFinite(+S.shieldsBlur) ? +S.shieldsBlur : 18));
  w.dataset.shStyle = st;
  w.dataset.shSize = sz;
  w.classList.toggle("sh-blur", st !== "minimal" && blur > 0);
  const bg = st === "minimal"
    ? "transparent"
    : st === "solid"
      ? `color-mix(in oklab, var(--panel, #111622) ${Math.max(alpha, 78)}%, transparent)`
      : `color-mix(in oklab, var(--panel, #111622) ${alpha}%, transparent)`;
  const border = st === "minimal" || !S.shieldsBorder
    ? "transparent"
    : "color-mix(in oklab, var(--text, #fff) 10%, transparent)";
  w.style.setProperty("--sh-bg", bg);
  w.style.setProperty("--sh-blur", `${blur}px`);
  w.style.setProperty("--sh-border", border);
  const top = w.querySelector(".sh-top");
  if (top) top.classList.toggle("sh-top-hidden", S.shieldsShowTitle === false);
  const sec = $("s-shields-section");
  if (sec) sec.classList.toggle("hidden", !S.widgets.shields);
  $("s-sh-surface-opts")?.classList.toggle("hidden", st === "minimal");
}
function readDayBucket(v) {
  if (typeof v === "number") {
    const n = Math.max(0, Math.floor(v) || 0);
    return { b: n, y: n * 4096, c: [0, 0, 0, n] };
  }
  if (!v || typeof v !== "object") return { b: 0, y: 0, c: [0, 0, 0, 0] };
  const b = Math.max(0, Math.floor(Number(v.b) || 0));
  const y = Math.max(0, Math.floor(Number(v.y) || 0));
  const rc = Array.isArray(v.c) ? v.c : [0, 0, 0, b];
  return {
    b, y,
    c: [
      Math.max(0, Math.floor(Number(rc[0]) || 0)),
      Math.max(0, Math.floor(Number(rc[1]) || 0)),
      Math.max(0, Math.floor(Number(rc[2]) || 0)),
      Math.max(0, Math.floor(Number(rc[3]) || 0)),
    ],
  };
}

function shieldRangeStats(st, range = "all") {
  const raw = st && typeof st === "object" ? st : {};
  const num = (v) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0; };
  if (range === "all") {
    const all = shieldTotals(raw);
    const rc = raw.cats && typeof raw.cats === "object" ? raw.cats : {};
    const cats = { ads: num(rc.ads), trackers: num(rc.trackers), social: num(rc.social), other: num(rc.other) };
    const liveBlocked = num(raw.blocked);
    const catsSum = cats.ads + cats.trackers + cats.social + cats.other;
    // Attribute any pre-category historical live blocks to "other" so Donut never shows 0% when blocked > 0
    if (liveBlocked > catsSum) cats.other += (liveBlocked - catsSum);
    return { ...all, cats };
  }
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  const daily = raw.daily && typeof raw.daily === "object" ? raw.daily : {};
  let totalBlocked = 0, totalBytes = 0;
  const c = [0, 0, 0, 0];
  for (let i = 0; i < days; i++) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - i);
    const bk = readDayBucket(daily[localDayKey(d)]);
    totalBlocked += bk.b;
    totalBytes += bk.y;
    for (let j = 0; j < 4; j++) c[j] += bk.c[j];
  }
  // If no daily buckets exist yet (pre-migration) fall back cleanly to live blocked today
  if (totalBlocked === 0 && Object.keys(daily).length === 0 && num(raw.blocked) > 0) {
    const rc = raw.cats && typeof raw.cats === "object" ? raw.cats : {};
    const lb = num(raw.blocked);
    const ly = num(raw.bytes);
    const cats = { ads: num(rc.ads), trackers: num(rc.trackers), social: num(rc.social), other: num(rc.other) };
    const sum = cats.ads + cats.trackers + cats.social + cats.other;
    if (lb > sum) cats.other += (lb - sum);
    return { totalBlocked: lb, totalBytes: ly, savedMs: lb * 50, cats };
  }
  return {
    totalBlocked,
    totalBytes,
    savedMs: totalBlocked * 50,
    cats: { ads: c[0], trackers: c[1], social: c[2], other: c[3] },
  };
}

function updateShieldsWidget() {
  const w = document.querySelector(".widget.shields");
  if (!w) return;
  applyShieldsWidgetStyle(w);
  const range = S.shieldsRange || "all";
  const { totalBlocked, totalBytes, savedMs } = shieldRangeStats(S.shieldStats, range);
  const titleEl = w.querySelector(".sh-title");
  if (titleEl) {
    const tag = range === "all" ? "" : ` · ${range.toUpperCase()}`;
    titleEl.textContent = `${t("shieldsTitle")}${tag}`;
  }
  const b = w.querySelector("[data-sh='blocked']");
  const d = w.querySelector("[data-sh='saved']");
  const tm = w.querySelector("[data-sh='time']");
  if (b) b.textContent = fmtShieldCount(totalBlocked);
  if (d) d.textContent = fmtShieldBytes(totalBytes);
  if (tm) tm.textContent = fmtShieldTime(savedMs);
}
function shieldsWidget() {
  const w = el("div", "widget shields");
  const top = el("div", "sh-top");
  top.title = t("moveHint");
  const range = S.shieldsRange || "all";
  const rangeTag = range === "all" ? "" : ` · ${range.toUpperCase()}`;
  const label = el("span", "sh-title", `${t("shieldsTitle")}${rangeTag}`);
  top.append(label);
  if (hasExt && browser.runtime && browser.runtime.getURL) {
    const cfg = el("button", "sh-cfg", "⚙");
    cfg.type = "button";
    cfg.title = t("shieldsSettings");
    cfg.setAttribute("aria-label", t("shieldsSettings"));
    cfg.addEventListener("pointerdown", (e) => e.stopPropagation());
    cfg.onclick = () => {
      browser.tabs.create({ url: browser.runtime.getURL("options.html#startpage") }).catch(() => {});
    };
    top.append(cfg);
  }
  const { totalBlocked, totalBytes, savedMs } = shieldRangeStats(S.shieldStats, range);
  const stat = (key, cls, val, lbl) => {
    const item = el("div", "sh-item");
    const v = el("span", `sh-val ${cls}`.trim(), val);
    v.dataset.sh = key;
    item.append(v, el("span", "sh-lbl", lbl));
    return item;
  };
  const grid = el("div", "sh-grid");
  grid.append(
    stat("blocked", "accent", fmtShieldCount(totalBlocked), t("shieldsBlocked")),
    stat("saved", "", fmtShieldBytes(totalBytes), t("shieldsSaved")),
    stat("time", "", fmtShieldTime(savedMs), t("shieldsTime"))
  );
  w.append(top, grid);
  applyShieldsWidgetStyle(w);
  // Subtle full-surface drag + click-without-drag to open breakdown modal
  makeDraggable(w, w, () => S.positions.shields || { x: 0.03, y: 0.04 },
    (p) => { S.positions.shields = p; save("positions"); });
  w.title = t("shClickHint");
  let downX = 0, downY = 0, downBtn = false;
  w.addEventListener("pointerdown", (e) => {
    downBtn = e.button === 0 && !e.target.closest("button");
    downX = e.clientX; downY = e.clientY;
  });
  w.addEventListener("pointerup", (e) => {
    if (!downBtn) return;
    downBtn = false;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) < 5) openShieldsModal();
  });
  return w;
}

/* Tracker Statistics Breakdown Dialog (SVG Donut + 7-day histogram + Top domains) */
const SH_CAT_META = [
  { key: "trackers", i18n: "shCatTrackers", cls: "c-trackers" },
  { key: "ads",      i18n: "shCatAds",      cls: "c-ads" },
  { key: "social",   i18n: "shCatSocial",   cls: "c-social" },
  { key: "other",    i18n: "shCatOther",    cls: "c-other" },
];

function localDayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

let modalShRange = "all";

function renderShieldsModal(range = modalShRange) {
  const modal = $("shields-modal");
  if (!modal) return;
  modalShRange = range || "all";
  $("shm-range")?.querySelectorAll("button").forEach((b) => {
    const on = b.dataset.value === modalShRange;
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-selected", on);
  });

  const st = S.shieldStats && typeof S.shieldStats === "object" ? S.shieldStats : {};
  const view = shieldRangeStats(st, modalShRange);
  const elB = $("shm-blocked"), elS = $("shm-saved"), elT = $("shm-time");
  if (elB) elB.textContent = fmtShieldCount(view.totalBlocked);
  if (elS) elS.textContent = fmtShieldBytes(view.totalBytes);
  if (elT) elT.textContent = fmtShieldTime(view.savedMs);

  // Always show permanent All-Time summary strip at the bottom
  const all = shieldTotals(st);
  const allEl = $("shm-alltime-vals");
  if (allEl) {
    allEl.textContent = `${fmtShieldCount(all.totalBlocked)} · ${fmtShieldBytes(all.totalBytes)} · ${fmtShieldTime(all.savedMs)}`;
  }

  // 1. Category counts & SVG Donut for active timeframe
  const cats = view.cats || {};
  const counts = SH_CAT_META.map((m) => ({ ...m, n: Math.max(0, Math.floor(Number(cats[m.key]) || 0)) }));
  const liveSum = counts.reduce((acc, c) => acc + c.n, 0);
  const liveEl = $("shm-live-total");
  if (liveEl) liveEl.textContent = fmtShieldCount(liveSum);

  const svg = $("shm-donut");
  const ns = "http://www.w3.org/2000/svg";
  if (svg) {
    svg.replaceChildren();
    const r = 46, circ = 2 * Math.PI * r;
    const track = document.createElementNS(ns, "circle");
    track.setAttribute("class", "sh-donut-track");
    track.setAttribute("cx", "60"); track.setAttribute("cy", "60"); track.setAttribute("r", String(r));
    svg.append(track);

    if (liveSum > 0) {
      const activeCats = counts.filter((c) => c.n > 0);
      const gap = activeCats.length > 1 ? 3.2 : 0;
      let offset = 0;
      for (const c of activeCats) {
        const frac = c.n / liveSum;
        const len = Math.max(2, frac * circ - gap);
        const seg = document.createElementNS(ns, "circle");
        seg.setAttribute("class", `sh-donut-seg ${c.cls}`);
        seg.setAttribute("cx", "60"); seg.setAttribute("cy", "60"); seg.setAttribute("r", String(r));
        seg.setAttribute("stroke-dasharray", `${len.toFixed(2)} ${(circ - len).toFixed(2)}`);
        seg.setAttribute("stroke-dashoffset", `${(-offset).toFixed(2)}`);
        svg.append(seg);
        offset += frac * circ;
      }
    }
  }

  const leg = $("shm-legend");
  if (leg) {
    leg.replaceChildren();
    for (const c of counts) {
      const pct = liveSum > 0 ? Math.round((c.n / liveSum) * 100) : 0;
      const li = el("li", "sh-leg-item");
      const dot = el("span", `sh-dot ${c.cls}`);
      const lbl = el("span", "sh-leg-lbl", t(c.i18n));
      const num = el("span", "sh-leg-num", fmtShieldCount(c.n));
      const pc = el("span", "sh-leg-pct", `${pct}%`);
      li.append(dot, lbl, num, pc);
      leg.append(li);
    }
  }
  $("shm-empty-note")?.classList.toggle("hidden", liveSum > 0);

  // 2. Adaptive minimalist histogram (separate pure bar grid + clean axis footer, zero text overlap!)
  const hist = $("shm-hist");
  if (hist) {
    hist.replaceChildren();
    const daily = st.daily && typeof st.daily === "object" ? st.daily : {};
    const loc = S.lang === "de" ? "de-DE" : "en-US";
    const isDe = S.lang === "de";
    const secLbl = $("shm-hist-title") || hist.previousElementSibling;
    const bars = [];
    let mode = "d7";
    let axisLabels = [];
    const fallbackToday = Object.keys(daily).length === 0 && (Number(st.blocked) || 0) > 0 ? Math.floor(Number(st.blocked)) : 0;

    if (modalShRange === "7d") {
      mode = "d7";
      if (secLbl) secLbl.textContent = t("shWeekTitle");
      for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
        const key = localDayKey(d);
        const n = i === 0 && fallbackToday ? fallbackToday : readDayBucket(daily[key]).b;
        const wd = d.toLocaleDateString(loc, { weekday: "short" }).replace(/\.$/, "");
        bars.push({ label: `${key} · ${fmtShieldCount(n)}`, n, today: i === 0 });
        axisLabels.push({ text: wd, today: i === 0 });
      }
    } else if (modalShRange === "90d") {
      mode = "w13";
      if (secLbl) secLbl.textContent = t("sh90dTitle");
      for (let w = 12; w >= 0; w--) {
        let sum = 0;
        const end = new Date(); end.setHours(0, 0, 0, 0); end.setDate(end.getDate() - w * 7);
        const start = new Date(end); start.setDate(end.getDate() - 6);
        for (let k = 0; k < 7; k++) {
          const d = new Date(start); d.setDate(start.getDate() + k);
          sum += readDayBucket(daily[localDayKey(d)]).b;
        }
        if (w === 0 && fallbackToday) sum = fallbackToday;
        bars.push({ label: `${localDayKey(start)} – ${localDayKey(end)} · ${fmtShieldCount(sum)}`, n: sum, today: w === 0 });
      }
      axisLabels = [
        { text: isDe ? "Vor 90 T." : "90d ago" },
        { text: isDe ? "Vor 45 T." : "45d ago" },
        { text: isDe ? "Diese Woche" : "This week", today: true },
      ];
    } else {
      mode = "d30";
      if (secLbl) secLbl.textContent = modalShRange === "30d" ? t("sh30dTitle") : t("shAllTrendTitle");
      for (let i = 29; i >= 0; i--) {
        const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
        const key = localDayKey(d);
        const n = i === 0 && fallbackToday ? fallbackToday : readDayBucket(daily[key]).b;
        bars.push({ label: `${key} · ${fmtShieldCount(n)}`, n, today: i === 0 });
      }
      axisLabels = [
        { text: isDe ? "Vor 30 T." : "30d ago" },
        { text: isDe ? "Vor 15 T." : "15d ago" },
        { text: isDe ? "Heute" : "Today", today: true },
      ];
    }

    const maxN = Math.max(1, ...bars.map((b) => b.n));
    const extReadout = $("shm-hist-readout");
    const hoverReadout = extReadout || el("div", "sh-hist-readout", "");
    hoverReadout.textContent = bars[bars.length - 1]?.label || "";
    const barsGrid = el("div", "sh-hist-bars");
    barsGrid.dataset.mode = mode;
    for (const b of bars) {
      const slot = el("div", `sh-bar-slot${b.today ? " today" : ""}`);
      slot.title = b.label;
      const fill = el("div", `sh-bar-fill${b.n === 0 ? " empty" : ""}`);
      const pct = b.n > 0 ? Math.max(10, Math.round((b.n / maxN) * 100)) : 5;
      fill.style.height = `${pct}%`;
      slot.append(fill);
      slot.addEventListener("pointerenter", () => { hoverReadout.textContent = b.label; });
      barsGrid.append(slot);
    }
    barsGrid.addEventListener("pointerleave", () => {
      hoverReadout.textContent = bars[bars.length - 1]?.label || "";
    });

    const axis = el("div", `sh-hist-axis${mode === "d7" ? " axis-7" : ""}`);
    for (const a of axisLabels) {
      axis.append(el("span", a.today ? "today" : "", a.text));
    }
    if (extReadout) hist.append(barsGrid, axis);
    else hist.append(hoverReadout, barsGrid, axis);
  }

  // 3. Top 5 blocked domains
  const hostsSec = $("shm-hosts-sec");
  const hostsList = $("shm-hosts");
  if (hostsList) {
    hostsList.replaceChildren();
    const rawHosts = st.topHosts && typeof st.topHosts === "object" ? st.topHosts : {};
    const top = Object.entries(rawHosts)
      .map(([h, n]) => [h, Math.max(0, Math.floor(Number(n) || 0))])
      .filter(([h, n]) => h && n > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    if (hostsSec) hostsSec.classList.toggle("hidden", !top.length);
    const maxH = top.length ? top[0][1] : 1;
    for (const [host, n] of top) {
      const li = el("li", "sh-host-row");
      const topLine = el("div", "sh-host-top");
      topLine.append(el("span", "sh-host-name", host), el("span", "sh-host-num", fmtShieldCount(n)));
      const bar = el("div", "sh-host-bar");
      const fill = el("div", "sh-host-fill");
      fill.style.width = `${Math.max(6, Math.round((n / maxH) * 100))}%`;
      bar.append(fill);
      li.append(topLine, bar);
      hostsList.append(li);
    }
  }
}

async function openShieldsModal() {
  const modal = $("shields-modal");
  if (!modal) return;
  if (hasExt && browser.runtime && browser.runtime.sendMessage) {
    const snap = await browser.runtime.sendMessage({ type: "flow-shields-get" }).catch(() => null);
    if (snap && typeof snap === "object") S.shieldStats = snap;
  }
  modalShRange = S.shieldsRange || "all";
  renderShieldsModal(modalShRange);
  if (typeof modal.showModal === "function") {
    if (!modal.open) modal.showModal();
  } else {
    modal.setAttribute("open", "");
  }
}

const DEFAULT_TAB_FAVICON = "icons/icon48.png";

/* Custom Tab Favicon (ersetzt das Standard-Sora-Icon im Browser-Tab, 0-ms-Cache,
   inkl. <link>-Node-Austausch damit Firefox Gecko das Icon dauerhaft übernimmt) */
function applyTabFavicon(dataUrl) {
  const clean = typeof dataUrl === "string" && dataUrl.trim() ? dataUrl.trim() : "";
  const href = clean || DEFAULT_TAB_FAVICON;
  const prev = $("s-tabfav-prev");
  if (prev) prev.src = href;
  try {
    if (clean) localStorage.setItem("sora-tab-favicon", clean);
    else localStorage.removeItem("sora-tab-favicon");
  } catch {}
  if (window.__soraAppliedFav === href) return;
  const head = document.head || document.documentElement;
  if (!head) return;
  document.querySelectorAll('link[rel~="icon"]').forEach((n) => n.remove());
  const link = document.createElement("link");
  link.id = "tab-favicon";
  link.rel = "icon";
  const m = /^data:([^;,]+)/i.exec(href);
  link.type = m ? m[1] : "image/png";
  link.href = href;
  head.append(link);
  window.__soraAppliedFav = href;
}
function emojiToFaviconUrl(emoji) {
  const clean = String(emoji || "").trim();
  if (!clean) return "";
  try {
    const size = 64, c = document.createElement("canvas");
    c.width = size; c.height = size;
    const ctx = c.getContext("2d");
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '50px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
    ctx.fillText(clean, size / 2, size / 2 + 3);
    const png = c.toDataURL("image/png");
    if (png && png.startsWith("data:image/png")) return png;
  } catch {}
  const safe = clean.replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="48">${safe}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
function resizeFaviconFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const raw = String(reader.result || "");
      if (file.type === "image/svg+xml" && raw.length <= 65536) { resolve(raw); return; }
      const img = new Image();
      img.onerror = () => resolve(raw);
      img.onload = () => {
        const size = 64;
        const c = document.createElement("canvas");
        c.width = size; c.height = size;
        const ctx = c.getContext("2d");
        const scale = Math.min(size / img.width, size / img.height);
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        ctx.drawImage(img, Math.round((size - w) / 2), Math.round((size - h) / 2), w, h);
        resolve(c.toDataURL("image/png"));
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });
}

/* Notizen */
let noteSaveTimer;
const saveNotesSoon = () => { clearTimeout(noteSaveTimer); noteSaveTimer = setTimeout(() => save("notes"), 300); };

function noteWidget(n) {
  const w = el("div", "widget glass note");
  let ro = null;
  const head = widgetHead("", t("deleteNote"), () => {
    if (ro) { ro.disconnect(); floatingObservers.delete(ro); ro = null; }
    S.notes = S.notes.filter((x) => x.id !== n.id);
    save("notes"); w.remove();
  });
  const ta = el("textarea");
  ta.value = n.text;
  ta.placeholder = t("notePlaceholder");
  ta.setAttribute("aria-label", t("w_notes"));
  if (n.w) ta.style.width = `${n.w}px`;
  if (n.h) ta.style.height = `${n.h}px`;
  ta.addEventListener("input", () => { n.text = ta.value; saveNotesSoon(); });
  ro = new ResizeObserver(() => {
    if (!ta.offsetWidth) return;
    n.w = ta.offsetWidth; n.h = ta.offsetHeight; saveNotesSoon();
  });
  ro.observe(ta);
  floatingObservers.add(ro);
  w.append(head, ta);
  makeDraggable(w, head, () => n.pos, (p) => { n.pos = p; save("notes"); });
  return w;
}
$("add-note").addEventListener("click", () => {
  const off = (S.notes.length % 6) * 0.025;
  const n = { id: uid(), text: "", pos: { x: 0.06 + off, y: 0.12 + off } };
  S.notes.push(n);
  save("notes");
  const w = noteWidget(n);
  $("widget-layer").append(w);
  requestAnimationFrame(() => w.querySelector("textarea").focus());
});

/* To-do */
function todoWidget() {
  const w = el("div", "widget glass todo");
  const head = widgetHead(t("todoTitle"));
  const list = el("ul");
  const draw = () => {
    list.textContent = "";
    if (!S.todo.length) { const e = el("li", "empty", t("todoEmpty")); list.append(e); }
    S.todo.forEach((item, i) => {
      const li = el("li", item.done ? "done" : "");
      const cb = el("input");
      cb.type = "checkbox";
      cb.checked = item.done;
      cb.onchange = () => { item.done = cb.checked; save("todo"); draw(); };
      const del = el("button", "", "✕");
      del.type = "button";
      del.setAttribute("aria-label", t("deleteTask"));
      del.onclick = () => { S.todo.splice(i, 1); save("todo"); draw(); };
      li.append(cb, el("span", "", item.text), del);
      list.append(li);
    });
  };
  const form = el("form");
  const input = el("input");
  input.placeholder = t("todoAdd");
  input.setAttribute("aria-label", t("todoAdd"));
  form.append(input);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    S.todo.push({ text, done: false });
    save("todo"); input.value = ""; draw();
  });
  draw();
  w.append(head, list, form);
  makeDraggable(w, head, () => S.positions.todo || { x: 0.76, y: 0.2 },
    (p) => { S.positions.todo = p; save("positions"); });
  return w;
}

/* Position des Schnellzugriffs: unter / über der Suche / frei */
/* --- Frei platzierbare Blöcke (Uhr, Schnellzugriff) ----------------------
   - gespeichert wird die MITTE (cx) und die Oberkante (y), relativ zur
     Fenstergröße -> bleibt mittig, egal wie breit der Block gerade ist
   - beim Ziehen rastet der Block an der Bildschirmmitte ein (Hilfslinien)
   - "dynamisch": landet ein Block auf Begrüßung, Suche oder einem anderen
     Block, weicht er automatisch nach oben oder unten aus */
const SNAP = 24;   // Abstand in Pixeln, ab dem eingerastet wird
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function clockPosDefault() {
  const p = S.positions.clock;
  return p && typeof p.cx === "number" ? p : { cx: 0.5, y: 0.05 };
}
function linksPosDefault() {
  const p = S.positions.links;
  if (p && typeof p.cx === "number") return p;
  const l = $("links");
  if (p && typeof p.x === "number") return { cx: p.x + l.offsetWidth / 2 / innerWidth, y: p.y };
  const below = S.widgets.search ? $("search").getBoundingClientRect().bottom + 24 : innerHeight * 0.55;
  return { cx: 0.5, y: below / innerHeight };
}

function visibleRect(id) {
  const n = $(id);
  if (!n || n.classList.contains("hidden") || !n.offsetWidth) return null;
  return n.getBoundingClientRect();
}
function overlaps(a, b, m = 12) {
  return a.left < b.right + m && a.right > b.left - m && a.top < b.bottom + m && a.bottom > b.top - m;
}
// Elemente, auf die ein freier Block nicht gelegt werden soll
function obstacles(extra) {
  const ids = ["greeting", "search", "add-note", "open-settings"];
  if (S.linksPos !== "free") ids.push("links");
  return [...ids.map(visibleRect).filter(Boolean), ...extra];
}
function placeFree(node, pos, extra = [], avoid = true) {
  const w = node.offsetWidth, h = node.offsetHeight;
  const cx = clamp(pos.cx * innerWidth, w / 2, Math.max(w / 2, innerWidth - w / 2));
  let top = clamp(pos.y * innerHeight, 0, Math.max(0, innerHeight - h));
  if (avoid) {
    const obs = obstacles(extra);
    for (let i = 0; i < 6; i++) {
      const r = { left: cx - w / 2, right: cx + w / 2, top, bottom: top + h };
      const hit = obs.find((o) => overlaps(r, o));
      if (!hit) break;
      const down = hit.bottom + 16, up = hit.top - 16 - h;
      const canDown = down + h <= innerHeight, canUp = up >= 0;
      if (canUp && (!canDown || Math.abs(up - top) <= Math.abs(down - top))) top = up;
      else if (canDown) top = down;
      else break;
    }
  }
  node.style.left = `${Math.round(cx)}px`;
  node.style.top = `${Math.round(top)}px`;
  return { left: cx - w / 2, right: cx + w / 2, top, bottom: top + h };
}

// alle freien Blöcke neu anordnen (Start, Fenstergröße, andere Kategorie …)
function layoutFree() {
  const placed = [];
  if (S.widgets.clock) placed.push(placeFree($("clock"), clockPosDefault()));
  if (S.linksPos === "free" && S.widgets.links) placeFree($("links"), linksPosDefault(), placed);
}

function guide(id, on, vertical) {
  let g = $(id);
  if (!g) {
    g = el("div", `snap-guide ${vertical ? "v" : "h"}`);
    g.id = id;
    document.body.append(g);
  }
  g.classList.toggle("on", on);
}

// Ziehen mit Einrasten; "key" = Name in S.positions
function setupFreeDrag(node, handle, key, canStart) {
  handle.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !canStart()) return;
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    const startX = e.clientX, startY = e.clientY;
    const startCx = parseFloat(node.style.left) || innerWidth / 2;
    const startTop = parseFloat(node.style.top) || 0;
    node.classList.add("dragging");
    let snapX = false, snapY = false;
    const move = (ev) => {
      const w = node.offsetWidth, h = node.offsetHeight;
      let cx = startCx + ev.clientX - startX;
      let top = startTop + ev.clientY - startY;
      snapX = Math.abs(cx - innerWidth / 2) < SNAP;
      if (snapX) cx = innerWidth / 2;
      snapY = Math.abs(top + h / 2 - innerHeight / 2) < SNAP;
      if (snapY) top = innerHeight / 2 - h / 2;
      cx = clamp(cx, w / 2, innerWidth - w / 2);
      top = clamp(top, 0, innerHeight - h);
      node.style.left = `${Math.round(cx)}px`;
      node.style.top = `${Math.round(top)}px`;
      guide("guide-v", snapX, true);
      guide("guide-h", snapY, false);
    };
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
      node.classList.remove("dragging");
      guide("guide-v", false, true);
      guide("guide-h", false, false);
      S.positions[key] = {
        cx: snapX ? 0.5 : parseFloat(node.style.left) / innerWidth,
        y: parseFloat(node.style.top) / innerHeight,
      };
      save("positions");
      layoutFree();   // falls auf etwas anderem abgelegt: ausweichen
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  });
}

/* Position des Schnellzugriffs: unter / über der Suche / frei */
let freeDragReady = false;
function applyLinksPos() {
  const links = $("links");
  const main = document.querySelector(".center");
  if (S.linksPos === "above") main.insertBefore(links, $("search"));
  else main.append(links);
  links.classList.toggle("free", S.linksPos === "free");
  $("s-linkspos-hint").classList.toggle("hidden", S.linksPos !== "free");
  if (!freeDragReady) {
    setupFreeDrag(links, $("links-grip"), "links", () => S.linksPos === "free");
    setupFreeDrag($("clock"), $("clock"), "clock", () => !S.clockLock);
    freeDragReady = true;
  }
  if (S.linksPos !== "free") { links.style.left = ""; links.style.top = ""; }
  requestAnimationFrame(layoutFree);
}

/* Uhr: Größe und Fixieren */
function applyClock() {
  const c = $("clock");
  c.style.setProperty("--clock-size", `${S.clockSize}px`);
  c.classList.toggle("locked", S.clockLock);
  c.title = S.clockLock ? "" : t("moveHint");
}

$("s-reset-pos").addEventListener("click", () => {
  S.positions = {};
  S.notes.forEach((n, i) => { n.pos = { x: 0.06 + (i % 6) * 0.025, y: 0.12 + (i % 6) * 0.025 }; });
  save("positions"); save("notes");
  renderFloating();
  applyLinksPos();
  saveQuick();
});

let resizeTimer;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    renderFloating();
    layoutFree();
  }, 150);
});

/* --- Hintergrund ------------------------------------------------------ */
/* Hintergrund ---------------------------------------------------------
   - Bilder werden beim Hochladen auf Bildschirmgröße verkleinert (JPEG),
     sonst müsste Firefox bei jedem neuen Tab mehrere MB lesen.
   - Eine scharfe 768-px-Vorschau liegt im lokalen Cache und ist sofort sichtbar;
     das vollständige Bild wird anschließend aus dem Extension-Speicher geladen. */
const BG_THUMB = "windrad-bg-thumb-v3";
function applyBgVars() {
  document.documentElement.style.setProperty("--dim", S.dim / 100);
  document.documentElement.style.setProperty("--bg-blur", `${S.blur}px`);
  $("bg").classList.toggle("blurred", S.blur > 0);   // Filter kostet Leistung, nur wenn nötig
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
function drawScaled(img, maxW, maxH, type, quality) {
  const scale = Math.min(1, maxW / img.naturalWidth, maxH / img.naturalHeight);
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(img.naturalWidth * scale));
  c.height = Math.max(1, Math.round(img.naturalHeight * scale));
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL(type, quality);
}
function screenMax() {
  const dpr = window.devicePixelRatio || 1;
  const w = Math.min(3840, Math.max(1920, Math.round(screen.width * dpr)));
  const h = Math.min(2160, Math.max(1080, Math.round(screen.height * dpr)));
  return [w, h];
}
async function compressBackground(src) {
  const img = await loadImage(src);
  const [w, h] = screenMax();
  const out = drawScaled(img, w, h, "image/jpeg", 0.88);
  return out.length < src.length ? out : src;
}
function makeThumb(img) {
  const c = document.createElement("canvas");
  // Sharp, medium-resolution preview: no artificial blur during New-Tab startup.
  // At 768 px the cached JPEG stays small but looks much closer to the real image.
  const scale = Math.min(1, 768 / Math.max(img.naturalWidth, img.naturalHeight));
  c.width = Math.max(1, Math.round(img.naturalWidth * scale));
  c.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = c.getContext("2d", { alpha: false });
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.82);
}
const bgSig = (data) => `v3:${data.length}:${data.slice(-48)}`;
function showThumb(thumb) {
  const layer = $("bg-img");
  layer.style.backgroundImage = `url("${thumb}")`;
  layer.classList.add("thumb");
  $("bg").classList.add("has-image");
}
async function applyBackground() {
  applyBgVars();
  let data = await store.get("bgImage", null);
  const layer = $("bg-img");
  if (!data) {
    layer.style.backgroundImage = "";
    layer.classList.remove("thumb");
    $("bg").classList.remove("has-image");
    try { localStorage.removeItem(BG_THUMB); } catch {}
    return;
  }
  // alte, sehr große Bilder einmalig verkleinern
  if (data.length > 1500000) {
    try {
      const smaller = await compressBackground(data);
      if (smaller !== data) { data = smaller; store.set("bgImage", data); }
    } catch {}
  }
  try {
    const img = await loadImage(data);
    if (img.decode) await img.decode().catch(() => {});
    layer.style.backgroundImage = `url("${data}")`;
    layer.classList.remove("thumb");
    $("bg").classList.add("has-image");
    // Vorschaubild für den nächsten Tab aktualisieren
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(BG_THUMB) || "null"); } catch {}
    if (!cached || cached.sig !== bgSig(data)) {
      const thumb = makeThumb(img);
      try { localStorage.setItem(BG_THUMB, JSON.stringify({ sig: bgSig(data), thumb })); } catch {}
    }
  } catch {}
}
$("s-bg").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    let data = reader.result;
    try { data = await compressBackground(data); } catch {}
    await store.set("bgImage", data);
    applyBackground();
  };
  reader.readAsDataURL(file);
  e.target.value = "";
});
$("s-bg-reset").addEventListener("click", async () => { await store.set("bgImage", null); applyBackground(); });
$("s-dim").addEventListener("input", (e) => { S.dim = +e.target.value; applyBgVars(); save("dim"); });
$("s-blur").addEventListener("input", (e) => { S.blur = +e.target.value; applyBgVars(); save("blur"); });

/* --- Einstellungs-Panel ---------------------------------------------- */
const WIDGET_KEYS = ["clock", "greeting", "search", "links", "shields", "notes", "todo"];
function renderWidgetSwitches() {
  const box = $("s-widgets");
  box.textContent = "";
  for (const k of WIDGET_KEYS) {
    const lab = el("label", "switch");
    const cb = el("input");
    cb.type = "checkbox";
    cb.checked = !!S.widgets[k];
    cb.onchange = () => { S.widgets[k] = cb.checked; save("widgets"); applyWidgets(); };
    lab.append(cb, el("span", "", t(`w_${k}`)));
    box.append(lab);
  }
}
function openSettings() {
  $("s-name").value = S.name;
  $("s-seconds").checked = S.seconds;
  $("s-names").checked = S.showNames;
  $("s-addtile").checked = S.addTile;
  $("s-gear").checked = S.gearHover;
  $("s-border").checked = S.tileBorder;
  $("s-glass").value = S.glass;  $("s-glass-val").textContent = `${S.glass}%`;
  if ($("s-bgalpha")) { $("s-bgalpha").value = S.tileBgAlpha; $("s-bgalpha-val").textContent = `${S.tileBgAlpha}%`; }
  $("s-tblur").value = S.tileBlur; $("s-tblur-val").textContent = `${S.tileBlur}px`;
  if ($("s-sh-alpha")) { $("s-sh-alpha").value = S.shieldsAlpha; $("s-sh-alpha-val").textContent = `${S.shieldsAlpha}%`; }
  if ($("s-sh-blur")) { $("s-sh-blur").value = S.shieldsBlur; $("s-sh-blur-val").textContent = `${S.shieldsBlur}px`; }
  if ($("s-sh-border")) $("s-sh-border").checked = S.shieldsBorder !== false;
  if ($("s-sh-title")) $("s-sh-title").checked = S.shieldsShowTitle !== false;
  $("s-shields-section")?.classList.toggle("hidden", !S.widgets.shields);
  $("s-sh-surface-opts")?.classList.toggle("hidden", S.shieldsStyle === "minimal");
  applyTabFavicon(S.tabFavicon);
  $("s-backup-msg").textContent = "";
  $("s-toast").checked = S.copyToast;
  $("s-copy-on").checked = S.copyEnabled;
  $("copy-opts").classList.toggle("hidden", !S.copyEnabled);
  $("s-clocksize").value = S.clockSize;
  $("s-clocksize-val").textContent = `${S.clockSize}px`;
  $("s-clocklock").checked = S.clockLock;
  showVersion();
  $("s-clean").checked = S.copyClean;
  $("s-shortcut-msg").textContent = "";
  showShortcut();
  renderShapePicker();
  syncColorInputs();
  $("s-dim").value = S.dim;
  $("s-blur").value = S.blur;
  renderWidgetSwitches();
  syncCategoryEditor();
  $("scrim").hidden = false;
  $("settings").classList.add("open");
  $("settings").setAttribute("aria-hidden", "false");
}
function closeSettings() {
  catDropdown.close();
  $("scrim").hidden = true;
  $("settings").classList.remove("open");
  $("settings").setAttribute("aria-hidden", "true");
}
$("open-settings").addEventListener("click", openSettings);
$("close-settings").addEventListener("click", closeSettings);
$("scrim").addEventListener("click", closeSettings);

$("s-name").addEventListener("input", (e) => { S.name = e.target.value.trim(); tick(); save("name"); });
$("s-seconds").addEventListener("change", (e) => { S.seconds = e.target.checked; tick(); scheduleClock(); save("seconds"); });
$("s-names").addEventListener("change", (e) => { S.showNames = e.target.checked; save("showNames"); renderLinks(); });

/* Sprache wechseln: alles neu beschriften */
function relabel() {
  applyI18n();
  tick();
  renderLinks();
  renderFloating();
  if ($("settings").classList.contains("open")) { renderWidgetSwitches(); syncCategoryEditor(); renderShapePicker(); showShortcut(); showVersion(); }
  applyClock();
  $("links-grip").title = t("moveHint");
}

/* --- Zeitmessung: in der Konsole (F12) des neuen Tabs sichtbar ---------- */
const T0 = performance.now();
function logTime(label) {
  console.info(`[Windrad] ${label}: ${Math.round(performance.now())} ms seit Tab-Start (Skript ab ${Math.round(T0)} ms)`);
}
requestAnimationFrame(() => requestAnimationFrame(() => logTime("erstes Bild")));

/* --- Sofort-Anzeige: Uhr, Begrüßung, Suche & Schnellzugriffe auf Frame 0 --- */
let quickLinksSig = "";
function linksRenderSig() {
  return JSON.stringify([
    S.tileSize, S.tileShape, S.tileStyle, S.glass, S.tileBlur, S.tileBorder,
    S.showNames, S.addTile, S.activeCat, S.categories, Object.keys(favCache).length,
  ]);
}
if (!window.__windradStartDisabled) (() => {
  let q = {};
  try { q = JSON.parse(localStorage.getItem("windrad-quick") || "{}"); } catch {}
  for (const k of Object.keys(DEFAULTS)) S[k] = structuredClone(DEFAULTS[k]);
  Object.assign(S, q);
  S.widgets = { ...DEFAULTS.widgets, ...(q.widgets || {}) };
  if (!Array.isArray(S.categories) || !S.categories.length) S.categories = structuredClone(DEFAULTS.categories);
  if (!S.categories.some((c) => c.id === S.activeCat)) S.activeCat = S.categories[0].id;
  document.documentElement.lang = S.lang;
  $("clock").classList.toggle("hidden", !S.widgets.clock);
  $("greeting").classList.toggle("hidden", !S.widgets.greeting);
  $("search").classList.toggle("hidden", !S.widgets.search);
  $("links").classList.toggle("hidden", !S.widgets.links);
  $("add-note").classList.toggle("hidden", !S.widgets.notes);
  syncSearchUi();
  applyBgVars();
  applyClock();
  if (S.widgets.links) {
    renderLinksInner();
    quickLinksSig = linksRenderSig();
  }
  try {
    const th = JSON.parse(localStorage.getItem(BG_THUMB) || "null");
    if (th && th.thumb) showThumb(th.thumb);
  } catch {}
  tick();
  layoutFree();
})();

/* --- Start ------------------------------------------------------------ */
if (!window.__windradStartDisabled) (async () => {
  await loadSettings();
  if (!HEX.test(S.color1)) S.color1 = DEFAULTS.color1;
  if (!HEX.test(S.color2)) S.color2 = DEFAULTS.color2;
  applyColors();
  applyI18n();
  syncSearchUi();
  applyBgVars();
  setupSegmented("s-lang", "lang", relabel);
  setupSegmented("s-size", "tileSize", renderLinks);
  setupSegmented("s-style", "tileStyle", renderLinks);
  if ($("s-sh-style")) setupSegmented("s-sh-style", "shieldsStyle", updateShieldsWidget);
  if ($("s-sh-range")) setupSegmented("s-sh-range", "shieldsRange", updateShieldsWidget);
  if ($("s-sh-size")) setupSegmented("s-sh-size", "shieldsSize", updateShieldsWidget);
  $("s-sh-alpha")?.addEventListener("input", (e) => {
    S.shieldsAlpha = +e.target.value;
    $("s-sh-alpha-val").textContent = `${S.shieldsAlpha}%`;
    save("shieldsAlpha"); updateShieldsWidget();
  });
  $("s-sh-blur")?.addEventListener("input", (e) => {
    S.shieldsBlur = +e.target.value;
    $("s-sh-blur-val").textContent = `${S.shieldsBlur}px`;
    save("shieldsBlur"); updateShieldsWidget();
  });
  $("s-sh-border")?.addEventListener("change", (e) => {
    S.shieldsBorder = e.target.checked;
    save("shieldsBorder"); updateShieldsWidget();
  });
  $("s-sh-title")?.addEventListener("change", (e) => {
    S.shieldsShowTitle = e.target.checked;
    save("shieldsShowTitle"); updateShieldsWidget();
  });
  $("s-tabfav-file")?.addEventListener("change", async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    try {
      const url = await resizeFaviconFile(f);
      S.tabFavicon = url;
      applyTabFavicon(url);
      save("tabFavicon");
      if ($("s-tabfav-emoji")) $("s-tabfav-emoji").value = "";
    } catch {}
    e.target.value = "";
  });
  $("s-tabfav-emoji")?.addEventListener("input", (e) => {
    const val = e.target.value.trim();
    if (!val) return;
    const url = emojiToFaviconUrl(val);
    S.tabFavicon = url;
    applyTabFavicon(url);
    save("tabFavicon");
  });
  $("s-tabfav-reset")?.addEventListener("click", () => {
    S.tabFavicon = "";
    if ($("s-tabfav-emoji")) $("s-tabfav-emoji").value = "";
    applyTabFavicon("");
    save("tabFavicon");
  });
  const shModal = $("shields-modal");
  if (shModal) {
    const closeSh = () => {
      if (typeof shModal.close === "function") { if (shModal.open) shModal.close(); }
      else shModal.removeAttribute("open");
    };
    $("sh-modal-close")?.addEventListener("click", closeSh);
    shModal.addEventListener("click", (e) => { if (e.target === shModal) closeSh(); });
    $("shm-range")?.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-value]");
      if (!b) return;
      renderShieldsModal(b.dataset.value);
    });
    $("shm-open-opts")?.addEventListener("click", () => {
      closeSh();
      if (hasExt && browser.runtime && browser.runtime.getURL) {
        browser.tabs.create({ url: browser.runtime.getURL("options.html#startpage") }).catch(() => {});
      }
    });
  }
  applyTabFavicon(S.tabFavicon);
  setupSegmented("s-linkspos", "linksPos", applyLinksPos);
  setupSegmented("s-toastpos", "toastPos", () => windradToast(toastOpts("example.com")));
  $("links-grip").title = t("moveHint");
  applyGear();
  startClock();
  const nextSig = linksRenderSig();
  if (nextSig !== quickLinksSig) {
    renderLinks();
    quickLinksSig = nextSig;
  }
  applyClock();
  applyWidgets();
  applyLinksPos();
  if (hasExt && S.widgets.shields && browser.runtime && browser.runtime.sendMessage) {
    browser.runtime.sendMessage({ type: "flow-shields-get" }).then((snap) => {
      if (snap && typeof snap === "object") {
        S.shieldStats = snap;
        updateShieldsWidget();
      }
    }).catch(() => {});
  }
  logTime("Einstellungen geladen & alles gezeichnet");
  applyBackground().then(() => logTime("Hintergrundbild fertig"));   // blockiert nichts
})();


/* ---- one set of colors with Windrad Flow -------------------------------
   Color 1 / Color 2 (and the language) are shared: change them in Flow's
   settings or here, and the other follows right away. */
if (!window.__windradStartDisabled && hasExt && browser.storage.onChanged) {
  browser.storage.onChanged.addListener((c, area) => {
    if (area && area !== "local") return;
    let colors = false;
    if (c.theme) { S.theme = c.theme.newValue || "windrad"; colors = true; }
    if (c.customThemes) { S.customThemes = Array.isArray(c.customThemes.newValue) ? c.customThemes.newValue : []; colors = true; }
    for (const k of ["color1", "color2"]) {
      if (c[k] && HEX.test(c[k].newValue || "") && S[k] !== c[k].newValue) { S[k] = c[k].newValue; colors = true; }
    }
    if (colors) { applyColors(); if (typeof syncColorInputs === "function") syncColorInputs(); }
    if (c.lang && c.lang.newValue && c.lang.newValue !== S.lang && typeof applyI18n === "function") { S.lang = c.lang.newValue; applyI18n(); }
    if (c.shieldStats) {
      S.shieldStats = c.shieldStats.newValue || null;
      updateShieldsWidget();
      if ($("shields-modal")?.open) renderShieldsModal();
    }
    const shStyleKeys = ["shieldsStyle", "shieldsRange", "shieldsSize", "shieldsAlpha", "shieldsBlur", "shieldsBorder", "shieldsShowTitle"];
    if (shStyleKeys.some((k) => c[k])) {
      for (const k of shStyleKeys) if (c[k]) S[k] = c[k].newValue;
      updateShieldsWidget();
      if ($("shields-modal")?.open && c.shieldsRange) renderShieldsModal(S.shieldsRange || "all");
    }
    if ("tabFavicon" in c) {
      S.tabFavicon = c.tabFavicon.newValue || "";
      applyTabFavicon(S.tabFavicon);
    }
    if (c.widgets && c.widgets.newValue) {
      S.widgets = { ...DEFAULTS.widgets, ...c.widgets.newValue };
      applyWidgets();
      if ($("settings")?.classList.contains("open")) renderWidgetSwitches();
      $("s-shields-section")?.classList.toggle("hidden", !S.widgets.shields);
    }
  });
}
