import { useEffect, useRef, useState } from "react";
import { FLOOR_PLAN_NODES } from "@/data/konetData";
import { Reveal, WordReveal } from "./DraftingPrimitives";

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

    let current = 0.5;
    let target = 0.5;
    let raf = 0;

    const measure = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      target = Math.max(0.18, Math.min(1, (vh * 0.88 - rect.top) / (vh * 0.72)));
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
    <section ref={sectionRef} className="border-b border-[#DCDAD3] bg-[#F4F3EF]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive SVG Blueprint */}
          <Reveal className="lg:col-span-7">
            <svg
              viewBox="0 0 740 420"
              className="w-full h-auto"
              fill="none"
              role="img"
              aria-label="Interactive architectural floor plan showing HVAC, fire egress, and switchgear routing"
            >
              <g
                stroke="#282828"
                strokeWidth="1.6"
                fill="#282828"
                fillOpacity={wallFillOpacity * 0.85}
              >
                <rect x="60" y="55" width="600" height="10" />
                <rect x="60" y="350" width="450" height="10" />
                <rect x="565" y="350" width="95" height="10" />
                <rect x="60" y="55" width="10" height="305" />
                <rect x="650" y="55" width="10" height="305" />
                <rect x="295" y="65" width="8" height="150" />
                <rect x="440" y="65" width="8" height="150" />
                <rect x="70" y="210" width="180" height="8" />
                <rect x="440" y="210" width="210" height="8" />
                <rect x="250" y="275" width="8" height="75" />
              </g>

              <g stroke="#B3B3AF" strokeWidth="1" opacity={0.4 + fillProgress * 0.6}>
                <rect x="125" y="100" width="118" height="58" fill="#FFFFFF" />
                <rect x="515" y="88" width="108" height="102" fill="#FFFFFF" />
                {[0, 1, 2, 3, 4, 5].map((s) => (
                  <line
                    key={s}
                    x1="523"
                    y1={100 + s * 14}
                    x2="615"
                    y2={100 + s * 14}
                  />
                ))}
                <path d="M 258 214 A 34 34 0 0 1 292 248" strokeDasharray="3 2" />
                <path d="M 510 350 A 48 48 0 0 1 558 302" strokeDasharray="3 2" />
              </g>

              {/* Active Flowing Route Trace */}
              <path
                d={activeNode.routePath}
                stroke="#FA3600"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                fill="none"
                className="animate-route-flow"
              />

              {/* Clickable Inspection Markers */}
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
                        cy={node.y - 16}
                        r="22"
                        fill="#FA3600"
                        className="animate-node-pulse"
                      />
                    )}
                    <rect
                      x={node.x - 13}
                      y={node.y - 29}
                      width="26"
                      height="26"
                      fill={selected ? "#FA3600" : "#FFFFFF"}
                      stroke={selected ? "#282828" : "#FA3600"}
                      strokeWidth="1.4"
                      className="transition-colors duration-200"
                    />
                    <text
                      x={node.x}
                      y={node.y - 12}
                      textAnchor="middle"
                      fill={selected ? "#FFFFFF" : "#D12D00"}
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.marker}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Reveal>

          {/* Clean Explanation + Node Switcher */}
          <div className="lg:col-span-5 space-y-10">
            <WordReveal
              as="h2"
              text="Coordinated across every discipline"
              className="font-display font-bold uppercase text-3xl sm:text-4xl leading-[0.98] tracking-[-0.03em] text-[#282828]"
            />

            <div className="flex items-center gap-6 border-b border-[#DCDAD3]">
              {FLOOR_PLAN_NODES.map((node) => {
                const selected = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`pb-3 font-mono-tech text-xs uppercase tracking-widest border-b-2 transition-colors duration-200 ${
                      selected
                        ? "border-[#FA3600] text-[#282828] font-semibold"
                        : "border-transparent text-[#72726F] hover:text-[#282828]"
                    }`}
                  >
                    {node.marker}
                  </button>
                );
              })}
            </div>

            <div key={activeNode.id} className="space-y-4 animate-panel-enter">
              <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-[#282828]">
                {activeNode.title}
              </h3>
              <p className="text-sm md:text-base text-[#72726F] leading-relaxed">
                {activeNode.summary}
              </p>
              <div className="pt-2 font-mono-tech text-xs uppercase tracking-wider text-[#D12D00]">
                {activeNode.metric}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveFloorPlan;
