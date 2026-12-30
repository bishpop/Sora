<p align="center">
  <img src="chromium/icons/icon128.png" alt="Sora" width="80" height="80">
</p>

<h1 align="center">Sora</h1>

Sora (`v0.32.0`) is a modular Manifest V3 browser extension for **Chromium** (Brave, Helium, Vivaldi, Chrome, Edge, Opera) and **Firefox**. It brings together a custom start page, local tracker statistics, adaptive themes for common web apps, a floating command bar, a mini-player, tab audio boosting up to 600%, host-locked pinned tabs, page notes, and per-site tweaks under one shared theme system.

Every module can be switched off in the settings. Disabled modules stay dormant instead of running background loops or injecting scripts.

## Repository layout

This repository keeps separate `chromium/` and `firefox/` folders because both browsers differ in a few MV3 details:

| Folder | Target | Key differences |
|---|---|---|
| [`chromium/`](chromium/) | Brave, Helium, Chrome, Vivaldi, Edge, Opera | Uses a `service_worker` background script, `compat.js` Promise shim, and an auto-closing MV3 `offscreen` document for clipboard copy and `tabCapture` audio boosting. |
| [`firefox/`](firefox/) | Firefox (Desktop MV3) | Uses a native event-page `background.scripts` entry, native `browser.*` Promises (no `compat.js` / `offscreen` / `tabCapture`), `browser_specific_settings.gecko`, and Firefox `webRequest` error handling for Enhanced Tracking Protection and uBlock Origin. |

## What it does

### Start page and Tracker Statistics
- Optional New Tab replacement (`Sora Start`) with a draggable clock, greeting, quick-switch search bar (7 search engines), categorized quick links with local favicon caching, sticky notes, and a to-do list.
- Eight shortcut layouts (`Glass`, `Dock`, `Pill`, `Bento`, `Elevated`, `Solid`, `Outline`, `Minimal`) plus eight tile shapes, adjustable background opacity, blur, and borders.
- Custom New Tab favicon support: uses the Sora icon by default and lets you upload your own `.png`, `.ico`, `.svg`, or `.webp` image (or pick an emoji) with zero flash on load.
- Live **Tracker Statistics** widget and breakdown modal: counts blocked ads, trackers, and social scripts locally via `webRequest`, estimates saved bandwidth and load time, and supports optional starting offsets. Clicking the widget opens an analytics dialog with an SVG category donut, timeframe switcher (`7D`, `30D`, `90D`, `All time`), activity histogram, top blocked domains, and a permanent `All time` footer bar. Five widget styles (`Glass`, `Pill`, `Bento`, `Minimal`, `Solid`) with opacity, blur, size, and title controls.

### Adaptive site themes
Sora applies your active theme palette (built-in dark and light presets or your own custom themes) across major web apps while keeping context menus, popups, and inputs readable:

- **YouTube and YouTube Music**: hide Shorts (or redirect them to normal watch pages), comments, recommendations, feed, endcards, merch shelves, or live chat; lock preferred quality and start volume; right-click + mouse wheel volume control; dedicated styling for `music.youtube.com`.
- **Social and Search**: adaptive themes for Facebook, Messenger, Instagram, and Google Search, plus a floating video timeline scrubber and right-click + scroll volume control for Instagram and Facebook Reels.
- **Web apps**: GitHub, Reddit, Google Gemini, NotebookLM, Google Drive, Gmail, and Wikipedia, with an optional auto-adaptive mode and domain exclude list for other websites.

### Navigation, tabs, and audio
- **Command bar (`Ctrl + Space`) and toolbar popup (`Alt + Shift + F`)**: search open tabs, bookmarks, history, archived tabs, notes, and browser commands from one bar.
- **Spaces and Auto-archive**: group tabs into named spaces and automatically archive inactive tabs after a chosen timeout (leaving pinned, active, and optionally audible tabs untouched).
- **Host-locked pinned tabs**: keep pinned tabs locked to their home domain while opening external links in a new tab, with optional close protection, SSO/login passthrough, and tab hibernation.
- **Mini-player**: draggable corner player whenever another tab plays audio, with adaptive cover colors and Document Picture-in-Picture support on YouTube.
- **Volume booster (up to 600%)**: per-tab volume control with a soft limiter and per-site memory. On Chromium, an automatic `tabCapture` fallback handles cross-origin or DRM media and closes the offscreen document as soon as capture stops.
- **Notes, Boosts, Dark mode, and Clean link copy**: site-wide or per-page notes, an element zapper and custom CSS editor, a global dark mode for light sites, and URL copying (`Alt + Shift + C`) that strips tracking parameters like `utm_*`.

