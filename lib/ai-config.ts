// ─────────────────────────────────────────────────────────────────────────────
// AI MODEL CONFIG — global settings for every AI call in the app.
// Change a model string here and every feature that uses that tier switches.
// Claude Code migration: move NEXT_PUBLIC_ keys to server-side env vars
// and route all calls through app/api/ routes instead of direct browser calls.
// ─────────────────────────────────────────────────────────────────────────────

export const AI_CONFIG = {
  // Visitor-facing interactive responses (touchpoints, chat, quick Q&A).
  // Client picks whichever provider they have a key for — the touchpoint
  // UI is identical regardless of which one is active.
  runtime: {
    provider: (process.env.NEXT_PUBLIC_AI_PROVIDER as 'anthropic' | 'openai' | 'gemini') || 'anthropic',
    models: {
      anthropic: 'claude-haiku-4-5-20251001',
      openai: 'gpt-4o-mini',
      gemini: 'gemini-2.0-flash',
    },
    maxTokens: 300,
    // DEMO ONLY — every key below reads from NEXT_PUBLIC_ so it works in
    // this browser-side demo. Claude Code will move all three server-side
    // behind a single /api/chat route; the component interface won't change.
    apiKeys: {
      anthropic: process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY ?? '',
      openai: process.env.NEXT_PUBLIC_OPENAI_API_KEY ?? '',
      gemini: process.env.NEXT_PUBLIC_GEMINI_API_KEY ?? '',
    },
  },

  // Content generation at setup (service descriptions, city pages, weekly tips)
  // Gemini Flash: $0.10/M input — 8x cheaper than Haiku for bulk text
  content: {
    provider: 'gemini' as const,
    model: 'gemini-2.0-flash',
  },

  // Heavy-lift AI (owner reports, draft estimates, project summaries)
  // Sonnet: good reasoning at moderate cost, never used per-visitor
  summary: {
    provider: 'anthropic' as const,
    model: 'claude-sonnet-4-6',
  },

  // Image generation
  image: {
    recolor: 'fal-ai/nano-banana-2/edit',       // ~$0.08/image — before/after home recolor
    placeholder: 'fal-ai/flux/schnell',          // ~$0.003/image — gallery placeholders
    logo: 'fal-ai/flux/dev',                     // ~$0.025/image — brand logo generation (Phase 2)
  },

  // Credit system (monthly allowance + buy extra)
  credits: {
    starter: { monthlyAllowance: 50, pricePerExtra: 0.10 },   // 50 AI interactions/mo included
    pro:     { monthlyAllowance: 200, pricePerExtra: 0.08 },   // 200/mo, cheaper extras
    max:     { monthlyAllowance: -1, pricePerExtra: 0 },       // unlimited (fair-use policy applies)
  },
}

// ── Per-provider request builders ──────────────────────────────────────
// Each provider has a different request shape and response shape. This is
// the only place that needs to change if a provider's API changes.

async function callAnthropic(systemPrompt: string, messages: { role: 'user' | 'assistant'; content: string }[], key: string): Promise<string | null> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: AI_CONFIG.runtime.models.anthropic, max_tokens: AI_CONFIG.runtime.maxTokens, system: systemPrompt, messages }),
  })
  if (!res.ok) return null
  const data = await res.json()
  return data.content?.[0]?.text ?? null
}

async function callOpenAI(systemPrompt: string, messages: { role: 'user' | 'assistant'; content: string }[], key: string): Promise<string | null> {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
    body: JSON.stringify({
      model: AI_CONFIG.runtime.models.openai,
      max_tokens: AI_CONFIG.runtime.maxTokens,
      messages: [{ role: 'system', content: systemPrompt }, ...messages],
    }),
  })
  if (!res.ok) return null
  const data = await res.json()
  return data.choices?.[0]?.message?.content ?? null
}

async function callGemini(systemPrompt: string, messages: { role: 'user' | 'assistant'; content: string }[], key: string): Promise<string | null> {
  // Gemini's chat format uses 'model' instead of 'assistant', and takes
  // systemInstruction as a separate top-level field rather than a message.
  const contents = messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }))
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${AI_CONFIG.runtime.models.gemini}:generateContent?key=${key}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ systemInstruction: { parts: [{ text: systemPrompt }] }, contents, generationConfig: { maxOutputTokens: AI_CONFIG.runtime.maxTokens } }),
  })
  if (!res.ok) return null
  const data = await res.json()
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? null
}

// Universal entry point — every touchpoint across every page calls this
// one function. It dispatches to whichever provider is configured, so a
// client can switch Anthropic/OpenAI/Gemini by changing one env var,
// with zero component changes.
export async function callAI(
  systemPrompt: string,
  userMessage: string,
  context?: string,
): Promise<string> {
  const { provider, apiKeys } = AI_CONFIG.runtime
  const key = apiKeys[provider]
  if (!key) {
    return getFallbackResponse(userMessage)
  }

  try {
    const messages: { role: 'user' | 'assistant'; content: string }[] = []
    if (context) {
      messages.push({ role: 'user', content: context })
      messages.push({ role: 'assistant', content: 'Understood, I have that context.' })
    }
    messages.push({ role: 'user', content: userMessage })

    let result: string | null = null
    if (provider === 'anthropic') result = await callAnthropic(systemPrompt, messages, key)
    else if (provider === 'openai') result = await callOpenAI(systemPrompt, messages, key)
    else if (provider === 'gemini') result = await callGemini(systemPrompt, messages, key)

    return result ?? getFallbackResponse(userMessage)
  } catch (err) {
    console.error(`AI call error (${provider}):`, err)
    return getFallbackResponse(userMessage)
  }
}

// Graceful fallback when no API key is configured — the app still works,
// just with static responses instead of live AI. This is also what
// Starter-tier clients get by default (static JSON, $0/click).
function getFallbackResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('room') || lower.includes('interior'))
    return "Great question — for interior work, the biggest factor is usually prep quality, not paint brand. We can walk through the specifics during a free estimate walkthrough."
  if (lower.includes('cost') || lower.includes('price') || lower.includes('budget'))
    return "Pricing depends on square footage, surface condition, and paint quality. The estimate wizard above gives a rough range — a walkthrough gives you the real number."
  if (lower.includes('color') || lower.includes('paint'))
    return "Color selection is one of the most fun parts. Our Color Studio above lets you preview options, or sign in to try colors on your own uploaded photo."
  if (lower.includes('time') || lower.includes('long') || lower.includes('schedule'))
    return "Most residential projects run 1-5 days depending on scope. We'll give you a specific timeline during the estimate walkthrough."
  return "That's a great point — it helps us understand your project better. Want to continue exploring the page, or ready to get a free estimate?"
}
