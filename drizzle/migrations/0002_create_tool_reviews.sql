CREATE TABLE public.tool_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tool_slug text NOT NULL CHECK (char_length(tool_slug) BETWEEN 1 AND 100),
  user_id uuid NOT NULL,
  display_name text NOT NULL DEFAULT 'User' CHECK (char_length(display_name) BETWEEN 1 AND 60),
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text CHECK (comment IS NULL OR char_length(comment) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (tool_slug, user_id)
);
GRANT SELECT ON public.tool_reviews TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tool_reviews TO authenticated;
GRANT ALL ON public.tool_reviews TO service_role;
ALTER TABLE public.tool_reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read reviews" ON public.tool_reviews FOR SELECT USING (true);
CREATE POLICY "Users add own review" ON public.tool_reviews FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users edit own review" ON public.tool_reviews FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users or admins delete review" ON public.tool_reviews FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));
CREATE INDEX tool_reviews_slug_idx ON public.tool_reviews (tool_slug, created_at DESC);
CREATE TRIGGER tool_reviews_updated_at BEFORE UPDATE ON public.tool_reviews FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();