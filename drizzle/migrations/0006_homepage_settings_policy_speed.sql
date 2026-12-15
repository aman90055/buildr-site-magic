DROP POLICY "Admins can insert homepage settings" ON public.homepage_settings;
DROP POLICY "Admins can update homepage settings" ON public.homepage_settings;
DROP POLICY "Admins can delete homepage settings" ON public.homepage_settings;
CREATE POLICY "Admins can insert homepage settings" ON public.homepage_settings
  FOR INSERT TO authenticated WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can update homepage settings" ON public.homepage_settings
  FOR UPDATE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin'))) WITH CHECK ((select public.has_role((select auth.uid()), 'admin')));
CREATE POLICY "Admins can delete homepage settings" ON public.homepage_settings
  FOR DELETE TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));