import { UNITS, SCENES } from './data.js';
import * as E from './engine.js';
import * as V from './voice.js';
import * as store from './store.js';
import { tuki } from './tuki.js';
import { TOPICS, systemPrompt } from './tutor-prompt.js';

const app = document.getElementById('app');
const $ = (s, r = app) => r.querySelector(s), $$ = (s, r = app) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const S = () => store.S;
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  sound: I('<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>'),
  mic: I('<rect x="9" y="2.5" width="6" height="12" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3.5"/>'),
  fire: I('<path d="M12 2.5c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-4 2.5-6.500 1.500.500 2 1.500 2 2.500 1.500-2 2-5 1.500-8z" fill="#ff4f38"/>'),
  star: I('<path d="m12 3 2.700 5.800 6.300.800-4.600 4.300 1.200 6.300L12 17.100 6.400 20.200l1.200-6.300L3 9.600l6.300-.800z" fill="#fff"/>'),
  learn: I('<path d="m3 11 9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>'), chat: I('<path d="M4 4h16v12H11l-5 4v-4H4z"/>'),
  review: I('<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>'), me: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
};
let tab = 'learn', inside = false, view = 0;

function toast(t) { const e = document.getElementById('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 3800); }
V.onTalking(on => document.body.classList.toggle('talking', on));
async function say(text, slow) { if (!V.canSpeak()) { toast('Este navegador no puede leer en voz alta. Prueba con Chrome o Safari.'); return false; } return V.say(text, { slow }); }
const sound = '<div class="sound"><button data-say aria-label="Escuchar">' + ICON.sound + '</button><button class="slow" data-slow>Más lento</button></div>';
function bindSound(text, root = app) { $$('[data-say]', root).forEach(b => b.onclick = () => say(text)); $$('[data-slow]', root).forEach(b => b.onclick = () => say(text, true)); }

let ac;
function ding(ok) {
  try { ac ??= new AudioContext(); ac.resume();
    (ok ? [660, 990] : [220, 180]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1;
      o.frequency.value = f; o.type = ok ? 'sine' : 'triangle'; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24); });
  } catch {}
  if (!ok) navigator.vibrate?.(60);
}
function addXp(n) { const k = E.dayKey(); store.save({ xp: S().xp + n, days: { ...S().days, [k]: (S().days[k] || 0) + n } }); }
function learn(en, ok) { store.save({ srs: E.srsUpdate(S().srs, en, ok) }); }

// Pantallas completas. El botón «atrás» del móvil sale de la lección, no de la app.
function enter() { view++; V.hush(); V.stopListening(); if (!inside) { inside = true; try { history.pushState({ tuki: 1 }, ''); } catch {} } scrollTo(0, 0); return view; }
function leave() { if (inside && history.state?.tuki) { history.back(); return; } home(); }
addEventListener('popstate', () => { document.querySelector('dialog')?.remove(); if (inside) home(); });
function home(t = tab) { tab = t; inside = false; view++; V.hush(); V.stopListening(); render(); }
function ask(title, text, yes, no, fn) {
  const d = document.createElement('dialog');
  d.innerHTML = `<div class="stack"><h2>${esc(title)}</h2><p>${esc(text)}</p><button class="btn" data-no>${esc(no)}</button><button class="btn plain" data-yes>${esc(yes)}</button></div>`;
  document.body.append(d); d.onclose = () => d.remove(); $('[data-no]', d).onclick = () => d.close(); $('[data-yes]', d).onclick = () => { d.close(); fn(); }; d.showModal();
}

const start = () => S().level === 'algo' ? 4 : 0;
function render() {
  if (!S().level) return welcome();
  const body = { learn: learnTab, talk: talkTab, review: reviewTab, me: meTab }[tab]();
  app.innerHTML = `<main class="screen">${body}</main><nav class="tabs"><div class="col">${[['learn', 'Aprender', ICON.learn], ['talk', 'Hablar', ICON.chat], ['review', 'Repasar', ICON.review], ['me', 'Yo', ICON.me]]
    .map(([k, t, i]) => `<button data-tab="${k}" ${tab === k ? 'aria-current="page"' : ''}>${i}${t}</button>`).join('')}</div></nav>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { scrollTo(0, 0); home(b.dataset.tab); });
  ({ learn: bindLearn, talk: bindTalk, review: bindReview, me: bindMe })[tab]();
}

function welcome() {
  app.innerHTML = `<main class="full"><form class="col stack">${tuki('happy')}<h1>Hola, soy Tuki. Vamos a hablar inglés.</h1>
    <label class="stack" style="gap:6px"><b>¿Cómo te llamas?</b><input class="field" id="name" maxlength="30" autocomplete="given-name"></label>
    <div class="stack" style="gap:8px" role="radiogroup" aria-labelledby="lv"><b id="lv">¿Cuánto inglés sabes?</b><div class="seg"><label><input type="radio" name="level" value="cero" checked><span>Empiezo de cero</span></label><label><input type="radio" name="level" value="algo"><span>Ya sé algo</span></label></div></div>
    <button class="btn">Empezar</button></form></main>`;
  $('form').onsubmit = e => { e.preventDefault(); const name = $('#name').value.trim(), level = $('[name=level]:checked').value;
    store.save({ name, level }); const first = level === 'algo' ? 16 : 0; say(`Hello${name ? ', ' + name : ''}! Let's start.`); render(); if (!S().done[E.LESSONS[first].id]) $('.node.now')?.scrollIntoView({ block: 'center' }); };
}

