import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { KONET_META } from "@/data/konetData";
import { CrosshairMark } from "./DraftingPrimitives";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-[#F4F3EF]/90 backdrop-blur-md border-b border-[#B3B3AF]">
      <div className="max-w-[1440px] mx-auto border-x border-[#B3B3AF] relative">
        <CrosshairMark className="absolute -bottom-[6px] -left-[6px]" />
        <CrosshairMark className="absolute -bottom-[6px] -right-[6px]" />

        <div className="grid grid-cols-12 items-stretch min-h-[56px]">
          {/* Brand cell */}
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="col-span-8 md:col-span-4 px-5 md:px-7 py-2.5 flex items-center gap-3 border-r border-[#B3B3AF] hover:bg-[#FFFFFF]/70 transition-colors duration-300"
          >
            <img
              src="/lovable-uploads/1dfa864c-e1de-46b2-b464-be0f0ea2c80c.png"
              alt="KONET emblem"
              className="w-8 h-8 object-contain shrink-0 contrast-125"
            />
            <div className="flex items-baseline gap-2.5 min-w-0">
              <span className="font-display font-bold text-base tracking-tight text-[#282828]">
                {KONET_META.name}
              </span>
              <span className="hidden sm:inline font-mono-tech text-[10px] uppercase tracking-wider text-[#72726F] truncate">
                Kigali, RW
              </span>
            </div>
          </Link>

          {/* Desktop nav cells */}
          <nav
            aria-label="Primary"
            className="hidden md:grid md:col-span-6 grid-cols-4 items-stretch"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative px-4 flex items-center justify-center border-r border-[#B3B3AF] font-mono-tech text-[11px] uppercase tracking-widest transition-colors duration-300 ${
                    active
                      ? "bg-[#FFFFFF] text-[#D12D00] font-semibold"
                      : "text-[#282828] hover:bg-[#FFFFFF]/60"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#FA3600] origin-left transition-transform duration-300 ease-out ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Contact CTA cell */}
          <Link
            to="/contact"
            className="group hidden md:flex md:col-span-2 items-center justify-between px-5 bg-[#FA3600] text-[#FFFFFF] hover:bg-[#282828] transition-colors duration-300 font-mono-tech text-[11px] font-semibold uppercase tracking-wider"
          >
            <span>Start Project</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            className="col-span-4 md:hidden flex items-center justify-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#282828] hover:bg-[#FFFFFF] transition-colors"
          >
            <span>{isMenuOpen ? "Close" : "Menu"}</span>
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile ruled drawer */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-[#B3B3AF] bg-[#F4F3EF] animate-callout-pop">
            {NAV_ITEMS.map((item, idx) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center justify-between px-5 py-4 border-b border-[#B3B3AF] font-mono-tech text-xs uppercase tracking-wider ${
                    active ? "bg-[#FFFFFF] text-[#D12D00] font-semibold" : "text-[#282828]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[#72726F]">0{idx + 1}</span>
                </Link>
              );
            })}
            <Link
              to="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-between px-5 py-4 bg-[#FA3600] text-[#FFFFFF] font-mono-tech text-xs font-semibold uppercase tracking-wider"
            >
              <span>Start Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;
