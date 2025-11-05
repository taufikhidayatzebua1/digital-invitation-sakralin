import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Gratis",
    price: "0",
    description: "Sempurna untuk mencoba platform kami",
    features: [
      "1 Template Dasar",
      "Hingga 50 Tamu",
      "RSVP Online",
      "Watermark Sakralin"
    ],
    highlighted: false
  },
  {
    name: "Premium",
    price: "299.000",
    description: "Pilihan terbaik untuk pernikahan Anda",
    features: [
      "Akses Semua Template",
      "Hingga 300 Tamu",
      "RSVP & Hadiah Digital",
      "Tanpa Watermark",
      "Analytics Dashboard",
      "Custom Domain"
    ],
    highlighted: true
  },
  {
    name: "Platinum",
    price: "499.000",
    description: "Solusi lengkap untuk momen sempurna",
    features: [
      "Semua Fitur Premium",
      "Tamu Unlimited",
      "Custom Design",
      "Priority Support 24/7",
      "Video Background",
      "Konsultasi Personal"
    ],
    highlighted: false
  }
];

const Pricing = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-4">
            Pilih Paket <span className="text-gradient-gold">Sempurna</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Harga transparan dengan fitur yang sesuai kebutuhan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 transition-all duration-300 animate-fade-up ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-secondary/20 to-accent/20 border-2 border-secondary shadow-2xl scale-105 md:scale-110'
                  : 'bg-card border border-border hover:shadow-xl'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {plan.highlighted && (
                <div className="inline-block bg-secondary text-secondary-foreground px-4 py-1 rounded-full text-sm font-semibold mb-4">
                  Paling Populer
                </div>
              )}
              
              <h3 className="text-2xl font-playfair font-bold text-primary mb-2">
                {plan.name}
              </h3>
              
              <p className="text-muted-foreground mb-6">{plan.description}</p>
              
              <div className="mb-6">
                <span className="text-5xl font-playfair font-bold text-primary">
                  {plan.price === "0" ? "Gratis" : `Rp ${plan.price}`}
                </span>
                {plan.price !== "0" && (
                  <span className="text-muted-foreground ml-2">/sekali bayar</span>
                )}
              </div>

              <Button 
                variant={plan.highlighted ? "gold" : "outline"} 
                className="w-full mb-8"
                size="lg"
              >
                {plan.price === "0" ? "Mulai Gratis" : "Pilih Paket"}
              </Button>

              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`rounded-full p-1 mt-0.5 ${
                      plan.highlighted ? 'bg-secondary' : 'bg-muted'
                    }`}>
                      <Check className={`w-4 h-4 ${
                        plan.highlighted ? 'text-secondary-foreground' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
