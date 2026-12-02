import { useCallback, useEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { DraftingCursor } from "@/components/DraftingPrimitives";
import { BootLoader } from "@/components/BootLoader";
import Index from "./pages/Index";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const SmoothScrollManager = () => {
  const { pathname } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

const App = () => {
  const [loaderOpen, setLoaderOpen] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem("konet_sheet_booted") !== "1";
    } catch {
      return true;
    }
  });

  const handleLoaderComplete = useCallback(() => {
    try {
      sessionStorage.setItem("konet_sheet_booted", "1");
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setLoaderOpen(false);
  }, []);

  const replayLoader = useCallback(() => {
    setLoaderOpen(true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <DraftingCursor />
        <BootLoader open={loaderOpen} onComplete={handleLoaderComplete} />
        <BrowserRouter>
          <SmoothScrollManager />
          <Routes>
            <Route path="/" element={<Index onReplayLoader={replayLoader} />} />
            <Route path="/services" element={<Services onReplayLoader={replayLoader} />} />
            <Route path="/about" element={<About onReplayLoader={replayLoader} />} />
            <Route path="/contact" element={<Contact onReplayLoader={replayLoader} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
