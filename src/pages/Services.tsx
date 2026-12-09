import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { InkDripReveal, Reveal, WordReveal } from "@/components/DraftingPrimitives";
import { KONET_SERVICES } from "@/data/konetData";

const Services = () => {
  const [filter, setFilter] = useState<string>("all");

  const visibleServices =
    filter === "all"
      ? KONET_SERVICES
      : KONET_SERVICES.filter((s) => s.slug === filter);

  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />

      <main>
        {/* Minimal Header */}
        <section className="border-b border-[#DCDAD3]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-16 pb-12 md:pt-24 md:pb-16 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              <div className="lg:col-span-7">
                <WordReveal
                  as="h1"
                  immediate
                  text="Integrated construction and MEP disciplines"
                  className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[-0.03em] text-[#282828]"
                />
              </div>
              <Reveal className="lg:col-span-5 space-y-6" delay={120}>
                <p className="text-base text-[#72726F] leading-relaxed">
                  From geotechnical planning and structural design to HVAC, electrical distribution, fire protection, quarry supply, and interiors.
                </p>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
                >
                  <span>Request Estimate</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>

            {/* Quiet Underline Filter Bar */}
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#DCDAD3] pt-6">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`relative pb-1 font-mono-tech text-xs uppercase tracking-widest transition-colors ${
                  filter === "all"
                    ? "text-[#FA3600] font-semibold"
                    : "text-[#72726F] hover:text-[#282828]"
                }`}
              >
                All
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#FA3600] transition-transform duration-300 origin-left ${
                    filter === "all" ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
              {KONET_SERVICES.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setFilter(svc.slug)}
                  className={`relative pb-1 font-mono-tech text-xs uppercase tracking-widest transition-colors ${
                    filter === svc.slug
                      ? "text-[#FA3600] font-semibold"
                      : "text-[#72726F] hover:text-[#282828]"
                  }`}
                >
                  {svc.shortTitle}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#FA3600] transition-transform duration-300 origin-left ${
                      filter === svc.slug ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Clean Service Grid */}
        <section className="border-b border-[#DCDAD3] bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div
              key={filter}
              className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-20 animate-panel-enter"
            >
              {visibleServices.map((service) => (
                <article key={service.slug} className="space-y-6">
                  <InkDripReveal
                    src={service.image}
                    alt={service.title}
                    aspectClass="aspect-[16/10]"
                  />

                  <div className="space-y-3">
                    <div className="font-mono-tech text-xs text-[#FA3600]">
                      {service.code}
                    </div>
                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-[#282828]">
                      {service.title}
                    </h2>
                    <p className="text-sm md:text-base text-[#72726F] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-[#DCDAD3] text-sm text-[#282828]">
                    {service.features.map((feat) => (
                      <div key={feat} className="py-1">
                        {feat}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
};

export default Services;