// --- Aprender ---
function nextIndex() { const from = E.LESSONS.findIndex(l => l.unit === start()); let i = E.LESSONS.findIndex((l, k) => k >= from && !S().done[l.id]); if (i < 0) i = E.LESSONS.findIndex(l => !S().done[l.id]); return i; }
function learnTab() {
  const today = S().days[E.dayKey()] || 0, n = nextIndex(), next = E.LESSONS[n], h = new Date().getHours();
  const hi = h < 12 ? 'Good morning' : h < 19 ? 'Good afternoon' : 'Good evening';
  const pics = l => l.test ? '🏆' : l.words[0].pic;
  return `<section class="hero"><div class="col"><div class="stats"><span>${ICON.fire}${E.streak(S().days)} ${E.streak(S().days) === 1 ? 'día' : 'días'}</span><span>${ICON.star}${S().xp}</span><span class="wide">
    <span class="goal" style="width:100%"><i style="width:${Math.min(100, today / S().goal * 100)}%"></i></span></span><span>${today}/${S().goal}</span></div>
    <div class="heroin"><div><h1>${hi}${S().name ? ', ' + esc(S().name) : ''}!</h1><p>${today >= S().goal ? 'Objetivo de hoy cumplido. ¿Una más?' : next ? 'Te toca: <b>' + next.t + '</b>' : 'Has terminado el curso. ¡A repasar y a charlar!'}</p>${next ? `<button class="btn" id="go">${today ? 'Continuar' : 'Empezar'}</button>` : ''}</div>${tuki()}</div></div></section>
    ${UNITS.map((u, ui) => { const ls = E.LESSONS.map((l, i) => ({ ...l, i })).filter(l => l.unit === ui);
      return `<section class="unit"><div class="col"><header><h2>${u.t}</h2><span class="soft small">${ls.filter(l => S().done[l.id]).length} de 4</span></header><ol class="path">${ls.map(l => {
        const done = S().done[l.id], open = E.isOpen(l.i, S().done, start());
        return `<li><button class="node ${done ? 'done' : l.i === n ? 'now' : ''}" data-l="${l.i}" ${open ? '' : 'disabled'}><b><span>${pics(l)}</span></b><span><strong>${l.t}</strong><small>${done ? (done > 1 ? 'Perfecta' : 'Hecha') : open ? (l.test ? 'Sin ayudas' : '6 palabras, 4 frases') : 'Bloqueada'}</small></span></button></li>`; }).join('')}</ol></div></section>`; }).join('')}`;
}
function bindLearn() {
  const go = i => { const l = E.LESSONS[i]; play(l.t, E.buildLesson(l, S().level !== 'algo'), ok => { store.save({ done: { ...S().done, [l.id]: Math.max(S().done[l.id] || 0, ok ? 2 : 1) } }); }); };
  $('#go') && ($('#go').onclick = () => go(nextIndex()));
  $$('[data-l]').forEach(b => b.onclick = () => go(+b.dataset.l));
}

// --- Micrófono: con alternativa escrita siempre a mano ---
const MIC_ERR = { 'not-allowed': 'El micrófono está bloqueado. Actívalo en los permisos del navegador o escribe la respuesta.', 'service-not-allowed': 'Este navegador no permite reconocer la voz aquí. Escribe la respuesta o usa el micrófono del teclado.',
  'audio-capture': 'No encuentro ningún micrófono. Puedes escribir la respuesta.', network: 'El reconocimiento de voz necesita internet. Puedes escribir la respuesta.', 'no-speech': 'No te he oído. Toca el micrófono y habla cerca del móvil.', unavailable: 'Aquí no hay reconocimiento de voz. Escribe la respuesta.' };
const micHTML = () => `<div class="speakbox">${V.canListen() ? `<button class="mic" type="button" aria-label="Hablar">${ICON.mic}</button>` : ''}<p class="hear soft">${V.canListen() ? 'Toca y habla' : 'Escribe la respuesta o díctala con el micrófono de tu teclado'}</p>
  <form ${V.canListen() ? 'hidden' : ''}><input class="field" id="typed" aria-label="Tu respuesta en inglés" autocapitalize="off" autocomplete="off" spellcheck="false" lang="en" maxlength="300"><button class="btn sky">Enviar</button></form>${V.canListen() ? '<button class="link" type="button" data-type>Prefiero escribir</button>' : ''}</div>`;
