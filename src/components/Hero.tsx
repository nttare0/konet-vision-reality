import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { KONET_META } from "@/data/konetData";
import { Reveal, WordReveal } from "./DraftingPrimitives";

const Hero = () => {
  const svgWrapRef = useRef<HTMLDivElement>(null);

  // Subtle pointer & scroll parallax on the minimalist elevation drawing
  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const tick = () => {
      const scrollY = Math.min(18, window.scrollY * 0.04);
      curX += (targetX - curX) * 0.08;
      curY += (targetY + scrollY - curY) * 0.08;

      if (svgWrapRef.current) {
        svgWrapRef.current.style.transform = `translate3d(${curX.toFixed(
          2
        )}px, ${curY.toFixed(2)}px, 0)`;
      }

      if (
        Math.abs(targetX - curX) > 0.1 ||
        Math.abs(targetY + scrollY - curY) > 0.1
      ) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 8;
      targetX = nx;
      targetY = ny;
      startLoop();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", startLoop, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", startLoop);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="home" className="border-b border-[#DCDAD3] bg-[#F4F3EF] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-28">
        {/* Clean Self-Drawing Architectural Elevation with Subtle Parallax */}
        <div ref={svgWrapRef} className="mb-14 md:mb-20 will-change-transform">
          <svg
            viewBox="0 0 1120 340"
            className="w-full h-auto"
            fill="none"
            role="img"
            aria-label="Minimalist architectural elevation drawing"
          >
            <circle
              cx="870"
              cy="86"
              r="36"
              fill="#FA3600"
              fillOpacity="0.1"
              stroke="#FA3600"
              strokeWidth="0.9"
              className="animate-blueprint-draw"
              style={{ animationDelay: "320ms" }}
            />

            <g className="animate-blueprint-draw" stroke="#282828" strokeWidth="1.2">
              <line x1="40" y1="310" x2="1080" y2="310" />
              <rect x="200" y="290" width="720" height="20" />
              <rect x="235" y="106" width="650" height="184" fill="#FFFFFF" fillOpacity="0.65" />
              <line x1="235" y1="198" x2="885" y2="198" />
            </g>

            <g
              className="animate-blueprint-draw"
              stroke="#282828"
              strokeWidth="1.1"
              style={{ animationDelay: "180ms" }}
            >
              <rect x="335" y="54" width="310" height="52" />
              <line x1="435" y1="54" x2="435" y2="106" />
              <line x1="545" y1="54" x2="545" y2="106" />

              {[335, 445, 555, 665, 775].map((x) => (
                <line key={x} x1={x} y1="106" x2={x} y2="290" strokeOpacity="0.45" />
              ))}

              <line x1="235" y1="248" x2="170" y2="310" />
              <line x1="170" y1="248" x2="235" y2="248" />
              <line x1="170" y1="248" x2="170" y2="310" />
            </g>
          </svg>
        </div>

        {/* Minimal Split Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <WordReveal
              as="h1"
              immediate
              text="Building dreams into reality across Rwanda"
              className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-[62px] leading-[0.95] tracking-[-0.03em] text-[#282828]"
            />
          </div>

          <Reveal className="lg:col-span-5 space-y-8" delay={140}>
            <p className="text-base md:text-lg text-[#72726F] leading-relaxed">
              {KONET_META.motto} Integrated civil, MEP, quarry supply, and design-build delivery from Kigali to every province.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#282828] text-[#282828] hover:bg-[#282828] hover:text-[#FFFFFF] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
              >
                <span>Start a Project</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
