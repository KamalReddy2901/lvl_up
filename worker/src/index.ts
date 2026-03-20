interface Env {
  GROQ_API_KEYS: string
  CORS_ORIGINS?: string
}

interface AnalyzeRequest {
  targetRole: string
  currentSkills: string[]
  experienceYears: number
  goalMonths: number
  context?: string
}

function corsHeaders(origin: string): HeadersInit {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  }
}

function resolveOrigin(request: Request, env: Env): string {
  const requestOrigin = request.headers.get('Origin') || '*'
  const allowed = (env.CORS_ORIGINS || '').split(',').map((item) => item.trim()).filter(Boolean)

  if (allowed.length === 0) return requestOrigin
  return allowed.includes(requestOrigin) ? requestOrigin : allowed[0]
}

function pickKey(keys: string): string | null {
  const list = keys.split(',').map((item) => item.trim()).filter(Boolean)
  if (list.length === 0) return null
  return list[Math.floor(Math.random() * list.length)]
}

async function callGroq(payload: AnalyzeRequest, env: Env): Promise<Response> {
  const key = pickKey(env.GROQ_API_KEYS)
  if (!key) {
    return new Response(JSON.stringify({ error: 'Missing GROQ_API_KEYS secret.' }), { status: 500 })
  }

  const prompt = `You are an AI Skill Gap Analyzer. Return strict JSON only with this shape:
{
  "targetRole": string,
  "fitScore": number,
  "summary": string,
  "strengths": string[],
  "missingCritical": [{"skill": string, "whyItMatters": string, "effort": "Low"|"Medium"|"High"}],
  "missingImportant": [{"skill": string, "whyItMatters": string, "effort": "Low"|"Medium"|"High"}],
  "roadmap": [{"window": string, "focus": string, "outcomes": string[]}],
  "resources": string[]
}

Use this user data:\n${JSON.stringify(payload)}`

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature: 0.35,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You output valid JSON only.' },
        { role: 'user', content: prompt },
      ],
    }),
  })

  if (!response.ok) {
    return new Response(JSON.stringify({ error: 'Groq request failed.' }), { status: 502 })
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }

  const content = data.choices?.[0]?.message?.content
  if (!content) {
    return new Response(JSON.stringify({ error: 'Empty model output.' }), { status: 502 })
  }

  return new Response(content, {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = resolveOrigin(request, env)

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) })
    }

    const url = new URL(request.url)

    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true, service: 'lvl-up-ai' }), {
        status: 200,
        headers: {
          ...corsHeaders(origin),
          'Content-Type': 'application/json',
        },
      })
    }

    if (url.pathname === '/api/analyze' && request.method === 'POST') {
      const body = (await request.json()) as AnalyzeRequest
      const response = await callGroq(body, env)

      return new Response(response.body, {
        status: response.status,
        headers: {
          ...corsHeaders(origin),
          'Content-Type': 'application/json',
        },
      })
    }

    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: {
        ...corsHeaders(origin),
        'Content-Type': 'application/json',
      },
    })
  },
}
