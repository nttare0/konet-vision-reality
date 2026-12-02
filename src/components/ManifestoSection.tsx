import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import engineeringDesign from "@/assets/engineering-design.jpg";
import { KONET_SERVICES } from "@/data/konetData";
import { CrosshairMark, InkDripReveal, Reveal, WordReveal } from "./DraftingPrimitives";

const ManifestoSection = () => {
  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Clean Ink-drip scroll reveal photo */}
          <div className="lg:col-span-5 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <InkDripReveal
              src={engineeringDesign}
              alt="KONET structural and architectural engineering team reviewing construction drawings"
              aspectClass="aspect-[4/4.3]"
              showSun
            />
          </div>

          {/* Right: Spacious architectural statement */}
          <div className="lg:col-span-7 p-8 md:p-14 flex flex-col justify-between gap-12">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#72726F]">
              01 / Integrated Delivery
            </div>

            <WordReveal
              as="h2"
              text="Construction shouldn't stall between disconnected subcontractors. KONET delivers civil works, quarry supply, MEP systems, and commissioning as one build."
              className="font-display font-semibold uppercase text-2xl sm:text-3xl md:text-[38px] leading-[1.08] tracking-[-0.025em] text-[#282828]"
            />

            <Reveal className="flex flex-wrap items-center justify-between gap-6 pt-8 border-t border-[#B3B3AF]">
              <p className="text-sm md:text-base text-[#72726F] max-w-md leading-relaxed">
                From site grading and quarry aggregate haulage to MEP balancing and life-safety commissioning.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <span>About KONET</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Quiet Single-Line Discipline Strip */}
        <div className="border-t border-[#B3B3AF] bg-[#FFFFFF] px-6 md:px-10 py-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          {KONET_SERVICES.map((svc) => (
            <Link
              key={svc.slug}
              to="/services"
              className="font-mono-tech text-[11px] uppercase tracking-wider text-[#72726F] hover:text-[#D12D00] transition-colors duration-200"
            >
              {svc.code} {svc.shortTitle}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