## Privacy and data collection

**Sora does not collect, track, or transmit any user data.**

There is no telemetry, no analytics, no crash reporting, no account system, and no server behind this extension. All settings, custom themes, quick links, uploaded wallpapers and tab favicons, notes, to-do items, archived tabs, and Tracker Statistics totals are stored locally in your browser profile (`storage.local` and `localStorage`).

The only outbound requests Sora triggers happen directly from your browser as part of normal features:

- **Quick-link favicons**: when you add a shortcut on the Start page, Sora fetches that site's icon (with cookies omitted) so it can display and cache it locally. If the target site blocks direct fetches, it falls back to Google's or DuckDuckGo's public favicon endpoint.
- **Adaptive mini-player cover color**: if you enable cover-based colors on the Mini-player, Sora fetches the artwork URL of the currently playing media tab so it can sample the main color locally.
- **Copy-link toast preview**: when the copy toast is enabled, Sora fetches the active tab's favicon (with cookies omitted) to show it inside the notification.
- **Web search**: typing a query into the Start page or command bar opens a normal search on whichever search engine you picked.
- **Tracker Statistics**: reads local `webRequest` error and redirect events in memory to count blocked requests and estimate saved bytes and time. Blocked domains and counters never leave your machine.

## Permissions

| Permission | Why it is requested |
|---|---|
| `storage`, `unlimitedStorage` | Save settings, custom themes, cached favicons, wallpapers, notes, boosts, and local tracker counts. |
| `tabs`, `webNavigation`, `activeTab` | Switch tabs from the command bar, enforce host-locked pinned tabs, hibernate tabs, and run page actions. |
| `webRequest` | Read-only listener (`onErrorOccurred` and `onBeforeRedirect`) for local Tracker Statistics counting. |
| `tabCapture`, `offscreen` *(Chromium only)* | Boost tab audio up to 600% for protected or cross-origin media, and write copied URLs to the clipboard from the MV3 service worker. |
| `bookmarks`, `history`, `sessions` | Search bookmarks and history in the command bar and restore closed or archived tabs. |
| `alarms` | Run the periodic auto-archive check when enabled. |
| `scripting` | Inject enabled page features (boosts, dark mode, overlays) into open tabs. |
| `clipboardWrite` | Copy cleaned page URLs. |
| `<all_urls>` | Let enabled content modules (command bar, notes, boosts, adaptive themes, volume control) run on websites you visit. |

## Installation

Clone or download this repository:
```bash
git clone https://github.com/bishpop/Sora.git
```

### Chromium (Brave, Helium, Chrome, Vivaldi, Edge, Opera)
1. Open your browser's extensions page (`brave://extensions`, `chrome://extensions`, `vivaldi://extensions`, or `edge://extensions`).
2. Turn on **Developer mode** in the top right.
3. Click **Load unpacked** and select the `chromium` folder inside the cloned repository.

### Firefox
1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and select `firefox/manifest.json` (or zip the contents of `firefox/` for signed/permanent installation via AMO).

## Default keyboard shortcuts

Shortcuts can be changed anytime in your browser's extension shortcuts settings (`chrome://extensions/shortcuts`, `brave://extensions/shortcuts`, or `about:addons` -> *Manage Extension Shortcuts*).

| Action | Default shortcut |
|---|---|
| Open Sora menu | `Alt + Shift + F` |
| Open command bar | `Ctrl + Space` |
| Copy cleaned page URL | `Alt + Shift + C` |
| Toggle note for current page | *(unbound by default)* |

## Languages

English and German (`en`, `de`), switchable directly in **Settings -> General**.

## License

[MIT](LICENSE)
