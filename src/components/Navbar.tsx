import { useState, useEffect } from "react";
import { Menu, X, Phone, Heart } from "lucide-react";
import { NavItem } from "../types";

interface NavbarProps {
  navItems: NavItem[];
  activeSection: string;
}

export default function Navbar({ navItems, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-bg-light/95 backdrop-blur-md shadow-md border-b border-brand-secondary/30 py-3"
          : "bg-gradient-to-b from-brand-dark/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => scrollToSection("start")} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <img
              src="https://i.ibb.co/1fNYmzxZ/304994354-576658167582702-5082972715557152567-n.png"
              alt="Gościniec pod Kłosem Logo"
              className="h-12 w-12 rounded-full object-cover border-2 border-brand-secondary/80 group-hover:scale-105 transition-transform duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span 
                className={`font-serif font-bold text-lg leading-tight transition-colors duration-300 ${
                  isScrolled ? "text-brand-primary" : "text-brand-bg-light"
                }`}
              >
                Gościniec pod Kłosem
              </span>
              <span 
                className={`font-sans text-[10px] uppercase tracking-widest leading-none ${
                  isScrolled ? "text-brand-dark/70" : "text-brand-bg-light/80"
                }`}
              >
                Pensjonat & Piekarnia
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-md font-sans text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                    isActive
                      ? isScrolled
                        ? "text-brand-primary border-b-2 border-brand-primary rounded-none px-3 pb-1 pt-2"
                        : "text-brand-secondary border-b-2 border-brand-secondary rounded-none px-3 pb-1 pt-2"
                      : isScrolled
                      ? "text-brand-dark/80 hover:text-brand-primary"
                      : "text-brand-bg-light/95 hover:text-brand-secondary"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            
            {/* Quick Contact CTA */}
            <a
              href="tel:+48509312144"
              className={`ml-4 flex items-center gap-2 px-4 py-2 rounded-full font-sans text-xs font-semibold uppercase tracking-wider shadow-sm hover:scale-105 active:scale-95 transition-all duration-300 ${
                isScrolled
                  ? "bg-brand-primary text-white hover:bg-brand-primary/95"
                  : "bg-brand-bg-light text-brand-dark hover:bg-brand-secondary"
              }`}
            >
              <Phone className="w-3 w-3" />
              <span>509 312 144</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <a
              href="tel:+48509312144"
              className={`mr-3 p-2 rounded-full ${
                isScrolled ? "text-brand-primary" : "text-brand-bg-light"
              }`}
              title="Zadzwoń teraz"
            >
              <Phone className="w-5 h-5 animate-pulse" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors duration-200 focus:outline-none ${
                isScrolled ? "text-brand-dark hover:text-brand-primary" : "text-brand-bg-light hover:text-brand-secondary"
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-x-0 bg-brand-bg-light shadow-xl border-b border-brand-secondary/30 transition-all duration-300 ease-in-out ${
          isOpen ? "top-16 opacity-100 visible" : "-top-96 opacity-0 invisible"
        }`}
      >
        <div className="px-4 pt-4 pb-6 space-y-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-md font-sans text-base font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-brand-primary/10 text-brand-primary border-l-4 border-brand-primary"
                    : "text-brand-dark hover:bg-brand-bg-warm"
                }`}
              >
                {item.label}
              </button>
            );
          })}
          
          <div className="pt-4 border-t border-brand-secondary/20 flex flex-col gap-3">
            <a
              href="tel:+48509312144"
              className="flex justify-center items-center gap-2 w-full py-3 rounded-md font-sans text-sm font-semibold uppercase tracking-wider bg-brand-primary text-white shadow"
            >
              <Phone className="w-4 h-4" />
              <span>Zadzwoń do nas</span>
            </a>
            <a
              href="https://www.facebook.com/podklosem"
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center gap-2 w-full py-3 rounded-md font-sans text-sm font-semibold uppercase tracking-wider bg-[#1877F2] text-white shadow"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Odwiedź Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
