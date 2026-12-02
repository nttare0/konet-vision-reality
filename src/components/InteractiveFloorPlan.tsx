import { useEffect, useRef, useState } from "react";
import { FLOOR_PLAN_NODES } from "@/data/konetData";
import { CrosshairMark, Reveal, WordReveal } from "./DraftingPrimitives";

const InteractiveFloorPlan = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(FLOOR_PLAN_NODES[0].id);
  const [fillProgress, setFillProgress] = useState(0.5);

  // Smooth lerped scroll-driven wall poché
  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setFillProgress(1);
      return;
    }

    let current = 0.5;
    let target = 0.5;
    let raf = 0;

    const measure = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      target = Math.max(0.15, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.72)));
    };

    const tick = () => {
      measure();
      const diff = target - current;
      current += diff * 0.14;
      setFillProgress(current);
      if (Math.abs(diff) > 0.005) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const startLoop = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    measure();
    current = target;
    setFillProgress(current);

    window.addEventListener("scroll", startLoop, { passive: true });
    return () => {
      window.removeEventListener("scroll", startLoop);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const activeNode =
    FLOOR_PLAN_NODES.find((n) => n.id === activeId) || FLOOR_PLAN_NODES[0];
  const wallFillOpacity = Math.min(1, fillProgress * 1.15);

  return (
    <section ref={sectionRef} className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Minimal Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
              03 / Discipline Coordination
            </div>
            <WordReveal
              as="h2"
              text="Right there with you, across every discipline"
              className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]"
            />
          </div>

          <Reveal className="lg:col-span-5 p-8 md:p-12 flex items-end" delay={120}>
            <p className="text-base text-[#72726F] leading-relaxed">
              Structure, HVAC clearances, electrical switchgear, and fire egress paths are clash-checked on one blueprint before excavation starts.
            </p>
          </Reveal>
        </div>

        {/* Interactive Floor Plan Canvas + Spec Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] drafting-paper relative overflow-hidden">
            <svg
              viewBox="0 0 740 430"
              className="w-full h-auto"
              fill="none"
              role="img"
              aria-label="Interactive architectural floor plan showing HVAC, fire egress, and switchgear zones"
            >
              {/* Outer dimensions */}
              <g stroke="#B3B3AF" strokeWidth="0.9">
                <line x1="80" y1="45" x2="660" y2="45" />
                <line x1="80" y1="39" x2="80" y2="51" />
                <line x1="660" y1="39" x2="660" y2="51" />
                <line x1="48" y1="75" x2="48" y2="380" />
                <line x1="42" y1="75" x2="54" y2="75" />
                <line x1="42" y1="380" x2="54" y2="380" />
              </g>
              <text x="370" y="34" textAnchor="middle" fill="#72726F" fontSize="10" fontFamily="JetBrains Mono, monospace">
                24.00 M
              </text>
              <text
                x="32"
                y="228"
                textAnchor="middle"
                fill="#72726F"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                transform="rotate(-90 32 228)"
              >
                12.00 M
              </text>

              {/* Floor plan walls */}
              <g
                stroke="#282828"
                strokeWidth="1.8"
                fill="#282828"
                fillOpacity={wallFillOpacity * 0.9}
              >
                <rect x="80" y="75" width="580" height="10" />
                <rect x="80" y="370" width="440" height="10" />
                <rect x="575" y="370" width="85" height="10" />
                <rect x="80" y="75" width="10" height="305" />
                <rect x="650" y="75" width="10" height="305" />
                <rect x="305" y="85" width="8" height="150" />
                <rect x="445" y="85" width="8" height="150" />
                <rect x="88" y="230" width="175" height="8" />
                <rect x="445" y="230" width="205" height="8" />
                <rect x="255" y="295" width="8" height="75" />
              </g>

              {/* Furniture / MEP / Stairway linework */}
              <g stroke="#72726F" strokeWidth="1" opacity={0.35 + fillProgress * 0.65}>
                <rect x="135" y="118" width="118" height="58" fill="#FFFFFF" />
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
                <path d="M 263 234 A 34 34 0 0 1 297 268" strokeDasharray="3 2" />
                <path d="M 520 370 A 48 48 0 0 1 568 322" strokeDasharray="3 2" />
              </g>

              {/* Quiet Room Labels */}
              <g fill="#72726F" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                <text x="194" y="212" textAnchor="middle">MEETING</text>
                <text x="375" y="160" textAnchor="middle">SHAFT</text>
                <text x="574" y="224" textAnchor="middle">STAIR</text>
                <text x="172" y="342" textAnchor="middle">POWER</text>
              </g>

              {/* Active Flowing Vermilion Routing Path */}
              <path
                d={activeNode.routePath}
                stroke="#FA3600"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                fill="none"
                className="animate-route-flow"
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
                        r="24"
                        fill="#FA3600"
                        className="animate-node-pulse"
                      />
                    )}
                    <rect
                      x={node.x - 14}
                      y={node.y - 14}
                      width="28"
                      height="28"
                      fill={selected ? "#FA3600" : "#FFFFFF"}
                      stroke={selected ? "#282828" : "#FA3600"}
                      strokeWidth="1.4"
                      className="transition-colors duration-200"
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
            <div className="grid grid-cols-3 border-b border-[#B3B3AF]">
              {FLOOR_PLAN_NODES.map((node, idx) => {
                const selected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`py-3.5 px-3 font-mono-tech text-xs uppercase tracking-wider transition-colors duration-200 ${
                      idx < 2 ? "border-r border-[#B3B3AF]" : ""
                    } ${
                      selected
                        ? "bg-[#282828] text-[#FFFFFF] font-semibold"
                        : "bg-[#F4F3EF] text-[#282828] hover:bg-[#FFFFFF]"
                    }`}
                  >
                    {node.marker}
                  </button>
                );
              })}
            </div>

            <div className="p-8 md:p-10 flex-1 flex flex-col justify-between gap-8">
              <div key={activeNode.id} className="animate-panel-enter">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D12D00] mb-3">
                  {activeNode.clause}
                </div>
                <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-[#282828] mb-4">
                  {activeNode.title}
                </h3>
                <p className="text-sm text-[#72726F] leading-relaxed mb-6">
                  {activeNode.summary}
                </p>
                <div className="pt-4 border-t border-[#B3B3AF] font-mono-tech text-[11px] uppercase text-[#282828]">
                  {activeNode.metric}
                </div>
              </div>

              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#72726F]">
                Select nodes 01–03 to inspect MEP &amp; egress routes.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFloorPlan;
