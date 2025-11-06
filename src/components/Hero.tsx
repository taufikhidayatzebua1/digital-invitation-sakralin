import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

// Generate static sparkle positions once
const SPARKLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: 3 + Math.random() * 2,
  delay: Math.random() * 2
}));

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = () => {
    const phoneNumber = "6281234567890"; // Ganti dengan nomor WhatsApp Anda
    const message = encodeURIComponent(
      "Halo, saya tertarik dengan layanan pembuatan website undangan pernikahan!"
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-accent via-white to-muted">
      {/* Animated Background Elements */}
      <div 
        className="absolute inset-0 overflow-hidden transition-transform duration-300 ease-out"
        style={{ 
          transform: `translateY(${scrollY * 0.02}px)`
        }}
      >
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-secondary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Decorative Elements - Sparkles */}
      <div className="absolute inset-0 opacity-40">
        {SPARKLES.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute text-secondary"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
              animation: `float ${sparkle.duration}s ease-in-out infinite`,
              animationDelay: `${sparkle.delay}s`,
              filter: 'drop-shadow(0 0 4px rgba(253, 186, 116, 0.4))'
            }}
          >
            <Sparkles className="w-4 h-4" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div 
        className="relative z-20 text-center px-4 sm:px-6 max-w-6xl mx-auto py-20 sm:py-0 transition-all duration-300 ease-out"
        style={{ 
          transform: `translateY(${scrollY * 0.03}px)`,
          opacity: 1 - scrollY / 500
        }}
      >
        <div className="inline-block mb-4 sm:mb-6 px-4 sm:px-6 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-full border border-secondary/20 animate-fade-up">
          <p className="text-xs sm:text-sm font-semibold text-primary flex items-center gap-2">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
            Dipercaya 5000+ Pasangan
          </p>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-primary mb-4 sm:mb-6 animate-fade-up leading-tight px-2">
          Undangan Digital
          <br />
          <span className="text-gradient-rose">Premium & Elegan</span>
        </h1>
        
        <p className="text-base sm:text-xl md:text-2xl text-muted-foreground font-light mb-8 sm:mb-12 animate-fade-up max-w-3xl mx-auto px-4" style={{ animationDelay: '0.2s' }}>
          Ciptakan undangan pernikahan digital yang memukau dalam hitungan menit
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-up px-4" style={{ animationDelay: '0.4s' }}>
          <Button 
            size="lg" 
            onClick={() => navigate("/template")}
            className="text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7 bg-gradient-to-r from-secondary to-orange-400 text-white hover:shadow-xl transition-all duration-300 border-none font-semibold w-full sm:w-auto"
          >
            Lihat Template
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={handleContactClick}
            className="text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 font-semibold w-full sm:w-auto"
          >
            Mulai Sekarang
          </Button>
        </div>

      </div>

      {/* Scroll Indicator - Hidden on Desktop, Visible on Mobile */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce md:hidden">
        <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary/30 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
