// Plain module (no "use client") so the root layout can inline the script string.
export const MODE_STORAGE_KEY = "portfolio-mode";

/**
 * Runs in <head> before the first paint: ?mode= wins over the saved choice, as in
 * ModeProvider. Sections marked [data-only="ios" | "ai"] are hidden by CSS from
 * html[data-mode], so a visit never flashes the other reading.
 */
export const MODE_SCRIPT = `(function(){try{var m=new URLSearchParams(location.search).get("mode");if(m!=="ios"&&m!=="ai"){m=localStorage.getItem("${MODE_STORAGE_KEY}");}document.documentElement.dataset.mode=m==="ai"?"ai":"ios";}catch(e){}})();`;
