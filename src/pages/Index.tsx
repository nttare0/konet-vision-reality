import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ManifestoSection from "@/components/ManifestoSection";
import ChallengesGrid from "@/components/ChallengesGrid";
import InteractiveFloorPlan from "@/components/InteractiveFloorPlan";
import ServicesShowcase from "@/components/ServicesShowcase";
import WorkflowSteps from "@/components/WorkflowSteps";
import SectorsGrid from "@/components/SectorsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const Index = ({ onReplayLoader }: { onReplayLoader?: () => void }) => {
  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />
      <main>
        <Hero />
        <ManifestoSection />
        <ChallengesGrid />
        <InteractiveFloorPlan />
        <ServicesShowcase />
        <WorkflowSteps />
        <SectorsGrid />
        <CTASection />
      </main>
      <Footer onReplayLoader={onReplayLoader} />
      <ScrollToTop />
    </div>
  );
};

export default Index;
