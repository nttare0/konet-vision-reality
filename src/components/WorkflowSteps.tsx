import { useState } from "react";
import { KONET_STATS, WORKFLOW_STAGES } from "@/data/konetData";
import { useCountUp } from "@/hooks/useCountUp";
import { CrosshairMark } from "./DraftingPrimitives";

const StatCell = ({
  stat,
  idx,
}: {
  stat: (typeof KONET_STATS)[number];
  idx: number;
}) => {
  const { count, ref } = useCountUp(stat.value, 1400 + idx * 180);
  return (
    <div
      ref={ref}
      className={`p-6 md:p-8 flex flex-col justify-between gap-4 border-b lg:border-b-0 ${
        idx < KONET_STATS.length - 1 ? "sm:border-r border-[#B3B3AF]" : ""
      } bg-[#FFFFFF]`}
    >
      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#72726F]">
        <span>[METRIC {stat.code}]</span>
        <span className="w-2 h-2 bg-[#FA3600]" />
      </div>
      <div className="font-display font-bold text-4xl md:text-5xl tracking-tight text-[#282828] tabular-nums">
        {Math.floor(count)}
        <span className="text-[#FA3600]">{stat.suffix}</span>
      </div>
      <div className="font-mono-tech text-xs uppercase tracking-wider text-[#72726F]">
        {stat.label}
      </div>
    </div>
  );
};

const WorkflowSteps = () => {
  const [activeStep, setActiveStep] = useState(WORKFLOW_STAGES[0].step);

  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-6 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D12D00] mb-3">
              [WHY KONET // EXECUTION SEQUENCE]
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]">
              Built to deliver the whole job in four clear stages
            </h2>
          </div>
          <div className="lg:col-span-6 p-6 md:p-10 flex items-end">
            <p className="text-base text-[#72726F] leading-relaxed">
              Every project follows one accountable sequence from site survey and quarry staging to structural concrete, MEP installation, and signed commissioning.
            </p>
          </div>
        </div>

        {/* 4 Interactive Stage Cells (Observe / Advise / Act / Learn equivalent) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#B3B3AF]">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const selected = stage.step === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(stage.step)}
                className={`text-left p-6 md:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 transition-colors ${
                  idx < WORKFLOW_STAGES.length - 1 ? "md:border-r border-[#B3B3AF]" : ""
                } ${
                  selected
                    ? "bg-[#282828] text-[#FFFFFF]"
                    : "bg-[#F4F3EF] text-[#282828] hover:bg-[#FFFFFF]"
                }`}
              >
                <div className="flex items-center justify-between w-full font-mono-tech text-[11px] uppercase">
                  <span className={selected ? "text-[#FA3600]" : "text-[#D12D00]"}>
                    STEP [{stage.step}]
                  </span>
                  <span className={selected ? "text-white/60" : "text-[#72726F]"}>
                    {selected ? "ACTIVE" : "SELECT"}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold uppercase text-2xl tracking-tight mb-2">
                    {stage.name}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-3 ${
                      selected ? "text-white" : "text-[#282828]"
                    }`}
                  >
                    {stage.headline}
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      selected ? "text-white/80" : "text-[#72726F]"
                    }`}
                  >
                    {stage.detail}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t font-mono-tech text-[10px] uppercase tracking-wider w-full ${
                    selected
                      ? "border-white/20 text-[#FA3600]"
                      : "border-[#B3B3AF] text-[#72726F]"
                  }`}
                >
                  DELIVERABLE: {stage.output}
                </div>
              </button>
            );
          })}
        </div>

        {/* Live CountUp Performance Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {KONET_STATS.map((stat, idx) => (
            <StatCell key={stat.code} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSteps;
