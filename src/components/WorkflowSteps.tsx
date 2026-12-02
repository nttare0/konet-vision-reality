import { useState } from "react";
import { KONET_STATS, WORKFLOW_STAGES } from "@/data/konetData";
import { useCountUp } from "@/hooks/useCountUp";
import { CrosshairMark, Reveal, WordReveal } from "./DraftingPrimitives";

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
      className={`p-8 md:p-10 flex flex-col justify-between gap-4 border-b lg:border-b-0 ${
        idx < KONET_STATS.length - 1 ? "sm:border-r border-[#B3B3AF]" : ""
      } bg-[#FFFFFF]`}
    >
      <div className="font-display font-bold text-4xl md:text-5xl tracking-tight text-[#282828] tabular-nums">
        {Math.floor(count)}
        <span className="text-[#FA3600]">{stat.suffix}</span>
      </div>
      <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#72726F]">
        {stat.label}
      </div>
    </div>
  );
};

const WorkflowSteps = () => {
  const [activeStep, setActiveStep] = useState(WORKFLOW_STAGES[0].step);
  const activeIdx = WORKFLOW_STAGES.findIndex((s) => s.step === activeStep);
  const progressPct = ((activeIdx + 1) / WORKFLOW_STAGES.length) * 100;

  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-6 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
              05 / Execution Sequence
            </div>
            <WordReveal
              as="h2"
              text="Four stages from site survey to signed keys"
              className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]"
            />
          </div>
          <Reveal className="lg:col-span-6 p-8 md:p-12 flex items-end" delay={120}>
            <p className="text-base text-[#72726F] leading-relaxed">
              One accountable sequence from geotechnical survey and quarry staging to structural concrete, MEP, and independent commissioning.
            </p>
          </Reveal>
        </div>

        {/* Animated Stage Progress Rail */}
        <div className="h-[2px] w-full bg-[#B3B3AF]/50 relative overflow-hidden">
          <div
            className="h-full bg-[#FA3600] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* 4 Interactive Stage Cells */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-b border-[#B3B3AF]">
          {WORKFLOW_STAGES.map((stage, idx) => {
            const selected = stage.step === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(stage.step)}
                className={`text-left p-8 md:p-10 flex flex-col justify-between gap-8 border-b lg:border-b-0 transition-colors duration-300 ${
                  idx < WORKFLOW_STAGES.length - 1 ? "md:border-r border-[#B3B3AF]" : ""
                } ${
                  selected
                    ? "bg-[#282828] text-[#FFFFFF]"
                    : "bg-[#F4F3EF] text-[#282828] hover:bg-[#FFFFFF]"
                }`}
              >
                <div className="font-mono-tech text-[11px] uppercase tracking-widest">
                  <span className={selected ? "text-[#FA3600]" : "text-[#72726F]"}>
                    {stage.step}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold uppercase text-2xl tracking-tight mb-3">
                    {stage.name}
                  </h3>
                  <p
                    className={`text-sm font-medium mb-3 leading-snug ${
                      selected ? "text-white" : "text-[#282828]"
                    }`}
                  >
                    {stage.headline}
                  </p>
                  <p
                    className={`text-sm leading-relaxed ${
                      selected ? "text-white/75" : "text-[#72726F]"
                    }`}
                  >
                    {stage.detail}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t font-mono-tech text-[10px] uppercase tracking-wider w-full ${
                    selected
                      ? "border-white/15 text-[#FA3600]"
                      : "border-[#B3B3AF] text-[#72726F]"
                  }`}
                >
                  {stage.output}
                </div>
              </button>
            );
          })}
        </div>

        {/* Minimal Performance Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {KONET_STATS.map((stat, idx) => (
            <StatCell key={stat.code} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSteps;
