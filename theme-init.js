// Sets the theme before anything is drawn, so a light page never flashes dark (src/lib/theme.ts does the rest).
// An external file, not an inline script: the site's CSP allows scripts from itself only. Keep in step with ui/public/theme-init.js.
try {
  var c = localStorage.getItem("nokbot-theme")
  var dark = c === "dark" || (c !== "light" && matchMedia("(prefers-color-scheme: dark)").matches)
  document.documentElement.dataset.theme = dark ? "dark" : "light"
  document.documentElement.style.colorScheme = dark ? "dark" : "light"
  var bar = document.querySelector('meta[name="theme-color"]')
  if (bar) bar.setAttribute("content", bar.getAttribute(dark ? "data-dark" : "data-light") || bar.getAttribute("content"))
} catch (e) {}

// The page's language, in the same order as src/i18n/language.ts: ?lang= in the address, the saved choice, the browser's, English.
try {
  var langs = ["en", "pt", "es", "fr", "de", "it", "ja", "zh"]
  var pick = function (v) { v = String(v || "").toLowerCase().split(/[-_]/)[0]; return langs.indexOf(v) >= 0 ? v : "" }
  var chosen = pick(new URLSearchParams(location.search).get("lang")) || pick(localStorage.getItem("nokbot.siteLanguage"))
  if (!chosen) for (var i = 0; i < (navigator.languages || [navigator.language]).length && !chosen; i++) chosen = pick((navigator.languages || [navigator.language])[i])
  document.documentElement.lang = chosen || "en"
} catch (e) {}
