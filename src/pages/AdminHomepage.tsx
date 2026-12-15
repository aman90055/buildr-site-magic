import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, ExternalLink, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { HOMEPAGE_CONTENT_KEY, useHomepageContent } from "@/hooks/useHomepageContent";
import { DEFAULT_HOMEPAGE_CONTENT, MAX_FEATURED_TOOLS, MAX_HOME_FAQS, resolveHomepageContent, type HomepageContent } from "@/lib/homepageContent";
import { getAllTools } from "@/lib/toolRegistry";

const tools = getAllTools();
const toolName = (slug: string) => tools.find(tool => tool.slug === slug)?.name ?? slug;
const sectionLabels: { key: keyof HomepageContent["sections"]; label: string; hint: string }[] = [
  { key: "popular", label: "Popular tools", hint: "The large cards above the full tool list." },
  { key: "taskGuide", label: "Which tool for which job", hint: "Six common jobs with the tool for each." },
  { key: "privacy", label: "What happens to files", hint: "The three cards on processing, storage and AI." },
  { key: "faq", label: "Questions and answers", hint: "The list of questions near the bottom." },
];

const AdminHomepage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, loading: authLoading } = useAuth();
  const { content, isLoading, updatedAt } = useHomepageContent();
  const [draft, setDraft] = useState<HomepageContent | null>(null);

  useEffect(() => { if (!authLoading && !user) navigate("/auth"); }, [authLoading, user, navigate]);
  const { data: isAdmin, isLoading: roleLoading } = useQuery({
    queryKey: ["is-admin", user?.id],
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", user!.id).eq("role", "admin").maybeSingle();
      if (error) throw error;
      return Boolean(data);
    },
  });
  useEffect(() => { if (!isLoading && draft === null) setDraft(structuredClone(content)); }, [isLoading, content, draft]);

  const save = useMutation({
    mutationFn: async (next: HomepageContent) => {
      const clean = resolveHomepageContent(next);
      const { error } = await supabase.from("homepage_settings").upsert({ id: 1, content: clean as never, updated_by: user!.id, updated_at: new Date().toISOString() });
      if (error) throw error;
      return clean;
    },
    onSuccess: (clean) => {
      setDraft(structuredClone(clean));
      queryClient.invalidateQueries({ queryKey: HOMEPAGE_CONTENT_KEY });
      toast.success("Homepage saved");
    },
    onError: (error: Error) => toast.error(`Could not save: ${error.message}`),
  });

  if (authLoading || !user || roleLoading || !draft) {
    return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  }
  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Card className="max-w-md"><CardContent className="p-6 text-center">
          <h2 className="text-xl font-bold">Access Denied</h2>
          <p className="mt-2 text-muted-foreground">Admin only.</p>
          <Button asChild className="mt-4"><Link to="/">Home</Link></Button>
        </CardContent></Card>
      </div>
    );
  }

  const setHero = (key: keyof HomepageContent["hero"], value: string) => setDraft({ ...draft, hero: { ...draft.hero, [key]: value } });
  const setTools = (key: keyof HomepageContent["tools"], value: string) => setDraft({ ...draft, tools: { ...draft.tools, [key]: value } });
  const moveFeatured = (index: number, by: number) => {
    const next = [...draft.featured];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    setDraft({ ...draft, featured: next });
  };
  const setFaq = (index: number, key: "q" | "a", value: string) =>
    setDraft({ ...draft, faqs: draft.faqs.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq)) });
  const available = tools.filter(tool => !draft.featured.includes(tool.slug));
  const emptyFaq = draft.faqs.some(faq => !faq.q.trim() || !faq.a.trim());
  const emptyText = Object.values(draft.hero).some(value => !value.trim()) || Object.values(draft.tools).some(value => !value.trim());

  return (
    <>
      <Helmet><title>Edit homepage | Docunova Admin</title><meta name="robots" content="noindex,nofollow" /></Helmet>
      <Header />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-24 sm:px-6">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">Edit homepage</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Changes appear for every visitor as soon as you save.{updatedAt ? ` Last saved ${new Date(updatedAt).toLocaleString()}.` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm"><Link to="/admin">Admin</Link></Button>
            <Button asChild variant="outline" size="sm"><Link to="/" target="_blank">View homepage<ExternalLink /></Link></Button>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Top of the page</CardTitle><CardDescription>Keep these true to what the tools do — the same wording is shown to Google and AdSense reviewers.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label htmlFor="hero-eyebrow">Small label</Label><Input id="hero-eyebrow" maxLength={80} value={draft.hero.eyebrow} onChange={e => setHero("eyebrow", e.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="hero-cta">Main button text</Label><Input id="hero-cta" maxLength={30} value={draft.hero.ctaLabel} onChange={e => setHero("ctaLabel", e.target.value)} /></div>
              </div>
              <div className="space-y-2"><Label htmlFor="hero-headline">Headline</Label><Input id="hero-headline" maxLength={80} value={draft.hero.headline} onChange={e => setHero("headline", e.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="hero-intro">Introduction</Label><Textarea id="hero-intro" rows={3} maxLength={320} value={draft.hero.intro} onChange={e => setHero("intro", e.target.value)} /></div>
              <div className="space-y-2"><Label htmlFor="hero-note">Small note under the buttons</Label><Textarea id="hero-note" rows={3} maxLength={400} value={draft.hero.note} onChange={e => setHero("note", e.target.value)} /></div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Tool list</CardTitle><CardDescription>The heading above the tools, and up to {MAX_FEATURED_TOOLS} popular tools shown first.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label htmlFor="tools-heading-input">Heading</Label><Input id="tools-heading-input" maxLength={80} value={draft.tools.heading} onChange={e => setTools("heading", e.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="tools-subheading-input">Line under the heading</Label><Input id="tools-subheading-input" maxLength={160} value={draft.tools.subheading} onChange={e => setTools("subheading", e.target.value)} /></div>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium">Popular tools ({draft.featured.length}/{MAX_FEATURED_TOOLS})</p>
                <ol className="space-y-2" aria-label="Popular tools">
                  {draft.featured.map((slug, index) => (
                    <li key={slug} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
                      <span className="w-5 text-xs tabular-nums text-muted-foreground">{index + 1}</span>
                      <span className="min-w-0 flex-1 truncate text-sm">{toolName(slug)}</span>
                      <Button variant="ghost" size="icon-sm" aria-label={`Move ${toolName(slug)} up`} disabled={index === 0} onClick={() => moveFeatured(index, -1)}><ArrowUp /></Button>
                      <Button variant="ghost" size="icon-sm" aria-label={`Move ${toolName(slug)} down`} disabled={index === draft.featured.length - 1} onClick={() => moveFeatured(index, 1)}><ArrowDown /></Button>
                      <Button variant="ghost" size="icon-sm" aria-label={`Remove ${toolName(slug)}`} onClick={() => setDraft({ ...draft, featured: draft.featured.filter(value => value !== slug) })}><Trash2 /></Button>
                    </li>
                  ))}
                </ol>
                {draft.featured.length === 0 && <p className="text-sm text-muted-foreground">No popular tools chosen; that part of the homepage stays hidden.</p>}
                {draft.featured.length < MAX_FEATURED_TOOLS && (
                  <div className="mt-3 max-w-sm">
                    <Select value="" onValueChange={slug => setDraft({ ...draft, featured: [...draft.featured, slug] })}>
                      <SelectTrigger aria-label="Add a popular tool"><SelectValue placeholder="Add a tool…" /></SelectTrigger>
                      <SelectContent>{available.map(tool => <SelectItem key={tool.slug} value={tool.slug}>{tool.name}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Sections</CardTitle><CardDescription>Turn parts of the homepage on or off. The top of the page and the full tool list always show.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {sectionLabels.map(({ key, label, hint }) => (
                <div key={key} className="flex items-center justify-between gap-4">
                  <div><Label htmlFor={`section-${key}`}>{label}</Label><p className="text-xs text-muted-foreground">{hint}</p></div>
                  <Switch id={`section-${key}`} checked={draft.sections[key]} onCheckedChange={checked => setDraft({ ...draft, sections: { ...draft.sections, [key]: checked } })} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Questions and answers</CardTitle><CardDescription>Up to {MAX_HOME_FAQS}. Only write answers that are true for the app today.</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              {draft.faqs.map((faq, index) => (
                <div key={index} className="space-y-2 rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between gap-2">
                    <Label htmlFor={`faq-q-${index}`}>Question {index + 1}</Label>
                    <Button variant="ghost" size="icon-sm" aria-label={`Remove question ${index + 1}`} disabled={draft.faqs.length === 1} onClick={() => setDraft({ ...draft, faqs: draft.faqs.filter((_, i) => i !== index) })}><Trash2 /></Button>
                  </div>
                  <Input id={`faq-q-${index}`} maxLength={200} value={faq.q} onChange={e => setFaq(index, "q", e.target.value)} />
                  <Label htmlFor={`faq-a-${index}`}>Answer {index + 1}</Label>
                  <Textarea id={`faq-a-${index}`} rows={3} maxLength={1200} value={faq.a} onChange={e => setFaq(index, "a", e.target.value)} />
                </div>
              ))}
              {draft.faqs.length < MAX_HOME_FAQS && <Button variant="outline" size="sm" onClick={() => setDraft({ ...draft, faqs: [...draft.faqs, { q: "", a: "" }] })}><Plus />Add question</Button>}
            </CardContent>
          </Card>

          {(emptyFaq || emptyText) && <p className="text-sm text-destructive" role="alert">Fill in every text box before saving, or remove empty questions.</p>}
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => save.mutate(draft)} disabled={save.isPending || emptyFaq || emptyText}><Save />{save.isPending ? "Saving…" : "Save homepage"}</Button>
            <Button variant="outline" onClick={() => setDraft(structuredClone(DEFAULT_HOMEPAGE_CONTENT))} disabled={save.isPending}><RotateCcw />Restore original text</Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AdminHomepage;
