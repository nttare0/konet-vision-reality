import { useCallback, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { HERO_ELEVATION_ZONES, KONET_META } from "@/data/konetData";
import { CrosshairMark } from "./DraftingPrimitives";

interface DragBox {
  startX: number;
  startY: number;
  curX: number;
  curY: number;
  active: boolean;
}

const Hero = () => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);
  const [drag, setDrag] = useState<DragBox | null>(null);
  // Start with STR-01 & FIR-04 open or allow immediate discovery; let's open two by default?
  // On Heron AI, hovering/dragging reveals them; let's start with STR-01 open so first-time visitors immediately see the signature redline card style, and dragging/clicking reveals all 4!
  const [openZones, setOpenZones] = useState<string[]>(["zone-str"]);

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
    const pt = getRelPoint(e.clientX, e.clientY);
    setCoords({ x: Math.round(pt.x), y: Math.round(pt.y) });

    if (!drag) return;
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
        const overlaps =
          selLeft <= zx2 && selRight >= zx1 && selTop <= zy2 && selBottom >= zy1;
        if (overlaps) newlyHit.push(z.id);
      }

      if (newlyHit.length > 0) {
        setOpenZones((prev) => Array.from(new Set([...prev, ...newlyHit])));
      }
    }
  };

  const handlePointerUp = () => {
    setDrag(null);
  };

  // Compute drag box rectangle + directional gradient angle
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
      background: `linear-gradient(${angle}deg, rgba(250,54,0,0.06) 0%, rgba(250,54,0,0.34) 100%)`,
    };
  }

  return (
    <section
      id="home"
      className="border-b border-[#B3B3AF] bg-[#F4F3EF] relative"
    >
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        {/* Perimeter top ruler strip */}
        <div className="h-3 border-b border-[#B3B3AF] ruler-ticks-x opacity-60" aria-hidden="true" />

        {/* Interactive Architectural Drafting Canvas */}
        <div
          ref={sheetRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            setCoords(null);
            setDrag(null);
          }}
          className="relative min-h-[430px] sm:min-h-[500px] lg:min-h-[540px] border-b border-[#B3B3AF] overflow-hidden select-none cursor-crosshair drafting-paper"
        >
          <CrosshairMark className="absolute top-3 left-3" />
          <CrosshairMark className="absolute top-3 right-3" />
          <CrosshairMark className="absolute bottom-3 left-3" />
          <CrosshairMark className="absolute bottom-3 right-3" />

          {/* Top sheet status bar inside canvas */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-4 md:px-8 pt-4 font-mono-tech text-[11px] uppercase tracking-wider">
            <div className="flex items-center gap-3 text-[#72726F]">
              <span className="text-[#282828] font-medium">
                [ELEVATION // KIGALI COMMERCIAL &amp; MEP]
              </span>
              <span className="hidden md:inline text-[#72726F]">
                Click and drag across the elevation to inspect systems
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden lg:inline text-[#72726F] tabular-nums">
                X:{coords ? String(coords.x).padStart(4, "0") : "0000"}PX · Y:
                {coords ? String(coords.y).padStart(4, "0") : "0000"}PX
              </span>
              <button
                type="button"
                onClick={inspectAll}
                className="px-2.5 py-1 bg-[#FFFFFF] border border-[#282828] text-[#282828] hover:bg-[#FA3600] hover:border-[#FA3600] hover:text-white transition-colors"
              >
                {openZones.length === HERO_ELEVATION_ZONES.length
                  ? "[CLEAR SPECS]"
                  : `[INSPECT ALL (${HERO_ELEVATION_ZONES.length})]`}
              </button>
            </div>
          </div>

          {/* Live desktop CAD crosshair lines */}
          {coords && (
            <div className="hidden lg:block pointer-events-none absolute inset-0 z-10">
              <div
                className="absolute top-0 bottom-0 w-px bg-[#FA3600]/45"
                style={{ left: coords.x }}
              />
              <div
                className="absolute left-0 right-0 h-px bg-[#FA3600]/45"
                style={{ top: coords.y }}
              />
              <div
                className="absolute px-1.5 py-0.5 bg-[#282828] text-[#FFFFFF] font-mono-tech text-[10px] tabular-nums"
                style={{
                  left: Math.min(coords.x + 10, (sheetRef.current?.clientWidth || 1000) - 130),
                  top: Math.max(8, coords.y - 24),
                }}
              >
                X:{coords.x}PX Y:{coords.y}PX
              </div>
            </div>
          )}

          {/* Drag marquee selection box (zero easing, 1:1 CAD tool response) */}
          {drag && drag.active && boxStyle && (
            <div
              className="pointer-events-none absolute z-20 border border-[#FA3600]"
              style={boxStyle}
            />
          )}

          {/* Architectural Elevation Illustration (SVG charcoal-hatched concrete structure) */}
          <div className="relative z-10 flex items-center justify-center px-4 md:px-12 pt-4 pb-10">
            <svg
              viewBox="0 0 1120 440"
              className="w-full max-w-5xl h-auto"
              fill="none"
              role="img"
              aria-label="Architectural elevation drawing of a KONET concrete and glass building with interactive MEP and structural nodes"
            >
              <defs>
                <pattern id="concrete-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#282828" strokeOpacity="0.16" strokeWidth="1" />
                </pattern>
                <pattern id="glass-shade" width="12" height="12" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="12" x2="12" y2="0" stroke="#72726F" strokeOpacity="0.15" strokeWidth="0.8" />
                </pattern>
              </defs>

              {/* Redline Sun Disc */}
              <circle cx="845" cy="115" r="52" fill="#FA3600" fillOpacity="0.14" stroke="#FA3600" strokeWidth="1" />

              {/* Construction datum grid */}
              <g stroke="#B3B3AF" strokeWidth="0.8" strokeDasharray="4 4">
                <line x1="80" y1="72" x2="1040" y2="72" />
                <line x1="80" y1="185" x2="1040" y2="185" />
                <line x1="80" y1="295" x2="1040" y2="295" />
                <line x1="250" y1="40" x2="250" y2="395" />
                <line x1="560" y1="40" x2="560" y2="395" />
                <line x1="870" y1="40" x2="870" y2="395" />
              </g>

              {/* Ground line & foundation plinth */}
              <line x1="60" y1="365" x2="1060" y2="365" stroke="#282828" strokeWidth="1.75" />
              <rect x="210" y="340" width="700" height="25" fill="url(#concrete-hatch)" stroke="#282828" strokeWidth="1.5" />

              {/* Upper penthouse mechanical bay */}
              <rect x="330" y="68" width="320" height="58" fill="#F4F3EF" stroke="#282828" strokeWidth="1.5" />
              <rect x="330" y="68" width="320" height="58" fill="url(#concrete-hatch)" />
              <line x1="410" y1="68" x2="410" y2="126" stroke="#282828" strokeWidth="1.2" />
              <line x1="490" y1="68" x2="490" y2="126" stroke="#282828" strokeWidth="1.2" />
              <line x1="570" y1="68" x2="570" y2="126" stroke="#282828" strokeWidth="1.2" />
              {/* HVAC rooftop louvers */}
              <g stroke="#282828" strokeWidth="1">
                <rect x="666" y="92" width="84" height="34" fill="#FFFFFF" />
                <line x1="674" y1="100" x2="742" y2="100" />
                <line x1="674" y1="108" x2="742" y2="108" />
                <line x1="674" y1="116" x2="742" y2="116" />
              </g>

              {/* Main 2-story structural mass */}
              <rect x="240" y="126" width="640" height="214" fill="#FFFFFF" stroke="#282828" strokeWidth="1.8" />
              {/* Concrete floor slab */}
              <rect x="234" y="226" width="652" height="16" fill="url(#concrete-hatch)" stroke="#282828" strokeWidth="1.5" />
              {/* Roof parapet */}
              <rect x="234" y="120" width="652" height="14" fill="url(#concrete-hatch)" stroke="#282828" strokeWidth="1.5" />

              {/* Curtain wall glazing bays */}
              {[265, 365, 465, 565, 665, 765].map((x) => (
                <g key={x}>
                  <rect x={x} y="142" width="82" height="76" fill="url(#glass-shade)" stroke="#282828" strokeWidth="1.1" />
                  <line x1={x + 41} y1="142" x2={x + 41} y2="218" stroke="#282828" strokeWidth="0.9" />
                  <rect x={x} y="250" width="82" height="82" fill="url(#glass-shade)" stroke="#282828" strokeWidth="1.1" />
                  <line x1={x + 41} y1="250" x2={x + 41} y2="332" stroke="#282828" strokeWidth="0.9" />
                </g>
              ))}

              {/* Exterior stair & entry canopy */}
              <g stroke="#282828" strokeWidth="1.4">
                <line x1="240" y1="292" x2="165" y2="365" />
                <line x1="240" y1="312" x2="185" y2="365" />
                <line x1="165" y1="292" x2="240" y2="292" />
                <line x1="165" y1="292" x2="165" y2="365" />
              </g>

              {/* Architectural Trees (charcoal linework on both sides) */}
              <g stroke="#282828" strokeWidth="1.1">
                <line x1="130" y1="365" x2="130" y2="255" />
                <line x1="130" y1="305" x2="102" y2="274" />
                <line x1="130" y1="286" x2="156" y2="262" />
                <circle cx="130" cy="245" r="38" strokeDasharray="3 3" />
                <circle cx="110" cy="260" r="24" strokeDasharray="2 3" />
                <circle cx="150" cy="256" r="26" strokeDasharray="2 3" />

                <line x1="975" y1="365" x2="975" y2="245" />
                <line x1="975" y1="295" x2="948" y2="266" />
                <line x1="975" y1="276" x2="1002" y2="252" />
                <circle cx="975" cy="238" r="40" strokeDasharray="3 3" />
                <circle cx="952" cy="254" r="24" strokeDasharray="2 3" />
                <circle cx="998" cy="250" r="25" strokeDasharray="2 3" />
              </g>

              {/* Bottom Elevation Dimension Line */}
              <g stroke="#72726F" strokeWidth="1">
                <line x1="240" y1="395" x2="880" y2="395" />
                <line x1="240" y1="387" x2="240" y2="403" />
                <line x1="560" y1="387" x2="560" y2="403" />
                <line x1="880" y1="387" x2="880" y2="403" />
              </g>
              <text x="560" y="415" textAnchor="middle" fill="#72726F" fontSize="11" fontFamily="JetBrains Mono, monospace">
                24,000 MM · STRUCTURAL SPAN // KIGALI STANDARD
              </text>
            </svg>
          </div>

          {/* Pinned Interactive Inspection Hotspots & Redline Cards */}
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
                  className={`group flex items-center gap-1.5 px-2 py-1 border font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                    isOpen
                      ? "bg-[#FA3600] border-[#FA3600] text-[#FFFFFF]"
                      : "bg-[#FFFFFF]/95 border-[#FA3600] text-[#D12D00] hover:bg-[#FA3600] hover:text-[#FFFFFF]"
                  }`}
                >
                  <span className="w-2 h-2 bg-current" />
                  <span>{zone.code}</span>
                </button>

                {isOpen && (
                  <div
                    className={`mt-1.5 w-60 sm:w-64 bg-[#FA3600] text-[#FFFFFF] border border-[#282828] p-3 ${
                      zone.cardSide === "right" ? "-translate-x-1/2 sm:translate-x-0" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 pb-1.5 mb-1.5 border-b border-white/30">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider font-semibold">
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
                    <p className="text-xs text-white/95 mt-1 leading-snug">
                      {zone.detail}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Lower Hero Title Block Row (Heron AI signature split) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between">
            <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-[-0.03em] text-[#282828]">
              Building Dreams Into Reality Across Rwanda
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-4 font-mono-tech text-[11px] uppercase text-[#72726F]">
              <span>[VISION TO REALITY]</span>
              <span>·</span>
              <span>{KONET_META.address}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="p-6 md:p-8 flex flex-col justify-between flex-1 gap-6">
              <p className="text-base md:text-lg text-[#282828] leading-relaxed max-w-md">
                {KONET_META.motto} Committed to delivering award-grade residential, commercial, MEP, civil, and quarry-backed construction across every province.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-3 px-5 py-3 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Discover Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-5 py-3 bg-[#FFFFFF] border border-[#282828] text-[#282828] hover:bg-[#282828] hover:text-[#FFFFFF] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider"
                >
                  <span>Start a Project</span>
                </Link>
              </div>
            </div>

            {/* Scrolling Mono Ticker Strip */}
            <div className="border-t border-[#B3B3AF] py-2.5 overflow-hidden bg-[#FFFFFF]">
              <div className="animate-ticker font-mono-tech text-[11px] uppercase tracking-wider text-[#282828]">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-8 pr-8 shrink-0">
                    <span className="text-[#FA3600]">■</span>
                    <span>500+ Happy Clients</span>
                    <span className="text-[#FA3600]">■</span>
                    <span>150+ Projects Completed</span>
                    <span className="text-[#FA3600]">■</span>
                    <span>99% Success Rate</span>
                    <span className="text-[#FA3600]">■</span>
                    <span>24/7 Support Available</span>
                    <span className="text-[#FA3600]">■</span>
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
