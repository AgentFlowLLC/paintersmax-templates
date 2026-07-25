import { createClient } from '@/lib/supabase/server'
import OwnerPortal from '@/components/owner/OwnerPortal'

export type RecentFeedback = {
  id: string
  message: string
  email: string | null
  page_url: string | null
  status: string
  created_at: string
}

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // REAL: business_name is queried live from the `clients` table for the
  // logged-in user. Everything else rendered by OwnerPortal below (jobs,
  // quotes, invoices, leads, crew, calendar, etc.) is still mock data from
  // lib/owner-mock-data.ts.
  let businessName = 'Owner Portal'
  if (user) {
    let { data: client } = await supabase
      .from('clients')
      .select('business_name')
      .eq('user_id', user.id)
      .single()

    // First authenticated visit after email confirmation: the clients row
    // wasn't created at signup time (no session existed yet to satisfy
    // RLS), so create it now from the business_name stashed in
    // user_metadata during signUp().
    if (!client) {
      const fallbackName = (user.user_metadata?.business_name as string | undefined) ?? 'My Business'
      const { data: created } = await supabase
        .from('clients')
        .insert({ user_id: user.id, business_name: fallbackName, vertical: 'paintersmax' })
        .select('business_name')
        .single()
      client = created
    }

    if (client?.business_name) {
      businessName = client.business_name
    }
  }

  // REAL (once 0002_site_feedback.sql has been applied): 5 most recent
  // site_feedback rows, newest first. RLS (client_scoped_site_feedback)
  // already scopes this to the owner's own client_id, so no explicit
  // filter is needed here. Falls back to an empty list if the migration
  // hasn't been applied yet (site_feedback doesn't exist) or the query
  // otherwise fails.
  let recentFeedback: RecentFeedback[] = []
  if (user) {
    const { data: feedback } = await supabase
      .from('site_feedback')
      .select('id, message, email, page_url, status, created_at')
      .order('created_at', { ascending: false })
      .limit(5)
    if (feedback) {
      recentFeedback = feedback
    }
  }

  return <OwnerPortal businessName={businessName} recentFeedback={recentFeedback} />
}
