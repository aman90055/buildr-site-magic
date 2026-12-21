import { useEffect, useRef, useState } from "react";
import homeLoop from "@/assets/docunova-home-loop.asset.json";
import { Button } from "@/components/ui/button";
import { ArrowRight, Files, GripVertical, ShieldCheck, Sparkles, Check, FileCheck2 } from "lucide-react";
import { Link } from "react-router-dom";
import { trackCTA } from "@/lib/analytics";
import { PUBLIC_PDF_START_PATH } from "@/lib/homeAccess";
import workspace from "@/assets/home-document-workspace.jpg";
import type { HomepageContent } from "@/lib/homepageContent";

const queue = [
  { name: "assignment-part-1.pdf", pages: 12, tone: "bg-brand-blue/10 text-brand-blue" },
  { name: "lecture-notes-scan.pdf", pages: 8, tone: "bg-brand-cyan/10 text-brand-cyan" },
  { name: "cover-page.pdf", pages: 1, tone: "bg-brand-green/10 text-brand-green" },
];

const Hero = ({ content }: { content: HomepageContent["hero"] }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playBackground, setPlayBackground] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlayBackground(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const update = () => {
      if (document.hidden) video.pause();
      else void video.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [playBackground]);
  return (
  <section className="home-hero relative isolate overflow-hidden border-b border-border/60" aria-labelledby="home-heading">
    <img src={workspace} alt="" width={1536} height={768} className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-[0.12] dark:opacity-[0.07]" />
    {playBackground && <video ref={videoRef} data-testid="home-background-video" autoPlay muted loop playsInline preload="metadata" poster={workspace} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-25 dark:opacity-10">
      <source src={homeLoop.url} type="video/mp4" />
    </video>}
    <div className="home-hero-wash absolute inset-0 -z-10" />
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-24">
      <div className="max-w-2xl">
        <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-xs font-medium text-primary sm:text-sm">
          <Files className="h-4 w-4 shrink-0" />{content.eyebrow}
        </p>
        <h1 id="home-heading" className="font-display text-[2.8rem] font-bold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-[4.6rem]">
          <span className="mb-4 block text-base font-semibold tracking-normal text-foreground/70">Made simple. Made for you.</span>
          <span className="text-gradient">{content.headline}</span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          {content.intro}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="h-14 rounded-xl px-7 shadow-lg shadow-primary/20">
            <Link to={PUBLIC_PDF_START_PATH} onClick={() => trackCTA("Start Free", "hero", PUBLIC_PDF_START_PATH)}>{content.ctaLabel}<ArrowRight /></Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-14 rounded-xl border-border bg-card/80 px-7">
            <a href="#tools" onClick={() => trackCTA("Browse tools", "hero", "#tools")}>Browse tools</a>
          </Button>
        </div>
        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs text-foreground">
          <span className="inline-flex items-center gap-2 py-1"><Check className="h-4 w-4 text-brand-green" />No sign-in for core PDF tools</span>
          <span className="inline-flex items-center gap-2 py-1"><ShieldCheck className="h-4 w-4 text-brand-green" />Browser-based PDF processing</span>
        </div>
        <p className="mt-5 max-w-lg text-[11px] leading-relaxed text-muted-foreground">{content.note}</p>
      </div>
      <div aria-hidden="true" className="home-preview relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="home-preview-frame rounded-[1.75rem] border border-border/80 bg-card/90 p-5 shadow-2xl shadow-primary/10 backdrop-blur-xl sm:p-7">
          <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
            <span className="flex gap-1.5">{[1, 2, 3].map(dot => <span key={dot} className="h-2 w-2 rounded-full bg-muted-foreground/25" />)}</span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">Your document workspace</span>
          </div>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><Files className="h-4 w-4" /></span>
              <div>
                <p className="font-display text-sm font-semibold">Merge PDF</p>
                <p className="text-xs text-muted-foreground">3 files · 21 pages</p>
              </div>
            </div>
            <span className="rounded-full bg-brand-green/10 px-2.5 py-1 text-xs font-medium text-brand-green">Ready</span>
          </div>
          <ul className="space-y-3">
            {queue.map((file) => (
              <li key={file.name} className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/70 px-3 py-3.5">
                <GripVertical className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold ${file.tone}`}>PDF</span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{file.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{file.pages} page{file.pages === 1 ? "" : "s"}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-primary/5 px-3 py-3.5">
            <span className="text-xs text-muted-foreground">Order you set, in one file</span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">Merge files<ArrowRight className="h-3 w-3" /></span>
          </div>
        </div>
        <div className="absolute -right-3 -top-5 hidden items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:flex">
          <span className="rounded-xl bg-brand-green/10 p-2 text-brand-green"><FileCheck2 className="h-5 w-5" /></span>
          <div><p className="text-xs font-semibold">A little less paperwork.</p><p className="mt-0.5 text-[10px] text-muted-foreground">A lot more possibility.</p></div>
        </div>
        <div className="absolute -bottom-4 -left-3 hidden items-center gap-2 rounded-xl border border-border/60 bg-card/90 px-3 py-2 text-xs shadow-lg backdrop-blur-xl sm:flex">
          <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />Illustrative merge preview
        </div>
      </div>
    </div>
  </section>
  );
};
export default Hero;
