import { describe, expect, it } from "vitest";
import { isIndexableTool } from "@/lib/contentPolicy";
import { TOOL_GUIDES } from "@/lib/toolGuides";
import { isAdRoute } from "@/lib/adsRoutes";
import reviewedRoutes from "@/data/reviewedToolRoutes.json";
import { getCrawlPages, sitemapXml, articleHtml, escapeHtml } from "@/lib/prerenderContent";
import { EXTRA_BLOG_POSTS } from "@/lib/blogExtra";

describe("reviewed publisher content", () => {
  it("keeps guide rendering, indexing and ad eligibility aligned for every reviewed tool", () => {
    expect([...reviewedRoutes].sort()).toEqual(Object.keys(TOOL_GUIDES).sort());
    for (const path of reviewedRoutes) {
      expect(isIndexableTool(path),path).toBe(true);
      expect(isAdRoute(path),path).toBe(true);
    }
  });
  it("keeps tools without a reviewed guide out of search and ads", () => {
    expect(isIndexableTool('/ai-hashtag-generator')).toBe(false);
    expect(isAdRoute('/ai-hashtag-generator')).toBe(false);
    expect(isIndexableTool('/auth')).toBe(false);
    expect(isAdRoute('/auth')).toBe(false);
  });
  it("lists only indexable crawl pages in the sitemap", () => {
    const pages=getCrawlPages(); const xml=sitemapXml(pages);
    for (const page of pages) expect(xml.includes(`<loc>https://docunova.online${page.path}</loc>`),page.path).toBe(page.indexable);
    expect(new Set(pages.map(p=>p.path)).size).toBe(pages.length);
    expect(new Set(pages.filter(p=>p.indexable).map(p=>p.title)).size).toBe(pages.filter(p=>p.indexable).length);
  });
  it("includes the actual article and guide body rather than the homepage in crawl output", () => {
    const pages=getCrawlPages();
    expect(pages.find(p=>p.path==='/remove-pages')?.html).toContain(escapeHtml(TOOL_GUIDES['/remove-pages'].note));
    expect(pages.find(p=>p.path==='/blog/pdf-to-excel-tables')?.html).not.toBe(pages.find(p=>p.path==='/')?.html);
  });
  it("contains substantive output checks for the expanded articles without imposing a search word-count rule", () => {
    const reviewed=EXTRA_BLOG_POSTS.filter(p=>p.reviewedAt);
    expect(reviewed).toHaveLength(45);
    for (const p of reviewed) {
      expect(p.content.some(b=>b.startsWith('## ') && /check|verify|jaan[c]?h/i.test(b)),p.slug).toBe(true);
    }
  });
  it("escapes raw HTML in crawl article content", () => {
    expect(articleHtml(['<script>alert(1)</script>'])).not.toContain('<script>');
  });
});
