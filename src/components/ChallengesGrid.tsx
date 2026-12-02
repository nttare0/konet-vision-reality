import { CHALLENGES } from "@/data/konetData";
import { CrosshairMark } from "./DraftingPrimitives";

const ChallengeIcon = ({
  type,
}: {
  type: (typeof CHALLENGES)[number]["iconType"];
}) => {
  if (type === "split") {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="12" height="12" stroke="#282828" strokeWidth="1.5" className="redraw-path" />
        <rect x="24" y="22" width="12" height="12" stroke="#282828" strokeWidth="1.5" className="redraw-path" />
        <path d="M16 12 H28 V22" stroke="#FA3600" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    );
  }
  if (type === "layers") {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
        <polygon points="20,6 35,14 20,22 5,14" stroke="#282828" strokeWidth="1.5" className="redraw-path" />
        <polyline points="5,21 20,29 35,21" stroke="#282828" strokeWidth="1.5" className="redraw-path" />
        <polyline points="5,28 20,36 35,28" stroke="#FA3600" strokeWidth="1.5" />
      </svg>
    );
  }
  if (type === "alert") {
    return (
      <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="28" height="28" stroke="#282828" strokeWidth="1.5" className="redraw-path" />
        <line x1="20" y1="13" x2="20" y2="23" stroke="#FA3600" strokeWidth="2" />
        <rect x="19" y="26" width="2" height="2" fill="#FA3600" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="14" stroke="#282828" strokeWidth="1.5" className="redraw-path" />
      <polyline points="20,11 20,20 27,24" stroke="#FA3600" strokeWidth="1.5" />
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
          <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D12D00] mb-3">
              [SITE CHALLENGES]
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]">
              Most builds fail in the handoffs between trades
            </h2>
          </div>
          <div className="lg:col-span-5 p-6 md:p-10 flex items-end">
            <p className="text-base text-[#72726F] leading-relaxed">
              When excavation, concrete, HVAC, electrical, and fire protection operate under separate contracts, delays and clashes fall straight onto the owner.
            </p>
          </div>
        </div>

        {/* 4-Cell Ruled Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {CHALLENGES.map((item, idx) => (
            <div
              key={item.code}
              className={`group p-6 md:p-8 flex flex-col justify-between gap-8 border-b lg:border-b-0 ${
                idx < CHALLENGES.length - 1 ? "sm:border-r border-[#B3B3AF]" : ""
              } bg-[#F4F3EF] hover:bg-[#FFFFFF] transition-colors`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#72726F]">
                  {item.tag}
                </span>
                <span className="font-mono-tech text-[11px] text-[#D12D00] font-medium">
                  [{item.code}]
                </span>
              </div>

              <div className="py-2">
                <ChallengeIcon type={item.iconType} />
              </div>

              <div>
                <h3 className="font-display font-bold text-xl uppercase tracking-tight text-[#282828] mb-2 leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#72726F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengesGrid;
