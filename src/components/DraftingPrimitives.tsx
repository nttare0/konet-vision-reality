import { useEffect, useId, useRef, useState } from "react";

export const CrosshairMark = ({
  className = "",
  accent = false,
}: {
  className?: string;
  accent?: boolean;
}) => (
  <span
    aria-hidden="true"
    className={`pointer-events-none select-none inline-flex items-center justify-center w-3 h-3 font-mono-tech text-[11px] leading-none ${
      accent ? "text-[#FA3600]" : "text-[#72726F]"
    } ${className}`}
  >
    +
  </span>
);

/**
 * Full-viewport 2D canvas cursor: 9px #FA3600 square + fading tail on desktop >=992px.
 * Halts requestAnimationFrame when pointer rests to avoid idle CPU load.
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
    let isHoverInteractive = false;
    let rafId: number | null = null;
    let lastMoveTime = 0;

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (pointerX < -20 || pointerY < -20) {
        rafId = null;
        return;
      }

      // Draw fading tail
      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1];
        const p1 = trail[i];
        const t = i / trail.length;
        ctx.strokeStyle = `rgba(250, 54, 0, ${(t * t * 0.75).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      // 9px square cursor
      const size = isHoverInteractive ? 13 : 9;
      ctx.fillStyle = isHoverInteractive ? "#282828" : "#FA3600";
      ctx.fillRect(pointerX - size / 2, pointerY - size / 2, size, size);

      if (isHoverInteractive) {
        ctx.strokeStyle = "#FA3600";
        ctx.lineWidth = 1;
        ctx.strokeRect(pointerX - size / 2 - 2, pointerY - size / 2 - 2, size + 4, size + 4);
      }

      if (performance.now() - lastMoveTime > 260 && trail.length > 0) {
        trail.shift();
      }

      if (trail.length > 1 || performance.now() - lastMoveTime <= 260) {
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
 * Scroll-driven line-sketch -> full photo transition with curved ink-drip SVG mask.
 * Mirrors Heron AI's signature vertical ink-seep reveal.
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
  const filterId = `ink-rough-${rawId}`;

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setProgress(1.25);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Starts revealing as top enters 85% viewport; finishes when middle crosses 25%
      const raw = (vh * 0.88 - rect.top) / (vh * 0.72);
      const clamped = Math.max(0.08, Math.min(1.28, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Edge Y in normalized 0..1 SVG objectBoundingBox space; middle dips lower like seeping ink
  const edgeY = Math.min(1.3, progress * 0.92);
  const dipY = Math.min(1.42, edgeY + 0.18 * Math.sin(Math.min(progress, 1) * Math.PI));

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden border border-[#B3B3AF] bg-[#F4F3EF] ${aspectClass} ${className}`}
    >
      {/* Hidden SVG clipPath with organic curved lower drip edge */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="0.045"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path
              d={`M -0.05,-0.05 L 1.05,-0.05 L 1.05,${edgeY.toFixed(3)} Q 0.75,${(
                edgeY + 0.04
              ).toFixed(3)} 0.5,${dipY.toFixed(3)} Q 0.25,${(edgeY + 0.03).toFixed(
                3
              )} -0.05,${edgeY.toFixed(3)} Z`}
            />
          </clipPath>
        </defs>
      </svg>

      {/* Base architectural sketch / blueprint underlayer */}
      <div className="absolute inset-0">
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover grayscale contrast-[1.85] brightness-[1.28] opacity-35"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(40,40,40,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(40,40,40,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        {showSun && (
          <div
            aria-hidden="true"
            className="absolute top-6 right-6 w-20 h-20 rounded-full bg-[#FA3600]/80 mix-blend-multiply"
          />
        )}
      </div>

      {/* Finished photographic layer revealed from top by curved ink mask */}
      <div
        className="absolute inset-0 transition-none"
        style={{ clipPath: `url(#${clipId})` }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Technical corner status tag */}
      <span className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-[#F4F3EF]/90 border border-[#B3B3AF] font-mono-tech text-[10px] uppercase tracking-wider text-[#282828]">
        [{progress >= 0.98 ? "RENDERED // 100%" : `INK_FILL // ${Math.min(99, Math.round(progress * 90))}%`}]
      </span>
    </div>
  );
};
