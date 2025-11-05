import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{ 
          transform: `translateY(${scrollY * 0.5}px)`,
          willChange: 'transform'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-background/95 z-10" />
        <img 
          src={heroImage}
          alt="Elegant wedding moment"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div 
        className="relative z-20 text-center px-6 max-w-5xl mx-auto"
        style={{ 
          transform: `translateY(${scrollY * 0.2}px)`,
          opacity: 1 - scrollY / 500
        }}
      >
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-background mb-6 animate-fade-up">
          Momen Sakral,
          <br />
          <span className="text-gradient-gold">Undangan Spektakuler</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-background/90 font-light mb-12 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Platform undangan pernikahan digital premium dengan efek parallax sinematik
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="gold" size="lg" className="text-lg px-8 py-6">
            Lihat Template
            <ArrowRight className="ml-2" />
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-background text-background hover:bg-background hover:text-primary">
            Mulai Sekarang
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-background/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-background/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