function bindMic(onTexts, root = app) {
  const id = view, mic = $('.mic', root), hear = $('.hear', root), form = $('form', root), alt = $('[data-type]', root); let on = false;
  const typing = focus => { form.hidden = false; alt?.remove(); if (focus) $('input', form).focus(); };
  if (alt) alt.onclick = () => typing(true);
  form.onsubmit = e => { e.preventDefault(); const t = $('input', form).value.trim(); if (!t) return; $('input', form).value = ''; onTexts([t], true); };
  const open = async () => {
    if (on) return V.stopListening();
    on = true; mic.classList.add('on'); mic.setAttribute('aria-label', 'Parar'); hear.textContent = 'Te escucho…';
    const { texts, error } = await V.listen(t => { if (t) hear.textContent = t; });
    on = false; if (id !== view || !mic.isConnected) return;
    mic.classList.remove('on'); mic.setAttribute('aria-label', 'Hablar');
    if (error) { hear.textContent = error === 'aborted' ? 'Toca y habla' : MIC_ERR[error] || 'No ha funcionado. Prueba otra vez.'; if (!['no-speech', 'aborted'].includes(error)) typing(false); return; }
    hear.textContent = 'Toca y habla'; store.save({ spoken: S().spoken + 1 }); onTexts(texts, false);
  };
  if (mic) mic.onclick = open;
  return { open: () => mic && !on && open() };
}

// --- Motor de la lección ---
function play(title, list, onDone) {
  const queue = list.map(ex => ({ ex })); let i = 0, missed = 0; const firstTotal = queue.length;
  const id = enter();
  app.innerHTML = `<main class="lesson"><div class="col bar"><button class="x" aria-label="Salir de la lección">×</button><div class="goal" role="progressbar" aria-label="Progreso"><i style="width:0"></i></div></div><section class="col" id="stage" style="display:grid"></section><footer class="foot"></footer></main>`;
  $('.x').onclick = () => ask('¿Salir de la lección?', 'Perderás lo que llevas de esta lección.', 'Salir', 'Seguir', leave);
  const foot = (html, cls = '') => { const f = $('.foot'); f.className = 'foot ' + cls; f.innerHTML = `<div class="col">${html}</div>`; return f; };
  const step = () => {
    if (id !== view) return;
    V.hush(); V.stopListening();
    $('.goal i').style.width = `${i / queue.length * 100}%`;
    if (i >= queue.length) return finish();
    const { ex, again } = queue[i]; let closed = false;
    const answer = ({ ok, text = '', note = '', speak, skip }) => {
      if (closed || id !== view) return; closed = true;
      V.stopListening();
      if (!skip) { ding(ok); if (ex.w && !again) learn(ex.w.en, ok); }
      if (!ok && !skip) { if (!again) missed++; queue.push({ ex: refresh(ex), again: true }); }
      const f = foot(`<div><h3>${skip ? 'Lo dejamos para luego' : ok ? E.shuffle(['¡Muy bien!', '¡Eso es!', '¡Genial!', '¡Perfecto!'])[0] : 'Casi. La respuesta es:'}</h3>${text ? `<p><b>${esc(text)}</b></p>` : ''}${note ? `<p>${esc(note)}</p>` : ''}</div><button class="btn ${ok ? 'ok' : skip ? '' : 'no'}">Continuar</button>`, skip ? '' : ok ? 'good' : 'bad');
      if (speak) say(speak);
      $('button', f).onclick = () => { i++; step(); }; $('button', f).focus({ preventScroll: true });
      $$('#stage button:not([data-say]):not([data-slow]), #stage input').forEach(b => b.disabled = true);
    };
    const stage = $('#stage'); stage.innerHTML = ''; const box = document.createElement('div'); box.className = 'ex'; stage.append(box);
    scrollTo(0, 0); VIEWS[ex.type](ex, box, foot, answer, () => { if (!closed) { closed = true; i++; step(); } });
  };
  const finish = () => {
    const perfect = missed === 0, xp = 10 + (perfect ? 5 : 0), before = E.streak(S().days); onDone?.(perfect); addXp(xp); if (perfect) store.save({ perfect: S().perfect + 1 });
    const now = E.streak(S().days), today = S().days[E.dayKey()];
    V.hush(); ding(true); view++;
    app.innerHTML = `<main class="full"><div class="col stack center">${tuki('happy')}<h1>${perfect ? '¡Lección perfecta!' : '¡Lección terminada!'}</h1><p>${esc(title)}</p><div class="nums" style="width:100%"><div><b>+${xp}</b>puntos</div><div><b>${Math.round(100 * (firstTotal - missed) / firstTotal)}%</b>a la primera</div><div><b>${now}</b>${now === 1 ? 'día' : 'días'} de racha</div></div>
      <p>${today >= S().goal ? 'Has cumplido tu objetivo de hoy.' : `Te faltan ${S().goal - today} puntos para el objetivo de hoy.`}${now > before ? ' ¡Tu racha crece!' : ''}</p><button class="btn">Continuar</button></div></main>`;
    say(perfect ? 'Perfect! Great job!' : 'Well done!'); $('.btn').onclick = leave; scrollTo(0, 0);
  };
  step();
}
// Un ejercicio fallado vuelve al final con las opciones en otro orden.
const refresh = ex => ({ ...ex, ...(ex.options ? { options: E.shuffle(ex.options) } : {}), ...(ex.bank ? { bank: E.shuffle(ex.bank) } : {}) });

