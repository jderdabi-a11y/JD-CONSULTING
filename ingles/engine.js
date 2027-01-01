// Lógica pura (sin pantalla): comparar respuestas, crear ejercicios, repaso y racha.
import { UNITS } from './data.js';

const CONTRACTIONS = { "i'm": 'i am', "you're": 'you are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "we're": 'we are',
  "they're": 'they are', "what's": 'what is', "where's": 'where is', "here's": 'here is', "that's": 'that is', "name's": 'name is',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', cannot: 'can not', "i'll": 'i will', "i've": 'i have', "isn't": 'is not', "aren't": 'are not' };
const DIGITS = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 20: 'twenty' };

export function tokens(s) {
  return String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\b(\d+):00\b/g, "$1 o'clock")
    .replace(/[^\p{L}\p{N}' ]+/gu, ' ').split(/\s+/).filter(Boolean)
    .flatMap(w => (CONTRACTIONS[w] || DIGITS[w] || (w === 'colour' ? 'color' : w)).replace(/'/g, '').split(' ')).filter(Boolean);
}

export function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
    row = next;
  }
  return row[b.length];
}
const close = (a, b) => a === b || (Math.min(a.length, b.length) > 3 && distance(a, b) <= 1);

// Alinea lo dicho con lo esperado y marca qué palabras se han entendido.
export function compareSpeech(expected, heard) {
  const e = tokens(expected), h = tokens(heard);
  const m = Array.from({ length: e.length + 1 }, () => Array(h.length + 1).fill(0));
  for (let i = e.length - 1; i >= 0; i--) for (let j = h.length - 1; j >= 0; j--)
    m[i][j] = close(e[i], h[j]) ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
  const hit = e.map(() => false);
  for (let i = 0, j = 0; i < e.length && j < h.length;) {
    if (close(e[i], h[j])) { hit[i] = true; i++; j++; } else if (m[i + 1][j] >= m[i][j + 1]) i++; else j++;
  }
  // Devuelve una marca por palabra visible ("don't" cuenta como una).
  let k = 0;
  const marks = expected.split(/\s+/).filter(w => tokens(w).length).map(w => {
    const n = tokens(w).length, part = hit.slice(k, k + n); k += n;
    return { w, ok: part.every(Boolean) };
  });
  const score = e.length ? hit.filter(Boolean).length / e.length : 0;
  return { score, ok: score >= 0.7, marks };
}
export const bestSpeech = (expected, options) =>
  options.map(t => ({ ...compareSpeech(expected, t), heard: t })).sort((a, b) => b.score - a.score)[0];

export function checkTyped(expected, typed) {
  const a = tokens(expected).join(' '), b = tokens(typed).join(' ');
  if (a === b) return { ok: true, typo: false };
  const ok = a.length > 3 && distance(a, b) <= (a.length > 12 ? 2 : 1);
  return { ok, typo: ok };
}

export function sceneReplyOk(step, options) {
  return options.some(t => compareSpeech(step.h, t).score >= 0.6 || tokens(t).some(w => step.k.includes(w)));
}

export function shuffle(list, rnd = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

export const LESSONS = UNITS.flatMap((u, ui) => [
  ...u.lessons.map((l, li) => ({ id: `${ui}-${li}`, unit: ui, t: l.t, words: l.words, phrases: l.phrases })),
  { id: `${ui}-test`, unit: ui, t: 'Reto de la unidad', test: true, words: u.lessons.flatMap(l => l.words), phrases: u.lessons.flatMap(l => l.phrases) },
]);
export const ALL_WORDS = LESSONS.filter(l => !l.test).flatMap(l => l.words);
const ALL_PHRASES = LESSONS.filter(l => !l.test).flatMap(l => l.phrases);

const others = (w, n, pool = ALL_WORDS) => shuffle(pool.filter(x => x.en !== w.en && x.es !== w.es && x.pic !== w.pic)).slice(0, n);
export const make = {
  card: w => ({ type: 'card', w }),
  pick: w => ({ type: 'pick', w, options: shuffle([w, ...others(w, 3)]) }),
  hear: w => ({ type: 'hear', w, options: shuffle([w, ...others(w, 3)]) }),
  speak: x => ({ type: 'speak', x, w: x.pic ? x : null }),
  type: w => ({ type: 'type', w }),
  match: ws => ({ type: 'match', pairs: ws }),
  build: (p, byEar = false) => {
    const answer = p.en.replace(/[.,!?]/g, '').split(' ');
    const extra = shuffle(ALL_PHRASES.flatMap(q => q.en.replace(/[.,!?]/g, '').split(' '))
      .filter(w => !answer.some(a => a.toLowerCase() === w.toLowerCase())));
    return { type: 'build', p, byEar, bank: shuffle([...answer, ...[...new Set(extra)].slice(0, 2)]) };
  },
  mean: p => ({ type: 'mean', p, options: shuffle([p, ...shuffle(ALL_PHRASES.filter(q => q.en !== p.en)).slice(0, 2)]) }),
  gap: p => {
    const ws = p.en.split(' '), clean = w => w.replace(/[.,!?]/g, '');
    const i = ws.reduce((b, w, k) => clean(w).length > clean(ws[b]).length ? k : b, 0), word = clean(ws[i]);
    const pool = [...new Set(ALL_PHRASES.flatMap(q => q.en.split(' ').map(clean)))]
      .filter(w => w.length > 2 && !tokens(p.en).includes(w.toLowerCase()) && /^[A-Z]/.test(w) === /^[A-Z]/.test(word));
    return { type: 'gap', p, i, word, options: shuffle([word, ...shuffle(pool).slice(0, 2)]) };
  },
};

export function buildLesson(l, easy = true) {
  const w = shuffle(l.words), p = l.test ? shuffle(l.phrases) : l.phrases;
  if (l.test) return [make.pick(w[0]), make.hear(w[1]), make.build(p[0]), make.speak(p[1]), make.match(w.slice(2, 7)), make.type(w[7]),
    make.build(p[2], true), make.gap(p[3]), make.speak(p[4]), make.mean(p[5]), make.type(w[8]), make.speak(p[6])];
  const cards = a => easy ? a.map(make.card) : [];
  return [...cards(w.slice(0, 3)), make.pick(w[0]), make.hear(w[1]), make.speak(w[2]),
    ...cards(w.slice(3)), make.match(w.slice(1)), make.pick(w[3]),
    make.build(p[0]), make.speak(p[0]), make.mean(p[1]), make.build(p[1], true), make.gap(p[2]), make.speak(p[2]),
    easy ? make.hear(w[4]) : make.type(w[4]), make.build(p[3]), make.speak(p[3])];
}

// Repaso espaciado: cada acierto aleja la palabra; cada fallo la devuelve a hoy.
const GAPS = [0, 1, 2, 4, 8, 16, 32], DAY = 864e5;
export function srsUpdate(srs, en, ok, now = Date.now()) {
  const box = ok ? Math.min((srs[en]?.box ?? 0) + 1, GAPS.length - 1) : 0;
  return { ...srs, [en]: { box, due: now + GAPS[box] * DAY } };
}
export const dueWords = (srs, now = Date.now()) =>
  ALL_WORDS.filter(w => srs[w.en] && srs[w.en].due <= now).sort((a, b) => srs[a.en].box - srs[b.en].box);
export function buildReview(list) {
  const kinds = [make.pick, make.speak, make.hear, make.type];
  return list.slice(0, 12).map((w, i) => kinds[i % 4](w));
}

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
// Días seguidos con práctica. Hoy no rompe la racha hasta que termina el día.
export function streak(days, today = new Date()) {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const isOpen = (i, done, start = 0) => i === 0 || LESSONS[i].unit < start || (LESSONS[i].unit === start && LESSONS[i].id.endsWith('-0')) || !!done[LESSONS[i - 1].id] || !!done[LESSONS[i].id];
