import { SITE, TOOL_SEO } from "@/lib/toolSeo";
import { getAllTools } from "@/lib/toolRegistry";
import { TOOL_GUIDES } from "@/lib/toolGuides";
import { CONTENT_REVIEW_DATE, isIndexableTool } from "@/lib/contentPolicy";
import { PUBLIC_BLOG_CONTENT } from "@/lib/blogContent";
import { CHANGELOG } from "@/lib/changelog";
import { DEFAULT_HOMEPAGE_CONTENT } from "@/lib/homepageContent";

export interface CrawlPage { path: string; title: string; description: string; h1: string; html: string; indexable: boolean; updatedAt?: string }
export const escapeHtml = (text: string) => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const p = (s: string) => `<p>${escapeHtml(s)}</p>`;
const list = (items: string[]) => `<ul>${items.map(s => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`;
const link = (path: string, label: string) => `<a href="${escapeHtml(path)}">${escapeHtml(label)}</a>`;
/** Markdown subset used by the actual article renderer; never inject raw article HTML. */
export const articleHtml = (content: string[]) => content.map(block => {
  let tag = 'p',text=block;
  if(block.startsWith('### ')){tag='h3';text=block.slice(4);} else if(block.startsWith('## ')){tag='h2';text=block.slice(3);}
  const escaped=escapeHtml(text).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
  const inline=escaped.replace(/\[([^\]]+)\]\((\/[a-z0-9/#?=-]+)\)/g,'<a href="$2">$1</a>');
  return `<${tag}>${inline}</${tag}>`;
}).join('\n');
const review = p(`Content checked ${CONTENT_REVIEW_DATE}. Examples are illustrative, not measured results or testimonials.`)+link('/about','Maintained by Aman Vishwakarma');
const home = DEFAULT_HOMEPAGE_CONTENT;

/** Deliberately excludes account screens and thin tool pages from the sitemap. */
export function getCrawlPages(): CrawlPage[] {
 const pages: CrawlPage[] = [{path:'/',title:'Free PDF Tools Online — Merge, Split & Compress | Docunova',description:home.hero.intro,h1:home.hero.headline,indexable:true,updatedAt:CONTENT_REVIEW_DATE,
 html:p(home.hero.intro)+p(home.hero.note)+'<h2>Choose your document tool</h2>'+list(getAllTools().map(t=>t.name))+ '<nav>'+getAllTools().map(t=>link(t.slug,t.name)).join(' · ')+'</nav><h2>Processing and storage</h2>'+p('Core PDF tools can be opened directly without an account. Start Free opens registration. Most PDF and image operations run in your browser. Signed-in result-saving tools also upload finished PDFs to private account storage. AI tools send submitted content online and have separate input and request limits.')+link('/file-processing','Read privacy and file processing')+link('/blog','Read tool tutorials')+link('/changelog','See maintenance updates') }];
 for(const [path,seo] of Object.entries(TOOL_SEO)) {
  const g=TOOL_GUIDES[path];
  const html=g ? p(g.intro??seo.description)+'<h2>Steps</h2>'+list(g.steps)+'<h2>Useful situations</h2>'+list(g.uses)+`<h2>${escapeHtml(g.noteTitle)}</h2>`+p(g.note)+(g.example?`<h2>Illustrative example: ${escapeHtml(g.example.title)}</h2>`+p(g.example.scenario)+p(g.example.walkthrough)+p(g.example.check):'')+(g.outputChecks?'<h2>Check your output</h2>'+list(g.outputChecks):'')+(g.troubleshooting?'<h2>Troubleshooting</h2>'+g.troubleshooting.map(t=>`<h3>${escapeHtml(t.problem)}</h3>`+p(t.fix)).join(''):'')+g.faqs.map(f=>`<h3>${escapeHtml(f.q)}</h3>`+p(f.a)).join('')+(g.nextSteps?'<h2>Next steps</h2>'+g.nextSteps.map(t=>link(t.to,t.label)+p(t.note)).join(''):'')+review : p(seo.description)+list(seo.facts);
  pages.push({path,title:seo.title,description:seo.description,h1:seo.h1,html,indexable:isIndexableTool(path),updatedAt:g?CONTENT_REVIEW_DATE:undefined});
 }
 for(const [slug,post] of Object.entries(PUBLIC_BLOG_CONTENT)) {
  pages.push({path:'/blog/'+slug,title:post.title+' | Docunova',description:post.excerpt,h1:post.title,indexable:true,html:articleHtml(post.content)+('tools' in post?'<h2>Tools in this guide</h2>'+post.tools.map(t=>link(t,TOOL_SEO[t]?.h1??t)).join(' · '):'')+link('/blog','All tutorials')+('reviewedAt' in post?review:''),updatedAt:'reviewedAt' in post?String(post.reviewedAt):undefined});
 }
 pages.push({path:'/blog',title:'PDF Tutorials and Practical Document Guides | Docunova',description:'Learn document workflows with steps, output checks and honest conversion limitations.',h1:'Practical document tutorials',indexable:true,updatedAt:CONTENT_REVIEW_DATE,html:p('Browse practical PDF, image and document workflows. Examples are illustrative. Read each tool’s limitations before using a result for an important submission.')+Object.entries(PUBLIC_BLOG_CONTENT).map(([slug,post])=>`<article><h2>${link('/blog/'+slug,post.title)}</h2>${p(post.excerpt)}</article>`).join('')});
 pages.push({path:'/tools',title:'All PDF, Image and Document Tools | Docunova',description:'Search the Docunova tool catalogue and choose the right document workflow.',h1:'All document tools',indexable:true,html:getAllTools().map(t=>`<h2>${link(t.slug,t.name)}</h2>${p(t.short)}`).join('')});
 pages.push({path:'/changelog',title:'Changelog — What changed in Docunova',description:'Dated tool repairs, guides, accuracy improvements and design changes.',h1:'What changed in Docunova',indexable:true,updatedAt:CHANGELOG[0].date,html:CHANGELOG.map(e=>`<h2>${escapeHtml(e.date+' — '+e.title)}</h2>${list(e.items)}`).join('')});
 return pages;
}

export const sitemapXml = (pages:CrawlPage[]) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter(p=>p.indexable).map(p=>`  <url><loc>${SITE}${escapeHtml(p.path)}</loc>${p.updatedAt?`<lastmod>${p.updatedAt}</lastmod>`:''}</url>`).join('\n')}\n</urlset>\n`;
