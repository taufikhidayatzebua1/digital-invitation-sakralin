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
    <section className="py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-primary via-primary to-primary/90 rounded-3xl p-12 md:p-16 text-background relative overflow-hidden shadow-2xl">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="text-center mb-12 animate-fade-up">
              <MessageCircle className="w-16 h-16 mx-auto mb-6 text-secondary" />
              <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-4">
                Ada Pertanyaan?
              </h2>
              <p className="text-xl text-background/80 max-w-2xl mx-auto">
                Tim kami siap membantu Anda menciptakan undangan digital yang sempurna
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="text-center p-6 bg-background/10 rounded-2xl backdrop-blur-sm">
                <Clock className="w-8 h-8 mx-auto mb-3 text-secondary" />
                <h4 className="font-semibold mb-2">Jam Operasional</h4>
                <p className="text-sm text-background/70">Senin - Sabtu<br />09:00 - 21:00 WIB</p>
              </div>

              <div className="text-center p-6 bg-background/10 rounded-2xl backdrop-blur-sm">
                <Phone className="w-8 h-8 mx-auto mb-3 text-secondary" />
                <h4 className="font-semibold mb-2">Telepon</h4>
                <p className="text-sm text-background/70">+62 812-3456-7890</p>
              </div>

              <div className="text-center p-6 bg-background/10 rounded-2xl backdrop-blur-sm">
                <Mail className="w-8 h-8 mx-auto mb-3 text-secondary" />
                <h4 className="font-semibold mb-2">Email</h4>
                <p className="text-sm text-background/70">halo@sakralin.com</p>
              </div>
            </div>

            <div className="text-center">
              <Button 
                variant="gold" 
                size="lg" 
                onClick={handleWhatsAppClick}
                className="text-lg px-12 py-7 shadow-2xl hover:shadow-secondary/50"
              >
                <MessageCircle className="mr-2" />
                Hubungi via WhatsApp
              </Button>
              <p className="text-background/60 mt-4 text-sm">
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
