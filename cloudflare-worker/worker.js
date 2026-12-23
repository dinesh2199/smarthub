/**
 * SmartHub Serverless AI Worker (Cloudflare Workers)
 * Safely proxies Gemini 2.5 Flash text, streaming (SSE), and Vision requests
 * without ever exposing GEMINI_API_KEY in frontend JS.
 *
 * Routes:
 *   GET  /api/health     - Deployment health check
 *   POST /api/ai         - Text generation (supports language, tone & stream:true SSE)
 *   POST /api/ai-vision  - Multimodal bill/parchi/document OCR & summary
 */

const ALLOWED_ORIGINS = [
  'https://smarthub.rk-solutions.co.in',
  'https://dinesh2199.github.io',
  'http://127.0.0.1:4173',
  'http://localhost:4173',
  'http://127.0.0.1:3000',
  'http://localhost:3000',
  'http://127.0.0.1:5500',
  'http://localhost:5500',
  'http://127.0.0.1:8000',
  'http://localhost:8000'
];

const MODEL_NAME = 'gemini-2.5-flash';
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQ = 25;
const rateBuckets = new Map();

function corsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : 'https://smarthub.rk-solutions.co.in';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

function checkRateLimit(ip) {
  const now = Date.now();
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (now - v.start > RATE_LIMIT_WINDOW_MS) rateBuckets.delete(k);
    }
  }
  let bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.start > RATE_LIMIT_WINDOW_MS) {
    bucket = { start: now, count: 0 };
    rateBuckets.set(ip, bucket);
  }
  bucket.count += 1;
  return {
    allowed: bucket.count <= RATE_LIMIT_MAX_REQ,
    remaining: Math.max(0, RATE_LIMIT_MAX_REQ - bucket.count)
  };
}

function buildSystemInstruction(role, language, tone) {
  const langMap = {
    hi: 'Respond in clear, natural Hindi (Devanagari script). Keep numbers and technical terms readable.',
    hinglish: 'Respond in natural conversational Hinglish (Hindi written in Roman English letters, friendly Indian style).',
    en: 'Respond in clear, concise English.'
  };
  const toneMap = {
    formal: 'Use a polite, formal, respectful tone suitable for offices, banks, or official letters.',
    professional: 'Use a crisp, professional business tone.',
    friendly: 'Use a warm, friendly, approachable tone.',
    short_whatsapp: 'Format as a short, punchy WhatsApp-ready message with tasteful emojis and line breaks.',
    persuasive: 'Use a compelling, high-converting marketing tone with a clear call to action.'
  };
  const parts = [role || 'You are SmartHub AI, a helpful digital productivity assistant built for Indian users, students, shopkeepers, creators, and farmers.'];
  if (language && langMap[language]) parts.push(langMap[language]);
  if (tone && toneMap[tone]) parts.push(toneMap[tone]);
  return parts.join(' ');
}

