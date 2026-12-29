import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Previews read the same published content as the live site, so they look the same.
 * They must never change it: with this set, no sign-in is possible and the admin is closed.
 */
export const cmsReadOnly = import.meta.env.VITE_CMS_READ_ONLY === "true";

export const cmsConfigured = Boolean(url && anonKey);

export const supabase: SupabaseClient | null = cmsConfigured
  ? createClient(url, anonKey, {
      auth: { persistSession: !cmsReadOnly, autoRefreshToken: !cmsReadOnly, detectSessionInUrl: !cmsReadOnly },
    })
  : null;

let reported = false;

export function reportCmsFallback(reason: string) {
  if (reported) return;
  reported = true;
  console.warn(`[cms] ${reason} The public site is using its local content fallback.`);
}
