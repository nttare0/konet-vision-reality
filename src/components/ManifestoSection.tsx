import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import engineeringDesign from "@/assets/engineering-design.jpg";
import { KONET_SERVICES } from "@/data/konetData";
import { CrosshairMark, InkDripReveal } from "./DraftingPrimitives";

const ManifestoSection = () => {
  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Ink-drip scroll reveal photo */}
          <div className="lg:col-span-5 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="flex items-center justify-between mb-3 font-mono-tech text-[11px] uppercase text-[#72726F]">
              <span>[FIG. 01 // FIELD ENGINEERING]</span>
              <span>SCROLL TO RENDER</span>
            </div>
            <InkDripReveal
              src={engineeringDesign}
              alt="KONET structural and architectural engineering team reviewing construction drawings"
              aspectClass="aspect-[4/4.3]"
              showSun
            />
          </div>

          {/* Right: Uppercase architectural statement */}
          <div className="lg:col-span-7 p-6 md:p-12 flex flex-col justify-between gap-10">
            <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider text-[#72726F]">
              <span>[STATEMENT // INTEGRATED DELIVERY]</span>
              <span>KIGALI · ALL 5 PROVINCES</span>
            </div>

            <h2 className="font-display font-semibold uppercase text-2xl sm:text-3xl md:text-[38px] leading-[1.08] tracking-[-0.025em] text-[#282828]">
              Construction shouldn&apos;t stall between disconnected subcontractors. KONET handles civil works, quarry supply, MEP systems, and commissioning under one coordinated build.
            </h2>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#B3B3AF]">
              <p className="text-sm md:text-base text-[#72726F] max-w-md">
                From initial land grading and quarry aggregate haulage to MEP balancing and fire-safety sign-off.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-3 px-5 py-3 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <span>About KONET</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Disciplines Strip (replaces partner logo strip with KONET's 8 divisions) */}
        <div className="border-t border-[#B3B3AF] bg-[#FFFFFF]">
          <div className="px-6 py-2.5 border-b border-[#B3B3AF] flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#72726F]">
            <span>[DIVISIONS // EIGHT INTEGRATED PRACTICES]</span>
            <span>CIVIL · MEP · TECH · FIRE · QUARRY · INTERIORS</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
            {KONET_SERVICES.map((svc, idx) => (
              <Link
                key={svc.slug}
                to="/services"
                className={`p-4 border-b lg:border-b-0 ${
                  idx < KONET_SERVICES.length - 1 ? "border-r border-[#B3B3AF]" : ""
                } hover:bg-[#F4F3EF] transition-colors flex flex-col justify-between gap-3`}
              >
                <span className="font-mono-tech text-[10px] text-[#D12D00]">
                  [{svc.code}]
                </span>
                <span className="font-display font-semibold text-xs uppercase tracking-tight text-[#282828] leading-snug">
                  {svc.shortTitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
