import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Search, X } from "lucide-react";
import ToolIcon3D from "@/components/ToolIcon3D";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORY_META, getAllTools, type ToolCategory, type ToolMeta } from "@/lib/toolRegistry";
import type { HomepageContent } from "@/lib/homepageContent";
import HomeReveal from "@/components/HomeReveal";

const categories: { value: ToolCategory | "all" | "favorites" | "recent"; label: string }[] = [
  { value: "all", label: "All tools" }, { value: "organize", label: "Organize PDF" },
  { value: "convert", label: "Convert" }, { value: "edit", label: "Edit PDF" },
  { value: "security", label: "Security" }, { value: "image", label: "Images" },
  { value: "ai", label: "AI & OCR" }, { value: "documents", label: "Documents" },
  { value: "favorites", label: "Favorites" }, { value: "recent", label: "Recent" },
];
const summaries: Record<string, string> = {
  "/merge": "Combine PDF files in the order you choose.", "/split": "Separate a PDF or extract selected page ranges.",
  "/compress": "Reduce PDF size; results depend on the file.", "/image-to-pdf": "Turn photos and images into PDF pages.",
  "/pdf-to-word": "Export extracted text to a Word document.", "/image-to-text": "Recognise text in an image with online OCR.",
  "/edit-pdf": "Add text and annotations to PDF pages.", "/sign-pdf": "Add a typed or drawn signature to a PDF.",
};
const allTools = getAllTools();
const groupOrder: ToolCategory[] = ["organize", "convert", "edit", "security", "image", "ai", "documents"];
const labelFor = (value: ToolCategory) => categories.find(item => item.value === value)?.label ?? value;
function readList(key: string): string[] {
  try { const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]"); return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : []; } catch { return []; }
}

type CardProps = { tool: ToolMeta; size: "spotlight" | "compact"; isFav: boolean; onOpen: (slug: string) => void; onFav: (slug: string) => void };
const ToolCard = ({ tool, size, isFav, onOpen, onFav }: CardProps) => {
  const spotlight = size === "spotlight";
  return (
    <article className="group relative flex h-full min-w-0 flex-col home-tool-card rounded-2xl border border-border/70 bg-card transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
      <Link to={tool.slug} onClick={() => onOpen(tool.slug)} className="flex flex-1 flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <ToolIcon3D tool={tool} spotlight={spotlight} />
          <h3 className={`min-h-12 font-display font-semibold leading-6 group-hover:text-primary ${spotlight ? "text-lg" : "text-base"}`}>{tool.name}</h3>
          <p className={`mt-2 line-clamp-2 text-sm leading-5 text-muted-foreground ${spotlight ? "min-h-10" : "min-h-10"}`}>{summaries[tool.slug] ?? tool.short}</p>
          <span className="mt-auto flex items-center justify-between gap-2 border-t border-border/60 pt-4 text-xs font-medium text-primary">Open tool<ArrowRight className="h-3 w-3" /></span>
        </div>
      </Link>
      <Button variant="ghost" size="icon-sm" aria-label={`${isFav ? "Remove" : "Add"} ${tool.name} ${isFav ? "from" : "to"} favorites`} aria-pressed={isFav} title={isFav ? "Remove from favorites" : "Add to favorites"} onClick={() => onFav(tool.slug)} className="absolute right-3 top-3 rounded-lg"><Star className={isFav ? "fill-brand-orange text-brand-orange" : "text-muted-foreground"} /></Button>
    </article>
  );
};

