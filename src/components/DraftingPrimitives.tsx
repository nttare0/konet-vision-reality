import { ReactNode, useEffect, useId, useRef, useState } from "react";

export const CrosshairMark = ({
  className = "",
  accent = false,
}: {
  className?: string;
  accent?: boolean;
}) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none select-none inline-flex items-center justify-center w-3 h-3 font-mono-tech text-[10px] leading-none ${
      accent ? "text-[#FA3600]" : "text-[#B3B3AF]"
    } ${className}`}
  >
    +
  </span>
);

/**
 * Full-viewport 2D canvas cursor: 8px #FA3600 square + smooth fading tail on desktop >=992px.
 */
export const DraftingCursor = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 992px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mqDesktop.matches || mqReduced.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const trail: Array<{ x: number; y: number }> = [];
    const MAX_POINTS = 14;
    let pointerX = -100;
    let pointerY = -100;
    let cursorSize = 8;
    let isHoverInteractive = false;
    let rafId: number | null = null;
    let lastMoveTime = 0;

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (pointerX < -20 || pointerY < -20) {
        rafId = null;
        return;
      }

      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const t = i / trail.length;
        ctx.strokeStyle = `rgba(250, 54, 0, ${(t * t * 0.6).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      const targetSize = isHoverInteractive ? 12 : 8;
      cursorSize += (targetSize - cursorSize) * 0.25;

      ctx.fillStyle = isHoverInteractive ? "#282828" : "#FA3600";
      ctx.fillRect(
        pointerX - cursorSize / 2,
        pointerY - cursorSize / 2,
        cursorSize,
        cursorSize
      );

      if (isHoverInteractive) {
        ctx.strokeStyle = "#FA3600";
        ctx.lineWidth = 1;
        ctx.strokeRect(
          pointerX - cursorSize / 2 - 3,
          pointerY - cursorSize / 2 - 3,
          cursorSize + 6,
          cursorSize + 6
        );
      }

      if (performance.now() - lastMoveTime > 240 && trail.length > 0) {
        trail.shift();
      }

      if (
        trail.length > 1 ||
        performance.now() - lastMoveTime <= 240 ||
        Math.abs(targetSize - cursorSize) > 0.2
      ) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      lastMoveTime = performance.now();
      trail.push({ x: pointerX, y: pointerY });
      if (trail.length > MAX_POINTS) trail.shift();

      const target = e.target as HTMLElement | null;
      isHoverInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );

      if (rafId === null) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onLeave = () => {
      pointerX = -100;
      pointerY = -100;
      trail.length = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[90] hidden lg:block"
    />
  );
};

/**
 * Minimalist scroll-triggered container reveal (fade + subtle 16px upward settle).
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
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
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
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.65s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Masked architectural word-by-word headline entrance triggered on scroll or immediately.
 */
export const WordReveal = ({
  text,
  className = "",
  as: Tag = "h2",
  immediate = false,
  staggerMs = 34,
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
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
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
                  ? { animationDelay: `${Math.min(idx * staggerMs, 420)}ms` }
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
 * Scroll-driven line-sketch -> full photo transition with smooth lerped curved ink-drip SVG mask.
 * Clean, minimalist presentation without overlaid UI pills.
 */
export const InkDripReveal = ({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[4/3]",
  showSun = false,
}: {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  showSun?: boolean;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0.18);
  const rawId = useId().replace(/:/g, "");
  const clipId = `ink-clip-${rawId}`;

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setProgress(1.3);
      return;
    }

    let current = 0.18;
    let target = 0.18;
    let raf = 0;

    const measureTarget = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const raw = (vh * 0.9 - rect.top) / (vh * 0.7);
      target = Math.max(0.08, Math.min(1.32, raw));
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
    edgeY + 0.17 * Math.sin(Math.min(progress, 1) * Math.PI)
  );
  const photoScale = 1.035 - Math.min(1, progress) * 0.035;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border border-[#B3B3AF] bg-[#F4F3EF] ${aspectClass} ${className}`}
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

      {/* Base architectural sketch underlayer */}
      <div className="absolute inset-0">
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover grayscale contrast-[1.8] brightness-[1.28] opacity-30"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(40,40,40,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(40,40,40,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {showSun && (
          <div
            aria-hidden="true"
            className="absolute top-6 right-6 w-20 h-20 rounded-full bg-[#FA3600]/75 mix-blend-multiply"
          />
        )}
      </div>

      {/* Finished photograph revealed smoothly from top */}
      <div
        className="absolute inset-0"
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
