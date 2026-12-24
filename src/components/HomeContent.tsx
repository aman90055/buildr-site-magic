import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, ShieldCheck, Cloud, Brain } from "lucide-react";
import type { HomepageContent } from "@/lib/homepageContent";
import HomeReveal from "@/components/HomeReveal";
const tasks = [
  { to: "/merge", job: "Send several files as one", tool: "Merge PDF", text: "Add the PDFs, drag them into order and download one file. Whole files are reordered, not single pages." },
  { to: "/compress", job: "An attachment is too large", tool: "Compress PDF", text: "Try the lighter setting first. Stronger settings can turn pages into images, so check the text afterwards." },
  { to: "/split", job: "You only need some pages", tool: "Split PDF", text: "Enter page ranges such as 1-3 or 7 and save just those pages as a new PDF." },
  { to: "/image-to-pdf", job: "Photos of notes or receipts", tool: "Image to PDF", text: "Put JPG or PNG photos in order and save them as PDF pages." },
  { to: "/image-to-text", job: "Copy text out of a picture", tool: "Image to Text", text: "The image is sent to an online service that reads it. Proofread names, numbers and dates." },
  { to: "/sign-pdf", job: "A form needs your signature", tool: "Sign PDF", text: "Draw or type a signature and place it on the page. It is a visual signature, not a certificate-based one." },
];
const cards = [
  { icon: ShieldCheck, tone: "bg-brand-green/10 text-brand-green", title: "Local PDF processing", text: "Merge, Split and Compress run in your browser. No sign-in is needed; device memory affects large files." },
  { icon: Cloud, tone: "bg-brand-blue/10 text-brand-blue", title: "Signed-in storage", text: "When signed in, completed Merge, Split and Compress PDFs also save to your private account storage and history." },
  { icon: Brain, tone: "bg-brand-purple/10 text-brand-purple", title: "Online AI & OCR", text: "Submitted text or images go to an online AI service. Sign-in, request limits and input limits depend on the tool." },
];
const HomeContent = ({ sections, faqs }: Pick<HomepageContent, "sections" | "faqs">) => (
  <>
    {sections.taskGuide && <HomeReveal variant="slide"><section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24" aria-labelledby="task-guide-heading">
      <h2 id="task-guide-heading" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Not sure which tool? Start from the job.</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Six common document jobs, the tool that does each one, and what to check before you share the result.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map(task => (
          <li key={task.to} className="home-task-card rounded-2xl border border-border/70 bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{task.job}</p>
            <h3 className="mt-2 font-display text-lg font-semibold">{task.tool}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{task.text}</p>
            <Link to={task.to} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline" aria-label={`Open ${task.tool} — ${task.job}`}>Open {task.tool}<ArrowRight className="h-4 w-4" /></Link>
          </li>
        ))}
      </ul>
    </section></HomeReveal>}
    {sections.privacy && <HomeReveal variant="scale"><section className="home-privacy border-y border-border/60 py-16 sm:py-20" aria-labelledby="privacy-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="privacy-heading" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Your files. Clear choices.</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Three things happen to a document here, depending on the tool you open.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {cards.map(({ icon: Icon, tone, title, text }) => (
            <div key={title} className="home-privacy-card rounded-2xl border border-border/70 bg-card p-6 backdrop-blur-sm">
              <span className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <Link to="/privacy" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">Read our privacy policy<ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section></HomeReveal>}
    {sections.faq && <><HomeReveal><section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24" aria-labelledby="home-faq-heading">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <h2 id="home-faq-heading" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Before you start</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">Straight answers on cost, storage, quality and what a converted file keeps.</p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/help" className="text-primary hover:underline">Help center</Link>
            <Link to="/support" className="text-primary hover:underline">Contact support</Link>
            <Link to="/blog" className="text-primary hover:underline">Document guides</Link>
          </div>
        </div>
        <Accordion type="single" collapsible className="rounded-2xl border border-border/70 bg-card px-6 backdrop-blur-sm">
          {faqs.map(({ q, a }, index) => (
            <AccordionItem key={q} value={`home-faq-${index}`}>
              <AccordionTrigger className="text-left">{q}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section></HomeReveal>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) }} /></>}
  </>
);
export default HomeContent;
