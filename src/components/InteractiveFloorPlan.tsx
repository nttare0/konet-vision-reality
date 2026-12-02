import { useEffect, useRef, useState } from "react";
import { FLOOR_PLAN_NODES } from "@/data/konetData";
import { CrosshairMark } from "./DraftingPrimitives";

const STORY_CAPTIONS = [
  "KONET engineers coordinate structure, HVAC, electrical, and fire safety before site excavation begins.",
  "Every duct clearance, exit route, and switchgear riser is checked on one coordinated sheet.",
  "Select any numbered inspection node on the floor plan to trace its routing and technical specification.",
];

const InteractiveFloorPlan = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(FLOOR_PLAN_NODES[0].id);
  const [fillProgress, setFillProgress] = useState(0.5);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setFillProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.75)));
      setFillProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const activeNode =
    FLOOR_PLAN_NODES.find((n) => n.id === activeId) || FLOOR_PLAN_NODES[0];
  const captionIdx = fillProgress < 0.35 ? 0 : fillProgress < 0.75 ? 1 : 2;
  const wallFillOpacity = Math.min(1, fillProgress * 1.15);

  return (
    <section ref={sectionRef} className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-5 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-4">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#72726F]">
              [BLUEPRINT // 12M × 24M COMMERCIAL FLOOR]
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl leading-[0.98] tracking-[-0.03em] text-[#282828]">
              Right there with you, across every discipline
            </h2>
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-4 bg-[#FFFFFF]">
            <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider">
              <span className="text-[#D12D00] font-semibold">
                [CLICK ON INSPECTION NODE]
              </span>
              <span className="text-[#72726F] tabular-nums">
                WALL SOLIDITY: {Math.round(wallFillOpacity * 100)}%
              </span>
            </div>
            <p className="text-base text-[#282828] leading-relaxed">
              {STORY_CAPTIONS[captionIdx]}
            </p>
          </div>
        </div>

        {/* Interactive Floor Plan Canvas + Spec Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* SVG Architectural Floor Plan */}
          <div className="lg:col-span-8 p-4 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] drafting-paper relative overflow-hidden">
            <svg
              viewBox="0 0 740 440"
              className="w-full h-auto"
              fill="none"
              role="img"
              aria-label="Interactive architectural floor plan showing HVAC, fire egress, and switchgear zones"
            >
              {/* Outer dimensions */}
              <g stroke="#B3B3AF" strokeWidth="1">
                <line x1="80" y1="45" x2="660" y2="45" />
                <line x1="80" y1="38" x2="80" y2="52" />
                <line x1="660" y1="38" x2="660" y2="52" />
                <line x1="48" y1="75" x2="48" y2="380" />
                <line x1="41" y1="75" x2="55" y2="75" />
                <line x1="41" y1="380" x2="55" y2="380" />
              </g>
              <text x="370" y="34" textAnchor="middle" fill="#72726F" fontSize="11" fontFamily="JetBrains Mono, monospace">
                24.00 M // STRUCTURAL BAY
              </text>
              <text
                x="30"
                y="228"
                textAnchor="middle"
                fill="#72726F"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                transform="rotate(-90 30 228)"
              >
                12.00 M
              </text>

              {/* Floor plan walls: outer shell + interior partitions */}
              <g
                stroke="#282828"
                strokeWidth="2"
                fill="#282828"
                fillOpacity={wallFillOpacity * 0.92}
              >
                {/* Perimeter walls (thick architectural poché) */}
                <rect x="80" y="75" width="580" height="10" />
                <rect x="80" y="370" width="440" height="10" />
                <rect x="575" y="370" width="85" height="10" />
                <rect x="80" y="75" width="10" height="305" />
                <rect x="650" y="75" width="10" height="305" />
                {/* Interior partitions */}
                <rect x="305" y="85" width="8" height="150" />
                <rect x="445" y="85" width="8" height="150" />
                <rect x="88" y="230" width="175" height="8" />
                <rect x="445" y="230" width="205" height="8" />
                <rect x="255" y="295" width="8" height="75" />
              </g>

              {/* Furniture / MEP / Stairway architectural linework */}
              <g stroke="#72726F" strokeWidth="1" opacity={0.4 + fillProgress * 0.6}>
                {/* Conference table in Room 1 */}
                <rect x="135" y="118" width="118" height="58" fill="#FFFFFF" />
                <rect x="150" y="106" width="22" height="8" />
                <rect x="195" y="106" width="22" height="8" />
                <rect x="150" y="180" width="22" height="8" />
                <rect x="195" y="180" width="22" height="8" />

                {/* Mechanical core & stairs in Right Bay */}
                <rect x="520" y="105" width="108" height="105" fill="#FFFFFF" />
                {[0, 1, 2, 3, 4, 5, 6].map((s) => (
                  <line
                    key={s}
                    x1="528"
                    y1={115 + s * 13}
                    x2="620"
                    y2={115 + s * 13}
                  />
                ))}

                {/* Door swing arcs */}
                <path d="M 263 234 A 34 34 0 0 1 297 268" strokeDasharray="3 2" />
                <path d="M 520 370 A 48 48 0 0 1 568 322" strokeDasharray="3 2" />
              </g>

              {/* Room Labels */}
              <g fill="#72726F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                <text x="194" y="212" textAnchor="middle">MEETING BAY 01</text>
                <text x="375" y="160" textAnchor="middle">CENTRAL SHAFT</text>
                <text x="574" y="224" textAnchor="middle">STAIR &amp; RISER</text>
                <text x="172" y="342" textAnchor="middle">SWITCHGEAR</text>
                <text x="548" y="398" textAnchor="middle">MAIN EGRESS</text>
              </g>

              {/* Active Vermilion Routing Path */}
              <path
                d={activeNode.routePath}
                stroke="#FA3600"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                fill="none"
              />

              {/* Numbered Clickable Inspection Markers */}
              {FLOOR_PLAN_NODES.map((node) => {
                const selected = node.id === activeId;
                return (
                  <g
                    key={node.id}
                    onClick={() => setActiveId(node.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.title}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(node.id);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    {selected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="22"
                        fill="#FA3600"
                        fillOpacity="0.16"
                        stroke="#FA3600"
                        strokeWidth="1"
                      />
                    )}
                    <rect
                      x={node.x - 14}
                      y={node.y - 14}
                      width="28"
                      height="28"
                      fill={selected ? "#FA3600" : "#FFFFFF"}
                      stroke={selected ? "#282828" : "#FA3600"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fill={selected ? "#FFFFFF" : "#D12D00"}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.marker}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Inspection Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#FFFFFF]">
            {/* Node Selector Tabs */}
            <div className="grid grid-cols-3 border-b border-[#B3B3AF]">
              {FLOOR_PLAN_NODES.map((node, idx) => {
                const selected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`py-3 px-3 font-mono-tech text-xs uppercase tracking-wider transition-colors ${
                      idx < 2 ? "border-r border-[#B3B3AF]" : ""
                    } ${
                      selected
                        ? "bg-[#FA3600] text-[#FFFFFF] font-semibold"
                        : "bg-[#F4F3EF] text-[#282828] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    [{node.marker}]
                  </button>
                );
              })}
            </div>

            {/* Active Specification Readout */}
            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="border border-[#FA3600] p-5 bg-[#F4F3EF]">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#B3B3AF] font-mono-tech text-[11px] uppercase">
                  <span className="text-[#D12D00] font-semibold">
                    {activeNode.clause}
                  </span>
                  <span className="text-[#72726F]">NODE {activeNode.marker}</span>
                </div>
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-[#282828] mb-3">
                  {activeNode.title}
                </h3>
                <p className="text-sm text-[#282828] leading-relaxed mb-4">
                  {activeNode.summary}
                </p>
                <div className="pt-3 border-t border-[#B3B3AF] font-mono-tech text-[11px] uppercase text-[#282828]">
                  VERIFIED: <span className="text-[#D12D00]">{activeNode.metric}</span>
                </div>
              </div>

              <div className="font-mono-tech text-[11px] uppercase text-[#72726F] leading-relaxed">
                All floor plan layouts undergo pre-pour clash review across HVAC, electrical, and life-safety specs.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFloorPlan;
