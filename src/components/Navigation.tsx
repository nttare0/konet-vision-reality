import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { KONET_META } from "@/data/konetData";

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
    <header className="sticky top-0 z-50 bg-[#F4F3EF]/90 backdrop-blur-md border-b border-[#DCDAD3]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-3 group"
        >
          <img
            src="/lovable-uploads/1dfa864c-e1de-46b2-b464-be0f0ea2c80c.png"
            alt="KONET"
            className="w-7 h-7 object-contain contrast-125"
          />
          <span className="font-display font-bold text-base tracking-tight text-[#282828]">
            {KONET_META.name}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-xs uppercase tracking-widest font-mono-tech transition-colors duration-200 ${
                  active
                    ? "text-[#D12D00] font-medium"
                    : "text-[#72726F] hover:text-[#282828]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#FA3600] origin-left transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <Link
          to="/contact"
          className="group hidden md:inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-[#282828] hover:text-[#D12D00] transition-colors"
        >
          <span>Start Project</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          className="md:hidden p-2 text-[#282828]"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-[#DCDAD3] bg-[#F4F3EF] px-6 py-6 space-y-4 animate-panel-enter">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 font-mono-tech text-xs uppercase tracking-widest ${
                  active ? "text-[#D12D00] font-semibold" : "text-[#282828]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navigation;
