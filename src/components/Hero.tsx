import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { HERO_ELEVATION_ZONES, KONET_META } from "@/data/konetData";
import { CrosshairMark, Reveal, WordReveal } from "./DraftingPrimitives";

interface DragBox {
  startX: number;
  startY: number;
  curX: number;
  curY: number;
  active: boolean;
}

const Hero = () => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const targetCoords = useRef<{ x: number; y: number } | null>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const [drag, setDrag] = useState<DragBox | null>(null);
  const [openZones, setOpenZones] = useState<string[]>(["zone-str"]);

  // Smooth exponential lerp for CAD elevation crosshairs
  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let curX = 0;
    let curY = 0;
    let raf = 0;

    const tick = () => {
      const target = targetCoords.current;
      if (!target) {
        raf = 0;
        return;
      }

      if (mqReduced.matches) {
        setCoords(target);
        raf = 0;
        return;
      }

      curX += (target.x - curX) * 0.24;
      curY += (target.y - curY) * 0.24;
      setCoords({ x: Math.round(curX), y: Math.round(curY) });

      if (Math.abs(target.x - curX) > 0.6 || Math.abs(target.y - curY) > 0.6) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const el = sheetRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
      const ny = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
      if (!targetCoords.current) {
        curX = nx;
        curY = ny;
      }
      targetCoords.current = { x: nx, y: ny };
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      targetCoords.current = null;
      setCoords(null);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const toggleZone = (id: string) => {
    setOpenZones((prev) =>
      prev.includes(id) ? prev.filter((z) => z !== id) : [...prev, id]
    );
  };

  const inspectAll = () => {
    if (openZones.length === HERO_ELEVATION_ZONES.length) {
      setOpenZones([]);
    } else {
      setOpenZones(HERO_ELEVATION_ZONES.map((z) => z.id));
    }
  };

  const getRelPoint = useCallback((clientX: number, clientY: number) => {
    const el = sheetRef.current;
    if (!el) return { x: 0, y: 0, w: 1, h: 1 };
    const rect = el.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(rect.width, clientX - rect.left)),
      y: Math.max(0, Math.min(rect.height, clientY - rect.top)),
      w: rect.width,
      h: rect.height,
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    const pt = getRelPoint(e.clientX, e.clientY);
    setDrag({
      startX: pt.x,
      startY: pt.y,
      curX: pt.x,
      curY: pt.y,
      active: false,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag) return;
    const pt = getRelPoint(e.clientX, e.clientY);
    const dx = Math.abs(pt.x - drag.startX);
    const dy = Math.abs(pt.y - drag.startY);
    const isActive = drag.active || dx > 2 || dy > 2;

    const nextDrag = { ...drag, curX: pt.x, curY: pt.y, active: isActive };
    setDrag(nextDrag);

    if (isActive && pt.w > 0 && pt.h > 0) {
      const selLeft = Math.min(nextDrag.startX, nextDrag.curX);
      const selRight = Math.max(nextDrag.startX, nextDrag.curX);
      const selTop = Math.min(nextDrag.startY, nextDrag.curY);
      const selBottom = Math.max(nextDrag.startY, nextDrag.curY);

      const newlyHit: string[] = [];
      for (const z of HERO_ELEVATION_ZONES) {
        const zx1 = (z.xPct / 100) * pt.w;
        const zx2 = ((z.xPct + z.wPct) / 100) * pt.w;
        const zy1 = (z.yPct / 100) * pt.h;
        const zy2 = ((z.yPct + z.hPct) / 100) * pt.h;
        if (selLeft <= zx2 && selRight >= zx1 && selTop <= zy2 && selBottom >= zy1) {
          newlyHit.push(z.id);
        }
      }

      if (newlyHit.length > 0) {
        setOpenZones((prev) => Array.from(new Set([...prev, ...newlyHit])));
      }
    }
  };

  const handlePointerUp = () => {
    setDrag(null);
  };

  let boxStyle: React.CSSProperties | undefined;
  if (drag && drag.active) {
    const left = Math.min(drag.startX, drag.curX);
    const top = Math.min(drag.startY, drag.curY);
    const width = Math.abs(drag.curX - drag.startX);
    const height = Math.abs(drag.curY - drag.startY);
    const angle =
      (Math.atan2(drag.curY - drag.startY, drag.curX - drag.startX) * 180) /
        Math.PI +
      90;
    boxStyle = {
      left,
      top,
      width,
      height,
      background: `linear-gradient(${angle}deg, rgba(250,54,0,0.05) 0%, rgba(250,54,0,0.28) 100%)`,
    };
  }

  return (
    <section
      id="home"
      className="border-b border-[#B3B3AF] bg-[#F4F3EF] relative"
    >
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        {/* Interactive Architectural Drafting Canvas */}
        <div
          ref={sheetRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => setDrag(null)}
          className="relative min-h-[420px] sm:min-h-[490px] lg:min-h-[530px] border-b border-[#B3B3AF] overflow-hidden select-none cursor-crosshair drafting-paper"
        >
          <CrosshairMark className="absolute top-4 left-4" />
          <CrosshairMark className="absolute top-4 right-4" />
          <CrosshairMark className="absolute bottom-4 left-4" />
          <CrosshairMark className="absolute bottom-4 right-4" />

          {/* Quiet top corner metadata */}
          <div className="relative z-20 flex items-center justify-between gap-4 px-5 md:px-8 pt-5 font-mono-tech text-[10px] uppercase tracking-widest text-[#72726F]">
            <span>Drag across elevation to inspect systems</span>
            <button
              type="button"
              onClick={inspectAll}
              className="px-2.5 py-1 border border-[#B3B3AF] bg-[#F4F3EF]/90 text-[#282828] hover:border-[#282828] hover:bg-[#FFFFFF] transition-colors duration-200"
            >
              {openZones.length === HERO_ELEVATION_ZONES.length
                ? "Clear Specs"
                : "Inspect All"}
            </button>
          </div>

          {/* Smooth lerped desktop CAD crosshair lines */}
          {coords && (
            <div className="hidden lg:block pointer-events-none absolute inset-0 z-10">
              <div
                className="absolute top-0 bottom-0 w-px bg-[#FA3600]/35"
                style={{ left: coords.x }}
              />
              <div
                className="absolute left-0 right-0 h-px bg-[#FA3600]/35"
                style={{ top: coords.y }}
              />
              <div
                className="absolute px-1.5 py-0.5 bg-[#282828] text-[#FFFFFF] font-mono-tech text-[9px] tabular-nums"
                style={{
                  left: Math.min(coords.x + 12, (sheetRef.current?.clientWidth || 1000) - 115),
                  top: Math.max(8, coords.y - 22),
                }}
              >
                {coords.x} · {coords.y}
              </div>
            </div>
          )}

          {/* Drag marquee selection box */}
          {drag && drag.active && boxStyle && (
            <div
              className="pointer-events-none absolute z-20 border border-[#FA3600]"
              style={boxStyle}
            />
          )}

          {/* Architectural Elevation Illustration with self-drawing entrance */}
          <div className="relative z-10 flex items-center justify-center px-4 md:px-12 pt-4 pb-8">
            <svg
              viewBox="0 0 1120 430"
              className="w-full max-w-5xl h-auto"
              fill="none"
              role="img"
              aria-label="Architectural elevation drawing of a KONET building with interactive MEP and structural nodes"
            >
              <defs>
                <pattern id="concrete-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#282828" strokeOpacity="0.12" strokeWidth="1" />
                </pattern>
                <pattern id="glass-shade" width="14" height="14" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="14" x2="14" y2="0" stroke="#72726F" strokeOpacity="0.12" strokeWidth="0.75" />
                </pattern>
              </defs>

              {/* Minimal Vermilion Sun Disc */}
              <circle
                cx="845"
                cy="112"
                r="48"
                fill="#FA3600"
                fillOpacity="0.12"
                stroke="#FA3600"
                strokeWidth="0.9"
                className="animate-blueprint-draw"
              />

              {/* Construction datum grid */}
              <g stroke="#B3B3AF" strokeWidth="0.65" strokeDasharray="3 5" opacity="0.75">
                <line x1="100" y1="72" x2="1020" y2="72" />
                <line x1="100" y1="185" x2="1020" y2="185" />
                <line x1="100" y1="295" x2="1020" y2="295" />
                <line x1="250" y1="44" x2="250" y2="390" />
                <line x1="560" y1="44" x2="560" y2="390" />
                <line x1="870" y1="44" x2="870" y2="390" />
              </g>

              {/* Self-drawing structural linework */}
              <g className="animate-blueprint-draw">
                <line x1="60" y1="365" x2="1060" y2="365" stroke="#282828" strokeWidth="1.5" />
                <rect x="210" y="340" width="700" height="25" fill="url(#concrete-hatch)" stroke="#282828" strokeWidth="1.35" />

                {/* Upper penthouse mechanical bay */}
                <rect x="330" y="68" width="320" height="58" fill="#F4F3EF" stroke="#282828" strokeWidth="1.35" />
                <line x1="410" y1="68" x2="410" y2="126" stroke="#282828" strokeWidth="1" />
                <line x1="490" y1="68" x2="490" y2="126" stroke="#282828" strokeWidth="1" />
                <line x1="570" y1="68" x2="570" y2="126" stroke="#282828" strokeWidth="1" />

                {/* HVAC rooftop louvers */}
                <g stroke="#282828" strokeWidth="1">
                  <rect x="666" y="92" width="84" height="34" fill="#FFFFFF" />
                  <line x1="674" y1="100" x2="742" y2="100" />
                  <line x1="674" y1="108" x2="742" y2="108" />
                  <line x1="674" y1="116" x2="742" y2="116" />
                </g>

                {/* Main 2-story structural mass */}
                <rect x="240" y="126" width="640" height="214" fill="#FFFFFF" stroke="#282828" strokeWidth="1.6" />
                <rect x="234" y="226" width="652" height="16" fill="url(#concrete-hatch)" stroke="#282828" strokeWidth="1.35" />
                <rect x="234" y="120" width="652" height="14" fill="url(#concrete-hatch)" stroke="#282828" strokeWidth="1.35" />

                {/* Curtain wall glazing bays */}
                {[265, 365, 465, 565, 665, 765].map((x) => (
                  <g key={x}>
                    <rect x={x} y="142" width="82" height="76" fill="url(#glass-shade)" stroke="#282828" strokeWidth="1" />
                    <line x1={x + 41} y1="142" x2={x + 41} y2="218" stroke="#282828" strokeWidth="0.8" />
                    <rect x={x} y="250" width="82" height="82" fill="url(#glass-shade)" stroke="#282828" strokeWidth="1" />
                    <line x1={x + 41} y1="250" x2={x + 41} y2="332" stroke="#282828" strokeWidth="0.8" />
                  </g>
                ))}

                {/* Exterior stair & entry canopy */}
                <g stroke="#282828" strokeWidth="1.25">
                  <line x1="240" y1="292" x2="165" y2="365" />
                  <line x1="240" y1="312" x2="185" y2="365" />
                  <line x1="165" y1="292" x2="240" y2="292" />
                  <line x1="165" y1="292" x2="165" y2="365" />
                </g>

                {/* Minimal Architectural Trees */}
                <g stroke="#282828" strokeWidth="1">
                  <line x1="130" y1="365" x2="130" y2="255" />
                  <circle cx="130" cy="245" r="36" strokeDasharray="3 3" />
                  <line x1="975" y1="365" x2="975" y2="245" />
                  <circle cx="975" cy="238" r="38" strokeDasharray="3 3" />
                </g>
              </g>

              {/* Quiet Dimension Line */}
              <g stroke="#B3B3AF" strokeWidth="0.9">
                <line x1="240" y1="394" x2="880" y2="394" />
                <line x1="240" y1="388" x2="240" y2="400" />
                <line x1="880" y1="388" x2="880" y2="400" />
              </g>
              <text x="560" y="414" textAnchor="middle" fill="#72726F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                24,000 MM · KIGALI STANDARD
              </text>
            </svg>
          </div>

          {/* Pinned Interactive Inspection Hotspots & Animated Redline Cards */}
          {HERO_ELEVATION_ZONES.map((zone) => {
            const isOpen = openZones.includes(zone.id);
            return (
              <div
                key={zone.id}
                className="absolute z-30"
                style={{
                  left: `${zone.xPct + zone.wPct * 0.4}%`,
                  top: `${zone.yPct + zone.hPct * 0.38}%`,
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleZone(zone.id)}
                  aria-label={`Inspect ${zone.title}`}
                  className={`flex items-center gap-1.5 px-2 py-1 border font-mono-tech text-[10px] uppercase tracking-wider transition-all duration-200 ${
                    isOpen
                      ? "bg-[#FA3600] border-[#FA3600] text-[#FFFFFF]"
                      : "bg-[#FFFFFF]/95 border-[#FA3600] text-[#D12D00] hover:bg-[#FA3600] hover:text-[#FFFFFF]"
                  }`}
                >
                  <span className="w-1.5 h-1.5 bg-current" />
                  <span>{zone.code}</span>
                </button>

                {isOpen && (
                  <div
                    className={`mt-1.5 w-60 bg-[#FA3600] text-[#FFFFFF] border border-[#282828] p-3.5 animate-callout-pop ${
                      zone.cardSide === "right" ? "-translate-x-1/2 sm:translate-x-0" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 pb-1.5 mb-2 border-b border-white/25">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider">
                        {zone.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleZone(zone.id)}
                        aria-label={`Close ${zone.title} note`}
                        className="p-0.5 hover:bg-[#282828] transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="font-display font-bold text-sm uppercase leading-tight">
                      {zone.title}
                    </div>
                    <p className="text-xs text-white/90 mt-1.5 leading-relaxed">
                      {zone.detail}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Minimalist Title Block Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-8">
            <WordReveal
              as="h1"
              immediate
              text="Building Dreams Into Reality Across Rwanda"
              className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[-0.03em] text-[#282828]"
            />
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#72726F]">
              {KONET_META.tagline} · {KONET_META.address}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <Reveal className="p-8 md:p-12 flex flex-col justify-between flex-1 gap-8" delay={140}>
              <p className="text-base md:text-lg text-[#282828] leading-relaxed max-w-md">
                {KONET_META.motto} Delivering integrated civil, MEP, quarry-backed construction across every Rwandan province.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Discover Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-6 py-3.5 bg-transparent border border-[#282828] text-[#282828] hover:bg-[#282828] hover:text-[#FFFFFF] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Start a Project</span>
                </Link>
              </div>
            </Reveal>

            {/* Quiet Mono Ticker */}
            <div className="border-t border-[#B3B3AF] py-3 overflow-hidden bg-[#FFFFFF]">
              <div className="animate-ticker font-mono-tech text-[11px] uppercase tracking-widest text-[#72726F]">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-10 pr-10 shrink-0">
                    <span>500+ Clients</span>
                    <span className="text-[#FA3600]">/</span>
                    <span>150+ Projects</span>
                    <span className="text-[#FA3600]">/</span>
                    <span>99% Success Rate</span>
                    <span className="text-[#FA3600]">/</span>
                    <span>24/7 Support</span>
                    <span className="text-[#FA3600]">/</span>
                    <span>Purpose · Precision · Pride</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
