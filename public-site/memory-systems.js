(function () {
  "use strict";
  const requested = new URLSearchParams(window.location.search).get("lang");
  let language = requested;
  if (language !== "ja" && language !== "en") {
    try {
      language = window.localStorage.getItem("openfs-language");
    } catch (_) {
      language = "ja";
    }
  }
  const link = document.querySelector(language === "en" ? 'main a[data-language="en"]' : 'main a[data-language="ja"]');
  if (link) window.location.replace(link.href);
})();
