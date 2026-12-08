// Single Supabase client for the site. The publishable key is designed to be public;
// all private data is served only by the dina-api server after checking the login.
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://ebuttkaamdjiyhfuzlku.supabase.co",
  "sb_publishable_QKgEkm4PhiNqoU51Y51Qqw_nQ1qK2SS",
);

export const API_BASE = "https://dina-api-qita.vercel.app/api";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message?: string) { super(message || code); }
}

export async function api<T = any>(path: string, init: RequestInit = {}): Promise<T> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  if (!token) throw new ApiError(401, "auth");
  const r = await fetch(`${API_BASE}/${path}`, {
    ...init,
    headers: { ...(init.headers || {}), Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new ApiError(r.status, body.error || "error", body.message);
  return body as T;
}
