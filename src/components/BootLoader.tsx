import { useEffect, useState } from "react";
import { KONET_META } from "@/data/konetData";
import { CrosshairMark } from "./DraftingPrimitives";

const BOOT_LINES = [
  "001 INITIALIZE SITE SURVEY",
  "002 LOAD STRUCTURAL SPECS",
  "003 SYNC MEP & HVAC SYSTEMS",
  "004 VERIFY QUARRY SUPPLY",
  "005 ENABLE FIRE & COMMISSIONING",
  "006 RENDER KONET SHEET",
];

export const BootLoader = ({
  open,
  onComplete,
}: {
  open: boolean;
  onComplete: () => void;
}) => {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState<"drawing" | "opening" | "done">("drawing");

  useEffect(() => {
    if (!open) return;

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      onComplete();
      return;
    }

    setPct(0);
    setPhase("drawing");

    const start = performance.now();
    const totalMs = 2300;
    let raf = 0;
    let closeTimer: number | undefined;

    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / totalMs));
      // Fast start to 68%, smooth climb to 100%
      const eased = t < 0.6 ? (t / 0.6) * 0.68 : 0.68 + ((t - 0.6) / 0.4) * 0.32;
      setPct(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase("opening");
        closeTimer = window.setTimeout(() => {
          setPhase("done");
          onComplete();
        }, 520);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [open, onComplete]);

  if (!open || phase === "done") return null;

  const activeLines = Math.min(BOOT_LINES.length, Math.floor((pct / 100) * BOOT_LINES.length) + 1);
  const strokeDash = Math.max(0, 600 - (pct / 100) * 600);

  return (
    <div
      role="status"
      aria-label="Loading KONET drafting sheet"
      className={`fixed inset-0 z-[100] bg-[#F4F3EF] text-[#282828] flex flex-col justify-between border border-[#B3B3AF] transition-all duration-500 ease-out ${
        phase === "opening" ? "opacity-0 scale-y-105 pointer-events-none" : "opacity-100"
      }`}
      style={{
        clipPath:
          phase === "opening"
            ? "polygon(0 0, 100% 0, 100% 0%, 0 0%)"
            : "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
      }}
    >
      {/* Top ruler & coordinates */}
      <div className="relative h-10 border-b border-[#B3B3AF] px-4 md:px-8 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider">
        <div className="flex items-center gap-4">
          <span className="text-[#FA3600] font-semibold tabular-nums">{pct}%</span>
          <span className="text-[#72726F] hidden sm:inline">SHEET // KNT-2026-RW</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[#72726F]">X:0000PX · Y:0000PX</span>
          <button
            type="button"
            onClick={onComplete}
            className="px-2 py-1 border border-[#282828] text-[#282828] hover:bg-[#FA3600] hover:border-[#FA3600] hover:text-white transition-colors"
          >
            [SKIP]
          </button>
        </div>
      </div>

      {/* Center animated elevation drawing + vermilion progress line */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-6 overflow-hidden">
        <CrosshairMark className="absolute top-3 left-4" />
        <CrosshairMark className="absolute top-3 right-4" />

        <svg
          viewBox="0 0 760 280"
          className="w-full max-w-3xl h-auto"
          fill="none"
          aria-hidden="true"
        >
          {/* Setting sun disc */}
          <circle
            cx="610"
            cy="78"
            r="34"
            fill="#FA3600"
            fillOpacity={pct > 45 ? 0.16 : 0}
            stroke="#FA3600"
            strokeWidth="1"
            strokeDasharray="240"
            strokeDashoffset={Math.max(0, 240 - (pct / 100) * 240)}
          />
          {/* Architectural elevation wireframe */}
          <g
            stroke="#282828"
            strokeWidth="1.25"
            strokeDasharray="600"
            strokeDashoffset={strokeDash}
          >
            {/* Ground & plinth */}
            <line x1="40" y1="238" x2="720" y2="238" />
            <rect x="130" y="216" width="500" height="22" />
            {/* Main concrete structure */}
            <rect x="155" y="96" width="450" height="120" />
            <rect x="215" y="56" width="210" height="40" />
            {/* Structural columns */}
            <line x1="215" y1="96" x2="215" y2="216" />
            <line x1="320" y1="96" x2="320" y2="216" />
            <line x1="425" y1="96" x2="425" y2="216" />
            <line x1="530" y1="96" x2="530" y2="216" />
            {/* Horizontal slab lines & mullions */}
            <line x1="155" y1="156" x2="605" y2="156" />
            <line x1="255" y1="56" x2="255" y2="96" />
            <line x1="340" y1="56" x2="340" y2="96" />
            <line x1="180" y1="112" x2="180" y2="144" />
            <line x1="250" y1="112" x2="250" y2="144" />
            <line x1="355" y1="112" x2="355" y2="144" />
            <line x1="460" y1="112" x2="460" y2="144" />
            <line x1="560" y1="112" x2="560" y2="144" />
            {/* Exterior stairs */}
            <line x1="155" y1="196" x2="110" y2="238" />
            <line x1="155" y1="208" x2="122" y2="238" />
          </g>
          {/* Dimension ticks */}
          <g stroke="#B3B3AF" strokeWidth="1" strokeDasharray="300" strokeDashoffset={strokeDash * 0.5}>
            <line x1="155" y1="258" x2="605" y2="258" />
            <line x1="155" y1="252" x2="155" y2="264" />
            <line x1="605" y1="252" x2="605" y2="264" />
          </g>
        </svg>

        {/* Vermilion scanning line */}
        <div className="w-full max-w-4xl mt-6 relative">
          <div className="h-[1px] w-full bg-[#B3B3AF]" />
          <div
            className="h-[2px] bg-[#FA3600] -mt-[1.5px] transition-none"
            style={{ width: `${pct}%` }}
          />
          <div className="flex justify-between mt-2 font-mono-tech text-[11px] uppercase text-[#72726F]">
            <span className="text-[#FA3600] font-semibold tabular-nums">{pct}%</span>
            <span>SCALE 1:100 · KIGALI, RWANDA</span>
          </div>
        </div>
      </div>

      {/* Bottom Title Block + Boot Log (exact Heron AI composition) */}
      <div className="border-t border-[#B3B3AF] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between">
          <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#282828] max-w-xs leading-relaxed">
            KONET CONSTRUCTION &amp; ENGINEERING · BUILDING RWANDA&apos;S TOMORROW WITH PURPOSE, PRECISION, AND PRIDE
          </p>
          <span className="font-mono-tech text-[10px] uppercase text-[#72726F] mt-4">
            [BOOT SEQUENCE ACTIVE]
          </span>
        </div>

        <div className="lg:col-span-3 p-4 md:p-6 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] font-mono-tech text-[10px] uppercase space-y-1">
          {BOOT_LINES.map((line, i) => {
            const lit = i < activeLines;
            return (
              <div
                key={line}
                className={lit ? "text-[#282828]" : "text-[#B3B3AF]"}
              >
                {lit ? "■ " : "□ "}
                {line}
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-4 p-4 md:p-6 bg-[#FFFFFF]">
          <div className="font-mono-tech text-[11px] uppercase font-semibold tracking-wider text-[#282828] pb-2 mb-2 border-b border-[#B3B3AF]">
            WELCOME TO {KONET_META.name} // {KONET_META.tagline}
          </div>
          <dl className="grid grid-cols-[84px_1fr] gap-y-1 font-mono-tech text-[10px] uppercase">
            <dt className="text-[#72726F]">TYPE :</dt>
            <dd className="text-[#282828]">{KONET_META.type}</dd>
            <dt className="text-[#72726F]">FOUNDED :</dt>
            <dd className="text-[#282828]">{KONET_META.founded}</dd>
            <dt className="text-[#72726F]">FOCUS :</dt>
            <dd className="text-[#282828]">{KONET_META.focus}</dd>
            <dt className="text-[#72726F]">LOCATION :</dt>
            <dd className="text-[#282828]">{KONET_META.address}</dd>
          </dl>
        </div>
      </div>
    </div>
  );
};
