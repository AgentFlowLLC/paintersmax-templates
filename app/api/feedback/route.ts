import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { SINGLE_TENANT_CLIENT_ID } from '@/lib/single-tenant'

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim() : null
  const pageUrl = typeof body?.pageUrl === 'string' ? body.pageUrl : null

  if (!message) {
    return NextResponse.json({ error: 'Message is required.' }, { status: 400 })
  }

  // If the request has an active Supabase session that maps to a customers
  // row, auto-attach that customer_id server-side. Anonymous submissions
  // (no session, or a session with no customers row yet) leave it null.
  let customerId: string | null = null
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    const { data: customer } = await supabase
      .from('customers')
      .select('id')
      .eq('user_id', user.id)
      .single()
    customerId = customer?.id ?? null
  }

  const admin = createAdminClient()
  const { error } = await admin.from('site_feedback').insert({
    client_id: SINGLE_TENANT_CLIENT_ID,
    customer_id: customerId,
    page_url: pageUrl,
    message,
    email: email || null,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
