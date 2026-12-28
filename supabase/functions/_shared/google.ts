// Utilidades compartidas de Google Calendar: cliente de servicio, secretos internos,
// tokens de Google, llamadas a la API y zonas horarias.

import { createClient, SupabaseClient } from "npm:@supabase/supabase-js@2.110.0";

export const GCAL_BASE = "https://www.googleapis.com/calendar/v3";
export const DAY_MS = 24 * 60 * 60 * 1000;

// Cliente con service_role: salta RLS. Solo dentro de Edge Functions, nunca en el frontend.
export function adminClient(): SupabaseClient {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    { auth: { autoRefreshToken: false, persistSession: false } },
  );
}

// Lee un secreto de public.internal_config (solo service_role tiene acceso).
export async function getInternalSecret(db: SupabaseClient, key: string): Promise<string> {
  const { data, error } = await db
    .from("internal_config")
    .select("value")
    .eq("key", key)
    .single();
  if (error || !data) throw new Error(`Falta el secreto internal_config.${key}`);
  return data.value as string;
}

// Protege los endpoints que llama pg_cron: header Authorization: Bearer <gcal_cron_secret>.
export async function requireCronAuth(req: Request, db: SupabaseClient): Promise<Response | null> {
  const secret = await getInternalSecret(db, "gcal_cron_secret");
  return req.headers.get("authorization") === `Bearer ${secret}`
    ? null
    : new Response("unauthorized", { status: 401 });
}

// Cambia el refresh token por un access token de corta duración.
export async function getAccessToken(refreshToken: string): Promise<string> {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: Deno.env.get("GOOGLE_CLIENT_ID")!,
      client_secret: Deno.env.get("GOOGLE_CLIENT_SECRET")!,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) {
    throw new Error(`Refresco de token falló (${res.status}): ${await res.text()}`);
  }
  const json = await res.json();
  return json.access_token as string;
}

// Llamada a la API de Calendar. `path` es relativo a GCAL_BASE e incluye la query string.
export async function gcal<T = unknown>(
  accessToken: string,
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${GCAL_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    throw new Error(`Google Calendar ${res.status} en ${path}: ${await res.text()}`);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export function calPath(calendarId: string): string {
  return `/calendars/${encodeURIComponent(calendarId)}`;
}

export function errMsg(e: unknown): string {
  if (e instanceof Error) return e.message;
  if (e && typeof e === "object" && "message" in e) {
    return String((e as { message: unknown }).message);
  }
  return String(e);
}

// Diferencia (ms) entre la hora local de una zona IANA y UTC, en un instante dado.
function tzOffsetMs(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(new Date(utcMs));

  const p: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") p[part.type] = Number(part.value);
  }
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return asUtc - utcMs;
}

// "YYYY-MM-DD" + "HH:MM" en la zona IANA indicada -> instante UTC.
// Se usa para eventos de día completo, que Google entrega como fecha sin hora.
export function localToUtc(dateStr: string, timeStr: string, timeZone: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  let t = guess - tzOffsetMs(guess, timeZone);
  // Segunda pasada por si el desfase cambia alrededor de ese instante (cambio de horario).
  t = guess - tzOffsetMs(t, timeZone);
  return new Date(t);
}
