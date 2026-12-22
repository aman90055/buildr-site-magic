import { useEffect, useRef, useState, type ReactNode } from "react";

/** Content stays visible even if observation or motion is unavailable. */
const HomeReveal = ({ children, className = "", variant = "rise" }: { children: ReactNode; className?: string; variant?: "rise" | "slide" | "scale" }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`home-reveal ${className}`} data-reveal={variant} data-revealed={revealed}>{children}</div>;
};
export default HomeReveal;