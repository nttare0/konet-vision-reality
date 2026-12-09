import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import engineeringDesign from "@/assets/engineering-design.jpg";
import { InkDripReveal, Reveal, RuleReveal, WordReveal } from "./DraftingPrimitives";

const ManifestoSection = () => {
  return (
    <section className="border-b border-[#DCDAD3] bg-[#F4F3EF]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-5">
            <InkDripReveal
              src={engineeringDesign}
              alt="KONET engineering team reviewing architectural drawings"
              aspectClass="aspect-[4/4.2]"
            />
          </div>

          <div className="lg:col-span-7 space-y-10">
            <WordReveal
              as="h2"
              text="Construction shouldn't stall between disconnected subcontractors. KONET delivers civil works, quarry supply, MEP systems, and commissioning under one roof."
              className="font-display font-semibold uppercase text-2xl sm:text-3xl md:text-4xl leading-[1.08] tracking-[-0.025em] text-[#282828]"
            />

            <RuleReveal />

            <Reveal className="flex flex-wrap items-center justify-between gap-6">
              <p className="text-sm md:text-base text-[#72726F] max-w-md leading-relaxed">
                Founded in 2013 in Kigali, serving residential, commercial, and infrastructure builds nationwide.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-widest text-[#282828] hover:text-[#D12D00] transition-colors"
              >
                <span>About KONET</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
