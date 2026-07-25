import { createClient as createSupabaseClient } from '@supabase/supabase-js'

// Service-role client for trusted server-only writes that must bypass RLS
// (e.g. anonymous visitor/feedback inserts). Never import this into
// client components or anything that ships to the browser.
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  )
}
