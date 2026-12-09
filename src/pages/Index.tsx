import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ManifestoSection from "@/components/ManifestoSection";
import ServicesShowcase from "@/components/ServicesShowcase";
import InteractiveFloorPlan from "@/components/InteractiveFloorPlan";
import WorkflowSteps from "@/components/WorkflowSteps";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#F4F3EF] animate-sheet-open">
      <Navigation />
      <main>
        <Hero />
        <ManifestoSection />
        <ServicesShowcase />
        <InteractiveFloorPlan />
        <WorkflowSteps />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
