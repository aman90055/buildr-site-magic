export type ChangeTag = "feature" | "fix" | "improvement" | "accuracy";

export interface ChangelogEntry {
  /** ISO date (YYYY-MM-DD) the change was made. */
  date: string;
  title: string;
  tags: ChangeTag[];
  items: string[];
}

/** Newest first. Only list changes that actually shipped in the app. */
export const CHANGELOG: ChangelogEntry[] = [
  { date: "2026-12-29", title: "Refund requests are individually reviewed", tags: ["accuracy"], items: ["Removed unverified fixed refund windows, unconditional approval and processing-time promises. Requests are reviewed using payment details."] },
  { date: "2026-12-25", title: "More useful guides and clearer editorial standards", tags: ["accuracy", "improvement"], items: ["Added 20 operation-specific guides with practical checks and limitations.", "Expanded 45 articles with worked scenarios and checks; examples are illustrative, not testimonials.", "Corrected account-storage omissions and removed unsupported editorial-review and competitor claims."] },
  { date: "2026-12-24", title: "Registration entry points", tags: ["fix"], items: ["Get Started in the header and compact menu and the opening Start Free button open registration. Direct tool links remain public."] },
  { date: "2026-12-23", title: "White homepage and clearer promotion cards", tags: ["improvement"], items: ["Refined the document studio and added authentic service logos to the three labelled promotion cards."] },
  { date: "2026-12-21", title: "White-only appearance", tags: ["improvement"], items: ["The site stays in light mode even with a saved dark preference. Homepage motion can be paused."] },
  { date: "2026-12-17", title: "Shared tool-page branding", tags: ["improvement"], items: ["Tool navigation uses the shared Docunova logo with a depth effect."] },
  { date: "2026-12-15", title: "Compact menu cleanup", tags: ["fix"], items: ["Updated the menu logo and removed the duplicate close control."] },
  { date: "2026-12-14", title: "Consistent modern brand artwork", tags: ["improvement"], items: ["Applied the folded-document logo across the header, assistant and browser icons."] },
  { date: "2026-12-13", title: "Practical examples and matching donation details", tags: ["accuracy", "improvement"], items: ["Expanded eight priority guides with illustrative scenarios and output checks.", "Donation QR and payment links use the same approved UPI ID."] },
  { date: "2026-12-11", title: "Share a tool, not a private file", tags: ["feature"], items: ["Tool sharing uses public canonical addresses with copy and social options."] },
  { date: "2026-12-10", title: "Conversion guides and lighter page loading", tags: ["fix", "accuracy"], items: ["Improved PDF-to-Excel, PowerPoint, comparison and repair guides.", "Deferred unused guide and QR downloads and released PDF-to-PowerPoint rendering buffers after use."] },
  {
    date: "2026-12-01",
    title: "50 new how-to articles",
    tags: ["feature", "accuracy"],
    items: [
      "Added 35 English and 15 Hinglish guides for specific tools, each with steps, honest limitations and short FAQs.",
      "Articles link to the tools they describe and list related reading.",
      "Removed an unsupported \"90% smaller\" promise from two older article titles.",
    ],
  },
  {
    date: "2026-11-18",
    title: "Premium with real benefits",
    tags: ["feature", "accuracy"],
    items: [
      "Signed-in Premium users now see no ads on any page.",
      "The Premium page lists only what paid plans actually include, and UPI payments go to the same ID as donations.",
    ],
  },
  {
    date: "2026-11-16",
    title: "Donations and cleaner company pages",
    tags: ["feature", "accuracy"],
    items: [
      "Donate dialog now shows a UPI QR code built from the same UPI ID shown beside it, so the code and the ID always match.",
      "Removed placeholder pages for an unreleased developer API, integrations marked \"coming soon\", partner programmes and job listings. Old links now open the closest real page.",
      "Fixed dashboard shortcuts that pointed to missing Protect PDF and Edit PDF pages.",
      "Removed star ratings that did not come from real reviews, plus figures we could not back up such as \"100+ languages\", \"up to 90% smaller\" and a competitor comparison table.",
      "Workspace page no longer advertises shared folders, version history or share links, which do not exist yet.",
      "This changelog and the roadmap were rewritten to list only real, dated changes.",
    ],
  },
  {
    date: "2026-11-06",
    title: "New homepage",
    tags: ["improvement"],
    items: [
      "Searchable tool list with one card per working tool, category filters, favourites and recently used tools.",
      "Short privacy section explaining which tools run in your browser, which save results to your account and which use an online AI service.",
      "Plain answers to common questions before you start.",
    ],
  },
  {
    date: "2026-11-05",
    title: "Layout fixes on laptops, tablets and phones",
    tags: ["fix"],
    items: [
      "Sign In and Get Started no longer slide off the edge of the top bar on laptop screens.",
      "The menu button sits at the right edge of the top bar on every screen size.",
      "New homepage title and description in search results.",
    ],
  },
  {
    date: "2026-11-03",
    title: "Corrected FAQ and privacy wording",
    tags: ["accuracy"],
    items: [
      "Removed FAQ claims we could not back up about one-hour file deletion, 14-day refunds, GDPR compliance and 90% compression.",
      "Explained that signed-in users' Merge, Split and Compress results are saved to private account storage.",
      "Compress PDF no longer promises a fixed percentage; results depend on the file.",
    ],
  },
  {
    date: "2026-11-01",
    title: "Invoice Generator fix",
    tags: ["fix"],
    items: [
      "Invoices failed to generate because the PDF font could not print the ₹ sign. Amounts are now written as INR and the download works.",
    ],
  },
  {
    date: "2026-10-31",
    title: "Support chat",
    tags: ["feature"],
    items: [
      "Signed-in users can ask questions at /support. Answers come from our help pages and your own plan or job history.",
      "When the assistant is unsure, or you ask for a person, the conversation is passed to the site owner.",
    ],
  },
  {
    date: "2026-10-30",
    title: "Step-by-step guides",
    tags: ["improvement", "accuracy"],
    items: [
      "Added practical guides under Merge PDF, Compress PDF, Split PDF and Image to Text: steps, common uses, limits and FAQs.",
      "Removed unsupported Image to Text claims such as \"100+ languages\" and \"unlimited\".",
    ],
  },
  {
    date: "2026-10-19",
    title: "Tool repairs",
    tags: ["fix"],
    items: [
      "PDF to Word, Excel and PowerPoint now produce real DOCX, XLSX and PPTX files. PDF to EPUB was added.",
      "Protect and unlock PDF now apply and remove real passwords.",
      "Repaired Compare PDF, text redaction and the repair fallback for damaged files.",
      "Fixed a blank page some signed-in users saw on tool pages.",
    ],
  },
  {
    date: "2026-10-17",
    title: "Clear free access",
    tags: ["accuracy"],
    items: [
      "Start Free now opens Merge PDF straight away; no sign-in is needed for the PDF tools.",
      "Removed homepage wording that mixed free and paid promises.",
    ],
  },
  {
    date: "2026-10-16",
    title: "Ads and consent",
    tags: ["improvement"],
    items: [
      "Ads load only on content pages, and only after you accept marketing cookies. Tool workspaces stay ad-free.",
      "Added Microsoft sign-in alongside email and Google.",
    ],
  },
  {
    date: "2026-09-24",
    title: "Shorter, tool-specific guides",
    tags: ["improvement"],
    items: [
      "Replaced repeated long-form text on tool pages with brief instructions written for each tool.",
      "The homepage's main text and tool links now load even before the app finishes starting.",
    ],
  },
  {
    date: "2026-09-20",
    title: "Clearer page titles",
    tags: ["improvement"],
    items: ["Every tool page now has its own title, description and heading instead of a shared template."],
  },
];
