// Shared links can select an edition without overwriting the reader's preference.
window.ELEVEN_LANGUAGE = {
  current() {
    const requested = new URLSearchParams(location.search).get("lang");
    if (requested === "zh-CN") return "zh";
    if (requested === "zh" || requested === "en") return requested;
    const saved = localStorage.getItem("ew_lang");
    if (saved === "zh" || saved === "en") return saved;
    return /^zh/i.test(navigator.language) ? "zh" : "en";
  },
  select(lang) {
    localStorage.setItem("ew_lang", lang);
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", lang);
      history.replaceState(history.state, "", url);
    }
  }
};
