import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 lg:py-32 px-4 sm:px-6 bg-gradient-to-br from-primary via-primary to-primary/90 text-background relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 border border-background rounded-full" />
        <div className="absolute bottom-10 right-10 w-48 h-48 sm:w-64 sm:h-64 md:w-96 md:h-96 border border-background rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] border border-background rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-playfair font-bold mb-4 sm:mb-6 px-4 leading-tight">
            Siap Membuat Momen
            <br />
            <span className="text-gradient-gold">Tak Terlupakan?</span>
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-background/80 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            Bergabunglah dengan ribuan pasangan yang telah mempercayai Sakralin untuk momen spesial mereka
          </p>
          
          <Button 
            variant="secondary" 
            size="lg" 
            className="text-base sm:text-lg px-8 sm:px-12 py-6 sm:py-7 shadow-2xl hover:shadow-secondary/50 w-full sm:w-auto"
          >
            Coba Sakralin Sekarang
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <p className="text-background/60 mt-4 sm:mt-6 text-xs sm:text-sm px-4">
            Tidak perlu kartu kredit • Setup dalam 5 menit
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
