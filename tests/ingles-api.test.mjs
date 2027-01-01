import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { readMessages } from '../api/ingles-tutor.js';
const call = async (req, env = {}) => {
  delete process.env.ANTHROPIC_API_KEY; delete process.env.INGLES_CODIGO; Object.assign(process.env, env);
  const res = { setHeader() {}, status(c) { this.code = c; return this; }, json(b) { this.body = b; return this; } };
  await handler({ method: 'POST', headers: {}, body: {}, ...req }, res); return res;
};
const env = { ANTHROPIC_API_KEY: 'prueba', INGLES_CODIGO: 'clave ñ' };
test('sin configurar o sin clave no llama a la IA', async () => {
  assert.equal((await call({ method: 'GET' })).code, 405);
  assert.equal((await call({})).code, 503);
  assert.equal((await call({ headers: { 'x-codigo': 'mal' } }, env)).code, 401);
  assert.equal((await call({ headers: { 'x-codigo': encodeURIComponent('clave ñ') } }, env)).code, 400);
});
test('petición a la IA y respuesta', async () => {
  const real = globalThis.fetch; let sent;
  const answer = { reply: 'Hi! How are you?', reply_es: '¡Hola! ¿Cómo estás?', correction: '', tip: '' };
  const reply = stop => async (url, init) => { sent = { url: String(url), body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ id: 'm', type: 'message', role: 'assistant', model: 'x', stop_reason: stop, content: [{ type: 'text', text: JSON.stringify(answer) }], usage: {} }), { headers: { 'content-type': 'application/json' } }); };
  const req = { headers: { 'x-codigo': encodeURIComponent('clave ñ') }, body: { messages: [{ role: 'user', content: 'Hello' }], topic: 'Viajes', level: 'cero' } };
  try {
    globalThis.fetch = reply('end_turn'); const r = await call(req, env);
    assert.equal(r.code, 200); assert.deepEqual(r.body, answer); assert.match(sent.url, /\/v1\/messages/); assert.match(sent.body.system, /Viajes/); assert.equal(sent.body.messages.length, 1);
    globalThis.fetch = reply('refusal'); assert.equal((await call(req, env)).code, 502);
  } finally { globalThis.fetch = real; }
});
test('rechaza conversaciones con forma incorrecta', () => {
  const u = { role: 'user', content: 'hi' };
  assert.ok(readMessages({ messages: [u] }));
  for (const m of [[], [{ ...u, role: 'system' }], [{ ...u, content: 'x'.repeat(601) }], Array(21).fill(u), [u, { role: 'assistant', content: 'a' }]]) assert.equal(readMessages({ messages: m }), null);
});
