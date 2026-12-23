import { ExternalLink, Sparkles, Rocket, Palette, type LucideIcon } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { AV_WEBSERVICES_URL } from "@/lib/externalLinks";
import { useAdStatus } from "@/lib/adFree";
import avLogo from "@/assets/av-web-services-logo.asset.json";
import lovableLogo from "@/assets/lovable-service-logo.asset.json";
import canvaLogo from "@/assets/canva-service-logo.asset.json";

export interface PromoCard {
  id: string;
  badge?: string;
  title: string;
  description: string;
  url: string;
  cta: string;
  icon: LucideIcon;
  logo?: { src: string; alt: string };
  accent: string; // tailwind gradient classes for icon bg
  glow: string; // tailwind class for blob color
}

const defaultCards: PromoCard[] = [
  {
    id: "set-av-profile",
    badge: "New",
    title: "Set AV Profile",
    description:
      "Explore AV Web Services and the founder’s website projects.",
    url: AV_WEBSERVICES_URL,
    cta: "Visit Site",
    icon: Sparkles,
    logo: { src: avLogo.url, alt: "AV Web Services logo" },
    accent: "from-brand-cyan to-brand-blue shadow-primary/10",
    glow: "bg-brand-cyan/10",
  },
  {
    id: "build-with-lovable",
    badge: "Featured",
    title: "Build with Lovable",
    description:
      "Explore Lovable for creating websites and apps with AI.",
    url: "https://lovable.dev/",
    cta: "Try Free",
    icon: Rocket,
    logo: { src: lovableLogo.url, alt: "Lovable logo" },
    accent: "from-brand-purple to-brand-pink shadow-primary/10",
    glow: "bg-brand-purple/10",
  },
  {
    id: "design-tools",
    badge: "Popular",
    title: "Design Toolkit",
    description:
      "Explore Canva for presentations, graphics and other design projects.",
    url: "https://www.canva.com/",
    cta: "Explore",
    icon: Palette,
    logo: { src: canvaLogo.url, alt: "Canva logo" },
    accent: "from-brand-orange to-brand-pink shadow-primary/10",
    glow: "bg-brand-orange/10",
  },
];

interface PromoCardsProps {
  className?: string;
  cards?: PromoCard[];
  location?: string;
  heading?: string;
}

const PromoCards = ({
  className = "",
  cards = defaultCards,
  location = "home",
  heading = "Sponsored",
}: PromoCardsProps) => {
  const adStatus = useAdStatus();
  const handleClick = (card: PromoCard, index: number) => {
    const isBrowser = typeof window !== "undefined";
    const width = isBrowser ? window.innerWidth : 0;
    const device = width === 0 ? "unknown" : width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop";
    trackEvent("promo_card_click", {
      promo_id: card.id,
      promo_title: card.title,
      href: card.url,
      location,
      index,
      device,
      viewport_width: width,
      page_url: isBrowser ? window.location.href : "",
      page_path: isBrowser ? window.location.pathname : "",
      referrer: isBrowser ? document.referrer : "",
    });
  };

  if (adStatus !== "ads") return null;

  return (
    <section className={`w-full ${className}`} aria-label="Sponsored promotions">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4 text-center">
          {heading}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch justify-items-stretch">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <a
                key={card.id}
                href={card.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() => handleClick(card, index)}
                onAuxClick={(e) => {
                  if (e.button === 1) handleClick(card, index);
                }}
                className="group relative flex h-full w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 motion-reduce:transform-none motion-reduce:transition-none"
                data-promo-id={card.id}
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
                <div
                  className={`pointer-events-none absolute -top-16 -right-16 sm:-top-20 sm:-right-20 w-40 h-40 sm:w-56 sm:h-56 rounded-full blur-3xl transition-colors ${card.glow} group-hover:opacity-80`}
                />
                <div
                  className={`pointer-events-none absolute -bottom-16 -left-16 sm:-bottom-20 sm:-left-20 w-40 h-40 sm:w-56 sm:h-56 rounded-full blur-3xl opacity-60 ${card.glow}`}
                />

                <div className="relative flex flex-col gap-4 p-5 sm:p-6 h-full w-full">
                  <div className="relative flex h-28 items-center justify-center rounded-xl border border-border bg-card sm:h-32">
                    {card.logo ? (
                      <img
                        src={card.logo.src}
                        alt={card.logo.alt}
                        width={80}
                        height={80}
                        loading="lazy"
                        decoding="async"
                        className="h-20 w-20 object-contain"
                      />
                    ) : (<div
                      className={`flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${card.accent} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                    </div>)}
                    {card.badge && (
                      <span className="absolute right-2 top-2 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-secondary border border-border text-foreground/80">
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-foreground mb-1.5 break-words">
                      {card.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed break-words">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary/5 border border-primary/15 backdrop-blur-md text-sm font-semibold text-foreground group-hover:bg-primary/10 group-hover:border-primary/30 transition-all w-full sm:w-fit">
                    {card.cta}
                    <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PromoCards;
