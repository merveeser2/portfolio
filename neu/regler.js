/* Regler auf der Startseite: links Rohdaten, rechts das Dashboard.
   Ohne JavaScript sieht man einfach das fertige Dashboard. */
(function () {
  var feld = document.querySelector('.regler');
  if (!feld) return;
  var teams = [['A', 'Gregor', 2705], ['B', 'Emma Aria', 2822], ['C', 'Jackson', 2772], ['D', 'Paul', 3019]];
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };
  var zeilen = [], s = 7;
  function zufall() { s = (s * 16807) % 2147483647; return s / 2147483647; }
  for (var i = 0; i < 60; i++) {
    var t = teams[Math.floor(zufall() * 4)], sek = 9240 + i * 7;
    zeilen.push('{"zeit":"' + zwei(Math.floor(sek / 3600)) + ':' + zwei(Math.floor(sek / 60) % 60) + ':' + zwei(sek % 60) +
      '","team":"' + t[0] + '","name":"' + t[1] + '","runde":' + (3 + Math.floor(zufall() * 3)) +
      ',"runde_sek":' + (t[2] + Math.floor(zufall() * 90)) + ',"km":' + (zufall() * 21).toFixed(3) +
      ',"kmh":' + (18 + zufall() * 24).toFixed(2) + ',"hoehe":' + Math.floor(200 + zufall() * 800) +
      ',"puls":' + Math.floor(120 + zufall() * 60) + ',"wechsel":' + (zufall() > .85) + '}');
  }
  var roh = document.createElement('pre');
  roh.className = 'roh'; roh.setAttribute('aria-hidden', 'true'); roh.textContent = zeilen.join('\n');
  var griff = document.createElement('div'); griff.className = 'griff';
  var schieber = document.createElement('input');
  schieber.type = 'range'; schieber.min = 0; schieber.max = 100; schieber.step = 1;
  schieber.setAttribute('aria-label', 'Zwischen Rohdaten und Dashboard wechseln');
  feld.append(roh, griff, schieber);
  function setze(x) {
    feld.style.setProperty('--x', x + '%'); schieber.value = x;
    schieber.setAttribute('aria-valuetext', Math.round(100 - x) + ' Prozent Dashboard sichtbar');
  }
  var ziel = 38, beruehrt = false;
  schieber.addEventListener('input', function () { beruehrt = true; setze(+schieber.value); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setze(ziel); return; }
  setze(100);
  var start = null;
  setTimeout(function () {
    requestAnimationFrame(function lauf(z) {
      if (beruehrt) return;
      if (start === null) start = z;
      var p = Math.min(1, (z - start) / 1700), e = 1 - Math.pow(1 - p, 3);
      setze(100 - (100 - ziel) * e);
      if (p < 1) requestAnimationFrame(lauf);
    });
  }, 700);
})();
