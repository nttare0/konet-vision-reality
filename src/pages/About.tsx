import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { InkDripReveal, Reveal, WordReveal } from "@/components/DraftingPrimitives";
import {
  KONET_META,
  KONET_STATS,
  RWANDA_LOCATIONS,
  VISION_MISSION_VALUES,
} from "@/data/konetData";
import { useCountUp } from "@/hooks/useCountUp";
import aboutHero from "@/assets/about-hero.jpg";

const AboutStat = ({
  stat,
  idx,
}: {
  stat: (typeof KONET_STATS)[number];
  idx: number;
}) => {
  const { count, ref } = useCountUp(stat.value, 1400 + idx * 180);
  return (
    <div ref={ref} className="space-y-2">
      <div className="font-display font-bold text-4xl md:text-5xl text-[#282828] tabular-nums">
        {Math.floor(count)}
        <span className="text-[#FA3600]">{stat.suffix}</span>
      </div>
      <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#72726F]">
        {stat.label}
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />

      <main>
        {/* Minimal Title + Photo */}
        <section className="border-b border-[#DCDAD3]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-8">
              <WordReveal
                as="h1"
                immediate
                text="Building excellence into every structure across Rwanda"
                className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-[-0.03em] text-[#282828]"
              />
              <p className="text-base md:text-lg text-[#72726F] leading-relaxed">
                {KONET_META.motto}
              </p>
            </div>

            <div className="lg:col-span-6">
              <InkDripReveal
                src={aboutHero}
                alt="KONET engineering and site construction team in Rwanda"
                aspectClass="aspect-[16/10]"
              />
            </div>
          </div>
        </section>

        {/* Story & Stats */}
        <section className="border-b border-[#DCDAD3] bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal className="lg:col-span-5">
                <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight text-[#282828]">
                  Local expertise, quarry supply, and integrated execution
                </h2>
              </Reveal>

              <Reveal className="lg:col-span-7 space-y-6 text-base text-[#72726F] leading-relaxed" delay={100}>
                <p className="text-[#282828]">
                  Founded in 2013, Konet Construction unites civil works, materials supply, quarry operations, MEP engineering, and landscape development under one accountable team.
                </p>
                <p>
                  Our own-source quarry operations ensure every residential, commercial, and infrastructure project uses consistent local stone and sand without supply delays.
                </p>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#282828] hover:text-[#D12D00] transition-colors pt-2"
                >
                  <span>Explore 8 Divisions</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 border-t border-[#DCDAD3] pt-12">
              {KONET_STATS.map((stat, idx) => (
                <AboutStat key={stat.code} stat={stat} idx={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Vision, Mission & Values */}
        <section className="border-b border-[#DCDAD3] bg-[#F4F3EF]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-28 space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-12 border-b border-[#DCDAD3]">
              <Reveal className="space-y-3">
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FA3600]">
                  Vision
                </div>
                <p className="text-base text-[#282828] leading-relaxed">
                  {VISION_MISSION_VALUES.vision}
                </p>
              </Reveal>
              <Reveal delay={100} className="space-y-3">
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FA3600]">
                  Mission
                </div>
                <p className="text-base text-[#282828] leading-relaxed">
                  {VISION_MISSION_VALUES.mission}
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
              {VISION_MISSION_VALUES.values.map((val, idx) => (
                <Reveal key={val.name} delay={(idx % 3) * 65} className="space-y-2">
                  <h3 className="font-display font-bold text-lg uppercase text-[#282828]">
                    {val.name}
                  </h3>
                  <p className="text-sm text-[#72726F] leading-relaxed">
                    {val.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Rwanda Coverage */}
        <section className="border-b border-[#DCDAD3] bg-[#FFFFFF]">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-20 md:py-24 space-y-10">
            <WordReveal
              as="h2"
              text="Active across all five Rwandan provinces"
              className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight text-[#282828]"
            />

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 pt-6 border-t border-[#DCDAD3]">
              {RWANDA_LOCATIONS.map((loc) => (
                <div key={loc.code} className="space-y-2">
                  <h3 className="font-display font-bold uppercase text-sm text-[#282828]">
                    {loc.province}
                  </h3>
                  <div className="font-mono-tech text-xs text-[#72726F] leading-relaxed">
                    {loc.cities.join(" · ")}
                  </div>
                </div>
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

export default About;
