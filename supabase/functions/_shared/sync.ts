// Sincronización Google -> CalmApp para un vínculo (un calendario de Google -> un subproyecto).
//
// Cada corrida lee la ventana [hoy - 30 días, hoy + 180 días] con singleEvents=true (Google expande
// las recurrencias y sus excepciones) y showDeleted=true (para detectar cancelaciones).
// No usa syncToken: en uso personal la ventana es chica y así evitamos manejar tokens invalidados.

import { adminClient, calPath, DAY_MS, errMsg, gcal, getAccessToken, localToUtc } from "./google.ts";

type GEvent = {
  id: string;
  status?: string;
  summary?: string;
  description?: string;
  etag?: string;
  start?: { dateTime?: string; date?: string; timeZone?: string };
  end?: { dateTime?: string; date?: string; timeZone?: string };
};

type EventsPage = { items?: GEvent[]; nextPageToken?: string };

export type SyncResult = { upserted: number; archived: number; failed: number };

const MIN_EVENT_MS = 60 * 60 * 1000; // el CHECK de tasks exige ends_at > starts_at

async function listWindowEvents(
  token: string,
  calendarId: string,
  timeMin: string,
  timeMax: string,
): Promise<GEvent[]> {
  const out: GEvent[] = [];
  let pageToken: string | undefined;
  do {
    const params = new URLSearchParams({
      singleEvents: "true",
      showDeleted: "true",
      orderBy: "startTime",
      timeMin,
      timeMax,
      maxResults: "250",
    });
    if (pageToken) params.set("pageToken", pageToken);
    const page = await gcal<EventsPage>(token, `${calPath(calendarId)}/events?${params}`);
    out.push(...(page.items ?? []));
    pageToken = page.nextPageToken;
  } while (pageToken);
  return out;
}

// Traduce un evento de Google a columnas de public.tasks.
function toTaskFields(ev: GEvent, calendarTz: string, areaId: string) {
  if (!ev.start) throw new Error(`Evento ${ev.id} sin inicio`);

  const allDay = !!ev.start.date && !ev.start.dateTime;
  let startsAt: Date;
  let endsAt: Date;
  let timezone: string;

  if (allDay) {
    // En día completo la fecha es local a la zona del calendario. El fin de Google es exclusivo.
    timezone = calendarTz;
    startsAt = localToUtc(ev.start.date!, "00:00", timezone);
    endsAt = localToUtc(ev.end?.date ?? ev.start.date!, "00:00", timezone);
  } else {
    // Con hora, el offset viene en dateTime. Guardamos la zona de origen para mostrarla bien.
    timezone = ev.start.timeZone ?? calendarTz;
    startsAt = new Date(ev.start.dateTime!);
    endsAt = new Date(ev.end?.dateTime ?? ev.start.dateTime!);
  }

  // Un evento sin duración (o con fin antes del inicio) rompe el CHECK de tasks: damos 1 hora.
  if (endsAt.getTime() <= startsAt.getTime()) {
    endsAt = new Date(startsAt.getTime() + MIN_EVENT_MS);
  }

  const minutes = Math.round((endsAt.getTime() - startsAt.getTime()) / 60000);

  return {
    // tasks.area_id es NOT NULL y el trigger solo valida que coincida con el subproyecto.
    area_id: areaId,
    title: (ev.summary?.trim() || "(sin título)").slice(0, 500),
    description: ev.description ?? null,
    activity_type: "event" as const,
    starts_at: startsAt.toISOString(),
    ends_at: endsAt.toISOString(),
    timezone,
    is_all_day: allDay,
    estimated_duration_min: allDay ? null : minutes,
  };
}