function choices(box, foot, list, html, cls, check) {
  const g = document.createElement('div'); g.className = 'opts ' + cls; let sel = -1;
  g.innerHTML = list.map((o, i) => `<button class="opt" data-i="${i}" aria-pressed="false">${html(o)}</button>`).join(''); box.append(g);
  const f = foot('<button class="btn" disabled>Comprobar</button>'), go = $('button', f);
  $$('.opt', g).forEach((b, i) => b.onclick = () => { sel = i; $$('.opt', g).forEach((x, k) => { x.classList.toggle('sel', k === i); x.setAttribute('aria-pressed', k === i); }); go.disabled = false; });
  go.onclick = () => { const { ok, right } = check(list[sel]); $$('.opt', g).forEach((x, k) => { x.classList.remove('sel'); if (list[k] === right) x.classList.add('right'); else if (k === sel) x.classList.add('wrong'); }); return ok; };
}
const talker = inner => `<div class="talk">${tuki()}<div class="bubble">${inner}</div></div>`;

const VIEWS = {
  card({ w }, box, foot, _, next) {
    box.classList.add('center');
    box.innerHTML = `<div class="picture">${w.pic}</div><div><div class="big word" lang="en">${w.en}</div><p class="say">suena «${w.say}»</p></div><h2>${w.es}</h2>${sound}`;
    bindSound(w.en, box); say(w.en); learnNew(w); $('button', foot('<button class="btn">Seguir</button>')).onclick = next;
  },
  pick({ w, options }, box, foot, answer) {
    box.innerHTML = `<h2>¿Cómo se dice «${w.es}»?</h2>`;
    choices(box, foot, options, o => `<span>${o.pic}</span><i lang="en" style="font-style:normal">${o.en}</i>`, 'pics', o => { answer({ ok: o === w, text: w.en, note: `suena «${w.say}»`, speak: w.en }); return { ok: o === w, right: w }; });
  },
  hear({ w, options }, box, foot, answer) {
    box.innerHTML = `<h2>¿Qué has oído?</h2>${talker(sound)}`; bindSound(w.en, box); say(w.en);
    choices(box, foot, options, o => o.es, '', o => { answer({ ok: o === w, text: `${w.en} = ${w.es}` }); return { ok: o === w, right: w }; });
  },
  mean({ p, options }, box, foot, answer) {
    box.innerHTML = `<h2>¿Qué significa?</h2>${talker(`<span lang="en">${p.en}</span>${sound}`)}`; bindSound(p.en, box); say(p.en);
    choices(box, foot, options, o => o.es, '', o => { answer({ ok: o === p, text: p.es }); return { ok: o === p, right: p }; });
  },
  gap({ p, i, word, options }, box, foot, answer) {
    const ws = p.en.split(' ');
    box.innerHTML = `<h2>Completa la frase</h2>${talker(`<span lang="en">${ws.map((x, k) => k === i ? x.replace(word, '_____') : x).join(' ')}</span><span class="soft small">${p.es}</span>`)}`;
    choices(box, foot, options, o => `<i lang="en" style="font-style:normal">${o}</i>`, '', o => { answer({ ok: o === word, text: p.en, speak: p.en }); return { ok: o === word, right: word }; });
  },
  type({ w }, box, foot, answer) {
    box.innerHTML = `<h2>Escribe lo que oyes</h2>${talker(sound)}<form><input class="field" id="typed" aria-label="Escribe en inglés" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" lang="en"></form><p class="soft">Pista: ${w.pic} ${w.es}</p>`;
    bindSound(w.en, box); say(w.en);
    const inp = $('input', box), go = $('button', foot('<button class="btn" disabled>Comprobar</button>')); inp.oninput = () => { go.disabled = !inp.value.trim(); };
    const check = e => { e?.preventDefault(); if (!inp.value.trim()) return; const r = E.checkTyped(w.en, inp.value); answer({ ok: r.ok, text: w.en, note: r.typo ? 'Cuidado: había una errata.' : '' }); };
    $('form', box).onsubmit = check; go.onclick = check;
  },
  build({ p, byEar, bank }, box, foot, answer) {
    box.innerHTML = `<h2>${byEar ? 'Ordena lo que oyes' : 'Dilo en inglés'}</h2>${talker(byEar ? sound : p.es)}<div class="tray" aria-label="Tu frase" lang="en"></div><div class="bank" lang="en">${bank.map((w, i) => `<button class="chip" data-i="${i}">${w}</button>`).join('')}</div>`;
    if (byEar) { bindSound(p.en, box); say(p.en); }
    const go = $('button', foot('<button class="btn" disabled>Comprobar</button>')), tray = $('.tray', box); let picked = [];
    const draw = () => { tray.innerHTML = picked.map(i => `<button class="chip" data-p="${i}">${bank[i]}</button>`).join(''); $$('.bank .chip', box).forEach((b, i) => b.disabled = picked.includes(i)); go.disabled = !picked.length;
      $$('[data-p]', tray).forEach(b => b.onclick = () => { picked = picked.filter(i => i !== +b.dataset.p); draw(); }); };
    $$('.bank .chip', box).forEach((b, i) => b.onclick = () => { picked.push(i); if (!byEar) say(bank[i]); draw(); });
    go.onclick = () => { const ok = E.tokens(picked.map(i => bank[i]).join(' ')).join(' ') === E.tokens(p.en).join(' '); answer({ ok, text: p.en, note: byEar ? p.es : '', speak: p.en }); };
  },
  match({ pairs }, box, foot, answer) {
    const left = E.shuffle(pairs), right = E.shuffle(pairs); let a = null, b = null, n = 0, bad = 0;
    box.innerHTML = `<h2>Une las parejas</h2><div class="pairs">${left.map((l, i) => `<button class="opt" lang="en" data-a="${i}">${l.en}</button><button class="opt" data-b="${i}">${right[i].es}</button>`).join('')}</div>`;
    foot('<p class="soft center">Toca una palabra en inglés y su significado</p>');
    const test = () => { if (!a || !b) return; const [x, y] = [a, b], ok = left[x.dataset.a] === right[y.dataset.b]; a = b = null; [x, y].forEach(e => { e.classList.remove('sel'); e.classList.add(ok ? 'right' : 'wrong'); });
      if (ok) { x.disabled = y.disabled = true; n++; } else { bad++; navigator.vibrate?.(40); }
      setTimeout(() => [x, y].forEach(e => { e.classList.remove('wrong'); if (ok) e.classList.add('gone'); }), 450);
      if (n === pairs.length) setTimeout(() => answer({ ok: true, note: bad ? `Con ${bad} ${bad === 1 ? 'intento fallido' : 'intentos fallidos'}` : 'Sin un solo fallo' }), 500); };
    $$('.opt', box).forEach(e => e.onclick = () => { const isA = 'a' in e.dataset; (isA ? a : b)?.classList.remove('sel'); e.classList.add('sel'); if (isA) { a = e; say(left[e.dataset.a].en); } else b = e; test(); });
  },
  speak({ x }, box, foot, answer) {
    let tries = 0; box.classList.add('center');
    box.innerHTML = `<h2>Dilo en voz alta</h2>${x.pic ? `<div class="picture">${x.pic}</div>` : ''}<div><div class="marks" lang="en">${x.en.split(' ').map(w => `<span>${w}</span>`).join('')}</div>${x.say ? `<p class="say">suena «${x.say}»</p>` : ''}<p class="soft">${x.es}</p></div>${sound}${micHTML()}`;
    bindSound(x.en, box); say(x.en);
    $('button', foot('<button class="btn plain">Ahora no puedo hablar</button>')).onclick = () => answer({ ok: false, skip: true });
    bindMic(texts => {
      tries++; const r = E.bestSpeech(x.en, texts);
      $('.marks', box).innerHTML = r.marks.map(m => `<span class="${m.ok ? 'yes' : 'nope'}">${esc(m.w)}</span>`).join('');
      if (r.ok) return answer({ ok: true, note: r.score === 1 ? 'Se te entiende perfectamente.' : 'Se te entiende. Repasa las palabras en rojo.' });
      if (tries >= 3) return answer({ ok: false, text: x.en, note: 'Escúchala despacio; volverá a salir al final.', speak: x.en });
      $('.hear', box).textContent = `He entendido «${r.heard}». Prueba otra vez.`; ding(false);
    }, box);
  },
};
function learnNew(w) { if (!S().srs[w.en]) store.save({ srs: { ...S().srs, [w.en]: { box: 0, due: Date.now() + 36e5 } } }); }

