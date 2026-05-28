import logo from "@/assets/logo.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-border/50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <img src={logo} alt="Say & Smile Kids Land" className="h-12 w-12 md:h-20 md:w-20 lg:h-16 lg:w-16 rounded-full" />
            <span className="text-lg md:text-2xl lg:text-xl font-semibold text-foreground">Say & Smile</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scrollToSection('acasa')}
              className="px-8 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20"
            >
              Acasă
            </button>
            <button
              onClick={() => scrollToSection('galerie')}
              className="px-8 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20"
            >
              Galerie
            </button>
            <button
              onClick={() => scrollToSection('locatie')}
              className="px-8 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20"
            >
              Locație
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-rose/20 transition-all duration-300"
          >
            {isMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-2">
            <button
              onClick={() => scrollToSection('acasa')}
              className="px-6 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20 text-left"
            >
              Acasă
            </button>
            <button
              onClick={() => scrollToSection('galerie')}
              className="px-6 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20 text-left"
            >
              Galerie
            </button>
            <button
              onClick={() => scrollToSection('locatie')}
              className="px-6 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20 text-left"
            >
              Locație
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-3 rounded-full text-base font-semibold text-foreground transition-all duration-300 hover:bg-rose/20 text-left"
            >
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
