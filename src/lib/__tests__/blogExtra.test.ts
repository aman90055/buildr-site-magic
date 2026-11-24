import { describe, expect, it } from "vitest";
import { EXTRA_BLOG_POSTS, isLinkableRoute, wordCount } from "@/lib/blogExtra";
import { TOOL_SEO } from "@/lib/toolSeo";

const LINK = /\[[^\]]+\]\(([^)\s]+)\)/g;

describe("tool-based blog articles", () => {
  it("adds 50 articles: 35 English and 15 Hinglish", () => {
    expect(EXTRA_BLOG_POSTS).toHaveLength(50);
    expect(EXTRA_BLOG_POSTS.filter((p) => p.category === "Hindi")).toHaveLength(15);
  });

  it("uses unique slugs", () => {
    const slugs = EXTRA_BLOG_POSTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("links only to pages that exist", () => {
    for (const post of EXTRA_BLOG_POSTS) {
      for (const route of post.tools) expect(TOOL_SEO[route], `${post.slug} tool ${route}`).toBeDefined();
      for (const block of post.content) {
        for (const m of block.matchAll(LINK)) {
          expect(isLinkableRoute(m[1]), `${post.slug} links to ${m[1]}`).toBe(true);
        }
      }
    }
  });

  it("is long enough to be useful (600+ Hinglish, 800+ English words)", () => {
    for (const post of EXTRA_BLOG_POSTS) {
      const min = post.category === "Hindi" ? 600 : 800;
      expect(wordCount(post.content), post.slug).toBeGreaterThanOrEqual(min);
    }
  });

  it("makes no unsupported promises", () => {
    const banned = ["100% secure", "unlimited", "guaranteed", "military-grade", "reduce file size by 90%"];
    for (const post of EXTRA_BLOG_POSTS) {
      const text = [post.title, post.excerpt, ...post.content].join(" ").toLowerCase();
      for (const b of banned) expect(text.includes(b), `${post.slug}: "${b}"`).toBe(false);
    }
  });
});