// --- Hablar ---
let sample = null; const inClaude = typeof window.claude?.use === 'function';
const aiOn = () => !!sample || (!inClaude && !!S().code);
function talkTab() {
  return `<header class="top"><div class="col"><h1>Hablar</h1><p>Conversaciones cortas. Tuki habla, tú contestas.</p></div></header>
  <section class="free"><div class="col"><div class="stack"><h2>Charla libre con Tuki</h2><p>${aiOn() ? 'Habla de lo que quieras. Te responde y corrige tus errores.' : inClaude ? 'Conectando con el profesor de IA…' : 'Conversa con IA sobre cualquier tema. Necesita una clave, que se pone en «Yo».'}</p><button class="btn" id="free">${aiOn() || inClaude ? 'Empezar a charlar' : 'Poner la clave'}</button></div>${tuki()}</div></section>
  <section class="col block"><h2>Situaciones reales</h2><div class="list">${SCENES.map((s, i) => `<button class="row" data-s="${i}"><span>${s.pic}</span><span style="font-size:16px;line-height:1.35"><strong>${s.t}</strong><span class="soft">${s.d}</span></span><em>${S().scenes[s.id] ? 'Hecha' : ''}</em></button>`).join('')}</div></section>`;
}
function bindTalk() {
  $('#free').onclick = () => { if (aiOn()) return topics(); if (inClaude) return toast('La IA no está disponible en esta ventana. Prueba las situaciones de abajo.'); home('me'); $('#code')?.scrollIntoView({ block: 'center' }); $('#code')?.focus(); };
  $$('[data-s]').forEach(b => b.onclick = () => scene(SCENES[b.dataset.s]));
}
function room(title) {
  const id = enter();
  app.innerHTML = `<main class="lesson"><div class="col bar"><button class="x" aria-label="Salir">×</button><h3 style="flex:1">${esc(title)}</h3></div><section class="col log" aria-live="polite"></section><footer class="foot"><div class="col" id="ctl"></div></footer></main>`;
  $('.x').onclick = leave; return id;
}
function bubble({ me, en, es, fix, tip, wait }) {
  const d = document.createElement('div'); d.className = `msg ${me ? 'me' : fix ? 'fix' : ''}`;
  if (wait) d.textContent = '…';
  else if (fix) d.innerHTML = `<p>Mejor así: <b lang="en">${esc(fix)}</b></p>${tip ? `<p>${esc(tip)}</p>` : ''}`;
  else d.innerHTML = `<p lang="en">${esc(en)}</p>${me ? '' : `<p class="es" hidden>${esc(es)}</p><div class="acts"><button class="link" data-re>Repetir</button><button class="link" data-sl>Lento</button><button class="link" data-tr>Traducir</button></div>`}`;
  if (!me && !fix && !wait) { $('[data-re]', d).onclick = () => say(en); $('[data-sl]', d).onclick = () => say(en, true); $('[data-tr]', d).onclick = e => { $('.es', d).hidden = false; e.target.remove(); }; }
  $('.log').append(d); scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); return d;
}
function scene(s) {
  const id = room(s.t); let i = 0, fails = 0;
  const step = async () => {
    const st = s.steps[i]; fails = 0; bubble({ en: st.a, es: st.e });
    $('#ctl').innerHTML = `<p class="center">Puedes decir: <b lang="en">${esc(st.h)}</b> <span class="soft">(${esc(st.he)})</span></p>${micHTML()}`;
    bindMic(async texts => {
      const ok = E.sceneReplyOk(st, texts), best = E.bestSpeech(st.h, texts).heard; bubble({ me: true, en: ok ? best : texts[0] });
      if (!ok && ++fails < 2) { ding(false); bubble({ fix: st.h, tip: 'No lo he entendido del todo. Escucha la frase e inténtalo otra vez.' }); say(st.h); return; }
      ok ? ding(true) : bubble({ fix: st.h, tip: 'No pasa nada, seguimos.' });
      i++; if (i < s.steps.length) { $('#ctl').innerHTML = ''; return setTimeout(() => id === view && step(), 700); }
      store.save({ scenes: { ...S().scenes, [s.id]: 1 } }); addXp(15);
      $('#ctl').innerHTML = '<h3 class="center">¡Conversación terminada! +15 puntos</h3><button class="btn">Continuar</button>'; $('#ctl .btn').onclick = leave; say('Well done!');
    }, $('#ctl'));
    say(st.a);
  };
  step();
}
function topics() {
  room('Charla libre'); $('.log').innerHTML = `<h2>¿De qué hablamos?</h2><div class="opts">${TOPICS.map((t, i) => `<button class="opt" data-t="${i}">${t}</button>`).join('')}</div>`; $('.foot').hidden = true;
  $$('[data-t]').forEach(b => b.onclick = () => chat(TOPICS[b.dataset.t]));
}
const AI_ERR = { code: 'La clave no es correcta. Cámbiala en «Yo».', not_configured: 'La charla con IA aún no está activada en el servidor.', busy: 'Hay mucha gente hablando. Espera un momento.', rate_limited: 'Has llegado al límite de uso. Espera un poco.', not_granted: 'Hace falta tu permiso para usar la IA.' };
async function askTutor(messages, topic) {
  const level = S().level;
  if (sample) {
    const r = await sample.json(`${systemPrompt(topic, level)}\n\nAnswer only with a JSON object with the string fields reply, reply_es (Spanish translation of reply), correction (the learner's last message in correct natural English, or "" if it was fine) and tip (one short Spanish sentence explaining the correction, or "").\n\nConversation so far, as JSON data:\n${JSON.stringify(messages)}`, { cache: false });
    return r;
  }
  const r = await fetch('/api/ingles-tutor', { method: 'POST', headers: { 'content-type': 'application/json', 'x-codigo': encodeURIComponent(S().code) }, body: JSON.stringify({ messages, topic, level }) });
  const j = await r.json().catch(() => ({})); if (!r.ok) throw { code: j.error || 'net' }; return j;
}
function chat(topic) {
  const id = room(topic); let log = [], turns = 0, busy = false;
  const send = async text => {
    if (busy) return; busy = true;
    const first = !log.length; if (!first) bubble({ me: true, en: text });
    log.push({ role: 'user', content: text.slice(0, 600) }); const ctl = $('#ctl'); ctl.inert = true; const w = bubble({ wait: true });
    try {
      let recent = log.slice(-19); while (recent[0].role !== 'user') recent = recent.slice(1);
      const r = await askTutor(recent, topic); if (id !== view) return;
      if (typeof r?.reply !== 'string' || !r.reply) throw { code: 'net' };
      w.remove(); if (r.correction && !first && E.tokens(r.correction).join(' ') !== E.tokens(text).join(' ')) bubble({ fix: r.correction, tip: r.tip });
      log.push({ role: 'assistant', content: r.reply.slice(0, 600) }); bubble({ en: r.reply, es: r.reply_es });
      if (!first) { turns++; addXp(2); }
      say(r.reply);
    } catch (e) {
      if (id !== view) return; w.remove(); log.pop(); const d = bubble({ wait: true }); d.textContent = AI_ERR[e?.code] || 'No he podido contestar. Comprueba la conexión. '; const b = document.createElement('button'); b.className = 'link'; b.textContent = 'Reintentar'; b.onclick = () => { d.remove(); if (!first) $$('.msg.me').at(-1)?.remove(); send(text); }; d.append(b);
    } finally { busy = false; ctl.inert = false; }
  };
  $('#ctl').innerHTML = micHTML(); bindMic(texts => send(texts[0]), $('#ctl'));
  send(`Hello! ${S().name ? `My name is ${S().name}. ` : ''}Let's talk.`);
}

