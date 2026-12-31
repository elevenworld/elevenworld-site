// Shared links can select an edition without overwriting the reader's preference.
window.ELEVEN_LANGUAGE = {
  current(initialLang) {
    const requested = new URLSearchParams(location.search).getAll("lang").pop()?.toLowerCase().split("-")[0];
    if (requested === "zh" || requested === "en") return requested;
    const saved = localStorage.getItem("ew_lang");
    if (saved === "zh" || saved === "en") {
      // Make existing local-only preferences available on the next HTML request.
      if (initialLang && !initialLang.startsWith(saved)) this.remember(saved);
      return saved;
    }
    return /^zh/i.test(initialLang || navigator.language) ? "zh" : "en";
  },
  remember(lang) {
    document.cookie = `ew_lang=${lang}; Path=/; Max-Age=31536000; SameSite=Lax` +
      (location.protocol === "https:" ? "; Secure" : "");
  },
  select(lang) {
    localStorage.setItem("ew_lang", lang);
    this.remember(lang);
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      history.replaceState(history.state, "", url);
    }
  }
};
