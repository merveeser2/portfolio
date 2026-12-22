(function () {
  var kopf = document.querySelector('.kopf'), knopf = document.querySelector('.burger');
  if (!kopf || !knopf) return;
  function setze(offen) {
    kopf.classList.toggle('offen', offen);
    knopf.setAttribute('aria-expanded', offen);
    knopf.setAttribute('aria-label', offen ? 'Menü schließen' : 'Menü öffnen');
  }
  document.documentElement.classList.add('js');
  knopf.addEventListener('click', function () { setze(!kopf.classList.contains('offen')); });
  kopf.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { setze(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && kopf.classList.contains('offen')) { setze(false); knopf.focus(); }
  });
  document.addEventListener('click', function (e) { if (!kopf.contains(e.target)) setze(false); });
})();
