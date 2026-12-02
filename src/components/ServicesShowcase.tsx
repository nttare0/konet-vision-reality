import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { KONET_SERVICES } from "@/data/konetData";
import { CrosshairMark, InkDripReveal, Reveal, WordReveal } from "./DraftingPrimitives";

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
          <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
              04 / Capabilities
            </div>
            <WordReveal
              as="h2"
              text="Eight divisions built to work on one drawing"
              className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.96] tracking-[-0.03em] text-[#282828]"
            />
          </div>
          <Reveal className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between gap-6" delay={120}>
            <p className="text-base text-[#72726F] leading-relaxed">
              Select a division below to inspect technical scope and field execution.
            </p>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#282828] hover:text-[#D12D00] transition-colors w-fit"
            >
              <span>Full Services Index</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Minimal 8-Tab Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 border-b border-[#B3B3AF]">
          {KONET_SERVICES.map((svc, idx) => {
            const active = svc.slug === activeService.slug;
            return (
              <button
                key={svc.slug}
                type="button"
                onClick={() => setSelectedSlug(svc.slug)}
                className={`relative p-4 text-left transition-colors duration-200 border-b lg:border-b-0 ${
                  idx < KONET_SERVICES.length - 1 ? "border-r border-[#B3B3AF]" : ""
                } ${
                  active
                    ? "bg-[#282828] text-[#FFFFFF]"
                    : "bg-[#F4F3EF] text-[#282828] hover:bg-[#FFFFFF]"
                }`}
              >
                <div
                  className={`font-mono-tech text-[10px] mb-1.5 transition-colors ${
                    active ? "text-[#FA3600]" : "text-[#72726F]"
                  }`}
                >
                  {svc.code}
                </div>
                <div className="font-display font-semibold text-xs uppercase leading-tight">
                  {svc.shortTitle}
                </div>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#FA3600] transition-transform duration-300 origin-left ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Service Split Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-10 bg-[#FFFFFF]">
            <div key={activeService.slug} className="animate-panel-enter">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
                {activeService.code} / {activeService.shortTitle}
              </div>

              <h3 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight text-[#282828] leading-[1.02] mb-4">
                {activeService.title}
              </h3>

              <p className="text-base text-[#72726F] leading-relaxed mb-8">
                {activeService.description}
              </p>

              <div className="border-t border-[#B3B3AF]">
                {activeService.features.map((feat) => (
                  <div
                    key={feat}
                    className="py-3.5 border-b border-[#B3B3AF] text-sm text-[#282828]"
                  >
                    {feat}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="font-mono-tech text-[11px] uppercase text-[#72726F]">
                {activeService.deliverable}
              </div>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <span>Request Scope</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 p-8 md:p-12 bg-[#F4F3EF] flex flex-col justify-center">
            <div key={`img-${activeService.slug}`} className="animate-panel-enter">
              <InkDripReveal
                src={activeService.image}
                alt={activeService.title}
                aspectClass="aspect-[16/11]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;
