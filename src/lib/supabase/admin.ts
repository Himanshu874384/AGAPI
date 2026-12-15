import "server-only";
import { createClient } from "@supabase/supabase-js";

/**
 * Server-only privileged Supabase client using the Service Role Key.
 * Never import this in client components. Always perform explicit RBAC checks before calling.
 */
export function createSupabaseAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error("Missing Supabase server configuration.");
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
