import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-accent via-white to-muted">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-secondary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-secondary"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            <Sparkles className="w-4 h-4" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div 
        className="relative z-20 text-center px-4 sm:px-6 max-w-6xl mx-auto py-20 sm:py-0"
        style={{ 
          transform: `translateY(${scrollY * 0.2}px)`,
          opacity: 1 - scrollY / 500
        }}
      >
        <div className="inline-block mb-4 sm:mb-6 px-4 sm:px-6 py-2 sm:py-3 bg-white/80 backdrop-blur-sm rounded-full border border-secondary/20 animate-fade-up">
          <p className="text-xs sm:text-sm font-semibold text-primary flex items-center gap-2">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
            Dipercaya oleh 5000+ Pasangan Bahagia
          </p>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-primary mb-4 sm:mb-6 animate-fade-up leading-tight px-2">
          Momen Sakral,
          <br />
          <span className="text-gradient-rose">Undangan Spektakuler</span>
        </h1>
        
        <p className="text-base sm:text-xl md:text-2xl text-muted-foreground font-light mb-8 sm:mb-12 animate-fade-up max-w-3xl mx-auto px-4" style={{ animationDelay: '0.2s' }}>
          Platform undangan pernikahan digital premium yang memukau dengan desain elegan dan fitur lengkap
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
