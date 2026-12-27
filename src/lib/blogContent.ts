import { blogPostsData } from "@/data/blogPosts";
import longform1 from "@/data/blogLongform.part1.json";
import longform2 from "@/data/blogLongform.part2.json";
import longform3 from "@/data/blogLongform.part3.json";
import longform4 from "@/data/blogLongform.part4.json";
import extra1 from "@/data/blogExtra/part1.json";
import extra2 from "@/data/blogExtra/part2.json";
import extra3 from "@/data/blogExtra/part3.json";
import extra4 from "@/data/blogExtra/part4.json";
import extra5 from "@/data/blogExtra/part5.json";
import extra6 from "@/data/blogExtra/part6.json";
export const BLOG_LONGFORM: Record<string, string[]> = {...longform1,...longform2,...longform3,...longform4};
export const RAW_EXTRA_BLOG = [...extra1,...extra2,...extra3,...extra4,...extra5,...extra6];

/** Same article body for browser and crawlable output. */
export const PUBLIC_BLOG_CONTENT = {
  ...Object.fromEntries(Object.entries(blogPostsData).map(([slug,p]) => [slug, {
    ...p, content: BLOG_LONGFORM[slug]?.length > p.content.length ? BLOG_LONGFORM[slug] : p.content,
  }])),
  ...Object.fromEntries(RAW_EXTRA_BLOG.map(p => [p.slug,p])),
};
