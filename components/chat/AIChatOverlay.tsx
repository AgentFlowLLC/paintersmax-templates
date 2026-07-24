'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Brush, Bot } from 'lucide-react'
import { PUBLIC_CHAT_PROMPTS, PORTAL_CHAT_PROMPTS, DEFLECT_RESPONSE, type ChatMessage } from '@/lib/mock-data'

const PAINTING_KEYWORDS = [
  'paint', 'painting', 'color', 'coat', 'primer', 'brush', 'wall', 'exterior', 'interior',
  'house', 'home', 'property', 'estimate', 'quote', 'schedule', 'project', 'crew', 'weather',
  'siding', 'brick', 'wood', 'stucco', 'finish', 'longview', 'texas', 'heritage', 'consultation',
  'price', 'cost', 'service', 'book', 'appointment', 'wizard', 'portal', 'walkthrough', 'milestone',
]

function isPaintingRelated(msg: string): boolean {
  const lower = msg.toLowerCase()
  return PAINTING_KEYWORDS.some((kw) => lower.includes(kw))
}

type View = 'storefront' | 'wizard' | 'portal'

type Props = {
  view: View
  onStartWizard?: () => void
}

const AUTO_REPLIES: Record<string, string[]> = {
  public: [
    "I'd love to tell you more about our Rose City consultation process. Click 'Begin Your Rose City Consultation' above to get a custom price bracket in under 3 minutes.",
    "Great question! Our Tyler crews are fully licensed, insured, and have served East Texas since 2006. Want to start your free consultation?",
    "We service Spring Hill, Oak Forest, Lake Cherokee, Judson, and Pine Tree. Our crews are actively working in these areas — start your consultation to check current availability.",
    "Our 10-year Rose City Warranty covers peeling, cracking, and fading — in writing. Let's start your consultation and get your price bracket locked in.",
  ],
  portal: [
    "Your priming phase is currently 68% complete. The lead crew (J. Martinez, 4 techs) is on-site. No action needed from you today.",
    "The Thursday Jun 26 weather hold is accounted for in your schedule. Your finish coat on Sat Jun 28 remains confirmed — we proactively adjusted the buffer days.",
    "East Texas humidity peaked at 88% this week. Our climate engine flagged it 48 hours in advance and rerouted the crew to interior prep. Your exterior timeline is protected.",
    "Your quality audit is scheduled for Mon Jun 30 at 10 AM. You'll receive an SMS reminder the night before with the crew lead's direct contact.",
  ],
}

let publicReplyIdx = 0
let portalReplyIdx = 0

