import { useCallback, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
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