type Props = { featured: string[]; showPopular: boolean; heading: string; subheading: string };
const PopularTools = ({ featured, showPopular, heading, subheading }: Props) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]["value"]>("all");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { setFavorites(readList("depai_tool_favorites")); setRecent(readList("depai_tool_recent")); }, []);
  const save = (key: string, values: string[]) => { try { localStorage.setItem(key, JSON.stringify(values)); } catch {} };
  const toggleFavorite = (slug: string) => {
    const next = favorites.includes(slug) ? favorites.filter(value => value !== slug) : [...favorites, slug];
    setFavorites(next); save("depai_tool_favorites", next);
  };
  const open = (slug: string) => { const next = [slug, ...recent.filter(value => value !== slug)].slice(0, 12); setRecent(next); save("depai_tool_recent", next); };
  const query = search.trim().toLowerCase();
  const filtered = useMemo(() => allTools.filter(tool => {
    const matchesCategory = category === "all" || (category === "favorites" ? favorites.includes(tool.slug) : category === "recent" ? recent.includes(tool.slug) : tool.category === category);
    return matchesCategory && `${tool.name} ${tool.short} ${labelFor(tool.category)}`.toLowerCase().includes(query);
  }), [query, category, favorites, recent]);
  const counts = useMemo(() => {
    const out: Record<string, number> = { all: allTools.length, favorites: favorites.length, recent: recent.length };
    allTools.forEach(tool => { out[tool.category] = (out[tool.category] ?? 0) + 1; });
    return out;
  }, [favorites, recent]);
  const browsingAll = category === "all" && !query;
  const spotlightTools = browsingAll && showPopular
    ? featured.map(slug => allTools.find(tool => tool.slug === slug)).filter((tool): tool is ToolMeta => Boolean(tool))
    : [];
  const groups = browsingAll ? groupOrder.map(value => ({ value, tools: allTools.filter(tool => tool.category === value) })).filter(group => group.tools.length > 0) : [];
  const cardProps = (tool: ToolMeta) => ({ tool, isFav: favorites.includes(tool.slug), onOpen: open, onFav: toggleFavorite });
  const grid = "grid grid-cols-1 items-stretch gap-4 min-[540px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4";
  return (
    <section id="tools" className="home-toolbox mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="tools-heading">
      <div className="mb-6 flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div className="min-w-0"><p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">THE TOOLBOX</p><h2 id="tools-heading" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h2><p className="mt-2 text-sm text-muted-foreground">{subheading}</p></div>
        <div className="relative w-full shrink-0 md:w-80"><Search className="absolute left-3 top-4 h-4 w-4 text-muted-foreground" /><Input aria-label="Search tools" placeholder="Search all tools…" value={search} onChange={event => setSearch(event.target.value)} className="h-12 rounded-xl border-border/80 bg-card pl-10 pr-10 shadow-sm" />{search && <Button variant="ghost" size="icon-xs" aria-label="Clear search" className="absolute right-2 top-3" onClick={() => setSearch("")}><X /></Button>}</div>
      </div>
      <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0" role="group" aria-label="Tool categories">
        {categories.map(item => (
          <Button key={item.value} size="sm" variant={category === item.value ? "default" : "outline"} aria-pressed={category === item.value} onClick={() => setCategory(item.value)} className="shrink-0 rounded-full px-4">
            {item.label}<span className={`ml-1.5 text-xs tabular-nums ${category === item.value ? "opacity-80" : "text-muted-foreground"}`}>{counts[item.value] ?? 0}</span>
          </Button>
        ))}
      </div>
      <p className="mb-4 text-xs text-muted-foreground" aria-live="polite">{browsingAll ? `${allTools.length} tools in ${groups.length} categories` : `${filtered.length} ${filtered.length === 1 ? "tool" : "tools"} found`}</p>
      {spotlightTools.length > 0 && (
        <HomeReveal variant="scale" className="home-spotlight mb-12 rounded-3xl border border-primary/10 bg-primary/[0.025] p-4 sm:mb-14 sm:p-7">
          <h3 className="mb-5 font-display text-base font-semibold tracking-tight text-foreground">Popular right now</h3>
          <div className={grid}>
            {spotlightTools.map(tool => <ToolCard key={tool.slug} size="spotlight" {...cardProps(tool)} />)}
          </div>
        </HomeReveal>
      )}
      {browsingAll ? (
        <div className="space-y-12 sm:space-y-14">
          {groups.map(group => (
            <HomeReveal key={group.value}>
            <div data-testid={`tool-group-${group.value}`}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="font-display text-xl font-semibold tracking-tight">{labelFor(group.value)} <span className="text-sm font-normal text-muted-foreground">· {group.tools.length}</span></h3>
                <Link to={`/category/${group.value}`} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline" aria-label={`About ${CATEGORY_META[group.value].title}`}>About this category<ArrowRight className="h-3 w-3" /></Link>
              </div>
              <div className={grid}>{group.tools.map(tool => <ToolCard key={tool.slug} size="compact" {...cardProps(tool)} />)}</div>
            </div>
            </HomeReveal>
          ))}
        </div>
      ) : (
        <div className={grid}>{filtered.map(tool => <ToolCard key={tool.slug} size="compact" {...cardProps(tool)} />)}</div>
      )}
      {filtered.length === 0 && <div className="py-12 text-center"><Search className="mx-auto mb-4 h-6 w-6 text-muted-foreground" /><h3 className="font-display text-xl font-semibold tracking-tight">{category === "favorites" ? "No favorites yet" : category === "recent" ? "No recent tools" : "No matching tools"}</h3><Button variant="link" onClick={() => { setCategory("all"); setSearch(""); }}>View all tools</Button></div>}
    </section>
  );
};
export default PopularTools;
