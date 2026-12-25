# AdSense "Low value content" — point-to-point fix plan

AdSense ne teen baatein maangi hain. Neeche har point ke saamne likha hai ki abhi site par kya mila aur kya badlega. Approval Google ka faisla hai; yeh plan uski guarantee nahi deta, sirf asli kamiyaan door karta hai.

## Jaanch mein kya mila (aaj, 25 Dec 2026)

| Jaanch | Nateeja |
|---|---|
| Live site ke har address (`/`, `/merge`, `/blog`, `/changelog`) ka shuruaati page | Sab par ek hi title aur ek hi text aata hai. Asli page sirf browser mein script chalne ke baad banta hai |
| Live site vs preview | Live par purana version hai (purana theme rang, "74 tools"). White design, naye guides, logo aur baad ke badlav live nahi hain |
| 50 naye blog articles | 45 articles 500 shabd se kam hain (sabse chhota ~300, beech ka ~370) |
| Tool guides | 75 tools mein se sirf 17 ke paas apna likha hua vistrit guide hai |
| "Kya naya hai" page | Aakhri entry 1 Dec 2026; uske baad ke kaam darj nahi |
| Sitemap ki tareekhein | Zyadatar pages par 15 Sep 2026 |
| Share preview aur search markup | Ab bhi "74 tools" likha hai, jabki tools 75 hain |
| Backend | Database se jawab nahi mila (pehle wali "paused" jaisi error). Publish isi par atak sakta hai |
| Agla review | AdSense ke mutabik 28 Dec 2026 se pehle request nahi ho sakti |

## Point 1 — Authentic, high-quality information, tools, services

1. Har important page ko apna alag shuruaati text dena: build ke waqt homepage, tool pages, blog articles aur jaankari wale pages ke liye alag title, description aur padhne layak content likha jayega, taaki Google ko har address par alag asli content mile (abhi sab ek jaise hain).
2. 45 chhote blog articles ko poora karna: har ek mein asli steps, kab yeh tareeka kaam nahi karta, aam galtiyan aur sambandhit tool ka link. Jo article kisi doosre ko dohrata hai, use milaya ya hataya jayega — ginti badhane ke liye filler nahi.
3. Baaki tools ke guides: sabse zyada khule jaane wale 20 tools ke liye apna guide (steps, seemayein, output check). Jin tools ke liye asli guide abhi nahi hai, un pages ko search se bahar (noindex) aur sitemap se bahar rakha jayega, jab tak guide na ban jaye.
4. Jo teen conversion tools naam se alag output dete hain (PDF to Word, Excel, PowerPoint) unke page par saaf likha rahega ki output kaisa hoga.
5. "74 tools" ko har jagah asli ginti se badalna, aur "AI-powered suite" jaise aam daave hatana jahan tool AI use nahi karta.

## Point 2 — Ongoing curation and structural maintenance

1. "Kya naya hai" page mein December ke asli badlav tareekh ke saath jodna (white design, naye guides, logo, sharing, reviews, donation dialog, kharch tracker).
2. Sitemap ki tareekhein har page ke asli aakhri badlav se bharna; noindex pages sitemap se hatana.
3. Har guide aur article par "Last reviewed" tareekh aur likhne/jaanchne wale ka naam dikhana, About page se link ke saath.
4. Toote ya ghoomte links ki jaanch: sitemap ke sab addresses khol kar dekhna ki har ek sahi page deta hai, kisi galat page par nahi jaata.
5. Purane redirect aur duplicate addresses ke liye ek hi canonical address pakka karna.

## Point 3 — Genuine user interest

Yeh hissa sirf code se theek nahi hota. Jo site ke andar ho sakta hai:

1. Tool review form se aaye asli reviews ko tool page par dikhana; jab tak asli review na ho, koi star rating ya ginti nahi.
2. Kaam poora hone ke baad agla sambandhit tool aur guide sujhana, taaki log ek page dekh kar na chale jayein.
3. Homepage ke "Start Free" ko wapas seedha public tool par bhejna ya registration par rakhna — aapka faisla. Pehli click par account maangna naye visitors ko rok sakta hai.

Jo aapko karna hoga: asli logon ko tagged link se tool azmaane bhejna (pehle bana hua 10-tester plan), aur Search Console mein mukhya pages ka dobara crawl maangna. Nakli visits ya click kabhi nahi.

## Publish aur review

1. Backend chalu hai ya nahi, yeh sabse pehle jaanchna; band ho to aapko Cloud credits/resume karna hoga, tabhi publish hoga.
2. Sab badlav publish karke live site par 15 pages ka title, text aur canonical dobara jaanchna.
3. Review 28 Dec ko turant na maangein. Live hone ke baad 2–3 hafte asli visitors aur Google crawl aane dein, phir request karein — warna attempt phir zaya ho sakta hai.

## Technical details

- Per-route static HTML: `vite build` ke baad ek postbuild script jo `getAllTools()`, `TOOL_SEO`, guide data, blog collections aur static pages se `dist/<route>/index.html` banaye (title, meta description, canonical, H1, guide/article text `#static-fallback` mein). Ginti 50,000 files ki seema se bahut neeche (~250 pages). React mount hone par fallback pehle ki tarah hatega.
- Blog: `src/data/blogExtra/part1–6.json` mein content badhana; listing aur resolver wahi rahenge.
- Guides: `src/lib/toolGuides*.ts` mein naye typed entries; `adsRoutes.isAdRoute` aur dikhne wale guide ko ek hi resolver se jodna (gotcha #6) taaki ad sirf guide wale pages par aaye.
- Noindex + sitemap: ek shared "indexable routes" list jo `ToolHead`, sitemap generator aur prerender teeno use karein.
- `index.html`: og:image:alt aur JSON-LD description ko `TOOL_COUNT` se build ke waqt bharna.
- `src/lib/changelog.ts`: git history se December entries.
- Tests: indexable list ↔ sitemap parity, har indexable tool ka guide maujood, blog minimum length, prerender output mein unique titles.
- Homepage FAQ ka `index.html` wala alag copy (gotcha #1) prerender ke saath resolved FAQ se banega.

## Optional ideas

- Hindi blog articles ke liye alag `/hi/blog` suchi.
- Admin mein reviews moderate karne ka page.
