// Sincroniza todos los vínculos activos. Lo llama pg_cron cada 15 minutos (respaldo de los avisos push).
// Autenticación: Authorization: Bearer <gcal_cron_secret> (guardado en internal_config).

import { adminClient, requireCronAuth } from "../_shared/google.ts";
import { syncLink } from "../_shared/sync.ts";

Deno.serve(async (req) => {
  const db = adminClient();

  const denied = await requireCronAuth(req, db);
  if (denied) return denied;

  const { data: links, error } = await db
    .from("google_calendar_links")
    .select("id")
    .eq("sync_enabled", true);
  if (error) return new Response(error.message, { status: 500 });

  const results: Array<Record<string, unknown>> = [];
  for (const link of links ?? []) {
    try {
      const r = await syncLink(link.id);
      results.push({ id: link.id, ...r });
    } catch (e) {
      results.push({ id: link.id, error: e instanceof Error ? e.message : String(e) });
    }
  }

  return Response.json({ results });
});
