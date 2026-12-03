DROP POLICY IF EXISTS "Anyone can read reviews" ON public.tool_reviews;
CREATE POLICY "Anyone can read reviews"
  ON public.tool_reviews
  FOR SELECT
  TO anon, authenticated
  USING (
    rating BETWEEN 1 AND 5
    AND char_length(tool_slug) > 0
  );

DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON public.newsletter_subscribers;
CREATE POLICY "Anyone can subscribe to newsletter"
  ON public.newsletter_subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    AND char_length(email) <= 255
    AND is_active = true
    AND unsubscribed_at IS NULL
  );

DROP POLICY IF EXISTS "Anyone can submit payment verification" ON public.payment_verifications;
CREATE POLICY "Anyone can submit payment verification"
  ON public.payment_verifications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND verified_at IS NULL
    AND notes IS NULL
    AND amount > 0
    AND char_length(trim(name)) BETWEEN 1 AND 120
    AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    AND char_length(email) <= 255
    AND char_length(trim(utr_number)) BETWEEN 6 AND 64
    AND char_length(trim(plan)) BETWEEN 1 AND 60
  );