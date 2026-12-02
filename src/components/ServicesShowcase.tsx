import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { KONET_SERVICES } from "@/data/konetData";
import { CrosshairMark, InkDripReveal } from "./DraftingPrimitives";

const ServicesShowcase = () => {
  const [selectedSlug, setSelectedSlug] = useState(KONET_SERVICES[0].slug);
  const activeService =
    KONET_SERVICES.find((s) => s.slug === selectedSlug) || KONET_SERVICES[0];

  return (
    <section id="services" className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        {/* Section Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
          <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D12D00] mb-3">
              [CAPABILITIES // WHAT WE BUILD]
            </div>
            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]">
              Eight divisions built to work on one drawing
            </h2>
          </div>
          <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between gap-4">
            <p className="text-base text-[#72726F] leading-relaxed">
              Select any service sheet below to inspect deliverables, technical scope, and field execution.
            </p>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#D12D00] hover:text-[#282828] transition-colors w-fit"
            >
              <span>View Full Services Index</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Interactive 8-Tab Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-b border-[#B3B3AF]">
          {KONET_SERVICES.map((svc, idx) => {
            const active = svc.slug === activeService.slug;
            return (
              <button
                key={svc.slug}
                type="button"
                onClick={() => setSelectedSlug(svc.slug)}
                className={`p-3.5 text-left transition-colors border-b lg:border-b-0 ${
                  idx < KONET_SERVICES.length - 1 ? "border-r border-[#B3B3AF]" : ""
                } ${
                  active
                    ? "bg-[#282828] text-[#FFFFFF]"
                    : "bg-[#F4F3EF] text-[#282828] hover:bg-[#FFFFFF]"
                }`}
              >
                <div
                  className={`font-mono-tech text-[10px] mb-1.5 ${
                    active ? "text-[#FA3600]" : "text-[#72726F]"
                  }`}
                >
                  [{svc.code}]
                </div>
                <div className="font-display font-semibold text-xs uppercase leading-tight">
                  {svc.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Service Split Sheet (Heron [01]/[02] Split Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-8 bg-[#FFFFFF]">
            <div>
              <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider pb-4 mb-6 border-b border-[#B3B3AF]">
                <span className="text-[#D12D00] font-semibold">
                  [{activeService.code}] {activeService.shortTitle}
                </span>
                <span className="text-[#72726F]">SPECIFICATION</span>
              </div>

              <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight text-[#282828] leading-[1.02] mb-4">
                {activeService.title}
              </h3>

              <p className="text-base text-[#72726F] leading-relaxed mb-8">
                {activeService.description}
              </p>

              <div className="border-t border-[#B3B3AF]">
                {activeService.features.map((feat, i) => (
                  <div
                    key={feat}
                    className="py-3 border-b border-[#B3B3AF] flex items-center justify-between gap-4 text-sm text-[#282828]"
                  >
                    <span>{feat}</span>
                    <span className="font-mono-tech text-[10px] text-[#72726F]">
                      0{i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="font-mono-tech text-[11px] uppercase text-[#72726F]">
                OUTPUT: <span className="text-[#282828]">{activeService.deliverable}</span>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-5 py-3 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <span>Request Scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 md:p-10 bg-[#F4F3EF] flex flex-col justify-center">
            <div className="flex items-center justify-between mb-3 font-mono-tech text-[11px] uppercase text-[#72726F]">
              <span>[FIELD PHOTO // {activeService.slug.toUpperCase()}]</span>
              <span>LINE-TO-PHOTO SCROLL REVEAL</span>
            </div>
            <InkDripReveal
              key={activeService.slug}
              src={activeService.image}
              alt={activeService.title}
              aspectClass="aspect-[16/11]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;
