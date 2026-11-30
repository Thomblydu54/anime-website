(function () {
  function readCode() {
    try {
      var q = new URLSearchParams(location.search).get("c");
      if (q) return q;
    } catch (e) {}
    var m = /\/a\/([^\/?#]+)/.exec(location.pathname);
    return m ? m[1] : null;
  }

  function isValidCode(code) {
    if (!code || code.length % 4 === 1 || !/^[A-Za-z0-9_-]+$/.test(code)) return false;
    var b64 = code.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    try { atob(b64); return true; } catch (e) { return false; }
  }

  if (isValidCode(readCode())) {
    location.replace("https://play.google.com/store/apps/details?id=com.thombly.anime&pcampaignid=web_share");
  }
})();
