import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const WhatsAppContact = () => {
  const handleWhatsAppClick = () => {
    // Replace with actual WhatsApp number
    const phoneNumber = "6281234567890"; // Format: country code + number without +
    const message = encodeURIComponent("Halo Sakralin, saya ingin bertanya tentang undangan digital.");
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-primary via-primary to-primary/90 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 text-background relative overflow-hidden shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="text-center mb-8 sm:mb-12 animate-fade-up">
              <MessageCircle className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto mb-4 sm:mb-6 text-secondary" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold mb-3 sm:mb-4 px-4">
                Punya Pertanyaan?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-background/80 max-w-2xl mx-auto px-4 mb-8">
                Tim kami siap membantu menciptakan undangan digital yang sempurna
              </p>
              <Button 
                variant="secondary" 
                size="lg" 
                onClick={handleWhatsAppClick}
                className="text-base sm:text-lg px-8 sm:px-12 py-6 sm:py-7 shadow-2xl hover:shadow-secondary/50 w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Chat via WhatsApp
              </Button>
              <p className="text-background/60 mt-3 sm:mt-4 text-xs sm:text-sm">
                Respon cepat • Konsultasi gratis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppContact;
