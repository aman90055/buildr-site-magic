import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Star, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { getToolSeo } from "@/lib/toolSeo";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface Review {
  id: string;
  user_id: string;
  display_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
}

const Stars = ({ value, onChange, size = 20 }: { value: number; onChange?: (v: number) => void; size?: number }) => (
  <div className="flex gap-1" role={onChange ? "radiogroup" : undefined} aria-label="Rating">
    {[1, 2, 3, 4, 5].map((n) => {
      const icon = <Star style={{ width: size, height: size }} className={n <= value ? "fill-primary text-primary" : "text-muted-foreground"} />;
      return onChange ? (
        <button key={n} type="button" aria-label={`${n} star`} aria-checked={value === n} role="radio" onClick={() => onChange(n)} className="transition-transform hover:scale-110">
          {icon}
        </button>
      ) : (
        <span key={n}>{icon}</span>
      );
    })}
  </div>
);

const ToolReviews = () => {
  const { pathname } = useLocation();
  const slug = pathname.replace(/\/+$/, "") || "/";
  const isTool = !!getToolSeo(pathname);
  const { user } = useAuth();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const { data: reviews = [], isPending, isError, refetch: load } = useQuery({
    queryKey: ["tool-reviews", slug], enabled: isTool, retry: false,
    queryFn: async (): Promise<Review[]> => {
      const { data, error } = await supabase.from("tool_reviews")
        .select("id,user_id,display_name,rating,comment,created_at")
        .eq("tool_slug", slug).order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      return (data as Review[]) ?? [];
    },
  });

  const mine = user ? reviews.find((r) => r.user_id === user.id) : undefined;
  useEffect(() => {
    setRating(mine?.rating ?? 0);
    setComment(mine?.comment ?? "");
  }, [mine?.id, mine?.rating, mine?.comment]);

  if (!isTool) return null;

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  const submit = async () => {
    if (!user) return;
    if (rating < 1) return toast.error("Please select a star rating");
    setSaving(true);
    const name = (user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0] || "User").toString().slice(0, 60);
    const { error } = await supabase.from("tool_reviews").upsert(
      { tool_slug: slug, user_id: user.id, display_name: name, rating, comment: comment.trim().slice(0, 1000) || null },
      { onConflict: "tool_slug,user_id" },
    );
    setSaving(false);
    if (error) return toast.error("Could not save review");
    toast.success(mine ? "Review updated" : "Thanks for your review!");
    load();
  };

  const remove = async (id: string) => {
    const { error } = await supabase.from("tool_reviews").delete().eq("id", id);
    if (error) return toast.error("Could not delete review");
    load();
  };

  return (
    <section className="container mx-auto px-6 py-12 max-w-3xl" aria-labelledby="reviews-heading">
      <div className="glass-card rounded-2xl border border-border p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="reviews-heading" className="text-2xl font-display font-bold text-foreground">Rate this tool</h2>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {reviews.length > 0 && <Stars value={Math.round(avg)} size={16} />}
            <span>{isError ? "Reviews are temporarily unavailable" : isPending ? "Loading reviews…" : reviews.length ? `${avg.toFixed(1)} · ${reviews.length} loaded review${reviews.length > 1 ? "s" : ""}` : "No reviews yet"}</span>
          </div>
        </div>

        {user ? (
          <div className="space-y-3">
            <Stars value={rating} onChange={setRating} size={28} />
            <Textarea value={comment} onChange={(e) => setComment(e.target.value)} maxLength={1000} placeholder="Share your experience (optional)" rows={3} />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{comment.length}/1000</span>
              <Button onClick={submit} disabled={saving}>{saving ? "Saving..." : mine ? "Update review" : "Submit review"}</Button>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            <Link to={`/auth?next=${encodeURIComponent(slug)}`} className="text-primary underline">Sign in</Link> to rate and review this tool.
          </p>
        )}

        {reviews.length > 0 && (
          <ul className="space-y-4 border-t border-border pt-4">
            {reviews.map((r) => (
              <li key={r.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{r.display_name}</span>
                    <Stars value={r.rating} size={14} />
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {new Date(r.created_at).toLocaleDateString()}
                    {user?.id === r.user_id && (
                      <button onClick={() => remove(r.id)} aria-label="Delete review" className="hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    )}
                  </div>
                </div>
                {r.comment && <p className="text-sm text-muted-foreground whitespace-pre-wrap break-words">{r.comment}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default ToolReviews;
