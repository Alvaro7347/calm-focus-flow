// Crea o renueva los canales push de Google Calendar antes de que venzan.
// Lo llama pg_cron una vez al día. Si un canal vence sin renovarse, Google deja de avisar en silencio;
// por eso la sincronización de respaldo (google-calendar-sync) sigue corriendo aunque esto falle.

import {
  adminClient,
  calPath,
  DAY_MS,
  errMsg,
  gcal,
  getAccessToken,
  getInternalSecret,
  requireCronAuth,
} from "../_shared/google.ts";

const RENEW_WHEN_LESS_THAN_MS = 2 * DAY_MS;
const CHANNEL_TTL_MS = 7 * DAY_MS;

Deno.serve(async (req) => {
  const db = adminClient();

  const denied = await requireCronAuth(req, db);
  if (denied) return denied;

  const { data: links, error } = await db
    .from("google_calendar_links")
    .select("id, user_id, google_calendar_id, channel_id, channel_resource_id, channel_expires_at")
    .eq("sync_enabled", true);
  if (error) return new Response(error.message, { status: 500 });

  const webhookToken = await getInternalSecret(db, "gcal_webhook_token");
  const webhookUrl = `${Deno.env.get("SUPABASE_URL")}/functions/v1/google-calendar-webhook`;
  const threshold = Date.now() + RENEW_WHEN_LESS_THAN_MS;
  const renewed: string[] = [];
  const failed: Array<{ id: string; error: string }> = [];

  for (const link of links ?? []) {
    const expiresAt = link.channel_expires_at ? new Date(link.channel_expires_at).getTime() : 0;
    if (expiresAt > threshold) continue;

    try {
      const { data: account, error: accErr } = await db
        .from("google_calendar_accounts")
        .select("refresh_token")
        .eq("user_id", link.user_id)
        .single();
      if (accErr || !account) throw new Error("No hay cuenta de Google conectada");

      const token = await getAccessToken(account.refresh_token);

      // Apagamos el canal anterior. Si ya no existe, no es un error.
      if (link.channel_id && link.channel_resource_id) {
        await gcal(token, "/channels/stop", {
          method: "POST",
          body: JSON.stringify({ id: link.channel_id, resourceId: link.channel_resource_id }),
        }).catch(() => undefined);
      }

      const newChannelId = crypto.randomUUID();
      const watch = await gcal<{ resourceId: string; expiration: string }>(
        token,
        `${calPath(link.google_calendar_id)}/events/watch`,
        {
          method: "POST",
          body: JSON.stringify({
            id: newChannelId,
            type: "web_hook",
            address: webhookUrl,
            token: webhookToken,
            expiration: Date.now() + CHANNEL_TTL_MS,
          }),
        },
      );

      const { error: updErr } = await db
        .from("google_calendar_links")
        .update({
          channel_id: newChannelId,
          channel_resource_id: watch.resourceId,
          channel_expires_at: new Date(Number(watch.expiration)).toISOString(),
          last_error: null,
        })
        .eq("id", link.id);
      if (updErr) throw updErr;

      renewed.push(link.id);
    } catch (e) {
      const message = errMsg(e).slice(0, 1000);
      failed.push({ id: link.id, error: message });
      await db.from("google_calendar_links").update({ last_error: message }).eq("id", link.id);
    }
  }

  return Response.json({ renewed, failed });
});