// --- Repasar ---
function reviewTab() {
  const due = E.dueWords(S().srs), known = E.ALL_WORDS.filter(w => S().srs[w.en]);
  return `<header class="top"><div class="col"><h1>Repasar</h1><p>${due.length ? `Tienes ${due.length} ${due.length === 1 ? 'palabra' : 'palabras'} a punto de olvidarse.` : known.length ? 'Todo al día. Puedes practicar igualmente.' : 'Haz tu primera lección y aquí aparecerán tus palabras.'}</p>${known.length ? '<button class="btn" id="rev" style="margin-top:10px">Repasar ahora</button>' : ''}</div></header>
  <section class="col block"><h2>Mis palabras</h2>${known.length ? `<input class="field" id="q" type="search" placeholder="Buscar en inglés o español" aria-label="Buscar palabra"><div class="list" id="words"></div>` : '<p class="soft">Todavía no hay ninguna.</p><button class="btn" id="first">Ir a la primera lección</button>'}</section>`;
}
function bindReview() {
  const known = E.ALL_WORDS.filter(w => S().srs[w.en]), due = E.dueWords(S().srs);
  if (!known.length) { $('#first').onclick = () => home('learn'); return; }
  $('#rev').onclick = () => play('Repaso', E.buildReview(due.length ? due : E.shuffle(known)));
  const draw = q => { const l = known.filter(w => (w.en + ' ' + w.es).toLowerCase().includes(q)); $('#words').innerHTML = l.map(w => `<button class="row" data-w="${w.en}"><span>${w.pic}</span><span style="font-size:16px;line-height:1.35"><strong lang="en">${w.en}</strong><span class="soft">${w.es}, suena «${w.say}»</span></span><i style="width:26px;color:var(--deep)">${ICON.sound}</i></button>`).join('') || '<p class="soft">Ninguna palabra coincide.</p>'; $$('[data-w]').forEach(b => b.onclick = () => say(b.dataset.w)); };
  $('#q').oninput = e => draw(e.target.value.trim().toLowerCase()); draw('');
}

