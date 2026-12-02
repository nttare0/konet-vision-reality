import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CTASection from "@/components/CTASection";
import { CrosshairMark, InkDripReveal, Reveal, WordReveal } from "@/components/DraftingPrimitives";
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
    <div
      ref={ref}
      className={`p-8 border-b border-[#B3B3AF] ${
        idx % 2 === 0 ? "border-r border-[#B3B3AF]" : ""
      } bg-[#FFFFFF] flex flex-col justify-between gap-4`}
    >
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

const About = ({ onReplayLoader }: { onReplayLoader?: () => void }) => {
  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />

      <main>
        {/* Top Sheet Title */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
            <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
            <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] flex flex-col justify-between gap-10">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-4">
                    About KONET · Est. {KONET_META.founded}
                  </div>
                  <WordReveal
                    as="h1"
                    immediate
                    text="Building excellence into every structure across Rwanda"
                    className="font-display font-bold uppercase text-4xl sm:text-5xl md:text-6xl leading-[0.94] tracking-[-0.03em] text-[#282828]"
                  />
                </div>
                <p className="text-base md:text-lg text-[#72726F] leading-relaxed max-w-xl">
                  {KONET_META.motto}
                </p>
              </div>

              <div className="lg:col-span-5 p-8 md:p-10 bg-[#FFFFFF]">
                <InkDripReveal
                  src={aboutHero}
                  alt="KONET engineering and site construction team in Rwanda"
                  aspectClass="aspect-[16/11]"
                  showSun
                />
              </div>
            </div>
          </div>
        </section>

        {/* Story + Stats */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <Reveal className="lg:col-span-7 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] space-y-6">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00]">
                  01 / Overview
                </div>
                <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight text-[#282828]">
                  Local expertise, quarry supply, and integrated execution
                </h2>
                <p className="text-base text-[#282828] leading-relaxed">
                  At Konet Construction, we build the foundation of Rwanda&apos;s tomorrow. Our services bring together civil works, materials supply, quarry operations, MEP engineering, and landscape development.
                </p>
                <p className="text-base text-[#72726F] leading-relaxed">
                  Whether constructing new homes, commercial towers, road networks, or site infrastructure, our in-house quarry operations ensure every pour uses high-grade local materials without supply delays.
                </p>
                <div className="pt-2">
                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors duration-300 font-mono-tech text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Inspect 8 Divisions</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </Reveal>

              <div className="lg:col-span-5 grid grid-cols-2">
                {KONET_STATS.map((stat, idx) => (
                  <AboutStat key={stat.code} stat={stat} idx={idx} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Vision, Mission & Core Values */}
        <section className="border-b border-[#B3B3AF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF]">
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#B3B3AF]">
              <Reveal className="lg:col-span-6 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#B3B3AF] bg-[#FFFFFF]">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-3">
                  02 / Vision
                </div>
                <h3 className="font-display font-bold uppercase text-2xl text-[#282828] mb-3">
                  National benchmark in integrated building
                </h3>
                <p className="text-base text-[#72726F] leading-relaxed">
                  {VISION_MISSION_VALUES.vision}
                </p>
              </Reveal>

              <Reveal delay={100} className="lg:col-span-6 p-8 md:p-12 bg-[#FFFFFF]">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-3">
                  03 / Mission
                </div>
                <h3 className="font-display font-bold uppercase text-2xl text-[#282828] mb-3">
                  End-to-end engineering and supply
                </h3>
                <p className="text-base text-[#72726F] leading-relaxed">
                  {VISION_MISSION_VALUES.mission}
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {VISION_MISSION_VALUES.values.map((val, idx) => (
                <Reveal
                  key={val.name}
                  delay={(idx % 3) * 70}
                  className={`p-8 md:p-10 border-b ${
                    idx >= 3 ? "lg:border-b-0" : ""
                  } ${(idx + 1) % 3 !== 0 ? "lg:border-r border-[#B3B3AF]" : ""} ${
                    (idx + 1) % 2 !== 0 ? "sm:border-r lg:border-r border-[#B3B3AF]" : ""
                  }`}
                >
                  <div className="font-mono-tech text-[10px] text-[#D12D00] mb-3">
                    0{idx + 1}
                  </div>
                  <h4 className="font-display font-bold text-lg uppercase text-[#282828] mb-2">
                    {val.name}
                  </h4>
                  <p className="text-sm text-[#72726F] leading-relaxed">
                    {val.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Where We Serve Across Rwanda */}
        <section className="border-b border-[#B3B3AF] bg-[#FFFFFF]">
          <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF]">
            <div className="p-8 md:p-12 border-b border-[#B3B3AF]">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#D12D00] mb-2">
                04 / Coverage
              </div>
              <WordReveal
                as="h2"
                text="Active across all five Rwandan provinces"
                className="font-display font-bold uppercase text-3xl sm:text-4xl tracking-tight text-[#282828]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
              {RWANDA_LOCATIONS.map((loc, idx) => (
                <div
                  key={loc.code}
                  className={`p-6 md:p-8 border-b lg:border-b-0 ${
                    idx < RWANDA_LOCATIONS.length - 1 ? "sm:border-r border-[#B3B3AF]" : ""
                  }`}
                >
                  <h3 className="font-display font-bold uppercase text-base text-[#282828] mb-3">
                    {loc.province}
                  </h3>
                  <ul className="space-y-1.5 font-mono-tech text-xs text-[#72726F]">
                    {loc.cities.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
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

export default About;
