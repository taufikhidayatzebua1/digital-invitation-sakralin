import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-32 px-6 bg-gradient-to-br from-primary via-primary to-primary/90 text-background relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 border border-background rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border border-background rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-background rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-playfair font-bold mb-6">
            Siap Membuat Momen
            <br />
            <span className="text-gradient-gold">Tak Terlupakan?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-background/80 mb-12 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan pasangan yang telah mempercayai Sakralin untuk momen spesial mereka
          </p>
          
          <Button variant="gold" size="lg" className="text-lg px-12 py-7 shadow-2xl hover:shadow-secondary/50">
            Coba Sakralin Sekarang
            <ArrowRight className="ml-2" />
          </Button>

          <p className="text-background/60 mt-6 text-sm">
            Tidak perlu kartu kredit • Setup dalam 5 menit
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
