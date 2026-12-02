import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, RotateCcw } from "lucide-react";
import { KONET_META } from "@/data/konetData";
import { CrosshairMark } from "./DraftingPrimitives";

const Footer = ({ onReplayLoader }: { onReplayLoader?: () => void }) => {
  const { pathname } = useLocation();
  const wordmarkRef = useRef<HTMLDivElement>(null);

  // Interactive cursor-following ink blot for the giant outlined KONET lettering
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
      const targetR = targetRef.current.active ? 175 : 0;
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
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        {/* Upper Ruled Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="md:col-span-4 p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#B3B3AF] flex flex-col justify-between gap-8">
            <h2 className="font-display font-bold uppercase text-2xl leading-[1.04] tracking-tight text-[#282828] max-w-xs">
              {KONET_META.motto}
            </h2>
            <div className="flex items-center justify-between pt-4 border-t border-[#B3B3AF]">
              <span className="font-mono-tech text-[11px] uppercase text-[#72726F]">
                EST. {KONET_META.founded} · RWANDA
              </span>
              {onReplayLoader && (
                <button
                  type="button"
                  onClick={onReplayLoader}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-[#282828] hover:text-[#D12D00] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Replay Sheet</span>
                </button>
              )}
            </div>
          </div>

          <div className="md:col-span-2 p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-4">
              Company
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "Services", to: "/services" },
                { label: "About", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className={`transition-colors duration-200 ${
                      pathname === l.to
                        ? "text-[#D12D00] font-medium"
                        : "text-[#282828] hover:text-[#D12D00]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-4">
              Disciplines
            </div>
            <ul className="space-y-2 text-sm text-[#72726F]">
              <li>Mechanical HVAC &amp; Plumbing</li>
              <li>Engineering &amp; Design</li>
              <li>Electrical + Smart Tech</li>
              <li>Fire &amp; Commissioning</li>
              <li>Mining &amp; Quarry</li>
            </ul>
          </div>

          {/* Isometric Drafting K Monogram */}
          <div className="md:col-span-3 p-8 md:p-10 flex items-center justify-center bg-[#FFFFFF]">
            <svg
              viewBox="0 0 140 140"
              className="w-24 h-24"
              fill="none"
              aria-label="KONET isometric drafting mark"
            >
              <polygon
                points="32,28 52,16 52,112 32,124"
                stroke="#282828"
                strokeWidth="2"
                fill="#F4F3EF"
              />
              <polygon
                points="52,66 98,24 114,34 68,76"
                stroke="#282828"
                strokeWidth="2"
                fill="#FFFFFF"
              />
              <polygon
                points="68,74 114,114 96,124 52,84"
                stroke="#282828"
                strokeWidth="2"
                fill="#FFFFFF"
              />
              <rect x="38" y="64" width="8" height="8" fill="#FA3600" />
            </svg>
          </div>
        </div>

        {/* Middle Contact Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="md:col-span-4 p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#B3B3AF]">
            <Link
              to="/contact"
              className="group flex items-center justify-between px-5 py-3.5 border border-[#282828] bg-[#FFFFFF] hover:bg-[#FA3600] hover:border-[#FA3600] hover:text-[#FFFFFF] transition-colors duration-300 font-mono-tech text-xs uppercase tracking-wider"
            >
              <span>Open Project Brief</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="md:col-span-3 p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F] mb-2">
              Kigali HQ
            </div>
            <p className="text-sm text-[#282828]">{KONET_META.address}</p>
            <p className="font-mono-tech text-[11px] text-[#72726F] mt-1">
              {KONET_META.hoursWeekday}
            </p>
          </div>

          <div className="md:col-span-3 p-8 md:p-10 border-b md:border-b-0 md:border-r border-[#B3B3AF] space-y-2">
            <a
              href={`tel:${KONET_META.phone.replace(/\s+/g, "")}`}
              className="text-sm text-[#282828] hover:text-[#D12D00] block"
            >
              {KONET_META.phone}
            </a>
            <a
              href={`mailto:${KONET_META.emailPrimary}`}
              className="text-sm text-[#282828] hover:text-[#D12D00] block"
            >
              {KONET_META.emailPrimary}
            </a>
          </div>

          <div className="md:col-span-2 p-8 md:p-10 space-y-2">
            <a
              href={KONET_META.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#282828] hover:text-[#D12D00] block"
            >
              Instagram
            </a>
            <a
              href={`https://wa.me/${KONET_META.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#282828] hover:text-[#D12D00] block"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Giant Interactive Outlined Wordmark ("KONET") with Cursor Ink-Blot Fill */}
        <div
          ref={wordmarkRef}
          className="relative px-4 sm:px-8 py-10 md:py-14 border-b border-[#B3B3AF] drafting-paper overflow-hidden select-none"
        >
          <CrosshairMark className="absolute top-3 left-3" />
          <CrosshairMark className="absolute top-3 right-3" />
          <CrosshairMark className="absolute bottom-3 left-3" />
          <CrosshairMark className="absolute bottom-3 right-3" />

          <svg
            viewBox="0 0 1000 200"
            className="w-full h-auto"
            role="img"
            aria-label="KONET interactive construction drawing wordmark"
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
                  <circle
                    cx={inkPos.x}
                    cy={inkPos.y}
                    r={inkRadius * 1.15}
                    fill="white"
                    fillOpacity="0.22"
                  />
                </g>
              </mask>
            </defs>

            <g stroke="#B3B3AF" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.65">
              <line x1="20" y1="30" x2="980" y2="30" />
              <line x1="20" y1="100" x2="980" y2="100" />
              <line x1="20" y1="170" x2="980" y2="170" />
              <line x1="500" y1="12" x2="500" y2="188" />
            </g>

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
              strokeWidth="1.4"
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

        {/* Bottom Copyright Strip */}
        <div className="px-8 py-4 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F]">
          <span>© 2026 {KONET_META.name} · Vision to Reality</span>
          <span>Kigali · Rwanda</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
