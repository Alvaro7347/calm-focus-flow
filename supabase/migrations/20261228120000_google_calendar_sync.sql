-- Sincronización Google Calendar -> CalmApp (fase 1)
-- Los eventos viven en public.tasks con activity_type = 'event'.

-- 1) Campos nuevos en tasks: zona horaria de origen y día completo
ALTER TABLE public.tasks
  ADD COLUMN IF NOT EXISTS timezone TEXT,
  ADD COLUMN IF NOT EXISTS is_all_day BOOLEAN NOT NULL DEFAULT false;

-- 2) Cuenta de Google (refresh token). Solo service_role la lee (igual que internal_config).
CREATE TABLE IF NOT EXISTS public.google_calendar_accounts (
  user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  google_email TEXT,
  refresh_token TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.google_calendar_accounts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.google_calendar_accounts FROM anon, authenticated;
GRANT ALL ON public.google_calendar_accounts TO service_role;

CREATE TRIGGER google_calendar_accounts_set_updated_at
  BEFORE UPDATE ON public.google_calendar_accounts
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3) Vínculo calendario de Google -> subproyecto de Calma
CREATE TABLE IF NOT EXISTS public.google_calendar_links (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES public.profiles(id) ON DELETE CASCADE,
  google_calendar_id TEXT NOT NULL,
  subproject_id UUID NOT NULL REFERENCES public.subprojects(id) ON DELETE RESTRICT,
  sync_enabled BOOLEAN NOT NULL DEFAULT true,
  channel_id TEXT,
  channel_resource_id TEXT,
  channel_expires_at TIMESTAMPTZ,
  last_synced_at TIMESTAMPTZ,
  last_error TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT google_calendar_links_user_calendar_unique UNIQUE (user_id, google_calendar_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS google_calendar_links_channel_id_key
  ON public.google_calendar_links (channel_id)
  WHERE channel_id IS NOT NULL;

ALTER TABLE public.google_calendar_links ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.google_calendar_links TO authenticated;
GRANT ALL ON public.google_calendar_links TO service_role;

CREATE POLICY "Own rows" ON public.google_calendar_links
  FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE TRIGGER google_calendar_links_set_updated_at
  BEFORE UPDATE ON public.google_calendar_links
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 4) Mapa evento de Google (instancia) -> tarea de Calma
CREATE TABLE IF NOT EXISTS public.google_event_map (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  google_calendar_id TEXT NOT NULL,
  google_event_id TEXT NOT NULL,
  task_id UUID NOT NULL UNIQUE REFERENCES public.tasks(id) ON DELETE CASCADE,
  google_etag TEXT,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT google_event_map_source_unique UNIQUE (user_id, google_calendar_id, google_event_id)
);

CREATE INDEX IF NOT EXISTS google_event_map_last_seen_idx
  ON public.google_event_map (user_id, google_calendar_id, last_seen_at);

ALTER TABLE public.google_event_map ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.google_event_map TO authenticated;
GRANT ALL ON public.google_event_map TO service_role;

CREATE POLICY "Own rows" ON public.google_event_map
  FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- 5) Secretos internos generados por la base (no quedan escritos en git).
--    ON CONFLICT DO NOTHING: volver a correr la migración no rota los valores.
INSERT INTO public.internal_config (key, value)
VALUES
  ('gcal_cron_secret', gen_random_uuid()::text || gen_random_uuid()::text),
  ('gcal_webhook_token', gen_random_uuid()::text || gen_random_uuid()::text)
ON CONFLICT (key) DO NOTHING;
