import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal, WordReveal } from "./DraftingPrimitives";

const CTASection = () => {
  return (
    <section className="border-b border-[#DCDAD3] bg-[#F4F3EF]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <WordReveal
              as="h2"
              text="See what KONET can build for your site"
              className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[-0.03em] text-[#282828]"
            />
          </div>

          <Reveal className="lg:col-span-4 space-y-6" delay={140}>
            <p className="text-base text-[#72726F] leading-relaxed">
              Share your site location or drawings. Our Kigali engineers respond with a clear build schedule.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/250786043756"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#282828] text-[#282828] hover:bg-[#282828] hover:text-[#FFFFFF] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
