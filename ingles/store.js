// Progreso: se guarda en este dispositivo y, dentro de Claude, también en la cuenta.
const KEY = 'tuki-v1';
const BLANK = { name: '', level: '', goal: 30, accent: 'en-US', rate: 0.9, xp: 0, days: {}, done: {}, srs: {}, scenes: {}, spoken: 0, perfect: 0, code: '', saved: 0 };
const read = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && typeof s === 'object' ? s : {}; } catch { return {}; } };
export let S = { ...structuredClone(BLANK), ...read() };
let doc = null, timer;
function local() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }
function remote() {
  if (!doc) return;
  clearTimeout(timer);
  timer = setTimeout(() => { const { code, ...rest } = S; doc.set(JSON.parse(JSON.stringify(rest))).catch(() => {}); }, 1200);
}
export function save(patch = {}) { Object.assign(S, patch, { saved: Date.now() }); local(); remote(); }
export function reset() { S = { ...structuredClone(BLANK), code: S.code }; save(); }
// Une dos copias sin perder nada: lo practicado en cualquiera de las dos cuenta.
export function merge(a, b) {
  const [old, now] = (a.saved || 0) > (b.saved || 0) ? [b, a] : [a, b];
  const out = { ...structuredClone(BLANK), ...old, ...now, code: a.code || '', name: now.name || old.name || '', level: now.level || old.level || '' };
  for (const k of ['xp', 'spoken', 'perfect']) out[k] = Math.max(a[k] || 0, b[k] || 0);
  for (const k of ['done', 'scenes', 'days']) { out[k] = { ...a[k] }; for (const [x, v] of Object.entries(b[k] || {})) out[k][x] = Math.max(out[k][x] || 0, v); }
  out.srs = { ...old.srs, ...now.srs };
  return out;
}
export async function sync(onChange) {
  if (typeof window.claude?.use !== 'function') { navigator.storage?.persist?.().catch(() => {}); return; }
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const id = db && user && await user.id();
    if (!id) return;
    const d = db.doc(`data/users/${id}/progress`), snap = await d.get();
    if (!snap.exists && snap.metadata?.fromCache) return;
    doc = d;
    if (snap.exists) { S = merge(S, JSON.parse(JSON.stringify(snap.data()))); local(); onChange(); }
    if (S.saved) remote();
  } catch {}
}
