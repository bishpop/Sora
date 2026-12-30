/* =====================================================================
   Windrad Flow – Adaptive Site & Web Themes
   - Adapts automatically to the active Windrad Flow theme (e.g. Moonlit
     Jade, Aurora, Windrad, Paper), any built-in preset, or custom colors.
   - Dedicated modules: Facebook & Messenger, Instagram & Direct, Google Search.
   - Web-Themes module: native-token adapters for GitHub (Primer v1/v2),
     Reddit (Shreddit Shadow-DOM tokens), Google Gemini (--gem-sys-color--*),
     NotebookLM (--nb-sys-color--* & --nlm-*), Google Drive, Gmail, plus an
     optional polarity-safe Auto-Adaptive mode for any other website!
   ===================================================================== */
(async () => {
  "use strict";
  if (window.top !== window || window.__windradSiteTheme || window.__windradSiteThemeInit) return;

  const host = location.hostname.toLowerCase();
  // Never interfere with YouTube / YouTube Music (owned by youtube.js) or auth/bot pages
  if (/(^|\.)youtube\.com$/.test(host) || host === "accounts.google.com" || /^\/sorry\b/i.test(location.pathname)) return;

  const IS_FB = /(^|\.)(facebook\.com|messenger\.com)$/.test(host);
  const IS_IG = /(^|\.)instagram\.com$/.test(host);
  const IS_GG = /^(www\.)?google\.(com|de|at|ch|co\.uk|fr|es|it|nl|pl|ca|com\.au|co\.jp|com\.br|se|no|dk|fi|be|pt|cz|ie)$/i.test(host)
    && !/^\/(maps|mail|drive|docs|sheets|slides|calendar|meet|photos|accounts|sorry)\b/i.test(location.pathname);

  const IS_GITHUB = /(^|\.)(github\.com|gist\.github\.com)$/.test(host);
  const IS_REDDIT = /(^|\.)reddit\.com$/.test(host);
  const IS_GEMINI = host === "gemini.google.com";
  const IS_NOTEBOOK = host === "notebooklm.google.com" || host === "notebook.google.com";
  const IS_DRIVE = host === "drive.google.com";
  const IS_GMAIL = host === "mail.google.com";
  const IS_WIKI = /(^|\.)(wikipedia\.org|wiktionary\.org|wikimedia\.org)$/.test(host);
  const WEB_APP = IS_GITHUB ? "github"
    : IS_REDDIT ? "reddit"
    : IS_GEMINI ? "gemini"
    : IS_NOTEBOOK ? "notebooklm"
    : IS_DRIVE ? "drive"
    : IS_GMAIL ? "gmail"
    : IS_WIKI ? "wikipedia"
    : null;
  const IS_DEDICATED = IS_FB || IS_IG || IS_GG;
  const IS_WEB = !IS_DEDICATED;
  const IS_GENERIC = IS_WEB && !WEB_APP;

  const SITE = IS_FB ? "fb" : (IS_IG ? "ig" : (IS_GG ? "gg" : (WEB_APP || "web")));
  const MOD_KEY = IS_FB ? "facebook" : (IS_IG ? "instagram" : (IS_GG ? "google" : "webthemes"));
  const STORE_KEY = IS_FB ? "fb" : (IS_IG ? "igTheme" : (IS_GG ? "gg" : "webTheme"));
  const USES_DYN = IS_GG || IS_GEMINI || IS_NOTEBOOK || IS_DRIVE || IS_GMAIL || IS_GENERIC;

  window.__windradSiteThemeInit = true;
  let S = null;
  try { S = await flowLoad(); }
  catch { window.__windradSiteThemeInit = false; return; }

  const defaultsFor = () => (IS_FB ? FLOW_FB_DEFAULTS
    : IS_IG ? FLOW_IG_THEME_DEFAULTS
    : IS_GG ? FLOW_GG_DEFAULTS
    : FLOW_WEB_DEFAULTS);

  let modOn = !!S.modules[MOD_KEY];
  if (!modOn) {
    if (!window.__windradSiteThemeDormant) {
      window.__windradSiteThemeDormant = true;
      browser.storage.onChanged.addListener((changes, area) => {
        if (area && area !== "local") return;
        if (changes.modules && !!(changes.modules.newValue || {})[MOD_KEY]) location.reload();
      });
    }
    window.__windradSiteThemeInit = false;
    return;
  }

  window.__windradSiteThemeInit = false;
  window.__windradSiteTheme = true;

  let CFG = null;
  const style = document.createElement("style");
  style.id = `windrad-flow-site-${SITE}`;
  const dynStyle = USES_DYN ? document.createElement("style") : null;
  if (dynStyle) dynStyle.id = `windrad-flow-dyn-vars-${SITE}`;

  /* --- Color & palette math (pure helpers) ------------------------------- */
  function expandHex(hex) {
    if (typeof hex !== "string") return "#141618";
    const h = hex.trim();
    if (/^#[0-9a-f]{6}$/i.test(h)) return h.toLowerCase();
    if (/^#[0-9a-f]{3}$/i.test(h)) {
      return "#" + h.slice(1).split("").map((c) => c + c).join("").toLowerCase();
    }
    return "#141618";
  }
  function hexToRgbTuple(hex) {
    const h = expandHex(hex);
    return [
      parseInt(h.slice(1, 3), 16),
      parseInt(h.slice(3, 5), 16),
      parseInt(h.slice(5, 7), 16),
    ];
  }
  function hexToRgbStr(hex) {
    const [r, g, b] = hexToRgbTuple(hex);
    return `${r}, ${g}, ${b}`;
  }
  function a(hex, pct) {
    return `color-mix(in oklab, ${expandHex(hex)} ${pct}%, transparent)`;
  }

  function activeColors() {
    const def = defaultsFor();
    const preset = (CFG && CFG.preset) || def.preset || "theme";
    if (preset === "custom" && CFG && CFG.custom) return { ...def.custom, ...CFG.custom };
    if (preset === "theme" && S) {
      const base = flowYtColors("theme");
      return { ...base, accent: S.color1 || base.accent };
    }
    return flowYtColors(preset);
  }

  function buildTokens() {
    const c = activeColors();
    const preset = (CFG && CFG.preset) || "theme";
    const P = preset === "custom" ? null : flowPaletteFor(preset);
    const light = flowIsLight(c.bg);

    const night = expandHex(c.bg);
    const panel = expandHex(c.bg2);
    const blue = flowMix(night, panel, 0.45);
    const wine = expandHex(c.hover);
    const raised = flowMix(panel, c.text, light ? 0.05 : 0.065);
    const raised2 = flowMix(wine, panel, 0.38);
    const accent = expandHex(c.accent);
    const accent2 = expandHex((P && P.second) || (S && S.color2) || flowMix(accent, c.text, 0.35));
    const accentFg = flowIsLight(accent) ? "#10141c" : "#ffffff";
    const text = expandHex(c.text);
    const text2 = expandHex(c.text2);
    const text3 = flowMix(text2, night, 0.35);
    const shadow = expandHex(c.shadow);
    const blur = Math.max(8, Math.min(36, Math.round(Number(CFG && CFG.blur) || 18)));
    const glass = !CFG || CFG.glass !== false;
    const gradient = !CFG || CFG.gradient !== false;

    const border = a(text, light ? 12 : 9);
    const borderSoft = a(text, light ? 8 : 5.5);
    const borderAccent = a(accent, light ? 26 : 18);
    const glassBg = glass ? a(blue, light ? 78 : 76) : blue;
    const glassPanel = glass ? a(panel, light ? 88 : 84) : panel;
    const glassPopover = glass ? a(panel, light ? 97 : 95) : panel;

    return {
      c, light, night, blue, panel, wine, raised, raised2,
      accent, accent2, accentFg, text, text2, text3, shadow,
      blur, glass, gradient, border, borderSoft, borderAccent,
      glassBg, glassPanel, glassPopover,
    };
  }

  /* High-contrast, submenu-safe styling for right-click & embedded context menus.
     Deliberately avoids backdrop-filter on [role="menu"] containers because it
     creates a containing block that clips nested position:fixed flyout submenus
     (Drive, Gmail, Facebook, GitHub) and lowers text contrast over busy content. */
  function menuContrastCss(t, extraContainers = "", extraItems = "") {
    const containers = [
      `[role="menu"]`, `[role="listbox"]`, `[role="menubar"]`,
      ...(extraContainers ? [extraContainers] : []),
    ].join(", ");
    const items = [
      `[role="menu"] [role="menuitem"]`,
      `[role="menu"] [role="menuitemcheckbox"]`,
      `[role="menu"] [role="menuitemradio"]`,
      `[role="listbox"] [role="option"]`,
      ...(extraItems ? [extraItems] : []),
    ].join(", ");
    const hoverBg = a(t.wine, t.light ? 55 : 80);
    return `
      ${containers} {
        background-color: ${t.glassPopover} !important;
        color: ${t.text} !important;
        border-color: ${t.border} !important;
        box-shadow: 0 12px 34px ${a(t.shadow, 58)} !important;
      }
      ${items} {
        background-color: transparent !important;
        color: ${t.text} !important;
      }
      ${items} span, ${items} div, ${items} p, ${items} a {
        color: inherit;
      }
      ${items}:hover, ${items}:focus-visible, ${items}[aria-selected="true"], ${items}[data-active="true"] {
        background-color: ${hoverBg} !important;
        color: ${t.text} !important;
      }
      [role="menu"] [aria-disabled="true"], [role="listbox"] [aria-disabled="true"] {
        color: ${t.text3} !important;
        opacity: 0.62 !important;
      }
      [role="menu"] kbd, [role="menu"] small, [role="menu"] .goog-menuitem-accel, [role="menu"] .a-v-ff {
        color: ${t.text2} !important;
      }
      [role="menu"] [role="separator"], [role="listbox"] [role="separator"] {
        border-color: ${t.borderSoft} !important;
        background-color: ${t.borderSoft} !important;
      }
    `;
  }

  function backdropCss(t) {
    if (!t.gradient) {
      return `html, body { background: ${t.night} !important; background-color: ${t.night} !important; }`;
    }
    const gTop = a(t.accent, t.light ? 11 : 8);
    const gBot = a(t.accent2, t.light ? 12 : 12);
    return `
      html {
        background-color: ${t.night} !important;
        background-image: none !important;
      }
      html::before {
        content: "" !important;
        position: fixed !important;
        inset: 0 !important;
        z-index: -1 !important;
        pointer-events: none !important;
        background:
          radial-gradient(920px 520px at 50% -110px, ${gTop}, transparent 70%),
          radial-gradient(1040px 620px at 50% 112%, ${gBot}, transparent 70%),
          linear-gradient(180deg, ${t.blue} 0%, ${t.night} 46%, ${t.night} 100%) !important;
        will-change: transform;
        contain: strict;
      }
      body {
        background: transparent !important;
        background-color: transparent !important;
      }`;
  }

  /* =====================================================================
     1. FACEBOOK & MESSENGER
     ===================================================================== */
  function facebookCss(t) {
    const cleanMsg = !CFG || CFG.cleanMessenger !== false;
    const dividerVal = cleanMsg ? a(t.text, t.light ? 8 : 5.5) : a(t.text, t.light ? 13 : 10);
    const outBubble = t.light ? flowMix(t.accent, t.panel, 0.22) : t.wine;
    const outText = flowIsLight(outBubble) ? "#10141c" : t.text;
    const useFont = !CFG || CFG.font !== false;

    return `
      :root, html, body,
      .__fb-dark-mode:root, .__fb-dark-mode,
      .__fb-light-mode:root, .__fb-light-mode {
        color-scheme: ${t.light ? "light" : "dark"} !important;
        --wd-night: ${t.night};
        --wd-blue: ${t.blue};
        --wd-panel: ${t.panel};
        --wd-raised: ${t.raised};
        --wd-raised2: ${t.raised2};
        --wd-wine: ${t.wine};
        --wd-accent: ${t.accent};
        --wd-accent2: ${t.accent2};
        --wd-text: ${t.text};
        --wd-text2: ${t.text2};
        --wd-text3: ${t.text3};
        --wd-shadow: ${t.shadow};

        /* Live-verified Facebook & Messenger surface tokens */
        --surface-background: ${t.gradient ? "transparent" : t.night} !important;
        --web-wash: ${t.gradient ? "transparent" : t.night} !important;
        --wash: ${cleanMsg ? t.night : t.blue} !important;
        --nav-bar-background: ${t.glassBg} !important;
        --card-background: ${t.panel} !important;
        --card-background-flat: ${t.panel} !important;
        --popover-background: ${t.glassPopover} !important;
        --popover-card-background: ${t.glassPopover} !important;
        --background-deemphasized: ${a(t.raised, 82)} !important;

        --messenger-card-background: ${t.panel} !important;
        --messenger-reply-background: ${t.raised} !important;
        --messenger-card-box-shadow: 0 6px 24px ${a(t.shadow, 55)} !important;

        --comment-background: ${t.raised} !important;
        --comment-footer-background: ${t.raised2} !important;
        --input-background: ${t.raised} !important;

        --secondary-button-background: ${t.raised2} !important;
        --secondary-button-background-floating: ${t.raised} !important;
        --primary-deemphasized-button-background: ${a(t.accent, 18)} !important;
        --primary-deemphasized-button-pressed: ${a(t.accent, 28)} !important;
        --primary-deemphasized-button-text: ${t.accent} !important;
        --hosted-view-selected-state: ${a(t.accent, 16)} !important;
        --highlight-bg: ${a(t.accent, 20)} !important;

        --primary-text: ${t.text} !important;
        --secondary-text: ${t.text2} !important;
        --placeholder-text: ${t.text3} !important;
        --primary-icon: color-mix(in oklab, ${t.text} 92%, ${t.accent}) !important;
        --secondary-icon: ${t.text2} !important;

        --divider: ${dividerVal} !important;
        --divider-on-color: ${dividerVal} !important;
        --input-border-color: ${a(t.text, t.light ? 14 : 10)} !important;
        --border-focused: ${a(t.accent, 60)} !important;
        --media-inner-border: ${a(t.text, 6)} !important;
        --media-outer-border: ${t.panel} !important;

        --hover-overlay: ${a(t.wine, 62)} !important;
        --press-overlay: ${a(t.wine, 82)} !important;
        --shadow-1: 0 1px 2px ${a(t.shadow, 55)} !important;
        --shadow-2: 0 4px 14px ${a(t.shadow, 60)} !important;

        /* Adaptive accents & Messenger chat bubbles */
        --blue-link: ${t.accent} !important;
        --accent: ${t.accent} !important;
        --base-blue: ${t.accent} !important;
        --primary-button-background: ${t.accent} !important;
        --primary-button-text: ${t.accentFg} !important;
        --messenger-application-primary-button-background: ${t.accent} !important;
        --chat-composer-button-color: ${t.accent} !important;
        --chat-incoming-message-bubble-background-color: ${t.raised} !important;
        --chat-outgoing-message-bubble-background-color: ${outBubble} !important;
        --chat-outgoing-message-bubble-text-color: ${outText} !important;
        --chat-replied-message-background-color: ${t.raised2} !important;
        --chat-text-blockquote-color-background-line: ${a(t.accent, 34)} !important;
      }

      /* Override Facebook's inline per-chat themes inside Messenger windows */
      [style*="--chat-"] {
        --messenger-card-background: ${t.panel} !important;
        --comment-background: ${t.raised} !important;
        --divider: ${dividerVal} !important;
        --divider-on-color: ${dividerVal} !important;
        --chat-composer-button-color: ${t.accent} !important;
        --chat-incoming-message-bubble-background-color: ${t.raised} !important;
        --chat-outgoing-message-bubble-background-color: ${outBubble} !important;
        --chat-replied-message-background-color: ${t.raised2} !important;
      }

      ${backdropCss(t)}

      /* Top bar & navigation rails (no backdrop-filter on Facebook Comet banner/dialogs:
         backdrop-filter traps position:fixed navbar buttons and blocks clicks!) */
      [role="banner"],
      div[role="navigation"][aria-label="Facebook"],
      header {
        background: ${t.blue} !important;
        border-color: ${t.borderAccent} !important;
      }
      [role="navigation"] {
        border-color: ${dividerVal} !important;
      }

      /* Search pills (no two-tone magnifying glass seam) */
      label:has(input[type="search"]),
      label:has([role="searchbox"]) {
        background-color: ${t.raised} !important;
        border: 1px solid ${t.borderSoft} !important;
      }
      label:has(input[type="search"]) input,
      label:has([role="searchbox"]) input,
      label:has([role="searchbox"]) [role="searchbox"] {
        background: transparent !important;
        color: ${t.text} !important;
      }
      input:not([type="search"]):not([type="checkbox"]):not([type="radio"]),
      textarea,
      select {
        background-color: ${t.raised} !important;
        color: ${t.text} !important;
      }
      input::placeholder, textarea::placeholder { color: ${t.text3} !important; }

      /* Posts, cards & popovers */
      [role="article"] {
        background: ${t.panel} !important;
        box-shadow: 0 2px 12px ${a(t.shadow, 50)} !important;
      }

      /* Comments & Messenger "Aa" input pill */
      [contenteditable="true"] {
        background: transparent !important;
        color: ${t.text} !important;
        caret-color: ${t.accent} !important;
      }

      /* Hardcoded Facebook blue Messenger icons -> adaptive accent */
      [role="dialog"] svg[fill="#0084ff" i],
      [role="dialog"] svg[fill="#0866ff" i],
      [role="dialog"] svg path[fill="#0084ff" i],
      [role="dialog"] svg path[fill="#0866ff" i],
      [role="dialog"] svg[style*="rgb(0, 132, 255)"],
      [role="dialog"] svg[style*="rgb(8, 102, 255)"],
      [role="complementary"] svg[fill="#0084ff" i],
      [role="complementary"] svg[fill="#0866ff" i],
      [role="complementary"] svg path[fill="#0084ff" i],
      [role="complementary"] svg path[fill="#0866ff" i],
      [role="main"] svg[fill="#0084ff" i],
      [role="main"] svg[fill="#0866ff" i],
      [role="main"] svg path[fill="#0084ff" i],
      [role="main"] svg path[fill="#0866ff" i] {
        fill: ${t.accent} !important;
        color: ${t.accent} !important;
      }

      ${cleanMsg ? `
      /* Messenger clean-seam fix: remove harsh divider stripes & opaque scrollbar bars */
      [role="dialog"] [role="separator"],
      [role="main"] [role="separator"],
      [role="complementary"] [role="separator"],
      [role="grid"] [role="separator"] {
        background-color: ${a(t.text, t.light ? 8 : 5)} !important;
        border-color: ${a(t.text, t.light ? 8 : 5)} !important;
      }
      [role="dialog"] > div,
      [role="grid"],
      [role="row"],
      [role="main"] [role="navigation"] {
        border-color: ${a(t.text, t.light ? 8 : 5)} !important;
      }
      ` : ""}

      ${menuContrastCss(t)}

      a { color: ${t.accent}; }
      a:hover { color: color-mix(in oklab, ${t.accent2} 72%, ${t.text}); }

      ::selection {
        background: ${a(t.accent, 32)} !important;
        color: ${t.text} !important;
      }

      /* Universal thin scrollbar with opaque track so Messenger's fixed neon bubble
         gradient never shines through the scrollbar track */
      * {
        scrollbar-color: ${a(t.accent, 40)} ${t.night} !important;
        scrollbar-width: thin !important;
      }
      ::-webkit-scrollbar-track {
        background: ${t.night} !important;
      }

      ${useFont ? `
      html, body, button, input, textarea, select, [role="button"], [role="link"], [role="heading"], [contenteditable="true"] {
        font-family: "Inter", "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, sans-serif !important;
      }` : ""}
    `;
  }

  /* =====================================================================
     2. INSTAGRAM & DIRECT MESSENGER
     ===================================================================== */
  function instagramCss(t) {
    const cleanDirect = !CFG || CFG.cleanDirect !== false;
    const useFont = !!(CFG && CFG.font);

    // Live-observed Instagram --ig-* custom properties require raw "r, g, b" triplets!
    const nightRgb = hexToRgbStr(t.night);
    const blueRgb = hexToRgbStr(t.blue);
    const panelRgb = hexToRgbStr(t.panel);
    const raisedRgb = hexToRgbStr(t.raised);
    const raised2Rgb = hexToRgbStr(t.raised2);
    const wineRgb = hexToRgbStr(t.wine);
    const accentRgb = hexToRgbStr(t.accent);
    const accentHoverRgb = hexToRgbStr(flowMix(t.accent, t.text, 0.16));
    const textRgb = hexToRgbStr(t.text);
    const text2Rgb = hexToRgbStr(t.text2);
    const text3Rgb = hexToRgbStr(t.text3);
    const sepHex = flowMix(t.panel, t.text, cleanDirect ? (t.light ? 0.08 : 0.065) : (t.light ? 0.14 : 0.11));
    const sepRgb = hexToRgbStr(sepHex);
    const outBubbleHex = t.light ? flowMix(t.accent, t.panel, 0.18) : t.wine;
    const outBubbleRgb = hexToRgbStr(outBubbleHex);
    const dividerHex = cleanDirect ? a(t.text, t.light ? 8 : 5.5) : a(t.text, t.light ? 13 : 10);

    return `
      :root, html, body,
      .__ig-dark-mode:root, .__ig-dark-mode,
      .__ig-light-mode:root, .__ig-light-mode,
      .__fb-dark-mode:root, .__fb-dark-mode,
      .__fb-light-mode:root, .__fb-light-mode {
        color-scheme: ${t.light ? "light" : "dark"} !important;

        /* Live-verified Instagram RGB-triplet tokens */
        --ig-primary-background: ${nightRgb} !important;
        --ig-secondary-background: ${panelRgb} !important;
        --ig-elevated-background: ${panelRgb} !important;
        --ig-elevated-highlight-background: ${raised2Rgb} !important;
        --ig-highlight-background: ${raisedRgb} !important;
        --ig-banner-background: ${blueRgb} !important;
        --ig-dropdown-background: ${panelRgb} !important;
        --ig-menu-background-color: ${panelRgb} !important;
        --web-always-black: ${nightRgb} !important;

        --ig-primary-text: ${textRgb} !important;
        --ig-secondary-text: ${text2Rgb} !important;
        --ig-tertiary-text: ${text3Rgb} !important;
        --ig-link: ${accentRgb} !important;

        --ig-separator: ${sepRgb} !important;
        --ig-elevated-separator: ${sepRgb} !important;
        --ig-stroke: ${sepRgb} !important;
        --ig-input-border-primary: ${accentRgb} !important;
        --ig-input-border-secondary: ${sepRgb} !important;
        --ig-hover-overlay: ${wineRgb}, 0.42 !important;

        --ig-primary-button: ${accentRgb} !important;
        --ig-primary-button-hover: ${accentHoverRgb} !important;
        --ig-secondary-button: ${textRgb} !important;
        --ig-secondary-button-background: ${raised2Rgb}, 0.82 !important;
        --ig-secondary-button-hover: ${wineRgb} !important;

        --ig-incoming-message-bubble: ${raisedRgb} !important;
        --ig-outgoing-message-bubble: ${outBubbleRgb} !important;

        /* Shared Meta hex tokens also read by Instagram Comet components */
        --surface-background: ${t.gradient ? "transparent" : t.night} !important;
        --web-wash: ${t.gradient ? "transparent" : t.night} !important;
        --wash: ${t.blue} !important;
        --nav-bar-background: ${t.glassBg} !important;
        --card-background: ${t.panel} !important;
        --popover-background: ${t.glassPopover} !important;
        --popover-card-background: ${t.glassPopover} !important;
        --messenger-card-background: ${t.panel} !important;
        --messenger-reply-background: ${t.raised} !important;
        --comment-background: ${t.raised} !important;
        --input-background: ${t.raised} !important;
        --primary-text: ${t.text} !important;
        --secondary-text: ${t.text2} !important;
        --divider: ${dividerHex} !important;
        --divider-on-color: ${dividerHex} !important;
        --accent: ${t.accent} !important;
        --blue-link: ${t.accent} !important;
        --hover-overlay: ${a(t.wine, 58)} !important;
        --chat-composer-button-color: ${t.accent} !important;
        --chat-incoming-message-bubble-background-color: ${t.raised} !important;
        --chat-outgoing-message-bubble-background-color: ${outBubbleHex} !important;
      }

      [style*="--chat-"] {
        --ig-incoming-message-bubble: ${raisedRgb} !important;
        --ig-outgoing-message-bubble: ${outBubbleRgb} !important;
        --messenger-card-background: ${t.panel} !important;
        --chat-composer-button-color: ${t.accent} !important;
        --chat-incoming-message-bubble-background-color: ${t.raised} !important;
        --chat-outgoing-message-bubble-background-color: ${outBubbleHex} !important;
      }

      ${backdropCss(t)}

      /* Let fixed GPU backdrop shine cleanly through top layout wrappers */
      body > div[id^="mount_"],
      body > div[id^="mount_"] > div,
      body > div[id^="mount_"] > div > div,
      main[role="main"],
      section {
        background-color: transparent !important;
      }

      /* Context menus & listboxes -> opaque high-contrast surfaces (no backdrop-filter
         on [role="menu"] so nested popouts never clip and text stays 100% legible) */
      ${menuContrastCss(t)}

      /* Feed posts: keep article & inner action/caption wrappers seamless (no dark inner box) */
      article,
      article > div,
      article > div > div,
      article > div > div > div,
      article section {
        background-color: transparent !important;
        border-color: ${dividerHex} !important;
      }

      ${cleanDirect ? `
      /* Direct / Messenger clean-seam fix: tame harsh gray/black borders & scroll tracks */
      [role="dialog"] hr,
      [role="main"] hr,
      [role="grid"] [role="separator"] {
        border-color: ${dividerHex} !important;
        background-color: ${dividerHex} !important;
      }
      [contenteditable="true"] {
        background: transparent !important;
        color: ${t.text} !important;
        caret-color: ${t.accent} !important;
      }
      ` : ""}

      ::selection {
        background: ${a(t.accent, 32)} !important;
        color: ${t.text} !important;
      }

      html, body, main, [role="navigation"], [role="dialog"], [role="grid"] {
        scrollbar-color: ${a(t.accent, 36)} transparent;
        scrollbar-width: thin;
      }

      ${useFont ? `
      html, body, button, input, textarea, [contenteditable="true"] {
        font-family: "Inter", "Segoe UI Variable", "Segoe UI", system-ui, -apple-system, sans-serif !important;
      }` : ""}
    `;
  }

  /* =====================================================================
     3. GOOGLE SEARCH (Structural CSS + Dynamic Token & New Sidebar Fix)
     ===================================================================== */
  function googleCss(t) {
    const sidebarFix = !CFG || CFG.sidebarFix !== false;
    const linkVisited = flowMix(t.accent2, t.text2, 0.25);
    const chipBg = a(t.raised, t.glass ? 82 : 100);
    const chipHover = a(t.wine, 75);

    return `
      :root, html, body, [data-theme], [data-dark], [data-theme_mode] {
        color-scheme: ${t.light ? "light" : "dark"} !important;
        --wd-night: ${t.night};
        --wd-blue: ${t.blue};
        --wd-panel: ${t.panel};
        --wd-raised: ${t.raised};
        --wd-wine: ${t.wine};
        --wd-accent: ${t.accent};
        --wd-accent2: ${t.accent2};
        --wd-text: ${t.text};
        --wd-text2: ${t.text2};

        /* Known Google Material / Search surface tokens (supplemented at runtime by discoverGoogleThemeVars) */
        --google-background-color: ${t.night} !important;
        --google-surface-color: ${t.panel} !important;
        --google-text-color: ${t.text} !important;
        --COEmY: ${t.text} !important;
        --XHcr6e: ${t.panel} !important;
        --EpFNW: ${t.night} !important;
        --gS5jXb: ${t.border} !important;
        --bbQxAb: ${t.text2} !important;
        --IXoxUe: ${t.text3} !important;
        --YLNNHc: ${t.text} !important;
        --JKqx2: ${t.accent} !important;
        --m3c2: ${t.night} !important;
        --m3c6: ${t.panel} !important;
        --m3c7: ${t.raised} !important;
        --m3c11: ${t.text} !important;
        --m3c10: ${t.text2} !important;
        --m3c15: ${t.accent} !important;
        --m3c17: ${t.border} !important;
        --m3c22: ${t.raised} !important;
      }

      ${backdropCss(t)}

      /* Core Google Search layout containers */
      #main, #cnt, #rcnt, #center_col, #rso, #top_nav, #appbar, #extabar, #botstuff {
        background: transparent !important;
        background-color: transparent !important;
        color: ${t.text} !important;
      }

      /* Top sticky search bar & tabs header -> frosted glass */
      #searchform, .sfbg, #hdtb, [role="banner"] {
        background: ${t.glassBg} !important;
        background-color: ${t.glassBg} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important; -webkit-backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
        border-color: ${t.borderSoft} !important;
        box-shadow: 0 1px 0 ${t.borderSoft} !important;
      }

      /* Search input pill & autocomplete listbox (style ONLY the real rounded pill,
         never the outer form wrapper around buttons or the inner combobox textarea!) */
      form[role="search"],
      form[role="search"] > div {
        background: transparent !important;
        background-color: transparent !important;
        box-shadow: none !important;
      }
      .RNNXgb {
        background-color: ${t.raised} !important;
        border-color: ${t.borderAccent} !important;
        color: ${t.text} !important;
        box-shadow: 0 4px 18px ${a(t.shadow, 38)} !important;
      }
      textarea[name="q"], input[name="q"], form[role="search"] [role="combobox"] {
        background: transparent !important;
        background-color: transparent !important;
        border-color: transparent !important;
        box-shadow: none !important;
        color: ${t.text} !important;
        caret-color: ${t.accent} !important;
      }
      [role="dialog"] {
        background-color: ${t.glassPopover} !important;
        border-color: ${t.border} !important;
        color: ${t.text} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important; -webkit-backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }
      ${menuContrastCss(t, `.gTMtLb, .erkvQe`, `.sbct, .G43f7e li`)}
      [role="option"]:hover, [role="option"][aria-selected="true"], [role="menuitem"]:hover {
        background-color: ${chipHover} !important;
      }

      /* Knowledge panel (#rhs), result cards & People Also Ask */
      #rhs, #rhs > div {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        border-radius: 16px !important;
        ${t.glass ? `backdrop-filter: blur(${Math.max(8, t.blur - 4)}px) saturate(1.35) !important;` : ""}
      }
      #fbar, footer, [role="contentinfo"] {
        background: ${t.glassBg} !important;
        background-color: ${t.glassBg} !important;
        border-color: ${t.borderSoft} !important;
        color: ${t.text2} !important;
      }

      /* Filter chips & navigation tabs */
      [role="tablist"] a, [role="tablist"] [role="tab"], #hdtb-msb a {
        color: ${t.text2} !important;
      }
      [role="tablist"] [aria-selected="true"],
      [role="tablist"] [aria-current="page"] {
        color: ${t.accent} !important;
        border-color: ${t.accent} !important;
      }

      /* Search links, titles & snippets */
      #rcnt a h3, #rso a h3, a h3 { color: ${t.accent} !important; }
      #rcnt a:visited h3, #rso a:visited h3 { color: ${linkVisited} !important; }
      #rcnt a, #rso a { color: ${t.accent}; }
      #rcnt a:visited, #rso a:visited { color: ${linkVisited}; }
      cite, cite span { color: ${t.text2} !important; }

      ${sidebarFix ? `
      /* New Google Left / Right Sidebar, AI Mode Rail & Collapsible Drawers */
      aside,
      nav,
      #leftnav,
      .collapsible-sidebar,
      c-wiz [role="navigation"],
      [role="complementary"],
      [aria-modal="true"] {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        color: ${t.text} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important; -webkit-backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }
      /* Surfaces tagged dynamically by sweepGoogleSurfaces() for new/obfuscated sidebar wrappers */
      [data-windrad-gg="bg"] {
        background-color: ${t.gradient ? "transparent" : t.night} !important;
        background-image: none !important;
        border-color: ${t.borderSoft} !important;
      }
      [data-windrad-gg="panel"] {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${Math.max(8, t.blur - 2)}px) saturate(1.4) !important;` : ""}
      }
      [data-windrad-gg="glass"] {
        background-color: ${t.glassBg} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }
      ` : ""}

      /* Buttons & chips */
      input[type="submit"], button[role="button"] {
        border-color: ${t.borderSoft} !important;
      }
      [role="navigation"] [role="button"]:hover,
      aside [role="button"]:hover,
      aside a:hover {
        background-color: ${chipBg} !important;
      }

      ::selection {
        background: ${a(t.accent, 32)} !important;
        color: ${t.text} !important;
      }

      html, body, aside, nav, [role="navigation"], [role="complementary"], [role="dialog"] {
        scrollbar-color: ${a(t.accent, 36)} transparent;
        scrollbar-width: thin;
      }
    `;
  }

  /* =====================================================================
     4. GITHUB (Primer v2 + v1 native CSS custom properties)
     ===================================================================== */
  function githubCss(t) {
    const accentSubtle = a(t.accent, t.light ? 16 : 18);
    return `
      :root, html, [data-color-mode], [data-dark-theme], [data-light-theme] {
        color-scheme: ${t.light ? "light" : "dark"} !important;

        /* Primer v2 design tokens */
        --bgColor-default: ${t.night} !important;
        --bgColor-muted: ${t.panel} !important;
        --bgColor-inset: ${t.blue} !important;
        --bgColor-neutral-muted: ${a(t.raised, 82)} !important;
        --bgColor-accent-muted: ${accentSubtle} !important;
        --bgColor-accent-emphasis: ${t.accent} !important;
        --bgColor-emphasis: ${t.raised2} !important;
        --overlay-bgColor: ${t.glassPopover} !important;
        --header-bgColor: ${t.glassBg} !important;
        --tooltip-bgColor: ${t.raised2} !important;
        --tooltip-fgColor: ${t.text} !important;

        --fgColor-default: ${t.text} !important;
        --fgColor-muted: ${t.text2} !important;
        --fgColor-accent: ${t.accent} !important;
        --fgColor-link: ${t.accent} !important;
        --fgColor-onEmphasis: ${t.accentFg} !important;

        --borderColor-default: ${t.border} !important;
        --borderColor-muted: ${t.borderSoft} !important;
        --borderColor-accent-emphasis: ${t.accent} !important;

        --control-bgColor-rest: ${t.raised} !important;
        --control-bgColor-hover: ${t.raised2} !important;
        --control-bgColor-active: ${t.wine} !important;
        --control-borderColor-rest: ${t.border} !important;
        --button-default-bgColor-rest: ${t.raised} !important;
        --button-default-bgColor-hover: ${t.raised2} !important;
        --button-default-borderColor-rest: ${t.border} !important;
        --button-primary-bgColor-rest: ${t.accent} !important;
        --button-primary-bgColor-hover: color-mix(in oklab, ${t.accent} 86%, ${t.text}) !important;
        --button-primary-fgColor-rest: ${t.accentFg} !important;

        /* Legacy Primer v1 tokens still used on older GitHub routes */
        --color-canvas-default: ${t.night} !important;
        --color-canvas-subtle: ${t.panel} !important;
        --color-canvas-inset: ${t.blue} !important;
        --color-canvas-overlay: ${t.glassPopover} !important;
        --color-fg-default: ${t.text} !important;
        --color-fg-muted: ${t.text2} !important;
        --color-fg-subtle: ${t.text3} !important;
        --color-accent-fg: ${t.accent} !important;
        --color-accent-emphasis: ${t.accent} !important;
        --color-accent-subtle: ${accentSubtle} !important;
        --color-border-default: ${t.border} !important;
        --color-border-muted: ${t.borderSoft} !important;
        --color-header-bg: ${t.glassBg} !important;
        --color-page-header-bg: ${t.glassBg} !important;
        --color-btn-bg: ${t.raised} !important;
        --color-btn-hover-bg: ${t.raised2} !important;
        --color-btn-border: ${t.border} !important;
        --color-neutral-subtle: ${a(t.raised, 65)} !important;
        --color-neutral-muted: ${a(t.raised, 85)} !important;
      }

      ${backdropCss(t)}

      .AppHeader, header.Header, .HeaderMktg, .site-subnav, .subnav {
        background-color: ${t.glassBg} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.4) !important;` : ""}
        border-color: ${t.borderSoft} !important;
      }
      .Box, .timeline-comment, .Popover-message, .Overlay, [role="dialog"], [role="menu"] {
        border-color: ${t.border} !important;
      }
      .Overlay, [role="dialog"], .SelectMenu-modal {
        background-color: ${t.glassPopover} !important;
        color: ${t.text} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }
      ${menuContrastCss(t, `.dropdown-menu, .SelectMenu-list, .ActionListWrap`, `.dropdown-item, .SelectMenu-item, .ActionListContent, .ActionListItem-label`)}
      ::selection { background: ${a(t.accent, 32)} !important; color: ${t.text} !important; }
      html, body { scrollbar-color: ${a(t.accent, 36)} transparent; scrollbar-width: thin; }
    `;
  }

  /* =====================================================================
     5. REDDIT (Live-verified Shreddit Shadow-DOM CSS custom properties)
     ===================================================================== */
  function redditCss(t) {
    return `
      :root, html, html.theme-dark, html.theme-light, html.theme-beta, body, shreddit-app, reddit-header-large {
        color-scheme: ${t.light ? "light" : "dark"} !important;

        /* Live-verified --color-neutral-* & --color-ui-* tokens (inherit across Shadow DOM!)
           CRITICAL: Keep --color-neutral-background OPAQUE so Shadow-DOM search dropdowns,
           popovers & menus never turn transparent over the feed! */
        --color-neutral-background: ${t.night} !important;
        --color-neutral-background-canvas: ${t.night} !important;
        --color-neutral-background-weak: ${t.blue} !important;
        --color-neutral-background-medium: ${t.panel} !important;
        --color-neutral-background-strong: ${t.panel} !important;
        --color-neutral-background-strong-hover: ${t.raised} !important;
        --color-neutral-background-weak-hover: ${t.raised} !important;
        --color-neutral-background-container: ${t.panel} !important;
        --color-neutral-background-container-hover: ${t.raised} !important;
        --color-neutral-background-container-strong: ${t.raised} !important;
        --color-neutral-background-container-strong-hover: ${t.raised2} !important;
        --color-neutral-background-hover: ${t.raised} !important;
        --color-neutral-background-selected: ${a(t.accent, 20)} !important;
        --color-neutral-background-highlighted-strong: ${a(t.accent, 22)} !important;

        --color-neutral-content: ${t.text} !important;
        --color-neutral-content-strong: ${t.text} !important;
        --color-neutral-content-weak: ${t.text2} !important;
        --color-neutral-content-disabled: ${t.text3} !important;

        --color-neutral-border: ${t.border} !important;
        --color-neutral-border-weak: ${t.borderSoft} !important;
        --color-neutral-border-medium: ${t.border} !important;
        --color-neutral-border-strong: ${t.borderAccent} !important;
        --color-neutral-border-divider: ${t.borderSoft} !important;

        --color-ui-canvas: ${t.night} !important;
        --color-ui-modalbackground: ${t.glassPopover} !important;
        --shreddit-content-background: ${t.gradient ? "transparent" : t.night} !important;

        --color-primary: ${t.accent} !important;
        --color-primary-background: ${t.accent} !important;
        --color-primary-border: ${t.accent} !important;
        --color-primary-hover: color-mix(in oklab, ${t.accent} 84%, ${t.text}) !important;
        --color-primary-onBackground: ${t.accentFg} !important;
        --color-primary-plain: ${t.accent} !important;
        --color-secondary-background: ${t.raised} !important;
        --color-secondary-background-hover: ${t.raised2} !important;
      }

      ${backdropCss(t)}

      shreddit-app, main#main-content, .subgrid-container {
        background: transparent !important;
        background-color: transparent !important;
      }
      /* Keep Reddit search dropdown & overlays solid and high-contrast over feed content */
      reddit-search-large, faceplate-search-input {
        --color-neutral-background: ${t.panel} !important;
        --color-neutral-background-strong: ${t.panel} !important;
        --color-neutral-background-weak: ${t.raised} !important;
      }
      reddit-header-large, header {
        background-color: ${t.glassBg} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
        border-color: ${t.borderSoft} !important;
      }
      shreddit-post, [slot="post-container"], #right-sidebar-container, #left-sidebar-container, reddit-sidebar-nav {
        border-color: ${t.borderSoft} !important;
      }
      ${menuContrastCss(t, `faceplate-menu, shreddit-dropdown`, `faceplate-menu li, shreddit-dropdown li, [role="menuitem"]`)}
      ::selection { background: ${a(t.accent, 32)} !important; color: ${t.text} !important; }
      html, body, #left-sidebar-container, #right-sidebar-container {
        scrollbar-color: ${a(t.accent, 36)} transparent;
        scrollbar-width: thin;
      }
    `;
  }

  /* =====================================================================
     6. GOOGLE WORKSPACE & AI SUITE (Gemini, NotebookLM, Drive, Gmail)
     Uses live-verified --gem-sys-color--*, --nb-sys-color--*, --nlm-*,
     --gm3-sys-color-*, --mat-sys-*, --md-sys-color-* tokens + dynamic sync!
     ===================================================================== */
  function googleAppCss(t, app) {
    const nightRgb = hexToRgbStr(t.night);
    const panelRgb = hexToRgbStr(t.panel);
    const accentRgb = hexToRgbStr(t.accent);
    const textRgb = hexToRgbStr(t.text);
    const shadowRgb = hexToRgbStr(t.shadow);
    const accentContainer = a(t.accent, t.light ? 22 : 20);
    const secContainer = a(t.wine, t.light ? 24 : 78);

    const commonMat3 = `
      :root, html, body, body.dark-theme, body.light-theme, .theme-host,
      chat-app, bard-sidenav-container, [data-theme], [data-dark] {
        color-scheme: ${t.light ? "light" : "dark"} !important;

        /* Shared Google Material 3 (--gm3-sys-color-*, --mat-sys-*, --md-sys-color-*) */
        --gm3-sys-color-background: ${t.night} !important;
        --gm3-sys-color-background-rgb: ${nightRgb} !important;
        --gm3-sys-color-surface: ${t.night} !important;
        --gm3-sys-color-surface-dim: ${t.night} !important;
        --gm3-sys-color-surface-bright: ${t.raised} !important;
        --gm3-sys-color-surface-container-lowest: ${t.night} !important;
        --gm3-sys-color-surface-container-low: ${t.blue} !important;
        --gm3-sys-color-surface-container: ${t.panel} !important;
        --gm3-sys-color-surface-container-high: ${t.raised} !important;
        --gm3-sys-color-surface-container-highest: ${t.raised2} !important;
        --gm3-sys-color-surface-variant: ${t.raised} !important;
        --gm3-sys-color-on-surface: ${t.text} !important;
        --gm3-sys-color-on-surface-rgb: ${textRgb} !important;
        --gm3-sys-color-on-surface-variant: ${t.text2} !important;
        --gm3-sys-color-outline: ${t.border} !important;
        --gm3-sys-color-outline-variant: ${t.borderSoft} !important;
        --gm3-sys-color-primary: ${t.accent} !important;
        --gm3-sys-color-primary-rgb: ${accentRgb} !important;
        --gm3-sys-color-on-primary: ${t.accentFg} !important;
        --gm3-sys-color-primary-container: ${accentContainer} !important;
        --gm3-sys-color-on-primary-container: ${t.text} !important;
        --gm3-sys-color-secondary-container: ${secContainer} !important;
        --gm3-sys-color-on-secondary-container: ${t.text} !important;
        --gm3-sys-color-shadow-rgb: ${shadowRgb} !important;

        --mat-sys-background: ${t.night} !important;
        --mat-sys-on-background: ${t.text} !important;
        --mat-sys-surface: ${t.night} !important;
        --mat-sys-surface-dim: ${t.night} !important;
        --mat-sys-surface-bright: ${t.raised} !important;
        --mat-sys-surface-container-lowest: ${t.night} !important;
        --mat-sys-surface-container-low: ${t.blue} !important;
        --mat-sys-surface-container: ${t.panel} !important;
        --mat-sys-surface-container-high: ${t.raised} !important;
        --mat-sys-surface-container-highest: ${t.raised2} !important;
        --mat-sys-surface-variant: ${t.raised} !important;
        --mat-sys-on-surface: ${t.text} !important;
        --mat-sys-on-surface-variant: ${t.text2} !important;
        --mat-sys-outline: ${t.border} !important;
        --mat-sys-outline-variant: ${t.borderSoft} !important;
        --mat-sys-primary: ${t.accent} !important;
        --mat-sys-on-primary: ${t.accentFg} !important;
        --mat-sys-primary-container: ${accentContainer} !important;
        --mat-sys-secondary-container: ${secContainer} !important;
        --mat-sys-on-secondary-container: ${t.text} !important;

        --md-sys-color-background: ${t.night} !important;
        --md-sys-color-surface: ${t.night} !important;
        --md-sys-color-surface-container-low: ${t.blue} !important;
        --md-sys-color-surface-container: ${t.panel} !important;
        --md-sys-color-surface-container-high: ${t.raised} !important;
        --md-sys-color-surface-container-highest: ${t.raised2} !important;
        --md-sys-color-on-surface: ${t.text} !important;
        --md-sys-color-on-surface-variant: ${t.text2} !important;
        --md-sys-color-primary: ${t.accent} !important;
        --md-sys-color-on-primary: ${t.accentFg} !important;
        --md-sys-color-outline: ${t.border} !important;
        --md-sys-color-outline-variant: ${t.borderSoft} !important;

        --gds-sys-color-surface: ${t.panel} !important;
        --gds-sys-color-on-surface: ${t.text} !important;
        --gds-sys-color-on-surface-variant: ${t.text2} !important;

        ${app === "gemini" ? `
        /* Live-verified Gemini tokens (--gem-sys-color--* double-hyphen + --bard-*) */
        --gem-sys-color--surface: ${t.night} !important;
        --gem-sys-color--surface-dim: ${t.night} !important;
        --gem-sys-color--surface-bright: ${t.raised} !important;
        --gem-sys-color--surface-container-lowest: ${t.night} !important;
        --gem-sys-color--surface-container-low: ${t.blue} !important;
        --gem-sys-color--surface-container: ${t.panel} !important;
        --gem-sys-color--surface-container-high: ${t.raised} !important;
        --gem-sys-color--surface-container-highest: ${t.raised2} !important;
        --gem-sys-color--on-surface: ${t.text} !important;
        --gem-sys-color--on-surface-low: ${t.text2} !important;
        --gem-sys-color--on-surface-variant: ${t.text2} !important;
        --gem-sys-color--primary: ${t.accent} !important;
        --gem-sys-color--on-primary: ${t.accentFg} !important;
        --gem-sys-color--primary-container: ${accentContainer} !important;
        --gem-sys-color--on-primary-container: ${t.text} !important;
        --gem-sys-color--secondary-container: ${accentContainer} !important;
        --gem-sys-color--on-secondary-container: ${t.text} !important;
        --gem-sys-color--outline: ${t.border} !important;
        --gem-sys-color--outline-variant: ${t.borderSoft} !important;
        --gem-sys-color--inverse-surface: ${t.raised2} !important;
        --gem-sys-color--inverse-on-surface: ${t.text} !important;
        --bard-color-on-surface: ${t.text} !important;
        --bard-color-on-surface-variant: ${t.text2} !important;
        --bard-color-footer-background: transparent !important;
        --bard-color-sidenav-background: ${t.panel} !important;
        ` : ""}

        ${app === "notebooklm" ? `
        /* Live-verified NotebookLM tokens (--nb-sys-color--* & --nlm-*) */
        --nb-sys-color--surface: ${t.night} !important;
        --nb-sys-color--surface-background: ${t.night} !important;
        --nb-sys-color--surface-dim: ${t.blue} !important;
        --nb-sys-color--surface-bright: ${t.raised} !important;
        --nb-sys-color--surface-accent: ${accentContainer} !important;
        --nb-sys-color--code-background: ${t.panel} !important;
        --nb-sys-color--on-surface: ${t.text} !important;
        --nb-sys-color--on-surface-low: ${t.text2} !important;
        --nb-sys-color--on-surface-variant: ${t.text2} !important;
        --nlm-background-primary: ${t.night} !important;
        --nlm-background-secondary: ${t.blue} !important;
        --nlm-surface-primary: ${t.panel} !important;
        --nlm-fills-surface-card: ${t.panel} !important;
        --nlm-fills-surface-page: ${t.night} !important;
        --nlm-fills-surface-page-grey: ${t.blue} !important;
        --nlm-fills-surface-panel: ${t.panel} !important;
        --nlm-fills-surface-panel-transparent-70: ${a(t.panel, 74)} !important;
        --nlm-fills-surface-panel-transparent-80: ${a(t.panel, 84)} !important;
        --pkw-background: ${t.night} !important;
        ` : ""}

        ${app === "drive" ? `
        /* Google Drive Material 3 surface tokens */
        --dt-background: ${t.night} !important;
        --dt-surface: ${t.panel} !important;
        --dt-surface-variant: ${t.raised} !important;
        --dt-surface-container: ${t.panel} !important;
        --dt-surface-container-low: ${t.blue} !important;
        --dt-surface-container-high: ${t.raised} !important;
        --dt-on-surface: ${t.text} !important;
        --dt-on-surface-secondary: ${t.text2} !important;
        --dt-primary: ${t.accent} !important;
        --dt-outline: ${t.border} !important;
        --dt-outline-variant: ${t.borderSoft} !important;
        ` : ""}
      }

      ${backdropCss(t)}

      ${app === "gemini" ? `
      chat-app, bard-sidenav-container, bard-sidenav-content, chat-window, main.chat-app,
      modular-zero-state, .zero-state-container {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
        color: ${t.text} !important;
      }
      /* Keep Gemini's blue zero-state canvas/ambient glow out of the way of our adaptive backdrop */
      modular-zero-state::before, modular-zero-state::after,
      chat-window::before, chat-window::after,
      .zero-state-theme::before, .zero-state-theme::after {
        background: none !important;
        background-image: none !important;
      }
      bard-sidenav, side-navigation-v2 {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        color: ${t.text} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.4) !important;` : ""}
      }
      /* Enforce crisp readable text & icons in Gemini sidebar, suggestion chips & top bar,
         and keep unhovered sidebar rows transparent so they don't render as permanent pills */
      bard-sidenav a, bard-sidenav button, bard-sidenav span, bard-sidenav mat-icon,
      side-navigation-v2 a, side-navigation-v2 button, side-navigation-v2 span,
      side-navigation-v2 .conversation-title,
      chat-window button, chat-window [role="button"],
      top-bar-actions button, top-bar-actions a {
        color: ${t.text} !important;
      }
      bard-sidenav a, bard-sidenav button, bard-sidenav [role="button"], bard-sidenav .conversation,
      side-navigation-v2 a, side-navigation-v2 button, side-navigation-v2 [role="button"],
      side-navigation-v2 .conversation, side-navigation-v2 .side-nav-action-button,
      side-navigation-v2 .mat-mdc-list-item, bard-sidenav .mat-mdc-list-item {
        background: transparent !important;
        background-color: transparent !important;
      }
      bard-sidenav a:hover, bard-sidenav button:hover, bard-sidenav [role="button"]:hover, bard-sidenav .conversation:hover,
      side-navigation-v2 a:hover, side-navigation-v2 button:hover, side-navigation-v2 [role="button"]:hover,
      side-navigation-v2 .conversation:hover, side-navigation-v2 .side-nav-action-button:hover {
        background-color: ${a(t.wine, 62)} !important;
      }
      bard-sidenav [aria-current="page"], bard-sidenav .selected,
      side-navigation-v2 [aria-current="page"], side-navigation-v2 .selected,
      side-navigation-v2 .conversation.selected {
        background-color: ${a(t.accent, 18)} !important;
      }
      /* Keep outer input-area-v2 transparent (no sharp square box!); style only the rounded pill inside */
      input-area-v2 {
        background: transparent !important;
        background-color: transparent !important;
        border: none !important;
      }
      .input-area-container, .text-input-field {
        background-color: ${t.raised} !important;
        border: 1px solid ${t.borderAccent} !important;
        border-radius: 28px !important;
        color: ${t.text} !important;
      }
      rich-textarea, rich-textarea [contenteditable="true"], .ql-editor {
        background: transparent !important;
        color: ${t.text} !important;
        caret-color: ${t.accent} !important;
      }
      .ql-editor.ql-blank::before { color: ${t.text2} !important; }
      ` : ""}

      ${app === "notebooklm" ? `
      mat-sidenav, aside, nav, [role="navigation"], [role="complementary"] {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.4) !important;` : ""}
      }
      ` : ""}

      ${app === "drive" ? `
      #drive_main_page, [role="main"] {
        background-color: transparent !important;
      }
      header, [role="banner"] {
        background-color: ${t.glassBg} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.4) !important;` : ""}
      }
      /* Drive top search pill ("Search in Drive") */
      #aso_search_form_anchor,
      header form[role="search"],
      [role="banner"] form[role="search"] {
        background-color: ${t.raised} !important;
        border: 1px solid ${t.borderSoft} !important;
        border-radius: 999px !important;
        color: ${t.text} !important;
      }
      header form[role="search"] input,
      [role="banner"] form[role="search"] input {
        background: transparent !important;
        color: ${t.text} !important;
      }
      [role="navigation"], [role="complementary"] {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
      }
      ` : ""}

      ${app === "gmail" ? `
      /* Theme Gmail shell, sidebar, top search & inbox rows while leaving HTML email bodies (.a3s) readable */
      header, [role="banner"] {
        background-color: ${t.glassBg} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.4) !important;` : ""}
      }
      .aeN, [role="navigation"], .bkK, .nH.oy8Mbf {
        background-color: ${t.glassPanel} !important;
        color: ${t.text} !important;
      }
      .zA.yO {
        background-color: ${a(t.panel, 78)} !important;
        color: ${t.text2} !important;
      }
      .zA.zE {
        background-color: ${a(t.raised, 86)} !important;
        color: ${t.text} !important;
      }
      .zA:hover {
        background-color: ${a(t.wine, 68)} !important;
      }
      ` : ""}

      [data-windrad-gg="bg"] {
        background-color: ${t.gradient ? "transparent" : t.night} !important;
        border-color: ${t.borderSoft} !important;
      }
      [data-windrad-gg="panel"] {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${Math.max(8, t.blur - 2)}px) saturate(1.4) !important;` : ""}
      }
      [data-windrad-gg="glass"] {
        background-color: ${t.glassBg} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }

      [role="dialog"], .mat-mdc-dialog-surface {
        background-color: ${t.glassPopover} !important;
        border-color: ${t.border} !important;
        color: ${t.text} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }
      ${menuContrastCss(
        t,
        `.mat-mdc-menu-panel, .mat-mdc-select-panel, .goog-menu, .a-w, .h-w, .J-M, .b7, .mdc-menu-surface`,
        `.mat-mdc-menu-item, .mat-mdc-option, .goog-menuitem, .goog-menuitem-content, .a-v, .a-v-T, .h-v, .J-N, .J-N-Jz, .mdc-list-item, .mdc-list-item__primary-text`
      )}
      .mat-mdc-menu-item .mat-icon, .goog-menuitem-icon, .a-v-c-k svg, .J-N-JX {
        color: ${t.text2} !important;
      }
      .goog-menuitem-highlight, .J-N-JT, .a-v-T:hover, .h-v-pc, .mat-mdc-menu-item:hover {
        background-color: ${a(t.wine, t.light ? 55 : 80)} !important;
        color: ${t.text} !important;
      }

      ::selection { background: ${a(t.accent, 32)} !important; color: ${t.text} !important; }
      * {
        scrollbar-color: ${a(t.accent, 36)} transparent;
        scrollbar-width: thin;
      }
      /* Ensure rgb helper variable available */
      :root { --wd-panel-rgb: ${panelRgb}; }
    `;
    return commonMat3;
  }

  /* =====================================================================
     7. WIKIPEDIA (Codex Design System + Vector 2022 skin)
     ===================================================================== */
  function wikipediaCss(t) {
    const linkVisited = flowMix(t.accent2, t.text2, 0.28);
    const codeBg = t.blue;
    return `
      :root, html, html.skin-theme-clientpref-night, html.skin-theme-clientpref-day, html.skin-theme-clientpref-os, body {
        color-scheme: ${t.light ? "light" : "dark"} !important;

        /* Official Wikipedia Codex Design System tokens */
        --background-color-base: ${t.night} !important;
        --background-color-base-fixed: ${t.night} !important;
        --background-color-neutral: ${t.panel} !important;
        --background-color-neutral-subtle: ${t.blue} !important;
        --background-color-interactive: ${t.raised} !important;
        --background-color-interactive-subtle: ${t.panel} !important;
        --background-color-progressive: ${t.accent} !important;
        --background-color-progressive--hover: color-mix(in oklab, ${t.accent} 85%, ${t.text}) !important;
        --background-color-progressive-subtle: ${a(t.accent, 18)} !important;
        --background-color-disabled: ${a(t.raised, 50)} !important;
        --background-color-disabled-subtle: ${a(t.panel, 50)} !important;

        --color-base: ${t.text} !important;
        --color-base-fixed: ${t.text} !important;
        --color-emphasized: ${t.text} !important;
        --color-subtle: ${t.text2} !important;
        --color-placeholder: ${t.text3} !important;
        --color-progressive: ${t.accent} !important;
        --color-progressive--hover: color-mix(in oklab, ${t.accent2} 75%, ${t.text}) !important;
        --color-progressive--active: ${t.accent} !important;
        --color-visited: ${linkVisited} !important;
        --color-inverted: ${t.accentFg} !important;

        --border-color-base: ${t.border} !important;
        --border-color-subtle: ${t.borderSoft} !important;
        --border-color-muted: ${t.borderSoft} !important;
        --border-color-interactive: ${t.borderAccent} !important;
        --border-color-progressive: ${t.accent} !important;
      }

      ${backdropCss(t)}

      .mw-page-container, .mw-body, #content, .mw-body-content, .vector-body {
        background: transparent !important;
        background-color: transparent !important;
        color: ${t.text} !important;
      }
      .vector-header-container, .vector-sticky-header, header.mw-header {
        background-color: ${t.glassBg} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.45) !important;` : ""}
      }
      .vector-pinnable-element, .vector-dropdown-content, .vector-main-menu-landmark,
      #vector-toc, .vector-toc, .cdx-menu {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        color: ${t.text} !important;
        ${t.glass ? `backdrop-filter: blur(${Math.max(8, t.blur - 2)}px) saturate(1.4) !important;` : ""}
      }
      .cdx-text-input__input, #searchInput {
        background-color: ${t.raised} !important;
        border-color: ${t.border} !important;
        color: ${t.text} !important;
      }
      .infobox, .wikitable, .navbox, .navbox-inner, .sidebar, .toc, .catlinks,
      .thumbinner, .mbox-small, .ambox, .tmbox, .ombox, .cmbox, .fmbox,
      .mw-parser-output .quotebox, .mw-parser-output blockquote {
        background-color: ${t.panel} !important;
        border-color: ${t.border} !important;
        color: ${t.text} !important;
      }
      .wikitable > tr > th, .wikitable > * > tr > th, .infobox th, .navbox-title, .navbox-group {
        background-color: ${t.raised} !important;
        color: ${t.text} !important;
        border-color: ${t.border} !important;
      }
      .wikitable > tr > td, .wikitable > * > tr > td, .infobox td {
        border-color: ${t.borderSoft} !important;
        color: ${t.text} !important;
      }
      pre, code, .mw-code, .mw-highlight {
        background-color: ${codeBg} !important;
        border-color: ${t.borderSoft} !important;
        color: ${t.text} !important;
      }
      .mw-body a:not(.new) { color: ${t.accent} !important; }
      .mw-body a:visited:not(.new) { color: ${linkVisited} !important; }
      h1, h2, h3, h4, h5, h6, .mw-heading {
        color: ${t.text} !important;
        border-color: ${t.borderSoft} !important;
      }
      /* Keep Wikipedia black-on-transparent math SVGs & diagrams readable on dark themes */
      ${!t.light ? `
      .mwe-math-fallback-image-inline, .mwe-math-fallback-image-display {
        filter: invert(1) hue-rotate(180deg) brightness(0.95) !important;
      }` : ""}
      .mw-footer-container, #footer {
        background-color: ${t.glassBg} !important;
        border-color: ${t.borderSoft} !important;
        color: ${t.text2} !important;
      }
      ${menuContrastCss(t, `.cdx-menu, .vector-dropdown-content, .mwe-popups`, `.cdx-menu-item, .vector-menu-content-list li a`)}
      ::selection { background: ${a(t.accent, 32)} !important; color: ${t.text} !important; }
      html, body { scrollbar-color: ${a(t.accent, 36)} transparent; scrollbar-width: thin; }
    `;
  }

  /* =====================================================================
     8. GENERIC AUTO-ADAPTIVE WEB MODE (optional, for all other websites)
     Zero color-inversion: harmonizes matching-polarity surfaces, accent,
     selection, scrollbars & detected :root CSS custom properties.
     ===================================================================== */
  function genericWebCss(t) {
    return `
      :root, html {
        accent-color: ${t.accent} !important;
      }
      [data-windrad-gg="bg"] {
        background-color: ${t.night} !important;
        border-color: ${t.borderSoft} !important;
      }
      [data-windrad-gg="panel"] {
        background-color: ${t.glassPanel} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${Math.max(8, t.blur - 4)}px) saturate(1.35) !important;` : ""}
      }
      [data-windrad-gg="glass"] {
        background-color: ${t.glassBg} !important;
        border-color: ${t.borderSoft} !important;
        ${t.glass ? `backdrop-filter: blur(${t.blur}px) saturate(1.4) !important;` : ""}
      }
      ::selection {
        background: ${a(t.accent, 32)} !important;
        color: ${t.text} !important;
      }
      html, body {
        scrollbar-color: ${a(t.accent, 38)} transparent;
        scrollbar-width: thin;
      }
    `;
  }

  /* =====================================================================
     Dynamic Runtime Engine: CSS variable remapper & landmark sweeper
     ===================================================================== */
  function parseColorRgb(val) {
    if (!val || typeof val !== "string") return null;
    const s = val.trim().toLowerCase();
    if (/^#[0-9a-f]{3}$/.test(s)) {
      return [parseInt(s[1] + s[1], 16), parseInt(s[2] + s[2], 16), parseInt(s[3] + s[3], 16), 1];
    }
    if (/^#[0-9a-f]{6}$/.test(s)) {
      return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), 1];
    }
    const m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+))?\s*\)$/);
    if (!m) return null;
    const alpha = m[4] === undefined ? 1 : parseFloat(m[4]);
    return [+m[1], +m[2], +m[3], Number.isFinite(alpha) ? alpha : 1];
  }

  function classifyGoogleColor(val) {
    const rgb = parseColorRgb(val);
    if (!rgb || rgb[3] < 0.85) return null;
    const [r, g, b] = rgb;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const spread = max - min;
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

    // Neutral dark & light Google surface grays (including Google's slight blue-tint dark grays #101218 / #1f2128 / #202124)
    if (spread <= 18) {
      if (lum <= 0.145) return "bg";             // #101218, #131314, #171717, #1f1f1f, #202124
      if (lum <= 0.255) return "panel";          // #28292a, #2d2e30, #303134, #3c4043
      if (lum >= 0.94) return "lightBg";         // #ffffff, #f8f9fa, #f1f3f4
      if (lum >= 0.86) return "lightPanel";      // #e8eaed, #dadce0
    }
    // Google primary blue link / active pill tones (#8ab4f8, #99c3ff, #1a73e8, #1a0dab, #4285f4)
    if (b > r + 45 && b > 140 && g < b) return "accent";
    return null;
  }

  const FOREGROUND_VAR_RE = /(?:^|-)(?:on-|text|ink|fg|foreground|icon|label|placeholder|title|heading|glyph|caret|stroke|link)/i;
  const SEMANTIC_SKIP_VAR_RE = /(?:error|danger|warn|warning|red|green|yellow|orange|success|avatar|badge|chart|status|blue-|purple-|pink-|cyan-|teal-)/i;

  function buildGoogleDynamicVarsCss(t) {
    if (!USES_DYN) return "";
    const mapped = new Map();
    const sheets = document.styleSheets;
    for (let i = 0; i < sheets.length; i++) {
      const sheet = sheets[i];
      if (sheet.ownerNode === style || sheet.ownerNode === dynStyle) continue;
      let rules;
      try { rules = sheet.cssRules; } catch { continue; }
      if (!rules) continue;
      const limit = Math.min(rules.length, 450);
      for (let j = 0; j < limit; j++) {
        const rule = rules[j];
        if (!rule || !rule.style || !rule.selectorText) continue;
        const sel = rule.selectorText;
        // Skip rules scoped explicitly to the opposite color mode (e.g. .light-theme when dark!)
        if (!t.light && /(\.light-theme|\.theme-light|\[data-color-mode=["']light["']\]|\[data-theme=["']light["']\])/i.test(sel) && !/dark/i.test(sel)) continue;
        if (t.light && /(\.dark-theme|\.theme-dark|\[data-color-mode=["']dark["']\]|\[data-theme=["']dark["']\])/i.test(sel) && !/light/i.test(sel)) continue;
        // Only inspect root/body/theme token blocks (fast and safe)
        if (!/(:root|html|body|\[data-|\.(srp|dark|theme-host|dark-theme|light-theme))/i.test(sel)) continue;
        const st = rule.style;
        for (let k = 0; k < st.length; k++) {
          const prop = st[k];
          if (!prop || !prop.startsWith("--") || prop.startsWith("--wd-")) continue;
          if (mapped.has(prop)) continue;
          // CRITICAL: never remap foreground/text/icon/semantic tokens onto background surfaces!
          if (FOREGROUND_VAR_RE.test(prop) || SEMANTIC_SKIP_VAR_RE.test(prop)) continue;
          const rawVal = (st.getPropertyValue(prop) || "").trim();
          const isTriplet = /^\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}$/.test(rawVal);
          const kind = classifyGoogleColor(isTriplet ? `rgb(${rawVal})` : rawVal);
          if (!kind) continue;
          const fmt = (hex) => (isTriplet ? hexToRgbStr(hex) : hex);
          if (!t.light) {
            if (kind === "bg") mapped.set(prop, fmt(t.night));
            else if (kind === "panel") mapped.set(prop, fmt(t.panel));
            else if (kind === "accent") mapped.set(prop, fmt(t.accent));
          } else {
            if (kind === "lightBg") mapped.set(prop, fmt(t.night));
            else if (kind === "lightPanel") mapped.set(prop, fmt(t.panel));
            else if (kind === "accent") mapped.set(prop, fmt(t.accent));
          }
        }
      }
    }
    if (!mapped.size) return "";
    const decls = [];
    for (const [k, v] of mapped.entries()) decls.push(`${k}: ${v} !important;`);
    return `:root, html, body, body.dark-theme, body.light-theme, .theme-host, [data-theme], [data-dark], [data-theme_mode] {\n  ${decls.join("\n  ")}\n}`;
  }

  function sweepGoogleSurfaces() {
    if (!USES_DYN || !CFG || CFG.colors === false || (IS_GG && CFG.sidebarFix === false) || !document.body) return;
    const t = buildTokens();
    const vw = window.innerWidth || 0;
    const vh = window.innerHeight || 0;

    // 1. Explicit structural landmarks (never touch search form, Gmail bodies, or code/media)
    const sels = [
      "html", "body", "header", "footer", "nav", "aside",
      "[role='banner']", "[role='navigation']", "[role='complementary']",
      "[role='dialog']", "[aria-modal='true']",
      ...(IS_GG ? ["#searchform", ".sfbg", "#hdtb", "#fbar", "#rhs"] : []),
    ];
    const nodes = document.querySelectorAll(sels.join(","));
    const cap = Math.min(nodes.length, 120);
    for (let i = 0; i < cap; i++) {
      const el = nodes[i];
      if (!el || el.hasAttribute("data-windrad-gg")) continue;
      if (el.closest("[role='menu'], [role='listbox'], .goog-menu, .a-w, .h-w, .J-M, .cdk-overlay-pane")) continue;
      if (IS_GG && el.closest("form[role='search']")) continue;
      if (IS_GMAIL && el.closest(".a3s")) continue;
      const bg = getComputedStyle(el).backgroundColor;
      const kind = classifyGoogleColor(bg);
      if (!kind || kind === "accent") continue;
      // On generic sites, only harmonize surfaces matching the theme's polarity so light sites don't get unreadable dark text on dark bg!
      if (IS_GENERIC) {
        if (!t.light && (kind === "lightBg" || kind === "lightPanel")) continue;
        if (t.light && (kind === "bg" || kind === "panel")) continue;
      }
      const tag = el.tagName;
      const role = el.getAttribute("role") || "";
      if (tag === "HEADER" || role === "banner" || el.id === "searchform" || el.id === "hdtb") {
        el.setAttribute("data-windrad-gg", "glass");
      } else if (kind === "panel" || kind === "lightPanel" || tag === "ASIDE" || tag === "NAV" || role === "navigation" || role === "complementary" || role === "dialog") {
        el.setAttribute("data-windrad-gg", "panel");
      } else {
        el.setAttribute("data-windrad-gg", "bg");
      }
    }

    // 2. Geometry-based detector for obfuscated left/right sidebar rails (Google Search & Workspace)
    if (!IS_GENERIC && vw > 0 && vh > 0) {
      const allRails = document.querySelectorAll("div, aside, nav");
      const limit = Math.min(allRails.length, 600);
      for (let i = 0; i < limit; i++) {
        const el = allRails[i];
        if (!el || el.hasAttribute("data-windrad-gg")) continue;
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        if (h < vh * 0.6 || w < 40 || w > 360) continue;
        if (el.closest("[role='menu'], [role='listbox'], .goog-menu, .a-w, .h-w, .J-M, .cdk-overlay-pane")) continue;
        if (IS_GG && el.closest("form[role='search']")) continue;
        if (IS_GMAIL && el.closest(".a3s")) continue;
        const rect = el.getBoundingClientRect();
        const atEdge = rect.left <= 12 || rect.right >= vw - 12;
        if (!atEdge) continue;
        const cs = getComputedStyle(el);
        const rgb = parseColorRgb(cs.backgroundColor);
        if (!rgb || rgb[3] < 0.5) continue;
        const [r, g, b] = rgb;
        const spread = Math.max(r, g, b) - Math.min(r, g, b);
        const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
        if (spread <= 28 && (lum <= 0.30 || lum >= 0.85)) {
          el.setAttribute("data-windrad-gg", "panel");
        }
      }
    }
  }

  function clearGoogleSweeps() {
    if (!USES_DYN) return;
    document.querySelectorAll("[data-windrad-gg]").forEach((el) => el.removeAttribute("data-windrad-gg"));
    if (dynStyle) dynStyle.textContent = "";
  }

  function isExcludedHost(list) {
    if (!Array.isArray(list) || !list.length) return false;
    const bare = host.replace(/^www\./, "");
    for (const raw of list) {
      const d = String(raw || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/.*$/, "");
      if (!d) continue;
      if (bare === d || bare.endsWith("." + d)) return true;
    }
    return false;
  }

  function isThemeActive() {
    if (!modOn || !CFG || CFG.colors === false) return false;
    if (IS_DEDICATED) return true;
    if (WEB_APP) {
      const sites = { ...FLOW_WEB_DEFAULTS.sites, ...(CFG.sites || {}) };
      return sites[WEB_APP] !== false;
    }
    return !!(CFG.allSites && !isExcludedHost(CFG.exclude));
  }

  /* =====================================================================
     Mount / live update lifecycle
     ===================================================================== */
  let ggTimer = null;
  let ggObs = null;
  function scheduleGoogleSync() {
    if (!USES_DYN || !isThemeActive()) return;
    clearTimeout(ggTimer);
    ggTimer = setTimeout(() => {
      if (!flowContextAlive() || !isThemeActive()) return;
      const t = buildTokens();
      if (dynStyle) {
        dynStyle.textContent = buildGoogleDynamicVarsCss(t);
        if (!dynStyle.isConnected) (document.head || document.documentElement).append(dynStyle);
      }
      sweepGoogleSurfaces();
    }, 120);
  }

  function ensureGoogleObserver() {
    if (!USES_DYN || ggObs || !document.documentElement) return;
    ggObs = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.addedNodes && m.addedNodes.length) {
          scheduleGoogleSync();
          return;
        }
      }
    });
    ggObs.observe(document.documentElement, { childList: true, subtree: true });
  }
  function stopGoogleObserver() {
    if (ggObs) { ggObs.disconnect(); ggObs = null; }
    clearTimeout(ggTimer);
  }

  function apply() {
    const active = isThemeActive();
    if (!active) {
      style.textContent = "";
      if (style.isConnected) style.remove();
      if (dynStyle && dynStyle.isConnected) dynStyle.remove();
      delete document.documentElement.dataset.windradDark;
      clearGoogleSweeps();
      stopGoogleObserver();
      return;
    }

    const t = buildTokens();
    if (!t.light && !IS_GENERIC) document.documentElement.dataset.windradDark = "1";
    else delete document.documentElement.dataset.windradDark;

    if (IS_FB) style.textContent = facebookCss(t);
    else if (IS_IG) style.textContent = instagramCss(t);
    else if (IS_GG) style.textContent = googleCss(t);
    else if (IS_GITHUB) style.textContent = githubCss(t);
    else if (IS_REDDIT) style.textContent = redditCss(t);
    else if (IS_WIKI) style.textContent = wikipediaCss(t);
    else if (IS_GEMINI || IS_NOTEBOOK || IS_DRIVE || IS_GMAIL) style.textContent = googleAppCss(t, WEB_APP);
    else style.textContent = genericWebCss(t);

    if (!style.isConnected) (document.head || document.documentElement).append(style);

    if (USES_DYN) {
      if (dynStyle && !dynStyle.isConnected) (document.head || document.documentElement).append(dynStyle);
      scheduleGoogleSync();
      ensureGoogleObserver();
    }
  }

  async function load() {
    if (!flowContextAlive()) return;
    S = await flowLoad();
    modOn = !!S.modules[MOD_KEY];
    const def = defaultsFor();
    const raw = await flowStorageGet([STORE_KEY]);
    const saved = raw[STORE_KEY] || {};
    CFG = {
      ...def, ...saved,
      custom: { ...def.custom, ...(saved.custom || {}) },
      ...(def.sites ? { sites: { ...def.sites, ...(saved.sites || {}) } } : {}),
    };
    apply();
  }

  await load();

  document.addEventListener("DOMContentLoaded", () => {
    if (isThemeActive()) {
      if (!style.isConnected) (document.head || document.documentElement).append(style);
      if (USES_DYN) scheduleGoogleSync();
    }
  });
  window.addEventListener("load", () => {
    if (USES_DYN && isThemeActive()) {
      scheduleGoogleSync();
      setTimeout(scheduleGoogleSync, 600);
    }
  });

  window.addEventListener("pagehide", stopGoogleObserver, { once: true });

  browser.runtime.onMessage.addListener((m) => {
    if (m && m.type === "flow-reapply") {
      load().catch(() => {});
      return Promise.resolve({ ok: true });
    }
  });

  browser.storage.onChanged.addListener((c, area) => {
    if (area && area !== "local") return;
    if (c[STORE_KEY] || c.modules || c.theme || c.customThemes || c.color1 || c.color2) {
      load().catch(() => {});
    }
  });
})();
