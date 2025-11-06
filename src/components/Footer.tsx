import { Heart, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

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
  };

  return (
    <footer className="bg-primary text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-48 sm:w-64 h-48 sm:h-64 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-8 sm:mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h3 className="text-3xl sm:text-4xl font-playfair font-bold mb-3 sm:mb-4 text-gradient-gold">
              Sakralin
            </h3>
            <p className="text-white/70 max-w-md mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
              Platform undangan digital premium untuk pernikahan Anda. Ciptakan undangan berkesan dengan desain elegan.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg">Menu Cepat</h4>
            <ul className="space-y-2 sm:space-y-3 text-white/70 text-sm sm:text-base">
              <li>
                <button 
                  onClick={() => scrollToSection("template-gallery")} 
                  className="hover:text-secondary transition-colors hover:translate-x-1 inline-block"
                >
                  Template
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("features")} 
                  className="hover:text-secondary transition-colors hover:translate-x-1 inline-block"
                >
                  Fitur
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("testimonials")} 
                  className="hover:text-secondary transition-colors hover:translate-x-1 inline-block"
                >
                  Testimoni
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("pricing")} 
                  className="hover:text-secondary transition-colors hover:translate-x-1 inline-block"
                >
                  Harga
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("faq")} 
                  className="hover:text-secondary transition-colors hover:translate-x-1 inline-block"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg">Hubungi Kami</h4>
            <ul className="space-y-3 sm:space-y-4 text-white/70 text-sm sm:text-base">
              <li className="flex items-start gap-2 sm:gap-3">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 text-secondary" />
                <div>
                  <p className="text-white font-medium text-sm sm:text-base">+62 812-3456-7890</p>
                  <p className="text-xs sm:text-sm">Senin - Sabtu, 09:00 - 21:00</p>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 text-secondary" />
                <div>
                  <p className="text-white font-medium text-sm sm:text-base">hello@sakralin.com</p>
                  <p className="text-xs sm:text-sm">Respon dalam 24 jam</p>
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-0.5 text-secondary" />
                <div>
                  <p className="text-white font-medium text-sm sm:text-base">Jakarta, Indonesia</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-white/60 text-xs sm:text-sm">
          <p className="text-center sm:text-left">
            © 2025 Sakralin. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <a href="#" className="hover:text-secondary transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-secondary transition-colors">Kebijakan Privasi</a>
          </div>
          <div className="flex items-center gap-2">
            <span>Dibuat dengan</span>
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-secondary fill-secondary animate-pulse" />
            <span>untuk Anda</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
