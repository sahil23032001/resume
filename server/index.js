const http = require('http');

const PORT = process.env.PORT || 3000;
const GROQ_API_KEY = process.env.GROQ_API_KEY || '';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 32768) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); }
      catch (e) { reject(e); }
    });
  });
}

async function callGroq(messages, maxTokens = 180, temperature = 0.4) {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      temperature,
      max_tokens: maxTokens,
      messages,
    }),
  });
  if (!res.ok) throw new Error(`Groq HTTP ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || '';
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return sendJson(res, 204, {});

  if (req.method === 'GET' && req.url === '/health') {
    return sendJson(res, 200, { ok: true, groqConfigured: Boolean(GROQ_API_KEY) });
  }

  if (req.method === 'POST' && req.url === '/api/sim-score') {
    if (!GROQ_API_KEY) return sendJson(res, 503, { error: 'GROQ_API_KEY not set' });
    try {
      const { title, p1, p2, decision } = await readBody(req);
      const raw = await callGroq([
        {
          role: 'system',
          content:
            'You are a PM simulator engine. Return ONLY valid JSON: {"growth":int,"trust":int,"vel":int,"arr":int,"log":"1 sentence stakeholder reaction"}. Deltas must be between -25 and +25.',
        },
        {
          role: 'user',
          content: `Conflict: ${title}. ${p1} vs ${p2}. PM Decision: "${decision}".`,
        },
      ]);
      const match = raw.match(/\{[\s\S]*\}/);
      if (!match) return sendJson(res, 502, { error: 'Invalid model JSON' });
      const parsed = JSON.parse(match[0]);
      return sendJson(res, 200, {
        growth: Number(parsed.growth) || 0,
        trust: Number(parsed.trust) || 0,
        vel: Number(parsed.vel) || 0,
        arr: Number(parsed.arr) || 0,
        log: String(parsed.log || 'Decision executed.'),
      });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  if (req.method === 'POST' && req.url === '/api/chat') {
    if (!GROQ_API_KEY) return sendJson(res, 503, { error: 'GROQ_API_KEY not set' });
    try {
      const { query, context } = await readBody(req);
      const reply = await callGroq(
        [
          {
            role: 'system',
            content:
              'You are Sahil Jain’s concise portfolio assistant. Answer ONLY using the retrieved context. Never invent facts. Max 3 sentences.',
          },
          { role: 'user', content: `Context:\n${context}\n\nQuestion: ${query}` },
        ],
        200,
        0.2
      );
      return sendJson(res, 200, { reply });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  return sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`Sahil PM Groq backend listening on port ${PORT}`);
});
