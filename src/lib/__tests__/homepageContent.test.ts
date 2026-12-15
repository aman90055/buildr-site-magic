import { describe, expect, it } from "vitest";
import { DEFAULT_HOMEPAGE_CONTENT, MAX_FEATURED_TOOLS, resolveHomepageContent } from "@/lib/homepageContent";
import { getAllTools } from "@/lib/toolRegistry";

describe("homepage content", () => {
  it("uses the defaults when nothing is saved", () => {
    expect(resolveHomepageContent({})).toEqual(DEFAULT_HOMEPAGE_CONTENT);
    expect(resolveHomepageContent(null)).toEqual(DEFAULT_HOMEPAGE_CONTENT);
  });

  it("keeps saved text and section choices, and falls back for invalid values", () => {
    const content = resolveHomepageContent({
      hero: { headline: "Edit PDFs quickly.", intro: "", ctaLabel: 5 },
      sections: { faq: false, privacy: "no" },
    });
    expect(content.hero.headline).toBe("Edit PDFs quickly.");
    expect(content.hero.intro).toBe(DEFAULT_HOMEPAGE_CONTENT.hero.intro);
    expect(content.hero.ctaLabel).toBe("Start Free");
    expect(content.sections.faq).toBe(false);
    expect(content.sections.privacy).toBe(true);
  });

  it("only features real tools, without repeats, up to the limit", () => {
    const slugs = getAllTools().map(tool => tool.slug);
    const content = resolveHomepageContent({ featured: ["/not-a-tool", "/merge", "/merge", ...slugs] });
    expect(content.featured).toHaveLength(MAX_FEATURED_TOOLS);
    expect(content.featured[0]).toBe("/merge");
    expect(new Set(content.featured).size).toBe(MAX_FEATURED_TOOLS);
    expect(content.featured).not.toContain("/not-a-tool");
  });
});
