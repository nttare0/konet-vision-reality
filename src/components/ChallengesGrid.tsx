import { CHALLENGES } from "@/data/konetData";
import { CrosshairMark, Reveal, WordReveal } from "./DraftingPrimitives";

const ChallengeIcon = ({
  type,
}: {
  type: (typeof CHALLENGES)[number]["iconType"];
}) => {
  if (type === "split") {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="12" height="12" stroke="#282828" strokeWidth="1.4" className="redraw-path" />
        <rect x="24" y="22" width="12" height="12" stroke="#282828" strokeWidth="1.4" className="redraw-path" />
        <path d="M16 12 H28 V22" stroke="#FA3600" strokeWidth="1.4" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (type === "layers") {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <polygon points="20,6 35,14 20,22 5,14" stroke="#282828" strokeWidth="1.4" className="redraw-path" />
        <polyline points="5,21 20,29 35,21" stroke="#282828" strokeWidth="1.4" className="redraw-path" />
        <polyline points="5,28 20,36 35,28" stroke="#FA3600" strokeWidth="1.4" />
      </svg>
    );
  }
  if (type === "alert") {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="28" height="28" stroke="#282828" strokeWidth="1.4" className="redraw-path" />
        <line x1="20" y1="13" x2="20" y2="23" stroke="#FA3600" strokeWidth="1.8" />
        <rect x="19" y="26" width="2" height="2" fill="#FA3600" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="14" stroke="#282828" strokeWidth="1.4" className="redraw-path" />
      <polyline points="20,11 20,20 27,24" stroke="#FA3600" strokeWidth="1.4" />
    </svg>
  );
};

const ChallengesGrid = () => {
  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Section Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
              02 / Site Challenges
            </div>
            <WordReveal
              as="h2"
              text="Most builds fail in the handoffs between trades"
              className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]"
            />
          </div>
          <Reveal className="lg:col-span-5 p-8 md:p-12 flex items-end" delay={120}>
            <p className="text-base text-[#72726F] leading-relaxed">
              When excavation, concrete, HVAC, electrical, and fire protection operate under separate contracts, delays fall straight onto the owner.
            </p>
          </Reveal>
        </div>

        {/* 4-Cell Minimal Ruled Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {CHALLENGES.map((item, idx) => (
            <Reveal
              key={item.code}
              delay={idx * 75}
              className={`group relative p-8 md:p-10 flex flex-col justify-between gap-10 border-b lg:border-b-0 ${
                idx < CHALLENGES.length - 1 ? "sm:border-r border-[#B3B3AF]" : ""
              } bg-[#F4F3EF] hover:bg-[#FFFFFF] transition-colors duration-300`}
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[#FA3600] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
              />

              <div className="flex items-center justify-between">
                <ChallengeIcon type={item.iconType} />
                <span className="font-mono-tech text-[11px] text-[#72726F] group-hover:text-[#D12D00] transition-colors">
                  {item.code}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#282828] mb-3 leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#72726F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengesGrid;
