// Recibe los avisos push de Google Calendar y dispara la sincronización del vínculo correspondiente.
// Google llama sin JWT: la autenticidad se verifica con X-Goog-Channel-Token (gcal_webhook_token).

import { adminClient, errMsg, getInternalSecret } from "../_shared/google.ts";
import { syncLink } from "../_shared/sync.ts";

Deno.serve(async (req) => {
  const db = adminClient();

  const expectedToken = await getInternalSecret(db, "gcal_webhook_token");
  if (req.headers.get("x-goog-channel-token") !== expectedToken) {
    return new Response("forbidden", { status: 403 });
  }

  const channelId = req.headers.get("x-goog-channel-id");
  const resourceState = req.headers.get("x-goog-resource-state");

  // "sync" es el mensaje inicial al crear el canal: no hay cambios que procesar.
  if (!channelId || resourceState === "sync") return new Response("ok");

  const { data: link, error } = await db
    .from("google_calendar_links")
    .select("id")
    .eq("channel_id", channelId)
    .maybeSingle();
  if (error) {
    console.error("Error buscando vínculo por canal:", error.message);
    return new Response("ok");
  }
  // Canal viejo (ya renovado o vínculo borrado): 200 para que Google no reintente.
  if (!link) return new Response("ok");

  const work = syncLink(link.id).catch((e) => {
    console.error(`Sync push falló para ${link.id}: ${errMsg(e)}`);
  });

  // Respondemos enseguida y dejamos la sincronización corriendo en segundo plano.
  const edgeRuntime = (globalThis as { EdgeRuntime?: { waitUntil?: (p: Promise<unknown>) => void } })
    .EdgeRuntime;
  if (edgeRuntime?.waitUntil) {
    edgeRuntime.waitUntil(work);
  } else {
    await work;
  }

  return new Response("ok");
});