export default function AIChatOverlay({ view, onStartWizard }: Props) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Seed with initial assistant message when view changes
  useEffect(() => {
    const seed = view === 'portal' ? PORTAL_CHAT_PROMPTS : PUBLIC_CHAT_PROMPTS
    setMessages(seed)
    publicReplyIdx = 0
    portalReplyIdx = 0
  }, [view])

  useEffect(() => {
    if (open && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, open])

  const sendMessage = () => {
    const trimmed = input.trim()
    if (!trimmed) return

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      let reply: string
      if (!isPaintingRelated(trimmed)) {
        reply = DEFLECT_RESPONSE
      } else if (view === 'portal') {
        const replies = AUTO_REPLIES.portal
        reply = replies[portalReplyIdx % replies.length]
        portalReplyIdx++
      } else {
        const replies = AUTO_REPLIES.public
        reply = replies[publicReplyIdx % replies.length]
        publicReplyIdx++
      }
      const assistantMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'assistant', content: reply }
      setMessages((prev) => [...prev, assistantMsg])
      setTyping(false)
    }, 1200)
  }

  return (
    <>
      {/* Floating bubble */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* Unread hint */}
        {!open && (
          <div className="bg-white border border-[#e4ddd1] rounded-xl shadow-lg px-4 py-2.5 text-xs text-[#4a4a4a] max-w-[220px] animate-pulse-once" style={{ fontFamily: 'var(--font-inter)' }}>
            <p className="font-semibold text-[#1e3f20] mb-0.5">Rose City Assistant</p>
            <p className="text-[#7a7268]">Ask about your {view === 'portal' ? 'project' : 'consultation'} →</p>
          </div>
        )}

        <button
          onClick={() => setOpen((v) => !v)}
          className="w-14 h-14 rounded-full bg-[#1e3f20] hover:bg-[#2d5c30] shadow-xl flex items-center justify-center transition-all duration-300 ease-in-out hover:scale-110 border-2 border-[#c9a84c] focus:outline-none"
          aria-label="Open Rose City AI assistant"
        >
          {open
            ? <X size={22} color="#faf8f5" />
            : <MessageCircle size={22} color="#faf8f5" />
          }
        </button>
      </div>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-24px)] bg-white rounded-2xl shadow-2xl border border-[#e4ddd1] flex flex-col overflow-hidden"
          style={{ maxHeight: '520px' }}
        >
          {/* Header */}
          <div className="bg-[#1e3f20] px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#faf8f5]/15 flex items-center justify-center flex-shrink-0">
              <Brush size={18} color="#c9a84c" />
            </div>
            <div className="flex-1">
              <p className="text-[#faf8f5] text-sm font-bold" style={{ fontFamily: 'var(--font-inter)' }}>
                Rose City Assistant
              </p>
              <p className="text-[#faf8f5]/60 text-xs" style={{ fontFamily: 'var(--font-inter)' }}>
                {view === 'portal' ? 'Project Intelligence' : 'Consultation Guide'}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#4ade80] pulse-dot" />
              <span className="text-[#faf8f5]/60 text-xs" style={{ fontFamily: 'var(--font-inter)' }}>Online</span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf8f5]" style={{ minHeight: '280px' }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#1e3f20] flex items-center justify-center mt-0.5">
                    <Bot size={13} color="#c9a84c" />
                  </div>
                )}
                <div
                  className="max-w-[75%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed"
                  style={{
                    backgroundColor: msg.role === 'assistant' ? 'white' : '#1e3f20',
                    color: msg.role === 'assistant' ? '#2c2c2c' : '#faf8f5',
                    borderRadius: msg.role === 'assistant' ? '4px 18px 18px 18px' : '18px 4px 18px 18px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex gap-2.5">
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#1e3f20] flex items-center justify-center">
                  <Bot size={13} color="#c9a84c" />
                </div>
                <div className="bg-white rounded-2xl px-4 py-3 flex gap-1 shadow-sm" style={{ borderRadius: '4px 18px 18px 18px' }}>
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-[#7a7268] pulse-dot"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick actions for public view */}
          {view !== 'portal' && onStartWizard && (
            <div className="px-4 py-2 border-t border-[#e4ddd1] bg-white">
              <button
                onClick={() => { onStartWizard(); setOpen(false) }}
                className="w-full text-xs font-semibold text-[#1e3f20] border border-[#1e3f20] rounded-lg py-2 hover:bg-[#1e3f20] hover:text-[#faf8f5] transition-all duration-300"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Start Free Consultation Wizard
              </button>
            </div>
          )}

          {/* Input */}
          <div className="px-3 py-3 border-t border-[#e4ddd1] bg-white flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder={view === 'portal' ? 'Ask about your project...' : 'Ask about painting services...'}
              className="flex-1 px-3 py-2 text-xs rounded-lg border border-[#e4ddd1] focus:border-[#1e3f20] focus:outline-none bg-[#faf8f5] text-[#2c2c2c] transition-all duration-300"
              style={{ fontFamily: 'var(--font-inter)' }}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="w-8 h-8 rounded-lg bg-[#1e3f20] hover:bg-[#2d5c30] flex items-center justify-center transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
              aria-label="Send message"
            >
              <Send size={14} color="#faf8f5" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
