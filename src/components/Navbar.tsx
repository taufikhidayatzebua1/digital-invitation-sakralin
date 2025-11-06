import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    // If not on home page, navigate to home first
    if (!isHomePage) {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth",
          });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    if (isHomePage) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const navItems = [
    { label: "Beranda", id: "hero", action: "scroll" },
    { label: "Template", id: "template", action: "navigate" },
    { label: "Fitur", id: "features", action: "scroll" },
    { label: "Cara Kerja", id: "how-it-works", action: "scroll" },
    { label: "Portfolio", id: "portfolio", action: "scroll" },
    { label: "Testimoni", id: "testimonials", action: "scroll" },
    { label: "Harga", id: "pricing", action: "scroll" },
    { label: "FAQ", id: "faq", action: "scroll" },
  ];

  const handleContactClick = () => {
    const phoneNumber = "6281234567890"; // Ganti dengan nomor WhatsApp Anda
    const message = encodeURIComponent(
      "Halo, saya tertarik dengan layanan pembuatan website Anda!"
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-elegant"
          : "bg-white/10 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={handleLogoClick}
              className="text-xl md:text-2xl font-playfair font-bold text-gradient-rose hover:scale-105 transition-transform"
            >
              Sakralin
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.action === "navigate") {
                    navigate("/template");
                    setIsOpen(false);
                  } else {
                    scrollToSection(item.id);
                  }
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isScrolled
                    ? "text-primary hover:text-secondary hover:bg-accent"
                    : "text-primary hover:bg-white/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              onClick={handleContactClick}
              className="bg-gradient-to-r from-secondary to-orange-400 hover:shadow-gold text-white shadow-soft hover:scale-105 transition-all duration-300 border-none font-semibold"
            >
              <Phone className="w-4 h-4 mr-2" />
              Hubungi Kami
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`${isScrolled ? "text-primary hover:text-secondary" : "text-primary hover:bg-white/20"}`}
                >
                  {isOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-gradient-to-br from-accent via-white to-muted">
                <SheetHeader>
                  <SheetTitle className="text-2xl font-playfair font-bold text-gradient-rose">
                    Sakralin
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.action === "navigate") {
                          navigate("/template");
                          setIsOpen(false);
                        } else {
                          scrollToSection(item.id);
                        }
                      }}
                      className="text-left px-4 py-3 rounded-lg text-primary hover:text-secondary hover:bg-accent font-medium transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                  <Button
                    onClick={handleContactClick}
                    className="bg-gradient-to-r from-secondary to-orange-400 hover:shadow-gold text-white shadow-soft mt-4 font-semibold border-none"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Hubungi Kami
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
