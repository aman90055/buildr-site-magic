import { z } from "zod";
import { getAllTools } from "@/lib/toolRegistry";

/** Homepage text, sections and featured tools the owner can edit from /admin/homepage. */
export const MAX_FEATURED_TOOLS = 8;
export const MAX_HOME_FAQS = 10;

export interface HomeFaq { q: string; a: string }
export interface HomepageContent {
  hero: { eyebrow: string; headline: string; intro: string; ctaLabel: string; note: string };
  tools: { heading: string; subheading: string };
  featured: string[];
  sections: { popular: boolean; taskGuide: boolean; privacy: boolean; faq: boolean };
  faqs: HomeFaq[];
}

export const DEFAULT_HOMEPAGE_CONTENT: HomepageContent = {
  hero: {
    eyebrow: "Your everyday document workspace",
    headline: "Free PDF tools online.",
    intro: "Merge assignments, split a document or compress an attachment. Get your PDF ready to send, submit or share.",
    ctaLabel: "Start Free",
    note: "Signed-in Merge, Split and Compress results also save to private account storage. AI tools send submitted content online and have separate limits.",
  },
  tools: { heading: "What do you need to do?", subheading: "PDFs, images and everyday documents." },
  featured: ["/merge", "/split", "/compress", "/image-to-pdf", "/pdf-to-word", "/image-to-text", "/edit-pdf", "/sign-pdf"],
  sections: { popular: true, taskGuide: true, privacy: true, faq: true },
  faqs: [
    { q: "Do I need an account or payment?", a: "Core PDF tools including Merge, Split and Compress are free without sign-in. There is no app-defined file-size cap or daily processing quota. Large jobs depend on your device’s memory. AI tools have separate input and request limits and may require sign-in." },
    { q: "Where do my documents go?", a: "Merge, Split and Compress process PDFs in your browser. When you are signed in, their finished PDFs are also uploaded to private account storage and listed in your history. AI and OCR tools send submitted content to an online service. We do not promise automatic deletion after one hour." },
    { q: "Does compression keep the original quality?", a: "Less compression uses lossless processing and may make only a small difference. Stronger compression can rebuild pages as images, reducing quality and removing selectable text. Reduction varies by file; check the result before sharing it." },
    { q: "Will a converted document look exactly the same?", a: "Not always. PDF-to-Word extracts text, PDF-to-Excel approximates rows, and PDF-to-PowerPoint uses page images. Office-to-PDF output is image-based. Review the individual tool’s limitations and compare your download with the original." },
  ],
};

const text = (max: number, fallback: string) => z.string().trim().min(1).max(max).catch(fallback);
const flag = (fallback: boolean) => z.boolean().catch(fallback);
const D = DEFAULT_HOMEPAGE_CONTENT;
const faqSchema = z.object({ q: z.string().trim().min(1).max(200), a: z.string().trim().min(1).max(1200) });

const schema = z.object({
  hero: z.object({
    eyebrow: text(80, D.hero.eyebrow), headline: text(80, D.hero.headline), intro: text(320, D.hero.intro),
    ctaLabel: text(30, D.hero.ctaLabel), note: text(400, D.hero.note),
  }).catch(D.hero),
  tools: z.object({ heading: text(80, D.tools.heading), subheading: text(160, D.tools.subheading) }).catch(D.tools),
  featured: z.array(z.string()).catch(D.featured),
  sections: z.object({
    popular: flag(true), taskGuide: flag(true), privacy: flag(true), faq: flag(true),
  }).catch(D.sections),
  faqs: z.array(faqSchema).min(1).max(MAX_HOME_FAQS).catch(D.faqs),
});

/** Turns whatever is saved into safe homepage content; anything missing or invalid falls back to the default. */
export function resolveHomepageContent(raw: unknown): HomepageContent {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const parsed = schema.parse({
    hero: source.hero ?? {}, tools: source.tools ?? {}, featured: source.featured ?? D.featured,
    sections: source.sections ?? {}, faqs: source.faqs ?? D.faqs,
  });
  const known = new Set(getAllTools().map(tool => tool.slug));
  const featured = [...new Set(parsed.featured)].filter(slug => known.has(slug)).slice(0, MAX_FEATURED_TOOLS);
  return { ...parsed, featured } as HomepageContent;
}
