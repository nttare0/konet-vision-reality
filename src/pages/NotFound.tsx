import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-[#F4F3EF] flex flex-col">
      <Navigation />
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-lg w-full border border-[#B3B3AF] bg-[#FFFFFF] p-8 md:p-10">
          <div className="font-mono-tech text-[11px] uppercase text-[#D12D00] mb-3">
            [ERROR // 404 · SHEET NOT FOUND]
          </div>
          <h1 className="font-display font-bold uppercase text-5xl text-[#282828] mb-3">
            Missing Drawing
          </h1>
          <p className="text-sm text-[#72726F] mb-6">
            No sheet exists at <span className="font-mono-tech text-[#282828]">{pathname}</span>.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-3 px-5 py-3 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors font-mono-tech text-xs font-semibold uppercase tracking-wider"
          >
            <span>Return to Main Sheet</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
