// Conversación con IA para la app de inglés (/ingles).
// Variables de entorno en Vercel: ANTHROPIC_API_KEY e INGLES_CODIGO (la clave que escribes en la app).
import { createHash, timingSafeEqual } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { SCHEMA, systemPrompt } from '../ingles/tutor-prompt.js';

const hash = s => createHash('sha256').update(String(s)).digest();

export function readMessages(body) {
  const list = body?.messages;
  if (!Array.isArray(list) || !list.length || list.length > 20) return null;
  if (!list.every(m => m && ['user', 'assistant'].includes(m.role) && typeof m.content === 'string' && m.content.trim() && m.content.length <= 600)) return null;
  return list[0].role === 'user' && list.at(-1).role === 'user' ? list.map(({ role, content }) => ({ role, content })) : null;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'method' });
  const { ANTHROPIC_API_KEY, INGLES_CODIGO } = process.env;
  if (!ANTHROPIC_API_KEY || !INGLES_CODIGO) return res.status(503).json({ error: 'not_configured' });
  // Sin esta clave, cualquiera que encontrase la dirección gastaría tu saldo.
  if (!timingSafeEqual(hash(req.headers['x-codigo'] ?? ''), hash(encodeURIComponent(INGLES_CODIGO)))) return res.status(401).json({ error: 'code' });
  const messages = readMessages(req.body);
  if (!messages) return res.status(400).json({ error: 'messages' });

  try {
    const client = new Anthropic({ timeout: 40_000, maxRetries: 1 });
    const r = await client.beta.messages.create({
      model: 'claude-opus-5-6',
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: systemPrompt(req.body.topic, req.body.level),
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
      messages,
    });
    if (r.stop_reason !== 'end_turn') return res.status(502).json({ error: 'no_answer' });
    return res.status(200).json(JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join('')));
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return res.status(429).json({ error: 'busy' });
    console.error('ingles-tutor', e?.status ?? '', e?.message);
    return res.status(502).json({ error: 'upstream' });
  }
}
