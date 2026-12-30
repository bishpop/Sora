<p align="center">
  <img src="icons/icon128.png" alt="Sora" width="80" height="80">
</p>

<h1 align="center">Sora</h1>

Sora (`v0.30.0`) is a modular Manifest V3 extension for Chromium browsers (Brave, Helium, Vivaldi, Chrome, Edge, Opera). It brings together a custom start page, adaptive themes for common web apps, a floating command bar, a mini-player, tab audio boosting up to 600%, host-locked pinned tabs, page notes, and per-site tweaks under one shared theme system.

Every module can be switched off in the settings. Disabled modules stay dormant instead of running background loops or injecting scripts.

## What it does

### Start page and Tracker Statistics
- Optional New Tab replacement (`Sora Start`) with a draggable clock, greeting, quick-switch search bar (7 search engines), categorized quick links with local favicon caching, sticky notes, and a to-do list.
- Eight shortcut layouts (`Glass`, `Dock`, `Pill`, `Bento`, `Elevated`, `Solid`, `Outline`, `Minimal`) plus eight tile shapes, adjustable background opacity, blur, and borders.
- Custom New Tab favicon support: upload your own `.png`, `.ico`, `.svg`, or `.webp` image (or enter an emoji) to replace the default tab icon with zero flash on load.
- Live **Tracker Statistics** widget for Chromium browsers: counts trackers and ads blocked via Chromium's `webRequest` error and surrogate-redirect events (works with extensions like uBlock Origin / AdGuard and Brave Shields requests exposed to extension listeners), estimates saved bandwidth and load time, and supports optional starting offsets if you want to carry over existing browser totals. Comes with five widget styles (`Glass`, `Pill`, `Bento`, `Minimal`, `Solid`) plus opacity, blur, size, and title controls.

### Adaptive site themes
Sora applies your active theme palette (built-in dark and light presets or your own custom themes) across major web apps while keeping context menus, popups, and inputs readable:

- **YouTube and YouTube Music**: hide Shorts (or redirect them to normal watch pages), comments, recommendations, feed, endcards, merch shelves, or live chat; lock preferred quality and start volume; right-click + mouse wheel volume control; dedicated glassmorphism styling for `music.youtube.com`.
- **Social and Search**: adaptive themes for Facebook, Messenger, Instagram, and Google Search, plus a floating video timeline scrubber and right-click + scroll volume control for Instagram and Facebook Reels.
- **Web apps**: GitHub, Reddit, Google Gemini, NotebookLM, Google Drive, Gmail, and Wikipedia, with an optional auto-adaptive mode and domain exclude list for other websites.

### Navigation, tabs, and audio
- **Command bar (`Ctrl + Space`) and toolbar popup (`Alt + Shift + F`)**: search open tabs, bookmarks, history, archived tabs, notes, and browser commands from one bar.
- **Spaces and Auto-archive**: group tabs into named spaces and automatically archive inactive tabs after a chosen timeout (leaving pinned, active, and optionally audible tabs untouched).
- **Host-locked pinned tabs**: keep pinned tabs locked to their home domain while opening external links in a new tab, with optional close protection, SSO/login passthrough, and tab hibernation.
- **Mini-player**: draggable corner player whenever another tab plays audio, with adaptive cover colors and Document Picture-in-Picture support on YouTube.
- **Volume booster (up to 600%)**: per-tab volume control with a soft limiter, automatic tab-capture fallback for cross-origin or DRM media, and per-site memory. The background offscreen document closes automatically once audio capture stops to free RAM.
- **Notes, Boosts, Dark mode, and Clean link copy**: site-wide or per-page notes, an element zapper and custom CSS editor, a global dark mode for light sites, and URL copying (`Alt + Shift + C`) that strips tracking parameters like `utm_*`.

## Privacy and data collection

**Sora does not collect, track, or transmit any user data.**

There is no telemetry, no analytics, no crash reporting, no account system, and no server behind this extension. All settings, custom themes, quick links, uploaded wallpapers and tab favicons, notes, to-do items, archived tabs, and Tracker Statistics totals are stored locally in your browser profile (`chrome.storage.local` and `localStorage`).

The only outbound requests Sora triggers happen directly from your browser as part of normal features:

- **Quick-link favicons**: when you add a shortcut on the Start page, Sora fetches that site's icon (with cookies omitted) so it can display and cache it locally. If the target site blocks direct fetches, it falls back to Google's or DuckDuckGo's public favicon endpoint.
- **Adaptive mini-player cover color**: if you enable cover-based colors on the Mini-player, Sora fetches the artwork URL of the currently playing media tab so it can sample the main color locally on an `OffscreenCanvas`.
- **Copy-link toast preview**: when the copy toast is enabled, Sora fetches the active tab's favicon (with cookies omitted) to show it inside the notification.
- **Web search**: typing a query into the Start page or command bar opens a normal search on whichever search engine you picked.
- **Tracker Statistics**: reads Chromium's local `webRequest` error and redirect events in memory to count blocked requests and estimate saved bytes and time. Blocked domains and counters never leave your machine.

## Permissions

| Permission | Why it is requested |
|---|---|
| `storage`, `unlimitedStorage` | Save settings, custom themes, cached favicons, wallpapers, notes, boosts, and local tracker counts. |
| `tabs`, `webNavigation`, `activeTab` | Switch tabs from the command bar, enforce host-locked pinned tabs, hibernate tabs, and run page actions. |
| `webRequest` | Read-only listener (`onErrorOccurred` and `onBeforeRedirect`) for local Tracker Statistics counting. |
| `tabCapture`, `offscreen` | Boost tab audio up to 600% for protected or cross-origin media, and write copied URLs to the clipboard from the MV3 service worker. |
| `bookmarks`, `history`, `sessions` | Search bookmarks and history in the command bar and restore closed or archived tabs. |
| `alarms` | Run the periodic auto-archive check when enabled. |
| `scripting` | Inject enabled page features (boosts, dark mode, overlays) into open tabs. |
| `clipboardWrite` | Copy cleaned page URLs. |
| `<all_urls>` | Let enabled content modules (command bar, notes, boosts, adaptive themes, volume control) run on websites you visit. |

## Installation (Unpacked MV3)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/bishpop/Sora.git
   ```
2. Open your browser's extensions page (`brave://extensions`, `chrome://extensions`, `vivaldi://extensions`, or `edge://extensions`).
3. Turn on **Developer mode** in the top right.
4. Click **Load unpacked** and select the cloned `Sora` folder (the folder containing `manifest.json`).

## Default keyboard shortcuts

Shortcuts can be changed anytime on your browser's extension shortcuts page (`chrome://extensions/shortcuts` or `brave://extensions/shortcuts`).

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
