import { useEffect, useRef, useState } from "react";
import homeLoop from "@/assets/docunova-home-loop.asset.json";
import { Button } from "@/components/ui/button";
import { ArrowRight, Files, ShieldCheck, Check, Scissors, Minimize2, Pause, Play, Upload, Download, SlidersHorizontal, Sparkles, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { trackCTA } from "@/lib/analytics";
import { getStartFreePath } from "@/lib/homeAccess";
import { useAuth } from "@/hooks/useAuth";
import workspace from "@/assets/home-document-workspace.jpg";
import type { HomepageContent } from "@/lib/homepageContent";

const studioTools = [
  { title: "Merge PDF", caption: "Bring your documents together", path: "/merge", icon: Files, file: "combined-document.pdf", label: "Combine files", tone: "text-primary bg-primary/10" },
  { title: "Split PDF", caption: "Keep just the pages you need", path: "/split", icon: Scissors, file: "selected-pages.pdf", label: "Choose pages", tone: "text-brand-cyan bg-brand-cyan/10" },
  { title: "Compress PDF", caption: "Prepare a lighter attachment", path: "/compress", icon: Minimize2, file: "ready-to-send.pdf", label: "Adjust size", tone: "text-brand-green bg-brand-green/10" },
];

const Hero = ({ content, motionPaused = false, onToggleMotion }: { content: HomepageContent["hero"]; motionPaused?: boolean; onToggleMotion?: () => void }) => {
  const { user } = useAuth();
  const startFreePath = getStartFreePath(Boolean(user));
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
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, [playBackground, motionPaused]);
  return (
  <section className="home-hero relative isolate overflow-hidden border-b border-border/60" aria-labelledby="home-heading">
    <img src={workspace} alt="" width={1536} height={768} className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-[0.06]" />
    {playBackground && !motionPaused && <video ref={videoRef} data-testid="home-background-video" autoPlay muted loop playsInline preload="metadata" poster={workspace} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-[0.12]">
      <source src={homeLoop.url} type="video/mp4" />
    </video>}
    <div className="home-hero-wash absolute inset-0 -z-10" />
    <div className="home-orbit home-orbit-one" aria-hidden="true" />
    <div className="home-orbit home-orbit-two" aria-hidden="true" />
    <div className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:pt-20">
      <div className="home-hero-copy mx-auto max-w-3xl text-center">
        <p className="home-glass-badge mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card px-4 py-2 text-xs font-medium text-primary sm:text-sm">
          <Sparkles className="h-4 w-4 shrink-0" />{content.eyebrow}
        </p>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Less paperwork. More possibility.</p>
        <h1 id="home-heading" className="font-display text-[2.65rem] font-bold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
          <span className="home-heading-gradient text-gradient">{content.headline}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{content.intro}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="home-primary-cta h-14 rounded-full px-8 shadow-lg shadow-primary/20">
            <Link to={startFreePath} onClick={() => trackCTA("Start Free", "hero", startFreePath)}>{content.ctaLabel}<ArrowRight /></Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="h-14 rounded-full border-border bg-card px-8">
            <a href="#tools" onClick={() => trackCTA("Browse tools", "hero", "#tools")}>Browse tools</a>
          </Button>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-foreground">
          <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-brand-green" />No sign-in for core PDF tools</span>
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-green" />Browser-based PDF processing</span>
        </div>
      </div>
      <div className="home-studio-shell mx-auto mt-10 max-w-5xl rounded-[2rem] p-4 sm:mt-12 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><Files className="h-4 w-4" /></span><div><p className="font-display text-sm font-semibold">Your document studio</p><p className="mt-0.5 text-[11px] text-muted-foreground">Pick a tool. Make room for what matters.</p></div></div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1.5 text-[10px] font-medium text-muted-foreground"><ShieldCheck className="h-3.5 w-3.5 text-primary" />Core tools run in your browser</span>
        </div>
      <div className="home-studio grid gap-4 sm:grid-cols-3 sm:gap-5" aria-label="Document studio shortcuts">
        {studioTools.map(({ title, caption, path, icon: Icon, file, label, tone }, index) => (
          <Link key={path} to={path} className="home-studio-card group relative flex flex-col rounded-[1.5rem] border border-border bg-card p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:p-6" style={{ animationDelay: `${index * -1.5}s` }}>
            <div className="mb-5 flex items-center justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span><span className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">0{index + 1}</span></div>
            <div aria-hidden="true" className="home-studio-paper relative mx-auto mb-5 h-32 w-24 rounded-lg border border-border bg-background p-3 shadow-sm">
              <div className={`mb-4 inline-flex rounded px-1.5 py-1 text-[9px] font-bold ${tone}`}>PDF</div>
              <div className="space-y-2"><div className="h-1.5 rounded-full bg-muted" /><div className="h-1.5 w-4/5 rounded-full bg-muted" /><div className="h-1.5 rounded-full bg-muted" /><div className="h-1.5 w-3/5 rounded-full bg-primary/15" /></div>
              <span className="absolute -bottom-2 -right-3 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-brand-green"><Check className="h-3.5 w-3.5" /></span>
            </div>
            <p aria-hidden="true" className="mb-4 truncate text-center text-[10px] text-muted-foreground">{file}</p>
            <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{caption}</p>
            <span className="mt-5 inline-flex items-center justify-between border-t border-border pt-4 text-xs font-semibold text-primary">{label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transform-none" /></span>
          </Link>
        ))}
      </div>
        <Link to="/assistant" className="home-assistant-rail mt-6 flex items-center gap-3 rounded-2xl p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:px-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Sparkles className="h-5 w-5" /></span>
          <div className="min-w-0 flex-1"><p className="text-sm font-semibold">A little guidance, when you need it.</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Ask the AI assistant about Docunova tools and how to get started.</p></div>
          <MessageCircle className="h-5 w-5 shrink-0 text-primary" />
        </Link>
      </div>
      <p className="mx-auto mt-7 max-w-2xl text-center text-[11px] leading-relaxed text-muted-foreground">{content.note}</p>
    </div>
    <div className="mx-auto max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
      <div className="home-workflow grid gap-4 rounded-2xl border border-border/70 bg-card/85 p-5 backdrop-blur-sm sm:grid-cols-3 sm:gap-6 sm:p-6">
        {[
          { icon: Upload, title: "01 / Choose your files", text: "Open a tool and add your documents." },
          { icon: SlidersHorizontal, title: "02 / Make it yours", text: "Set the order, pages or output options." },
          { icon: Download, title: "03 / Check & download", text: "Review the result before you share it." },
        ].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-center gap-3"><span className="home-step-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5 text-primary"><Icon className="h-5 w-5" /></span><div><p className="text-xs font-semibold">{title}</p><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p></div></div>)}
      </div>
      {onToggleMotion && <div className="mt-4 flex justify-end"><Button variant="ghost" size="sm" onClick={onToggleMotion} className="gap-2 text-xs text-muted-foreground">{motionPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}{motionPaused ? "Resume animations" : "Pause animations"}</Button></div>}
    </div>
  </section>
  );
};
export default Hero;
