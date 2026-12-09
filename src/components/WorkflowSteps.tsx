import { KONET_STATS, WORKFLOW_STAGES } from "@/data/konetData";
import { useCountUp } from "@/hooks/useCountUp";
import { Reveal, RuleReveal, WordReveal } from "./DraftingPrimitives";

const StatItem = ({
  stat,
  idx,
}: {
  stat: (typeof KONET_STATS)[number];
  idx: number;
}) => {
  const { count, ref } = useCountUp(stat.value, 1400 + idx * 180);
  return (
    <div ref={ref} className="space-y-2">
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
  return (
    <section className="border-b border-[#DCDAD3] bg-[#FFFFFF]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 space-y-14">
        <WordReveal
          as="h2"
          text="Four stages from site survey to handover"
          className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.98] tracking-[-0.03em] text-[#282828] max-w-2xl"
        />

        <RuleReveal />

        {/* Quiet 4-Column Editorial Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {WORKFLOW_STAGES.map((stage, idx) => (
            <Reveal key={stage.step} delay={idx * 85} className="space-y-3">
              <div className="font-mono-tech text-xs text-[#FA3600]">
                {stage.step}
              </div>
              <h3 className="font-display font-bold uppercase text-xl tracking-tight text-[#282828]">
                {stage.name}
              </h3>
              <p className="text-sm text-[#72726F] leading-relaxed">
                {stage.detail}
              </p>
            </Reveal>
          ))}
        </div>

        <RuleReveal delay={120} />

        {/* Clean Baseline Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {KONET_STATS.map((stat, idx) => (
            <StatItem key={stat.code} stat={stat} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkflowSteps;
