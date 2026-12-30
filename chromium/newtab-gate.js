/* New Tab gate (Firefox + Chromium):
   - Zero-ms synchronous first paint when enabled (default).
   - When the user explicitly disabled the start page module in Flow Settings,
     renders an instant clean system-scheme blank tab (empty focused address bar,
     zero storage/wallpaper/favicon work in start.js) without attempting blocked
     about:home / chrome:// redirects. */
(() => {
  "use strict";
  const FLAG = "windrad-startpage-enabled";
  const root = document.documentElement;
  const reveal = () => root.classList.remove("newtab-gating");
  const setDisabled = (off) => {
    window.__windradStartDisabled = !!off;
    root.classList.toggle("newtab-disabled", !!off);
    reveal();
  };

  let cached = null;
  try { cached = localStorage.getItem(FLAG); } catch {}

  // Apply custom New Tab favicon synchronously at 0 ms by replacing <link rel="icon">
  // (replacing the node instead of mutating .href ensures Firefox Gecko's LinkHandler keeps it)
  try {
    const customFav = localStorage.getItem("sora-tab-favicon");
    if (customFav) {
      const head = document.head || document.documentElement;
      document.querySelectorAll('link[rel~="icon"]').forEach((n) => n.remove());
      const link = document.createElement("link");
      link.id = "tab-favicon";
      link.rel = "icon";
      const m = /^data:([^;,]+)/i.exec(customFav);
      if (m) link.type = m[1];
      link.href = customFav;
      head.append(link);
      window.__soraAppliedFav = customFav;
    }
  } catch {}

  if (cached === "0") {
    setDisabled(true);
  } else {
    setDisabled(false);
  }

  // Non-blocking background sync with authoritative extension storage so stale
  // localStorage can never get stuck out of sync.
  const storageLocal = globalThis.browser?.storage?.local || globalThis.chrome?.storage?.local;
  if (!storageLocal) return;

  const reconcile = (res) => {
    const modules = (res && res.modules) || {};
    // Default is enabled (matches chrome_url_overrides + FLOW_DEFAULTS.modules.startpage)
    const enabled = modules.startpage !== false;
    try { localStorage.setItem(FLAG, enabled ? "1" : "0"); } catch {}
    if (!enabled && !window.__windradStartDisabled) {
      setDisabled(true);
    } else if (enabled && window.__windradStartDisabled) {
      try { location.reload(); } catch { setDisabled(false); }
    }
  };

  try {
    const maybePromise = storageLocal.get("modules", (res) => {
      if (globalThis.chrome?.runtime?.lastError) return;
      if (res !== undefined) reconcile(res);
    });
    if (maybePromise && typeof maybePromise.then === "function") {
      maybePromise.then(reconcile).catch(() => {});
    }
  } catch {}
})();
