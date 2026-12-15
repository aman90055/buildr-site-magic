import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { DEFAULT_HOMEPAGE_CONTENT, resolveHomepageContent, type HomepageContent } from "@/lib/homepageContent";

export const HOMEPAGE_CONTENT_KEY = ["homepage-settings"] as const;

/** Saved homepage content; the built-in defaults show while loading or if the request fails. */
export function useHomepageContent(): { content: HomepageContent; isLoading: boolean; updatedAt: string | null } {
  const { data, isLoading } = useQuery({
    queryKey: HOMEPAGE_CONTENT_KEY,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.from("homepage_settings").select("content, updated_at").eq("id", 1).maybeSingle();
      if (error) throw error;
      return { content: resolveHomepageContent(data?.content), updatedAt: data?.updated_at ?? null };
    },
  });
  return { content: data?.content ?? DEFAULT_HOMEPAGE_CONTENT, isLoading, updatedAt: data?.updatedAt ?? null };
}
