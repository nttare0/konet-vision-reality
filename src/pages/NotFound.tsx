import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F4F3EF] flex flex-col justify-between animate-sheet-open">
      <Navigation />

      <main className="flex-1 flex items-center">
        <div className="max-w-[1280px] w-full mx-auto px-6 md:px-10 py-24 space-y-6">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FA3600]">
            404
          </div>
          <h1 className="font-display font-bold uppercase text-4xl sm:text-6xl tracking-[-0.03em] text-[#282828]">
            Page not found
          </h1>
          <p className="text-base text-[#72726F] max-w-md">
            The page you requested does not exist on this site.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#282828] text-[#FFFFFF] hover:bg-[#FA3600] transition-colors duration-300 font-mono-tech text-xs font-medium uppercase tracking-widest"
            >
              <span>Return Home</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
