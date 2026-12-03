/**
 * SmartHub Optional Serverless API Worker (Cloudflare Workers)
 * Handles AI Gemini generation securely without exposing API keys in frontend JS.
 */

const ALLOWED_ORIGINS = [
  'https://smarthub.rk-solutions.co.in',
  'http://127.0.0.1:4173',
  'http://localhost:4173'
];

function corsHeaders(origin) {
  const allowOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : 'https://smarthub.rk-solutions.co.in';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = corsHeaders(origin);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers });
    }

    const url = new URL(request.url);
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
        status: 405,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    if (url.pathname === '/api/ai') {
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
          status: 400,
          headers: { ...headers, 'Content-Type': 'application/json' }
        });
      }

      const prompt = String((body && body.prompt) || '').trim().slice(0, 6000);
      const role = String((body && body.role) || 'Helpful digital productivity assistant').trim().slice(0, 300);

      if (!prompt) {
        return new Response(JSON.stringify({ error: 'Prompt is required' }), {
          status: 400,
          headers: { ...headers, 'Content-Type': 'application/json' }
        });
      }

      if (!env || !env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({ error: 'Server GEMINI_API_KEY secret not configured' }), {
          status: 503,
          headers: { ...headers, 'Content-Type': 'application/json' }
        });
      }

      const apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(env.GEMINI_API_KEY);
      const aiRes = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: role }] },
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 1024, temperature: 0.6 }
        })
      });

      if (!aiRes.ok) {
        return new Response(JSON.stringify({ error: 'Upstream AI request failed' }), {
          status: 502,
          headers: { ...headers, 'Content-Type': 'application/json' }
        });
      }

      const aiJson = await aiRes.json();
      const output = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return new Response(JSON.stringify({ output }), {
        status: 200,
        headers: { ...headers, 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ error: 'Endpoint not found' }), {
      status: 404,
      headers: { ...headers, 'Content-Type': 'application/json' }
    });
  }
};
