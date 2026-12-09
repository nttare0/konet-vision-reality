import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { KONET_META } from "@/data/konetData";

const Footer = () => {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [inkPos, setInkPos] = useState({ x: 450, y: 95 });
  const [inkRadius, setInkRadius] = useState(0);
  const targetRef = useRef({ x: 450, y: 95, active: false });

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) return;

    let raf = 0;
    let curX = 450;
    let curY = 95;
    let curR = 0;

    const tick = () => {
      const targetR = targetRef.current.active ? 180 : 0;
      curX += (targetRef.current.x - curX) * 0.09;
      curY += (targetRef.current.y - curY) * 0.09;
      curR += (targetR - curR) * 0.1;

      setInkPos({ x: curX, y: curY });
      setInkRadius(curR);

      if (
        targetRef.current.active ||
        curR > 0.8 ||
        Math.abs(targetRef.current.x - curX) > 0.5
      ) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const el = wordmarkRef.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 1000;
      const ny = ((e.clientY - rect.top) / rect.height) * 200;
      targetRef.current = { x: nx, y: ny, active: true };
      startLoop();
    };

    const onLeave = () => {
      targetRef.current.active = false;
      startLoop();
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer className="bg-[#F4F3EF] text-[#282828]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-16 pb-10 space-y-16">
        {/* Quiet Single-Row Links & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 text-sm">
          <div className="md:col-span-5 space-y-2">
            <div className="font-display font-bold uppercase text-lg tracking-tight">
              {KONET_META.name}
            </div>
            <p className="text-[#72726F] max-w-xs">{KONET_META.address}</p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <a
              href={`tel:${KONET_META.phone.replace(/\s+/g, "")}`}
              className="block text-[#282828] hover:text-[#D12D00] transition-colors"
            >
              {KONET_META.phone}
            </a>
            <a
              href={`mailto:${KONET_META.emailPrimary}`}
              className="block text-[#72726F] hover:text-[#D12D00] transition-colors"
            >
              {KONET_META.emailPrimary}
            </a>
          </div>

          <div className="md:col-span-4 flex flex-wrap md:justify-end items-start gap-6 font-mono-tech text-xs uppercase tracking-widest">
            <Link to="/services" className="text-[#72726F] hover:text-[#282828] transition-colors">
              Services
            </Link>
            <Link to="/about" className="text-[#72726F] hover:text-[#282828] transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-[#72726F] hover:text-[#282828] transition-colors">
              Contact
            </Link>
            <a
              href={KONET_META.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#72726F] hover:text-[#282828] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>

        {/* Clean Interactive Outlined Wordmark */}
        <div
          ref={wordmarkRef}
          className="border-y border-[#DCDAD3] py-8 md:py-12 select-none"
        >
          <svg
            viewBox="0 0 1000 200"
            className="w-full h-auto"
            role="img"
            aria-label="KONET wordmark"
          >
            <defs>
              <filter id="footer-ink-blot" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.032"
                  numOctaves="3"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="22"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>

              <mask id="konet-ink-mask">
                <rect x="0" y="0" width="1000" height="200" fill="black" />
                <g filter="url(#footer-ink-blot)">
                  <circle
                    cx={inkPos.x}
                    cy={inkPos.y}
                    r={inkRadius}
                    fill="white"
                  />
                </g>
              </mask>
            </defs>

            <text
              x="500"
              y="162"
              textAnchor="middle"
              fontFamily="Archivo, sans-serif"
              fontWeight="800"
              fontSize="168"
              letterSpacing="18"
              fill="none"
              stroke="#282828"
              strokeWidth="1.3"
            >
              KONET
            </text>

            <text
              x="500"
              y="162"
              textAnchor="middle"
              fontFamily="Archivo, sans-serif"
              fontWeight="800"
              fontSize="168"
              letterSpacing="18"
              fill="#282828"
              mask="url(#konet-ink-mask)"
            >
              KONET
            </text>
          </svg>
        </div>

        {/* Simple Copyright */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F]">
          <span>© 2026 {KONET_META.name}</span>
          <span>Kigali · Rwanda</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