export async function syncLink(linkId: string): Promise<SyncResult> {
  const db = adminClient();

  const { data: link, error: linkErr } = await db
    .from("google_calendar_links")
    .select("*")
    .eq("id", linkId)
    .single();
  if (linkErr || !link) throw new Error(`Vínculo no encontrado: ${linkId}`);
  if (!link.sync_enabled) return { upserted: 0, archived: 0 };

  const calId: string = link.google_calendar_id;
  const userId: string = link.user_id;
  const runStart = new Date();
  const runIso = runStart.toISOString();
  const timeMin = new Date(runStart.getTime() - 30 * DAY_MS).toISOString();
  const timeMax = new Date(runStart.getTime() + 180 * DAY_MS).toISOString();
  const result: SyncResult = { upserted: 0, archived: 0, failed: 0 };
  const failures: string[] = [];

  try {
    const { data: account, error: accErr } = await db
      .from("google_calendar_accounts")
      .select("refresh_token")
      .eq("user_id", userId)
      .single();
    if (accErr || !account) throw new Error("No hay cuenta de Google conectada para este usuario");

    const token = await getAccessToken(account.refresh_token);
    const calendar = await gcal<{ timeZone?: string }>(token, calPath(calId));
    const calendarTz = calendar.timeZone ?? "UTC";

    // Área del subproyecto: la tarea debe llevar el mismo area_id (NOT NULL en tasks).
    const { data: sub, error: subErr } = await db
      .from("subprojects")
      .select("projects!inner(area_id)")
      .eq("id", link.subproject_id)
      .single();
    if (subErr || !sub) throw new Error("No se encontró el subproyecto del vínculo");
    const areaId = (sub.projects as unknown as { area_id: string }).area_id;

    const events = await listWindowEvents(token, calId, timeMin, timeMax);

    for (const ev of events) {
      try {
      const { data: existing, error: mapErr } = await db
        .from("google_event_map")
        .select("id, task_id, google_etag")
        .eq("user_id", userId)
        .eq("google_calendar_id", calId)
        .eq("google_event_id", ev.id)
        .maybeSingle();
      if (mapErr) throw mapErr;

      // Cancelado en Google: se archiva. Nunca borrado físico (ver ARCHITECTURE.md).
      if (ev.status === "cancelled") {
        if (existing) {
          const { error } = await db
            .from("tasks")
            .update({ archived_at: runIso })
            .eq("id", existing.task_id);
          if (error) throw error;
          await db.from("google_event_map").update({ last_seen_at: runIso }).eq("id", existing.id);
          result.archived++;
        }
        continue;
      }

      // Sin cambios desde la última corrida: solo marcamos que lo vimos.
      if (existing && existing.google_etag === ev.etag) {
        await db.from("google_event_map").update({ last_seen_at: runIso }).eq("id", existing.id);
        continue;
      }

      const fields = toTaskFields(ev, calendarTz, areaId);

      if (existing) {
        const { error } = await db
          .from("tasks")
          .update({ ...fields, subproject_id: link.subproject_id, archived_at: null })
          .eq("id", existing.task_id);
        if (error) throw error;
        await db
          .from("google_event_map")
          .update({ google_etag: ev.etag ?? null, last_seen_at: runIso })
          .eq("id", existing.id);
      } else {
        const { data: task, error } = await db
          .from("tasks")
          .insert({
            ...fields,
            user_id: userId,
            subproject_id: link.subproject_id,
            source: "api",
            status: "pending",
            priority: "medium",
          })
          .select("id")
          .single();
        if (error || !task) throw error ?? new Error("No se pudo crear la tarea");

        const { error: mapInsErr } = await db.from("google_event_map").insert({
          user_id: userId,
          google_calendar_id: calId,
          google_event_id: ev.id,
          task_id: task.id,
          google_etag: ev.etag ?? null,
          last_seen_at: runIso,
        });
        if (mapInsErr) throw mapInsErr;
      }
      result.upserted++;
      } catch (e) {
        // Un evento que falla (por ejemplo, solapado con otro, CA001) no detiene el resto del calendario.
        result.failed++;
        failures.push(`${ev.summary ?? ev.id}: ${errMsg(e)}`);
      }
    }

    // Respaldo: eventos del vínculo que ya no aparecen en la ventana y cuyo inicio sí cae dentro de ella.
    // Solo corre si no hubo fallos: un evento que falló podría quedar sin last_seen y archivarse por error.
    if (failures.length === 0) {
    const { data: stale, error: staleErr } = await db
      .from("google_event_map")
      .select("id, task_id, tasks!inner(starts_at, archived_at)")
      .eq("user_id", userId)
      .eq("google_calendar_id", calId)
      .lt("last_seen_at", runIso)
      .gte("tasks.starts_at", timeMin)
      .lte("tasks.starts_at", timeMax)
      .is("tasks.archived_at", null);
    if (staleErr) throw staleErr;

    for (const row of stale ?? []) {
      const { error } = await db.from("tasks").update({ archived_at: runIso }).eq("id", row.task_id);
      if (error) throw error;
      result.archived++;
    }
    }

    await db
      .from("google_calendar_links")
      .update({
        last_synced_at: runIso,
        last_error: failures.length
          ? `${failures.length} evento(s) no importados: ${failures.slice(0, 5).join(" | ")}`.slice(0, 1000)
          : null,
      })
      .eq("id", linkId);

    return result;
  } catch (e) {
    await db
      .from("google_calendar_links")
      .update({ last_error: errMsg(e).slice(0, 1000) })
      .eq("id", linkId);
    throw e;
  }
}