// --- Yo ---
const seg = (name, list, val) => `<div class="seg" role="radiogroup">${list.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${String(val) === String(v) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
function meTab() {
  const s = S(), st = E.streak(s.days), nDone = Object.keys(s.done).length, words = Object.keys(s.srs).length;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(12); d.setDate(d.getDate() - 6 + i); return { n: 'DLMXJVS'[d.getDay()], v: s.days[E.dayKey(d)] || 0 }; }), max = Math.max(s.goal, ...days.map(d => d.v));
  const aw = [['🥚', 'Primer paso', 'Termina una lección', nDone >= 1], ['🔥', 'Una semana', '7 días seguidos', st >= 7], ['🎙️', 'Sin vergüenza', 'Habla 50 veces', s.spoken >= 50], ['💎', 'Impecable', '5 lecciones perfectas', s.perfect >= 5], ['📚', 'Cien palabras', 'Conoce 100 palabras', words >= 100], ['🌎', 'Con soltura', 'Completa las 6 situaciones', Object.keys(s.scenes).length >= 6]];
  return `<header class="top"><div class="col"><h1>${esc(s.name) || 'Mi progreso'}</h1><div class="nums" style="margin-top:12px"><div><b>${st}</b>${st === 1 ? 'día' : 'días'} de racha</div><div><b>${s.xp}</b>puntos</div><div><b>${words}</b>palabras</div></div></div></header><div class="col">
  <section class="block"><h2>Esta semana</h2><div class="week">${days.map(d => `<div class="${d.v ? 'hit' : ''}" title="${d.v} puntos"><i style="height:${d.v / max * 100}%"></i>${d.n}</div>`).join('')}</div></section>
  <section class="block"><h2>Logros</h2><div class="awards">${aw.map(a => `<div class="${a[3] ? '' : 'off'}"><span>${a[0]}</span><p><b>${a[1]}</b><small>${a[2]}</small></p></div>`).join('')}</div></section>
  <section class="block"><h2>Ajustes</h2><b>Objetivo diario</b>${seg('goal', [[15, 'Suave, 15'], [30, 'Normal, 30'], [60, 'Intenso, 60']], s.goal)}<b>Acento</b>${seg('accent', [['en-US', 'Estados Unidos'], ['en-GB', 'Reino Unido']], s.accent)}<b>Velocidad de la voz</b>${seg('rate', [[0.7, 'Lenta'], [0.9, 'Normal'], [1, 'Rápida']], s.rate)}<b>Nivel</b>${seg('level', [['cero', 'Empiezo de cero'], ['algo', 'Ya sé algo']], s.level)}</section>
  ${inClaude ? '' : `<section class="block"><h2>Charla con IA</h2><p>Escribe la clave que pusiste en el servidor (INGLES_CODIGO).</p><form id="ai" class="stack"><input class="field" id="code" type="password" autocomplete="off" aria-label="Clave de la charla con IA" value="${esc(s.code)}"><button class="btn sky">Guardar clave</button></form></section>`}
  ${inClaude || matchMedia('(display-mode: standalone)').matches || navigator.standalone ? '' : `<section class="block"><h2>Instalar en el móvil</h2><p><b>Android:</b> en Chrome, abre el menú y toca «Añadir a pantalla de inicio».</p><p><b>iPhone:</b> en Safari, toca Compartir y luego «Añadir a pantalla de inicio».</p>${installer ? '<button class="btn sky" id="inst">Instalar ahora</button>' : ''}</section>`}
  <section class="block"><button class="btn plain" id="reset">Borrar mi progreso</button></section></div>`;
}
let installer = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; if (!inside && tab === 'me' && S().level) render(); });
function bindMe() {
  for (const k of ['goal', 'accent', 'rate', 'level']) $$(`[name=${k}]`).forEach(r => r.onchange = () => { store.save({ [k]: ['goal', 'rate'].includes(k) ? +r.value : r.value }); voiceOpts(); if (k === 'accent' || k === 'rate') say('Hello! How are you today?'); });
  $('#ai') && ($('#ai').onsubmit = e => { e.preventDefault(); store.save({ code: $('#code').value.trim() }); toast(S().code ? 'Clave guardada en este móvil.' : 'Clave borrada.'); });
  $('#inst') && ($('#inst').onclick = async () => { installer.prompt(); await installer.userChoice; installer = null; render(); });
  $('#reset').onclick = () => ask('¿Borrar todo tu progreso?', 'Se perderán la racha, los puntos y las lecciones. No se puede deshacer.', 'Borrar', 'Cancelar', () => { store.reset(); voiceOpts(); home('learn'); });
}
const voiceOpts = () => { V.opts.accent = S().accent; V.opts.rate = S().rate; };

voiceOpts(); render();
store.sync(() => { voiceOpts(); if (!inside) render(); });
if (inClaude) window.claude.use('sample').then(s => { sample = s; if (s && !inside && tab === 'talk') render(); }).catch(() => {});
else if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(() => {});
