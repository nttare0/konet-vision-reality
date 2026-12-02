import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CTASection from "@/components/CTASection";
import { CrosshairMark, InkDripReveal } from "@/components/DraftingPrimitives";
import { KONET_SERVICES } from "@/data/konetData";

const Services = ({ onReplayLoader }: { onReplayLoader?: () => void }) => {
  const [filter, setFilter] = useState<string>("all");

  const visibleServices =
    filter === "all"
      ? KONET_SERVICES
      : KONET_SERVICES.filter((s) => s.slug === filter);

  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />

      <main>
        {/* Sheet Header */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
            <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
            <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF]">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D12D00] mb-4">
                  [SERVICES INDEX // ALL 8 DIVISIONS]
                </div>
                <h1 className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-[-0.03em] text-[#282828]">
                  Integrated construction and MEP disciplines
                </h1>
              </div>

              <div className="lg:col-span-5 p-6 md:p-12 flex flex-col justify-between gap-6 bg-[#FFFFFF]">
                <p className="text-base text-[#72726F] leading-relaxed">
                  From geotechnical planning and structural design to HVAC, smart electrical distribution, fire protection, quarry operations, interior remodeling, and landscaping.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 px-5 py-3 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider w-fit"
                >
                  <span>Request Project Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Filter bar */}
            <div className="border-t border-[#B3B3AF] flex flex-wrap bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`px-4 py-3 border-r border-b lg:border-b-0 border-[#B3B3AF] font-mono-tech text-[11px] uppercase tracking-wider transition-colors ${
                  filter === "all"
                    ? "bg-[#282828] text-[#FFFFFF]"
                    : "text-[#282828] hover:bg-[#F4F3EF]"
                }`}
              >
                All ({KONET_SERVICES.length})
              </button>
              {KONET_SERVICES.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => setFilter(svc.slug)}
                  className={`px-4 py-3 border-r border-b lg:border-b-0 border-[#B3B3AF] font-mono-tech text-[11px] uppercase tracking-wider transition-colors ${
                    filter === svc.slug
                      ? "bg-[#FA3600] text-[#FFFFFF]"
                      : "text-[#282828] hover:bg-[#F4F3EF]"
                  }`}
                >
                  [{svc.code}] {svc.shortTitle}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Ruled Service Specification Cards */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {visibleServices.map((service, index) => (
                <article
                  key={service.slug}
                  className={`p-6 md:p-10 border-b border-[#B3B3AF] ${
                    index % 2 === 0 && visibleServices.length > 1
                      ? "lg:border-r border-[#B3B3AF]"
                      : ""
                  } bg-[#F4F3EF] flex flex-col justify-between gap-6`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider text-[#72726F] mb-3">
                      <span className="text-[#D12D00] font-semibold">
                        DIVISION [{service.code}]
                      </span>
                      <span>{service.deliverable}</span>
                    </div>

                    <InkDripReveal
                      src={service.image}
                      alt={service.title}
                      aspectClass="aspect-[16/10]"
                      className="mb-6"
                    />

                    <h2 className="font-display font-bold uppercase text-2xl sm:text-3xl tracking-tight text-[#282828] mb-3">
                      {service.title}
                    </h2>
                    <p className="text-sm md:text-base text-[#72726F] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <div className="border-t border-[#B3B3AF]">
                      {service.features.map((feat, fi) => (
                        <div
                          key={feat}
                          className="py-2.5 border-b border-[#B3B3AF] flex items-center justify-between text-sm text-[#282828]"
                        >
                          <span>{feat}</span>
                          <span className="font-mono-tech text-[10px] text-[#72726F]">
                            0{fi + 1}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-between px-5 py-3 bg-[#FFFFFF] border border-[#282828] text-[#282828] hover:bg-[#FA3600] hover:border-[#FA3600] hover:text-[#FFFFFF] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Book {service.shortTitle} Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer onReplayLoader={onReplayLoader} />
      <ScrollToTop />
    </div>
  );
};

export default Services;