function jsonResponse(payload, status, headers) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { ...headers, 'Content-Type': 'application/json' }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/api/health') {
      return jsonResponse({
        ok: true,
        service: 'SmartHub AI Worker',
        model: MODEL_NAME,
        configured: Boolean(env && env.GEMINI_API_KEY)
      }, 200, headers);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method Not Allowed' }, 405, headers);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'anon';
    const rl = checkRateLimit(ip);
    const rlHeaders = { ...headers, 'X-RateLimit-Remaining': String(rl.remaining) };
    if (!rl.allowed) {
      return jsonResponse({ error: 'Rate limit exceeded. Please wait a minute and try again.' }, 429, rlHeaders);
    }

    if (!env || !env.GEMINI_API_KEY) {
      return jsonResponse({ error: 'Server GEMINI_API_KEY secret not configured' }, 503, rlHeaders);
    }

    if (url.pathname === '/api/ai') {
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return jsonResponse({ error: 'Invalid JSON body' }, 400, rlHeaders);
      }

      const prompt = String((body && body.prompt) || '').trim().slice(0, 8000);
      const role = String((body && body.role) || '').trim().slice(0, 500);
      const language = String((body && body.language) || '').trim().toLowerCase();
      const tone = String((body && body.tone) || '').trim().toLowerCase();
      const stream = Boolean(body && body.stream);
      const maxOutputTokens = Math.min(Math.max(Number(body && body.maxTokens) || 1200, 128), 2048);

      if (!prompt) {
        return jsonResponse({ error: 'Prompt is required' }, 400, rlHeaders);
      }

      const systemText = buildSystemInstruction(role, language, tone);
      const payload = {
        systemInstruction: { parts: [{ text: systemText }] },
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens, temperature: 0.65 }
      };

      if (stream) {
        const sseUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:streamGenerateContent?alt=sse&key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
        const aiRes = await fetch(sseUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!aiRes.ok || !aiRes.body) {
          return jsonResponse({ error: 'Upstream AI streaming request failed' }, 502, rlHeaders);
        }

        return new Response(aiRes.body, {
          status: 200,
          headers: {
            ...rlHeaders,
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache'
          }
        });
      }

      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const aiRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!aiRes.ok) {
        return jsonResponse({ error: 'Upstream AI request failed' }, 502, rlHeaders);
      }

      const aiJson = await aiRes.json();
      const output = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return jsonResponse({ output, model: MODEL_NAME }, 200, rlHeaders);
    }

    if (url.pathname === '/api/ai-vision') {
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return jsonResponse({ error: 'Invalid JSON body' }, 400, rlHeaders);
      }

      const imageBase64 = String((body && body.imageBase64) || '').replace(/^data:[^;]+;base64,/, '').trim();
      const mimeType = String((body && body.mimeType) || 'image/jpeg').trim();
      const task = String((body && body.task) || 'bill_extract').trim().toLowerCase();
      const language = String((body && body.language) || 'hinglish').trim().toLowerCase();
      const customPrompt = String((body && body.prompt) || '').trim().slice(0, 1500);

      if (!imageBase64 || imageBase64.length > 7 * 1024 * 1024) {
        return jsonResponse({ error: 'Valid image (under ~5MB) is required' }, 400, rlHeaders);
      }

      const taskPrompts = {
        bill_extract: 'Read this bill/receipt/parchi image carefully. Extract shop/vendor name, date, every line item (name, qty, rate, amount), subtotal, GST/tax, and grand total. Return a clean JSON block ```json {...} ``` with keys vendor, date, items:[{name,qty,rate,amount}], subtotal, gst, total, notes — followed by a short human-readable summary.',
        ocr: 'Extract ALL readable text from this image accurately, preserving line breaks and table structure. Do not add commentary.',
        summary: 'Analyze this document/photo/note and provide: 1) Short Summary, 2) Key Dates/Amounts/Numbers, 3) Action Items / Next Steps.'
      };
      const promptText = customPrompt || taskPrompts[task] || taskPrompts.summary;
      const systemText = buildSystemInstruction(
        'You are SmartHub AI Vision Helper, skilled at reading Indian bills, handwritten parchis, receipts, Aadhaar/form instructions, and documents.',
        language,
        'professional'
      );

      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;
      const aiRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents: [{
            parts: [
              { text: promptText },
              { inline_data: { mime_type: mimeType, data: imageBase64 } }
            ]
          }],
          generationConfig: { maxOutputTokens: 1600, temperature: 0.25 }
        })
      });

      if (!aiRes.ok) {
        return jsonResponse({ error: 'Upstream AI vision request failed' }, 502, rlHeaders);
      }

      const aiJson = await aiRes.json();
      const output = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return jsonResponse({ output, model: MODEL_NAME }, 200, rlHeaders);
    }

    return jsonResponse({ error: 'Endpoint not found' }, 404, rlHeaders);
  }
};
