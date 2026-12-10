// Lunário — matemática das fases da lua (puro, testável).
// Mês sinódico médio: 29.530588853 dias.
// Lua nova de referência: 2000-01-06 18:14 UTC.
(function (root) {
  var SYNODIC = 29.530588853;
  var REF = Date.UTC(2000, 0, 6, 18, 14, 0);

  function ageDays(date) {
    var d = (date.getTime() - REF) / 86400000;
    var age = d % SYNODIC;
    if (age < 0) age += SYNODIC;
    return age;
  }

  function illumination(date) {
    var a = ageDays(date);
    return (1 - Math.cos((2 * Math.PI * a) / SYNODIC)) / 2;
  }

  // 0 = Nova, 1 = Crescente, 2 = Quarto Crescente, 3 = Gibosa Crescente,
  // 4 = Cheia, 5 = Gibosa Minguante, 6 = Quarto Minguante, 7 = Minguante
  function phaseIndex(date) {
    var a = ageDays(date);
    return Math.floor(((a / SYNODIC) * 8 + 0.5) % 8);
  }

  var NAMES = [
    "Lua Nova",
    "Lua Crescente",
    "Quarto Crescente",
    "Gibosa Crescente",
    "Lua Cheia",
    "Gibosa Minguante",
    "Quarto Minguante",
    "Lua Minguante",
  ];

  function phaseName(date) {
    return NAMES[phaseIndex(date)];
  }

  function nextFullMoon(fromDate) {
    // Próxima lua cheia: idade 14.7652944265 (metade do mês sinódico).
    var age = ageDays(fromDate);
    var half = SYNODIC / 2;
    var delta = half - age;
    if (delta <= 0.02) delta += SYNODIC; // já passou (ou é hoje): pula pra próxima
    return new Date(fromDate.getTime() + delta * 86400000);
  }

  function nextNewMoon(fromDate) {
    var age = ageDays(fromDate);
    var delta = SYNODIC - age;
    if (delta <= 0.02) delta += SYNODIC;
    return new Date(fromDate.getTime() + delta * 86400000);
  }

  var api = { SYNODIC: SYNODIC, ageDays: ageDays, illumination: illumination, phaseIndex: phaseIndex, phaseName: phaseName, nextFullMoon: nextFullMoon, nextNewMoon: nextNewMoon, NAMES: NAMES };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LunarioMoon = api;
})(typeof window !== "undefined" ? window : globalThis);
