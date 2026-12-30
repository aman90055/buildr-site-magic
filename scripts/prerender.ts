import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { resolve, join } from "node:path";
import { getCrawlPages, sitemapXml, escapeHtml, type CrawlPage } from "../src/lib/prerenderContent";
import { SITE } from "../src/lib/toolSeo";
export const MAX_PRERENDER_PAGES = 500;
const out = resolve(process.argv[2] ?? "dist");
const source = readFileSync(join(out,"index.html"),"utf8");
const pages = getCrawlPages();
const clean = (s:string) => s.replace(/<[^>]+>/g,' ').replace(/\{[^}]*\}/g,' ').replace(/\s+/g,' ').trim();
const paragraph=(s:string)=>`<p>${escapeHtml(s)}</p>`;
const info = [
 ['/about','src/pages/About.tsx','About Docunova'], ['/help','src/pages/HelpCenter.tsx','Help Center'],
 ['/privacy','src/pages/PrivacyPolicy.tsx','Privacy Policy'], ['/faq','src/pages/FAQ.tsx','Frequently Asked Questions'],
 ['/contact','src/pages/Contact.tsx','Contact Docunova'], ['/file-processing','src/pages/FileProcessing.tsx','Privacy & File Processing'],
 ['/roadmap','src/pages/Roadmap.tsx','Public Roadmap'],
 ['/ilovepdf-alternative','src/pages/IlovepdfAlternative.tsx','iLovePDF Alternative'],
 ['/11zon-alternative','src/pages/ElevenzonAlternative.tsx','11zon Alternative'],
];
for (const file of readdirSync('src/pages/legal').filter(f=>f.endsWith('.tsx'))) {
 const src=readFileSync('src/pages/legal/'+file,'utf8'); const path=src.match(/slug="([^"]+)"/)?.[1];
 if(path) info.push(['/'+path,'src/pages/legal/'+file,path]);
}
// Copy publisher text from the actual information pages, never invented landing text.
for (const [path,file,label] of info) {
 const src=readFileSync(file,'utf8');
 const title=src.match(/<title>([^<{]+)<\/title>/)?.[1]??src.match(/(?:metaTitle|title)="([^"]+)"/)?.[1]??label+' | Docunova';
 const description=src.match(/name="description"\s+content="([^"]+)"/)?.[1]??src.match(/(?:metaDescription|description)="([^"]+)"/)?.[1]??`Read ${label.toLowerCase()} for Docunova tools.`;
 const texts=[...src.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m=>clean(m[1])).filter(t=>t.length>40);
 texts.push(...[...src.matchAll(/(?:body|answer):\s*(?:`([^`]+)`|"([^"\n]+)")/g)].map(m=>m[1]??m[2]));
 if(path==='/privacy') texts.push(...[...src.matchAll(/"(\*\*[^"\n]+)"/g)].map(m=>m[1]));
 if(['/help','/roadmap'].includes(path)) texts.push(...[...src.matchAll(/title: "([^"]+)", desc: "([^"]+)"/g)].map(m=>m[1]+': '+m[2]));
 if(path.endsWith('-alternative')) texts.push(...[...src.matchAll(/^[ \t]*"([^"\n]{45,})",?$/gm)].map(m=>m[1]));
 const intro=src.match(/intro="([^"]+)"/)?.[1];if(intro)texts.unshift(intro);
 const unique=[...new Set(texts)];
 if(unique.length===0)throw new Error('No publisher text for '+file);
 pages.push({path,title,description,h1:label,html:unique.map(paragraph).join('\n'),indexable:true,updatedAt:src.match(/updated="(\d{4}-\d{2}-\d{2})"/)?.[1]});
}
if(pages.length>MAX_PRERENDER_PAGES)throw new Error(`Too many prerender pages: ${pages.length}`);
if(new Set(pages.map(p=>p.path)).size!==pages.length)throw new Error('Duplicate prerender paths');
function render(page:CrawlPage) {
 let html=source.replace(/<title>[\s\S]*?<\/title>/,'<title>'+escapeHtml(page.title)+'</title>');
 html=html.replace(/<meta\b[^>]*(?:name="(?:description|robots|twitter:title|twitter:description)"|property="og:(?:title|description|url)")[^>]*>/g,'');
 html=html.replace(/<link\b[^>]*(?:rel="canonical"|rel="alternate")[^>]*>/g,'');
 if(page.path!=='/') html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g,'');
 const url=SITE+page.path;
 const tags=`<meta name="description" content="${escapeHtml(page.description)}" /><meta name="robots" content="${page.indexable?'index, follow':'noindex, follow'}" /><link rel="canonical" href="${url}" /><meta property="og:title" content="${escapeHtml(page.title)}" /><meta property="og:description" content="${escapeHtml(page.description)}" /><meta property="og:url" content="${url}" /><meta name="twitter:title" content="${escapeHtml(page.title)}" /><meta name="twitter:description" content="${escapeHtml(page.description)}" />`;
 const fallbackStyle='<style>#static-fallback{background:#fff;color:#172033;line-height:1.7}#static-fallback h1{font-size:2rem;font-weight:700;line-height:1.2;margin:2rem 0 1rem}#static-fallback h2{font-size:1.4rem;font-weight:650;margin:2rem 0 .6rem}#static-fallback h3{font-size:1.1rem;font-weight:600;margin:1.3rem 0 .4rem}#static-fallback p{margin:.8rem 0}#static-fallback ul{list-style:disc;padding-left:1.5rem;margin:.8rem 0}#static-fallback a{color:#1760c0;text-decoration:underline}</style>';
 html=html.replace('</head>',tags+fallbackStyle+'\n</head>');
 const fallback=`<div id="root"><main id="static-fallback" style="max-width:960px;margin:0 auto;padding:24px;font-family:system-ui,sans-serif"><nav><a href="/">Home</a> · <a href="/tools">Tools</a> · <a href="/blog">Guides</a> · <a href="/contact">Support</a></nav><h1>${escapeHtml(page.h1)}</h1>${page.html}</main></div>`;
 const next=html.replace(/<div id="root">[\s\S]*?<\/main><\/div>/,fallback+'\n');
 if(next===html)throw new Error('Missing root fallback marker');
 return next;
}
for (const page of pages) {
 if(!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(page.path))throw new Error('Unsafe route '+page.path);
 const dir=page.path==='/'?out:join(out,page.path.slice(1));mkdirSync(dir,{recursive:true});
 writeFileSync(join(dir,'index.html'),render(page));
}
writeFileSync(join(out,'sitemap.xml'),sitemapXml(pages));
console.log(`Prerendered ${pages.length} pages; ${pages.filter(p=>p.indexable).length} sitemap entries. Limit ${MAX_PRERENDER_PAGES}.`);
