// This app is currently single-tenant — every visitor/customer/feedback
// row belongs to the one real `clients` row created by the owner signup
// flow (see app/signup and the lazy-create logic in app/dashboard/page.tsx).
// Multi-tenant lookup (matching client_id by domain/subdomain) is future
// work; until then, this constant is the single source of truth so it
// doesn't drift between the handful of places that need it.
export const SINGLE_TENANT_CLIENT_ID = '5abfe03b-e853-4404-b0c6-a65bbc594c9a'
