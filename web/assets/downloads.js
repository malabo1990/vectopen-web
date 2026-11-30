/* Vectopen site — descargas directas.
   1) Resalta la tarjeta del sistema del visitante (Windows / macOS / Linux / Android).
   2) Pregunta a GitHub cuál es la versión más reciente (incluye alfas/betas)
      y cambia los enlaces y el número de versión. Si GitHub no responde, se
      quedan los enlaces fijos del HTML (que ya apuntan a una versión real). */
(function () {
  "use strict";
  var REPO = "malabo1990/-Vectopen";

  function detectOS() {
    // Android también dice «Linux» en la plataforma: mirarlo antes.
    if ((navigator.userAgent || "").toLowerCase().indexOf("android") >= 0) return "android";
    var p = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "").toLowerCase();
    if (p.indexOf("win") >= 0) return "windows";
    if (p.indexOf("mac") >= 0 || p.indexOf("iphone") >= 0 || p.indexOf("ipad") >= 0) return "mac";
    if (p.indexOf("linux") >= 0 || p.indexOf("x11") >= 0) return "linux";
    return "";
  }

  function markOS() {
    var os = detectOS();
    if (!os) return;
    var card = document.querySelector('.dl[data-os="' + os + '"]');
    if (card) card.classList.add("you");
  }

  function applyRelease(rel) {
    if (!rel || !rel.assets || !rel.assets.length) return;
    var tag = rel.tag_name || "";
    document.querySelectorAll("a[data-asset]").forEach(function (a) {
      var suffix = a.getAttribute("data-asset");
      for (var i = 0; i < rel.assets.length; i++) {
        var as = rel.assets[i];
        if (as.name.slice(-suffix.length) === suffix) {
          a.href = as.browser_download_url;
          break;
        }
      }
    });
    if (tag) {
      document.querySelectorAll("[data-dl-version]").forEach(function (el) { el.textContent = tag; });
      document.querySelectorAll("[data-dl-version-plain]").forEach(function (el) { el.textContent = tag.replace(/^v/, ""); });
    }
  }

  // ── LISTA DE VERSIONES (#versions): todas las publicadas, con fecha, notas
  //    y sus archivos. Si GitHub no responde se queda la lista fija del HTML.
  var FILES = [["exe", "windows-x64-setup.exe"], ["dmg", "macos-universal.dmg"], ["deb", "_amd64.deb"],
               ["rpm", ".x86_64.rpm"], ["tar.gz", "linux-x86_64.tar.gz"], ["apk", "android.apk"]];

  function t(key, fallback) {
    var v = window.VECTOPEN_T ? window.VECTOPEN_T(key) : null;
    return v != null ? v : fallback;
  }

  function esc(x) {
    return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }

  function renderVersions(list) {
    var ul = document.querySelector("[data-vers-list]");
    if (!ul || !list.length) return;
    var html = "";
    var first = true;
    list.forEach(function (rel) {
      if (rel.draft) return;
      var files = "";
      FILES.forEach(function (f) {
        for (var i = 0; i < (rel.assets || []).length; i++) {
          var as = rel.assets[i];
          if (as.name.slice(-f[1].length) === f[1]) {
            files += '<a href="' + esc(as.browser_download_url) + '">' + f[0] + "</a>";
            break;
          }
        }
      });
      html += '<li><span class="tag">' + esc(rel.tag_name) + '</span><span class="date">' + esc((rel.published_at || "").slice(0, 10)) + "</span>" +
        (first ? ' <span class="latest" data-i18n="dl.vers.latest">' + t("dl.vers.latest", "Latest") + "</span>" : "") +
        '<a class="notes" href="' + esc(rel.html_url) + '" target="_blank" rel="noopener" data-i18n="dl.vers.notes">' + t("dl.vers.notes", "Release notes") + "</a>" +
        (files ? '<span class="files">' + files + "</span>" : "") + "</li>";
      first = false;
    });
    if (html) ul.innerHTML = html;
  }

  function fetchLatest() {
    if (!window.fetch) return;
    // /releases (no /latest): /latest ignora las versiones marcadas como alfa.
    fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=30", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        if (!Array.isArray(list)) return;
        for (var i = 0; i < list.length; i++) {
          if (!list[i].draft && list[i].assets && list[i].assets.length) { applyRelease(list[i]); break; }
        }
        renderVersions(list);
      })
      .catch(function () { /* sin red: se quedan los enlaces y la lista del HTML */ });
  }

  function init() { markOS(); fetchLatest(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
