import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { KONET_SERVICES } from "@/data/konetData";
import { InkDripReveal, Reveal, RuleReveal, WordReveal } from "./DraftingPrimitives";

const ServicesShowcase = () => {
  const [selectedSlug, setSelectedSlug] = useState(KONET_SERVICES[0].slug);
  const activeService =
    KONET_SERVICES.find((s) => s.slug === selectedSlug) || KONET_SERVICES[0];

  return (
    <section id="services" className="border-b border-[#DCDAD3] bg-[#FFFFFF]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <WordReveal
            as="h2"
            text="Eight divisions on one drawing"
            className="font-display font-bold uppercase text-3xl sm:text-4xl md:text-5xl leading-[0.98] tracking-[-0.03em] text-[#282828]"
          />
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#72726F] hover:text-[#D12D00] transition-colors shrink-0"
          >
            <span>All Services</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        <RuleReveal className="mb-12" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Quiet Vertical Index with Animated Active Bar */}
          <Reveal className="lg:col-span-5 divide-y divide-[#DCDAD3] border-y border-[#DCDAD3]">
            {KONET_SERVICES.map((svc) => {
              const active = svc.slug === activeService.slug;
              return (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setSelectedSlug(svc.slug)}
                  className={`relative w-full py-4 pl-4 pr-2 flex items-center justify-between gap-4 text-left group transition-all duration-300 ${
                    active ? "bg-[#F4F3EF]/70" : "hover:bg-[#F4F3EF]/40"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[2px] bg-[#FA3600] transition-transform duration-300 origin-top ${
                      active ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50"
                    }`}
                  />
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono-tech text-xs transition-colors ${
                        active ? "text-[#FA3600]" : "text-[#B3B3AF] group-hover:text-[#72726F]"
                      }`}
                    >
                      {svc.code}
                    </span>
                    <span
                      className={`font-display text-lg uppercase tracking-tight transition-transform duration-300 group-hover:translate-x-1 ${
                        active
                          ? "font-bold text-[#282828] translate-x-1"
                          : "font-medium text-[#72726F] group-hover:text-[#282828]"
                      }`}
                    >
                      {svc.shortTitle}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-all duration-300 ${
                      active
                        ? "text-[#FA3600] translate-x-0 opacity-100"
                        : "text-[#72726F] -translate-x-2 opacity-0 group-hover:opacity-60 group-hover:translate-x-0"
                    }`}
                  />
                </button>
              );
            })}
          </Reveal>

          {/* Clean Active Preview */}
          <div key={activeService.slug} className="lg:col-span-7 space-y-8 animate-panel-enter">
            <InkDripReveal
              src={activeService.image}
              alt={activeService.title}
              aspectClass="aspect-[16/10]"
            />

            <div className="space-y-4">
              <h3 className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-[#282828]">
                {activeService.title}
              </h3>
              <p className="text-base text-[#72726F] leading-relaxed max-w-xl">
                {activeService.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t border-[#DCDAD3] text-sm text-[#282828]">
              {activeService.features.map((feat) => (
                <div key={feat} className="py-1">
                  {feat}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesShowcase;
