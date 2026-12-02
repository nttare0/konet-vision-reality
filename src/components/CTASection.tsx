import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import buildingsBackground from "@/assets/buildings-background.jpg";
import { CrosshairMark, InkDripReveal, Reveal, WordReveal } from "./DraftingPrimitives";

const CTASection = () => {
  return (
    <section className="border-b border-[#B3B3AF] bg-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-10">
            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
                07 / Project Intake
              </div>
              <WordReveal
                as="h2"
                text="See what KONET can build for your site"
                className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-[-0.03em] text-[#282828] mb-6"
              />
              <Reveal delay={140}>
                <p className="text-base md:text-lg text-[#72726F] leading-relaxed max-w-md">
                  Share your drawings, site location, or scope. Our engineering office responds with a build schedule and estimate.
                </p>
              </Reveal>
            </div>

            <Reveal className="flex flex-wrap gap-3" delay={200}>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-6 py-4 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/250786043756"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#FFFFFF] border border-[#282828] text-[#282828] hover:bg-[#282828] hover:text-[#FFFFFF] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
              >
                <span>WhatsApp Dispatch</span>
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-6 p-8 md:p-10 bg-[#FFFFFF] flex flex-col justify-center">
            <InkDripReveal
              src={buildingsBackground}
              alt="Completed commercial and residential buildings constructed in Kigali"
              aspectClass="aspect-[16/10]"
              showSun
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
