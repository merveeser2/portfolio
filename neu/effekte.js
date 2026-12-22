(function () {
  var ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var alle = function (s, w) { return Array.prototype.slice.call((w || document).querySelectorAll(s)); };
  // Fortschritt beim Lesen
  var strich = document.createElement('div');
  strich.className = 'fortschritt'; strich.setAttribute('aria-hidden', 'true');
  document.body.appendChild(strich);
  var werk = document.querySelector('.werk'), geplant = false;
  function rolle() {
    geplant = false;
    var h = document.documentElement.scrollHeight - innerHeight;
    strich.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    if (werk && !ruhig) werk.style.setProperty('--py', Math.max(-60, -scrollY * 0.12) + 'px');
  }
  addEventListener('scroll', function () { if (!geplant) { geplant = true; requestAnimationFrame(rolle); } }, { passive: true });
  rolle();
  if (ruhig || !('IntersectionObserver' in window)) return;
  // Startbild folgt leicht der Maus
  var buehne = document.querySelector('.buehne');
  if (buehne && werk && matchMedia('(hover: hover)').matches) {
    buehne.addEventListener('mousemove', function (e) {
      werk.style.setProperty('--ry', ((e.clientX / innerWidth - 0.5) * 7).toFixed(2) + 'deg');
      werk.style.setProperty('--rx', ((0.5 - e.clientY / innerHeight) * 5).toFixed(2) + 'deg');
    });
    buehne.addEventListener('mouseleave', function () { werk.style.setProperty('--ry', '0deg'); werk.style.setProperty('--rx', '0deg'); });
  }
  alle('.programme ul, .skills ul').forEach(function (u) { alle('li', u).forEach(function (l, i) { l.style.setProperty('--n', i); }); });
  alle('.skills > div').forEach(function (d) { d.classList.add('skillgruppe'); });
  // Inhalte erscheinen beim Scrollen
  var ziele = '.projekt .schau,.projekt .text,.karte,.belege figure,.skills > div,section > h2,.liste li,.schritte li,.bild,.szene > *,.zweier > div,' +
    '.container > .card,.grid > .card,.two-col > *,.meta-card,.kpi-card,.phase-card,.gallery figure,.preview-card,.media-card,.type-card,.color-card,.social-card,.section h2';
  var seher = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      seher.unobserve(e.target);
      e.target.classList.add('fx-da');
      requestAnimationFrame(function () { e.target.classList.remove('fx-warte'); });
      setTimeout(function () { e.target.classList.remove('fx-links', 'fx-rechts', 'fx-bild'); }, 1600);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  var breit = innerWidth > 800;
  alle(ziele).forEach(function (el) {
    if (el.getBoundingClientRect().top < innerHeight || (el.parentElement && el.parentElement.closest('.fx-warte'))) return;
    var r = el.getBoundingClientRect(), nr = Array.prototype.indexOf.call(el.parentElement.children, el);
    if (el.matches('.projekt .schau')) el.classList.add(breit ? 'fx-links' : 'fx-bild');
    else if (el.matches('.projekt .text') && breit) el.classList.add('fx-rechts');
    else if (el.matches('.bild,.belege figure,.gallery figure')) el.classList.add('fx-bild');
    if (breit && !el.matches('.projekt *') && r.width < innerWidth * 0.6) el.style.setProperty('--v', Math.min(nr % 4, 3) * 0.09 + 's');
    el.classList.add('fx-warte');
    seher.observe(el);
  });
  // Beim Drucken alles zeigen
  addEventListener('beforeprint', function () { alle('.fx-warte').forEach(function (e) { e.classList.remove('fx-warte'); }); });
})();
