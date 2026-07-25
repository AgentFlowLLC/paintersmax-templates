import { createClient } from '@/lib/supabase/server'
import CustomerPortal from '@/components/portal/CustomerPortal'
import { SINGLE_TENANT_CLIENT_ID } from '@/lib/single-tenant'

export default async function PortalPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // First authenticated visit: no customers row exists yet for this user
  // (signup only stashes name in user_metadata, same deferred-insert
  // pattern as the owner /dashboard flow), so create it now.
  if (user) {
    const { data: customer } = await supabase
      .from('customers')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (!customer) {
      const fallbackName = (user.user_metadata?.name as string | undefined) ?? null
      await supabase.from('customers').insert({
        client_id: SINGLE_TENANT_CLIENT_ID,
        user_id: user.id,
        name: fallbackName,
        email: user.email ?? null,
        stage: 'prospect',
      })
    }
  }

  return <CustomerPortal />
}
