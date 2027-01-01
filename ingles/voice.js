// Voz: hablar (texto a voz) y escuchar (voz a texto).
// En el móvil usa las funciones del propio teléfono; dentro de Claude, las que ofrece Claude.
const inClaude = typeof window.claude?.use === 'function';
const use = name => inClaude ? window.claude.use(name).catch(() => null) : Promise.resolve(null);
let tts = null, dict = null;
export const ready = Promise.all([use('tts').then(t => { tts = t; }), use('dictation').then(d => { dict = d; })]);

const synth = window.speechSynthesis;
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = () => inClaude ? !!dict : !!Rec;
export const canSpeak = () => !!tts || !!synth;

export const opts = { accent: 'en-US', rate: 0.9 };
let voices = [];
const load = () => { voices = synth?.getVoices() ?? []; };
load(); synth?.addEventListener?.('voiceschanged', load);
const lang = v => v.lang.replace('_', '-');
function voice() {
  const en = voices.filter(v => lang(v).startsWith('en')), same = en.filter(v => lang(v) === opts.accent);
  const nice = l => l.find(v => /natural|premium|enhanced|google|samantha|daniel/i.test(v.name)) || l[0];
  return nice(same) || nice(en) || null;
}

const listeners = new Set();
export const onTalking = f => { listeners.add(f); return () => listeners.delete(f); };
const talking = on => listeners.forEach(f => f(on));
let turn = 0;
export function hush() { turn++; talking(false); synth?.cancel(); try { tts?.stop(); } catch {} }

// Devuelve true si se ha oído hasta el final.
export async function say(text, { slow = false } = {}) {
  hush(); stopListening();
  const me = turn, rate = slow ? 0.55 : opts.rate;
  if (tts && !voice()) {
    talking(true);
    try { await tts.speak(text, { language: 'en', rate: Math.max(0.7, rate) }); return me === turn; }
    catch { return false; } finally { if (me === turn) talking(false); }
  }
  if (!synth) return false;
  return new Promise(done => {
    const u = new SpeechSynthesisUtterance(text), v = voice();
    u.lang = v ? lang(v) : opts.accent; if (v) u.voice = v; u.rate = rate;
    let timer;
    const end = ok => { clearTimeout(timer); if (me === turn) talking(false); done(ok && me === turn); };
    u.onstart = () => me === turn && talking(true);
    u.onend = () => end(true); u.onerror = () => end(false);
    // Algunos móviles nunca avisan de que han terminado.
    timer = setTimeout(() => end(false), 2500 + text.length * 110 / rate);
    synth.speak(u);
  });
}

let active = null;
export function stopListening() { active?.stop(); }
// Resuelve con { texts: [alternativas], error }. Hay que llamarla desde un toque.
export function listen(onPartial = () => {}) {
  hush(); active?.cancel();
  if (inClaude) return dict ? listenClaude(onPartial) : Promise.resolve({ texts: [], error: 'unavailable' });
  if (!Rec) return Promise.resolve({ texts: [], error: 'unavailable' });
  return new Promise(resolve => {
    const r = new Rec(); let texts = [], partial = '', error = null, over = false;
    r.lang = opts.accent; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    const finish = () => { if (over) return; over = true; clearTimeout(timer); if (active === me) active = null;
      if (!texts.length && partial) texts = [partial];
      resolve({ texts, error: texts.length ? null : error || 'no-speech' }); };
    const me = active = { stop: () => { try { r.stop(); } catch {} setTimeout(finish, 1500); }, cancel: () => { texts = []; partial = ''; error = 'aborted'; try { r.abort(); } catch {} finish(); } };
    const timer = setTimeout(() => me.stop(), 12000);
    r.onresult = e => {
      const all = [...e.results];
      partial = all.map(x => x[0].transcript).join(' ').trim(); onPartial(partial);
      if (all.every(x => x.isFinal)) texts = [partial, ...[...all.at(-1)].map(a => a.transcript.trim())].filter(Boolean);
    };
    r.onerror = e => { error = e.error; }; r.onend = finish;
    try { r.start(); } catch { error = 'busy'; finish(); }
  });
}
function listenClaude(onPartial) {
  return new Promise(resolve => {
    let text = '', partial = '', over = false, quiet; const offs = [];
    const finish = error => { if (over) return; over = true; clearTimeout(quiet); clearTimeout(max); offs.forEach(f => typeof f === 'function' && f());
      if (active === me) active = null; const t = (text || partial).trim(); resolve({ texts: t ? [t] : [], error: t ? null : error || 'no-speech' }); };
    const stop = async () => { try { await dict.stop(); } catch {} finish(); };
    const me = active = { stop, cancel: () => { text = partial = ''; dict.stop().catch(() => {}); finish('aborted'); } };
    const max = setTimeout(stop, 15000);
    const wait = () => { clearTimeout(quiet); quiet = setTimeout(stop, 1600); };
    offs.push(dict.onPartial(({ text: t }) => { partial = t; onPartial(`${text} ${t}`.trim()); wait(); }),
      dict.onFinal(({ text: t }) => { text = `${text} ${t}`.trim(); partial = ''; onPartial(text); wait(); }),
      dict.onState(({ state }) => { if (state === 'idle' && (text || partial)) finish(); }));
    dict.start().catch(e => finish(e?.code === 'not_granted' ? 'not-allowed' : e?.code || 'unavailable'));
  });
}
