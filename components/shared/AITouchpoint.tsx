'use client'

import { useState, useRef } from 'react'
import { Send, Loader2, MessageCircle, ChevronDown } from 'lucide-react'

async function callAI(systemPrompt: string, userMessage: string): Promise<string> {
  try {
    const res = await fetch('/api/ai-touchpoint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ systemPrompt, userMessage }),
    })
    if (!res.ok) throw new Error('Request failed')
    const data = await res.json()
    return data.response ?? "Sorry, something went wrong — mind trying that again?"
  } catch {
    return "Sorry, something went wrong — mind trying that again?"
  }
}

// Universal, theme-agnostic touchpoint — used on service pages, the
// Customer Portal, and every future page in this template. Pass in your
// theme's tokens so it matches whichever visual system the page uses
// (Foundation for the public site, Owner Portal's charcoal/orange, etc.)
export interface TouchpointTheme {
  ink: string
  inkSoft: string
  primary: string
  accent: string
  accentSoft: string
  card: string
  border: string
  bodyFont: string
}

interface Props {
  pageContext: string        // e.g. "Customer Portal — Overview tab", "Interior Painting — Hero"
  entityName: string         // e.g. "Rose City Painters", or the service title
  promptQuestion: string
  promptType: 'question' | 'tip'
  previousAnswers?: Record<string, string>
  onAnswer?: (contextId: string, answer: string) => void
  theme: TouchpointTheme
}

export default function AITouchpoint({
  pageContext,
  entityName,
  promptQuestion,
  promptType,
  previousAnswers = {},
  onAnswer,
  theme,
}: Props) {
  const [expanded, setExpanded] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<{ role: 'visitor' | 'ai'; text: string }[]>([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'visitor', text: userMsg }])
    onAnswer?.(pageContext, userMsg)
    setLoading(true)

    const contextSummary = Object.entries(previousAnswers).map(([k, v]) => `${k}: ${v}`).join('\n')
    const systemPrompt = `You are a helpful assistant on ${entityName}'s website/portal. You're currently in the "${pageContext}" section. Be warm, knowledgeable, concise (2-3 sentences max), and naturally helpful. Here's what we know about this visitor so far:\n${contextSummary || 'First interaction — we don\'t know much yet.'}`

    const response = await callAI(systemPrompt, userMsg)
    setMessages(prev => [...prev, { role: 'ai', text: response }])
    setLoading(false)
    setTimeout(() => inputRef.current?.focus(), 100)
  }

  return (
    <div className="mt-4 mb-2">
      <button
        onClick={() => { setExpanded(!expanded); setTimeout(() => inputRef.current?.focus(), 200) }}
        className="flex items-center gap-2 text-xs font-semibold transition-colors"
        style={{ fontFamily: theme.bodyFont, color: theme.accent }}
      >
        <MessageCircle size={14} />
        {promptType === 'question' ? 'Have a question about this?' : 'Quick tip →'}
        <ChevronDown size={12} style={{ transform: expanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      {expanded && (
        <div
          className="mt-3 rounded-xl border p-4 transition-all"
          style={{ backgroundColor: theme.accentSoft, borderColor: theme.accent + '40' }}
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-sm mb-3" style={{ fontFamily: theme.bodyFont, color: theme.ink, lineHeight: 1.6 }}>
            {promptQuestion}
          </p>

          {messages.length > 0 && (
            <div className="space-y-2.5 mb-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className="rounded-lg px-3 py-2.5 text-sm"
                  style={{
                    backgroundColor: msg.role === 'visitor' ? theme.primary : theme.card,
                    color: msg.role === 'visitor' ? '#fff' : theme.ink,
                    fontFamily: theme.bodyFont,
                    marginLeft: msg.role === 'visitor' ? '20%' : '0',
                    marginRight: msg.role === 'ai' ? '20%' : '0',
                    lineHeight: 1.6,
                  }}
                >
                  {msg.text}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-xs" style={{ color: theme.inkSoft }}>
                  <Loader2 size={13} className="animate-spin" /> Thinking...
                </div>
              )}
            </div>
          )}

          {promptType === 'question' && (
            <div className="flex gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
                onClick={(e) => e.stopPropagation()}
                placeholder="Type your answer or ask a question..."
                className="flex-1 px-3 py-2.5 rounded-lg text-sm border focus:outline-none"
                style={{ borderColor: theme.border, fontFamily: theme.bodyFont, color: theme.ink }}
              />
              <button
                onClick={handleSubmit}
                disabled={!input.trim() || loading}
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors disabled:opacity-40"
                style={{ backgroundColor: theme.primary, color: '#fff' }}
              >
                <Send size={15} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
