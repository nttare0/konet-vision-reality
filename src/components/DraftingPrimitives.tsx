import { ReactNode, useEffect, useId, useRef, useState } from "react";

/**
 * Minimalist 2px fixed top scroll-progress hairline with smooth lerp.
 */
export const ScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) return;

    let current = 0;
    let raf = 0;

    const tick = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      const target = Math.max(0, Math.min(1, window.scrollY / max));
      current += (target - current) * 0.16;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${current.toFixed(4)})`;
      }

      if (Math.abs(target - current) > 0.002) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-[#FA3600] origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
};

/**
 * Hairline horizontal divider that draws smoothly from left to right when visible.
 */
export const RuleReveal = ({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setDrawn(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full bg-[#DCDAD3] origin-left ${className}`}
      style={{
        transform: drawn ? "scaleX(1)" : "scaleX(0)",
        transition: `transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    />
  );
};

/**
 * Minimalist scroll-triggered reveal (fade + subtle 14px upward settle).
 */
export const Reveal = ({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(14px)",
        transition: `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Masked architectural word-by-word headline entrance.
 */
export const WordReveal = ({
  text,
  className = "",
  as: Tag = "h2",
  immediate = false,
  staggerMs = 30,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  immediate?: boolean;
  staggerMs?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setActive(true);
      return;
    }

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setActive(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  return (
    <div ref={ref}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
          >
            <span
              className={active ? "inline-block animate-word-rise" : "inline-block opacity-0 translate-y-full"}
              style={
                active
                  ? { animationDelay: `${Math.min(idx * staggerMs, 360)}ms` }
                  : undefined
              }
            >
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
};

/**
 * Scroll-driven sketch -> full photo transition with smooth lerped curved ink-drip SVG mask.
 * Pure, distraction-free image frame.
 */
export const InkDripReveal = ({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[4/3]",
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.2);
  const rawId = useId().replace(/:/g, "");
  const clipId = `ink-clip-${rawId}`;

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setProgress(1.3);
      return;
    }

    let current = 0.2;
    let target = 0.2;
    let raf = 0;

    const measureTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh * 0.9 - rect.top) / (vh * 0.68);
      target = Math.max(0.1, Math.min(1.32, raw));
    };

    const tick = () => {
      measureTarget();
      const diff = target - current;
      current += diff * 0.14;
      setProgress(current);

      if (Math.abs(diff) > 0.004) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measureTarget();
    current = target;
    setProgress(current);

    window.addEventListener("scroll", startLoop, { passive: true });
    window.addEventListener("resize", startLoop, { passive: true });
    return () => {
      window.removeEventListener("scroll", startLoop);
      window.removeEventListener("resize", startLoop);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const edgeY = Math.min(1.32, progress * 0.92);
  const dipY = Math.min(
    1.46,
    edgeY + 0.16 * Math.sin(Math.min(progress, 1) * Math.PI)
  );
  const photoScale = 1.03 - Math.min(1, progress) * 0.03;

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden bg-[#EAE8E1] ${aspectClass} ${className}`}
    >
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d={`M -0.05,-0.05 L 1.05,-0.05 L 1.05,${edgeY.toFixed(3)} Q 0.75,${(
                edgeY + 0.045
              ).toFixed(3)} 0.5,${dipY.toFixed(3)} Q 0.25,${(edgeY + 0.03).toFixed(
                3
              )} -0.05,${edgeY.toFixed(3)} Z`}
            />
          </clipPath>
        </defs>
      </svg>

      {/* Monochrome sketch underlayer */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover grayscale contrast-[1.7] brightness-[1.25] opacity-25"
      />

      {/* Full photograph revealed smoothly */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-transform duration-300 ease-out"
          style={{ transform: `scale(${photoScale.toFixed(4)})` }}
        />
      </div>
    </div>
  );
};
