import { NextResponse, type NextRequest } from 'next/server'
import { callAI } from '@/lib/ai-config'

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const systemPrompt = typeof body?.systemPrompt === 'string' ? body.systemPrompt : ''
  const userMessage = typeof body?.userMessage === 'string' ? body.userMessage.trim() : ''

  if (!userMessage) {
    return NextResponse.json({ error: 'userMessage is required.' }, { status: 400 })
  }

  const response = await callAI(systemPrompt, userMessage)
  return NextResponse.json({ response })
}
