import { useLocation, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getToolMeta, CATEGORY_META, type ToolMeta } from "@/lib/toolRegistry";
import { getRichContent } from "@/lib/richToolContent";
import RelatedTools from "@/components/RelatedTools";
import RichToolContentSection from "@/components/RichToolContentSection";
import ToolGuide from "@/components/ToolGuide";
import { toolPrivacy } from "@/lib/toolInstructions";
import { getToolGuide, INLINE_GUIDE_SLUGS } from "@/lib/toolGuides";


/**
 * Auto-mounted on every tool page (via Footer).
 * Renders: 200+ word usage guide, FAQ accordion, FAQPage JSON-LD,
 * "back to home" link, and category landing-page link.
 * Returns null on non-tool routes.
 */
const ToolSEOSection = () => {
  const { pathname } = useLocation();
  const registryMeta = getToolMeta(pathname);
  const rich = getRichContent(pathname);

  // Fall back to the long-form content library for tools that are not in the
  // hand-written registry, so every tool page ships substantial publisher content.
  const meta: ToolMeta | null =
    registryMeta ??
    (rich
      ? {
          slug: pathname,
          name: rich.name,
          category: (rich.category as ToolMeta["category"]) ?? "documents",
          short: rich.whatIsIt?.split(". ")[0] ?? rich.name,
          guide: [rich.whatIsIt, rich.whyUse].filter(Boolean).join("\n\n"),
          faqs: (rich.faqs ?? []).slice(0, 6),
        }
      : null);

  if (!meta) return null;

  const customGuide = getToolGuide(meta.slug);
  const hasInlineGuide = INLINE_GUIDE_SLUGS.has(meta.slug);
  const schemaFaqs = customGuide ? customGuide.faqs : meta.faqs.slice(0, 4);

  const category = CATEGORY_META[meta.category];
  const categoryPath = `/category/${meta.category}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: schemaFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://docunova.online/" },
      { "@type": "ListItem", position: 2, name: category.title, item: `https://docunova.online${categoryPath}` },
      { "@type": "ListItem", position: 3, name: meta.name, item: `https://docunova.online${meta.slug}` },
    ],
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      {customGuide ? (!hasInlineGuide && <ToolGuide {...customGuide} />) : <RichToolContentSection slug={meta.slug} />}

      <section className="border-t border-border bg-background" aria-labelledby="tool-guide-heading">
        <div className="container mx-auto max-w-4xl px-6 py-12">
          {/* Usage guide (200+ words) */}
          <article className="prose prose-slate dark:prose-invert max-w-none mb-12">
            <h2 id="tool-guide-heading" className="text-2xl md:text-3xl font-bold mb-4">
              Privacy and results
            </h2>
            {/* Page-specific facts first, so no two guides open with the same text */}
            <p className="text-muted-foreground leading-relaxed mb-4">{toolPrivacy(pathname)}</p>
            <Link to="/file-processing" className="text-primary hover:underline">Privacy &amp; File Processing</Link>
            <p className="text-sm">
              Browse more in{" "}
              <Link to={categoryPath} className="text-primary hover:underline font-medium">
                {category.title}
              </Link>{" "}
              or return to the{" "}
              <Link to="/" className="text-primary hover:underline font-medium">
                homepage
              </Link>{" "}
              to choose another tool.
            </p>
          </article>

          {/* FAQ accordion */}
          {!customGuide && (
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {meta.faqs.slice(0, 4).map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger className="text-left text-base font-semibold">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          )}
        </div>

        {/* Related tools — same-category siblings */}
        <RelatedTools
          currentSlug={meta.slug}
          category={meta.category.charAt(0).toUpperCase() + meta.category.slice(1)}
          limit={6}
          title="Related Tools"
        />
      </section>
    </>
  );
};

export default ToolSEOSection;
