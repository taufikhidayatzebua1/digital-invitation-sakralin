import { Button } from "@/components/ui/button";
import { MessageCircle, Clock, Mail, Phone } from "lucide-react";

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
                Ada Pertanyaan?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-background/80 max-w-2xl mx-auto px-4">
                Tim kami siap membantu Anda menciptakan undangan digital yang sempurna
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
              <div className="text-center p-4 sm:p-6 bg-background/10 rounded-xl sm:rounded-2xl backdrop-blur-sm">
                <Clock className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 text-secondary" />
                <h4 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Jam Operasional</h4>
                <p className="text-xs sm:text-sm text-background/70">Senin - Sabtu<br />09:00 - 21:00 WIB</p>
              </div>

              <div className="text-center p-4 sm:p-6 bg-background/10 rounded-xl sm:rounded-2xl backdrop-blur-sm">
                <Phone className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 text-secondary" />
                <h4 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Telepon</h4>
                <p className="text-xs sm:text-sm text-background/70">+62 812-3456-7890</p>
              </div>

              <div className="text-center p-4 sm:p-6 bg-background/10 rounded-xl sm:rounded-2xl backdrop-blur-sm">
                <Mail className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2 sm:mb-3 text-secondary" />
                <h4 className="font-semibold mb-1 sm:mb-2 text-sm sm:text-base">Email</h4>
                <p className="text-xs sm:text-sm text-background/70">halo@sakralin.com</p>
              </div>
            </div>

            <div className="text-center px-4">
              <Button 
                variant="secondary" 
                size="lg" 
                onClick={handleWhatsAppClick}
                className="text-base sm:text-lg px-8 sm:px-12 py-6 sm:py-7 shadow-2xl hover:shadow-secondary/50 w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 w-5 h-5" />
                Hubungi via WhatsApp
              </Button>
              <p className="text-background/60 mt-3 sm:mt-4 text-xs sm:text-sm">
                Respon cepat dalam 5 menit
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatsAppContact;
