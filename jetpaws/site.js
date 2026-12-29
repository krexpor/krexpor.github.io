// Мова і номер гравця приходять після # (гра додає сама): ця частина адреси на сервер не йде.
(function () {
  var hash = new URLSearchParams(location.hash.slice(1));
  var known = ["en", "uk", "ru"], id = hash.get("id") || "", number = hash.get("n") || "";
  if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) id = "";
  if (!/^[1-9][0-9]{0,8}$/.test(number)) number = "";
  var lang = hash.get("lang") || (navigator.language || "en").slice(0, 2);
  if (known.indexOf(lang) < 0) lang = "en";

  function show() {
    document.documentElement.lang = lang;
    document.querySelectorAll("section[lang]").forEach(function (s) { s.hidden = s.lang !== lang; });
    document.querySelectorAll("header button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    var tail = "#lang=" + lang + (id ? "&id=" + id : "") + (number ? "&n=" + number : "");
    document.querySelectorAll("a[data-page]").forEach(function (a) { a.href = a.dataset.page + tail; });
    document.title = document.querySelector('section[lang="' + lang + '"] h1').textContent + " - Jet Paws";
    history.replaceState(null, "", tail);
  }
  document.querySelectorAll("header button").forEach(function (b) {
    b.onclick = function () { lang = b.dataset.lang; show(); };
  });
  document.querySelectorAll(".box").forEach(function (box) {
    box.hidden = !id && !number;
    box.querySelector("code").textContent = [number, id].filter(Boolean).join(" · ");
    var a = box.querySelector("a");
    a.href = "mailto:support@krexpor.com?subject=" + encodeURIComponent("Jet Paws: delete my data") + "&body=" + encodeURIComponent("ID: " + number + "\nPlayer number: " + id);
  });
  document.querySelectorAll(".no-id").forEach(function (p) { p.hidden = !!(id || number); });
  show();
})();
