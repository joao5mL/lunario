const test = require("node:test");
const assert = require("node:assert/strict");
const M = require("../moon.js");

test("lua nova de referência (2000-01-06 18:14 UTC) é fase 0, iluminação ~0", () => {
  const d = new Date(Date.UTC(2000, 0, 6, 18, 14, 0));
  assert.equal(M.phaseIndex(d), 0);
  assert.equal(M.phaseName(d), "Lua Nova");
  assert.ok(M.illumination(d) < 0.001);
});

test("lua cheia conhecida: 2026-12-24 é cheia (iluminação alta, fase 4)", () => {
  // Lua cheia de dezembro de 2026: 24/12 por volta das 00:28 UTC.
  const d = new Date(Date.UTC(2026, 11, 24, 0, 30, 0));
  assert.equal(M.phaseIndex(d), 4);
  assert.equal(M.phaseName(d), "Lua Cheia");
  assert.ok(M.illumination(d) > 0.99);
});

test("lua nova conhecida: 2026-12-09 é nova", () => {
  const d = new Date(Date.UTC(2026, 11, 9, 12, 0, 0));
  assert.equal(M.phaseIndex(d), 0);
  assert.ok(M.illumination(d) < 0.05);
});

test("idade da lua fica entre 0 e o mês sinódico", () => {
  const d = new Date();
  const age = M.ageDays(d);
  assert.ok(age >= 0 && age < M.SYNODIC);
});

test("próxima lua cheia é depois da data e tem iluminação ~1", () => {
  const from = new Date(Date.UTC(2026, 11, 10, 12, 0, 0));
  const next = M.nextFullMoon(from);
  assert.ok(next.getTime() > from.getTime());
  assert.ok(next.getTime() - from.getTime() < M.SYNODIC * 86400000);
  assert.ok(M.illumination(next) > 0.99);
});

test("próxima lua nova é depois da data e tem iluminação ~0", () => {
  const from = new Date(Date.UTC(2026, 11, 10, 12, 0, 0));
  const next = M.nextNewMoon(from);
  assert.ok(next.getTime() > from.getTime());
  assert.ok(M.illumination(next) < 0.01);
});

test("8 nomes de fase existem", () => {
  assert.equal(M.NAMES.length, 8);
});
