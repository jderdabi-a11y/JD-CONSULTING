import test from 'node:test';
import assert from 'node:assert/strict';
import { UNITS, SCENES } from '../ingles/data.js';
import * as E from '../ingles/engine.js';

test('el contenido está completo y sin palabras repetidas', () => {
  const seen = new Set();
  for (const u of UNITS) for (const l of u.lessons) {
    assert.equal(l.words.length, 6, l.t); assert.equal(l.phrases.length, 4, l.t);
    for (const w of l.words) { assert.ok(w.en && w.es && w.pic && w.say, JSON.stringify(w)); assert.ok(!seen.has(w.en), w.en); seen.add(w.en); }
    for (const p of l.phrases) assert.ok(p.en && p.es, JSON.stringify(p));
  }
});
test('voz: acepta contracciones, números y errores pequeños; rechaza otra frase', () => {
  assert.equal(E.compareSpeech('I am from Spain', "I'm from Spain").score, 1);
  assert.equal(E.compareSpeech('I have three cats', 'i have 3 cats').score, 1);
  assert.equal(E.compareSpeech("It is five o'clock", "it's 5:00").score, 1);
  assert.equal(E.compareSpeech('Where is the bank?', 'I want a coffee').ok, false);
  assert.equal(E.compareSpeech('Where is the bank?', '').score, 0);
  assert.deepEqual(E.compareSpeech('I want a coffee', 'I want coffee').marks.map(m => m.ok), [true, true, false, true]);
  assert.equal(E.bestSpeech('sheep', ['ship', 'sheep']).heard, 'sheep');
});
test('escritura: perdona una errata, no una palabra distinta', () => {
  assert.deepEqual(E.checkTyped('kitchen', 'kichen'), { ok: true, typo: true });
  assert.equal(E.checkTyped('cat', 'car').ok, false);
  assert.equal(E.checkTyped('thank you', ' Thank you! ').typo, false);
});
test('todas las lecciones generan ejercicios que se pueden resolver', () => {
  for (const l of E.LESSONS) for (const easy of [true, false]) for (const ex of E.buildLesson(l, easy)) {
    if (ex.options) {
      assert.equal(new Set(ex.options.map(o => o.en ?? o)).size, ex.options.length);
      assert.ok(ex.type === 'gap' ? ex.options.includes(ex.word) : ex.options.includes(ex.w ?? ex.p));
      assert.ok(ex.options.length >= 3);
    }
    if (ex.type === 'build') for (const w of ex.p.en.replace(/[.,!?]/g, '').split(' ')) assert.ok(ex.bank.includes(w));
    if (ex.type === 'match') assert.equal(new Set(ex.pairs.map(w => w.es)).size, 5);
  }
});
test('las respuestas sugeridas de las conversaciones son válidas', () => {
  for (const s of SCENES) for (const st of s.steps) {
    assert.ok(E.sceneReplyOk(st, [st.h]), st.h); assert.ok(E.tokens(st.h).some(w => st.k.includes(w)), st.h);
    assert.ok(!E.sceneReplyOk(st, ['banana elephant']));
  }
});
test('racha y repaso', () => {
  const t = new Date(2027, 0, 1, 9);
  assert.equal(E.streak({ '2026-12-31': 10, '2026-12-30': 10 }, t), 2);
  assert.equal(E.streak({ '2027-01-01': 10, '2026-12-31': 5 }, t), 2);
  assert.equal(E.streak({ '2026-12-30': 10 }, t), 0);
  let s = E.srsUpdate({}, 'dog', false, 0); assert.equal(E.dueWords(s, 1)[0].en, 'dog');
  s = E.srsUpdate(s, 'dog', true, 0); assert.equal(E.dueWords(s, 1).length, 0); assert.equal(E.dueWords(s, 864e5).length, 1);
});
test('desbloqueo', () => {
  assert.ok(E.isOpen(0, {})); assert.ok(!E.isOpen(1, {})); assert.ok(E.isOpen(1, { '0-0': 1 }));
  assert.ok(E.isOpen(16, {}, 4)); assert.ok(!E.isOpen(17, {}, 4));
});
