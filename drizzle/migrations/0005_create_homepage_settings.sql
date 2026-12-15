CREATE TABLE public.homepage_settings (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  content jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(content) = 'object'),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid
);
GRANT SELECT ON public.homepage_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.homepage_settings TO authenticated;
GRANT ALL ON public.homepage_settings TO service_role;
ALTER TABLE public.homepage_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read homepage settings" ON public.homepage_settings
  FOR SELECT TO anon, authenticated USING (id = 1);
CREATE POLICY "Admins can insert homepage settings" ON public.homepage_settings
  FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update homepage settings" ON public.homepage_settings
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete homepage settings" ON public.homepage_settings
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
INSERT INTO public.homepage_settings (id, content) VALUES (1, '{}'::jsonb);