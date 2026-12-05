import { describe, it, expect } from "vitest";
import { TOOL_GUIDES, getToolGuide } from "@/lib/toolGuides";
import { getAllTools } from "@/lib/toolRegistry";

const BANNED_CLAIMS = [
  /100\+\s*languages/i,
  /90%\s*(smaller|compression|reduction)/i,
  /deleted\s+after\s+1\s*hour/i,
  /14-day\s+refund/i,
  /gdpr\s+certified/i,
];

const CORE_SLUGS = [
  "/merge",
  "/compress",
  "/split",
  "/ocr",
  "/image-to-text",
  "/pdf-to-image",
  "/image-to-pdf",
  "/pdf-to-word",
  "/word-to-pdf",
  "/protect-pdf",
  "/unlock-pdf",
  "/edit-pdf",
  "/sign-pdf",
];

describe("expanded tool guides", () => {
  it("provides a complete, unique, substantial guide for all 13 core tools", () => {
    const titles = new Set<string>();
    const intros = new Set<string>();

    for (const slug of CORE_SLUGS) {
      const guide = getToolGuide(slug);
      expect(guide, `missing guide for ${slug}`).toBeDefined();
      if (!guide) continue;

      expect(guide.intro && guide.intro.length).toBeGreaterThan(80);
      expect(guide.steps.length).toBeGreaterThanOrEqual(4);
      expect(guide.uses.length).toBeGreaterThanOrEqual(3);
      expect(guide.troubleshooting?.length ?? 0).toBeGreaterThanOrEqual(2);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3);
      expect(guide.nextSteps?.length ?? 0).toBeGreaterThanOrEqual(2);

      const fullText = [
        guide.title,
        guide.intro ?? "",
        ...guide.steps,
        ...guide.uses,
        guide.noteTitle,
        guide.note,
        ...(guide.troubleshooting ?? []).flatMap((t) => [t.problem, t.fix]),
        ...guide.faqs.flatMap((f) => [f.q, f.a]),
      ].join(" ");

      const wordCount = fullText.trim().split(/\s+/).length;
      expect(wordCount, `${slug} guide word count`).toBeGreaterThan(250);

      for (const pattern of BANNED_CLAIMS) {
        expect(fullText, `${slug} contains banned claim ${pattern}`).not.toMatch(pattern);
      }

      expect(titles.has(guide.title)).toBe(false);
      expect(intros.has(guide.intro ?? "")).toBe(false);
      titles.add(guide.title);
      intros.add(guide.intro ?? "");
    }
  });

  it("only links nextSteps to real registered tool routes", () => {
    const validRoutes = new Set(getAllTools().map((t) => t.slug));
    for (const [slug, guide] of Object.entries(TOOL_GUIDES)) {
      for (const step of guide.nextSteps ?? []) {
        expect(validRoutes.has(step.to), `${slug} nextStep ${step.to} not in registry`).toBe(true);
      }
    }
  });
});