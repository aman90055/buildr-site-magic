import { getAllTools } from "@/lib/toolRegistry";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

/**
 * Related-tools widget for internal linking & SEO.
 * Pass the current tool's category + slug; we surface 6 sibling tools.
 */

interface ToolLink {
  slug: string;
  name: string;
  description: string;
  category: string;
}

const ALL_TOOLS: ToolLink[] = getAllTools().map(t => ({slug:t.slug,name:t.name,description:t.short,category:t.category}));

interface RelatedToolsProps {
  currentSlug?: string;
  category?: string;
  limit?: number;
  title?: string;
}

const RelatedTools = ({
  currentSlug,
  category,
  limit = 6,
  title = "Related Tools",
}: RelatedToolsProps) => {
  // Prefer same-category siblings, then fill with popular core tools
  const siblings = ALL_TOOLS.filter(
    (t) => t.slug !== currentSlug && (!category || t.category.toLowerCase() === category.toLowerCase())
  );
  const fallback = ALL_TOOLS.filter(
    (t) => t.slug !== currentSlug && !siblings.includes(t)
  );
  const items = [...siblings, ...fallback].slice(0, limit);

  if (items.length === 0) return null;

  return (
    <section className="py-12 bg-muted/20">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">{title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((t) => (
            <Link key={t.slug} to={t.slug} className="group">
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/40 transition-all hover:-translate-y-1">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-sm md:text-base group-hover:text-primary transition-colors">
                      {t.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{t.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedTools;
