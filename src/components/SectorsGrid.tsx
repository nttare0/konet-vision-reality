import { RWANDA_LOCATIONS, SECTORS } from "@/data/konetData";
import { CrosshairMark, Reveal, WordReveal } from "./DraftingPrimitives";

const SectorsGrid = () => {
  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
              06 / Sectors &amp; Coverage
            </div>
            <WordReveal
              as="h2"
              text="Built for teams shaping Rwandan infrastructure"
              className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]"
            />
          </div>
          <Reveal className="lg:col-span-5 p-8 md:p-12 flex items-end" delay={120}>
            <p className="text-base text-[#72726F] leading-relaxed">
              Residential homes, commercial towers, and public infrastructure delivered across all five provinces.
            </p>
          </Reveal>
        </div>

        {/* Clean 8-Cell Sector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#B3B3AF]">
          {SECTORS.map((sector, idx) => (
            <Reveal
              key={sector.code}
              delay={(idx % 4) * 65}
              className={`group relative p-8 flex flex-col justify-between gap-6 border-b ${
                idx < 4 ? "lg:border-b" : "lg:border-b-0"
              } ${
                (idx + 1) % 4 !== 0 ? "lg:border-r border-[#B3B3AF]" : ""
              } ${
                (idx + 1) % 2 !== 0 ? "sm:border-r lg:border-r border-[#B3B3AF]" : ""
              } bg-[#F4F3EF] hover:bg-[#FFFFFF] transition-colors duration-300`}
            >
              <span className="font-mono-tech text-[11px] text-[#72726F] group-hover:text-[#D12D00] transition-colors">
                {sector.code}
              </span>
              <div>
                <h3 className="font-display font-bold uppercase text-lg tracking-tight text-[#282828] mb-2">
                  {sector.title}
                </h3>
                <p className="text-sm text-[#72726F] leading-relaxed">
                  {sector.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Minimal Rwanda 5-Province Field Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-[#FFFFFF]">
          {RWANDA_LOCATIONS.map((loc, idx) => (
            <div
              key={loc.code}
              className={`p-6 border-b lg:border-b-0 ${
                idx < RWANDA_LOCATIONS.length - 1 ? "sm:border-r border-[#B3B3AF]" : ""
              }`}
            >
              <div className="font-display font-bold text-sm uppercase text-[#282828] mb-1.5">
                {loc.province}
              </div>
              <div className="font-mono-tech text-[11px] text-[#72726F]">
                {loc.cities.join(" · ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectorsGrid;
