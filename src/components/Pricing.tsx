import { Button } from "@/components/ui/button";
import { Check, Crown, Zap, Sparkles } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const plans = [
  {
    name: "Starter",
    price: "35.000",
    icon: Zap,
    description: "Sempurna untuk acara intimate",
    features: [
      "5 Template Premium",
      "Hingga 100 Tamu",
      "RSVP Online",
      "Musik Background",
      "Gallery Foto (10 foto)",
      "Support Email"
    ],
    highlighted: false,
    color: "from-blue-500 to-cyan-500"
  },
  {
    name: "Premium",
    price: "50.000",
    icon: Crown,
    description: "Pilihan terbaik untuk pernikahan Anda",
    features: [
      "Akses Semua Template",
      "Hingga 300 Tamu",
      "RSVP & Hadiah Digital",
      "Tanpa Watermark",
      "Analytics Dashboard",
      "Custom Domain",
      "Gallery Unlimited",
      "Video Background",
      "Priority Support"
    ],
    highlighted: true,
    color: "from-rose-500 to-pink-500"
  },
  {
    name: "Platinum",
    price: "75.000",
    icon: Sparkles,
    description: "Solusi lengkap untuk momen sempurna",
    features: [
      "Semua Fitur Premium",
      "Tamu Unlimited",
      "Custom Design Eksklusif",
      "Priority Support 24/7",
      "Live Streaming Integration",
      "WhatsApp Blast",
      "Konsultasi Personal",
      "Free Revisi 3x",
      "Gift Registry"
    ],
    highlighted: false,
    color: "from-amber-500 to-orange-500"
  }
];

const Pricing = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-gradient-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            Pilih Paket <span className="text-gradient-rose">Sempurna</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Harga transparan dengan fitur yang sesuai kebutuhan Anda
          </p>
        </div>

        {/* Desktop Grid - Hidden on Mobile */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className={`rounded-2xl sm:rounded-3xl p-6 sm:p-8 transition-all duration-500 animate-scale-in bg-white ${
                  plan.highlighted
                    ? 'border-2 border-secondary shadow-2xl md:scale-105 relative'
                    : 'border border-border hover:shadow-xl hover:-translate-y-2'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 sm:-top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-secondary to-orange-400 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg whitespace-nowrap">
                    ⭐ Paling Populer
                  </div>
                )}
                
                <div className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${plan.color} mb-4 sm:mb-6 shadow-lg`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>

                <h3 className="text-xl sm:text-2xl font-playfair font-bold text-primary mb-2">
                  {plan.name}
                </h3>
                
                <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">{plan.description}</p>
                
                <div className="mb-4 sm:mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl sm:text-5xl font-playfair font-bold text-primary">
                      {plan.price.split('.')[0]}
                    </span>
                    <span className="text-xl sm:text-2xl font-playfair font-bold text-primary">.{plan.price.split('.')[1]}</span>
                  </div>
                  <span className="text-muted-foreground text-xs sm:text-sm">per undangan</span>
                </div>

                <Button 
                  className={`w-full mb-6 sm:mb-8 ${
                    plan.highlighted 
                      ? 'bg-gradient-to-r from-secondary to-orange-400 hover:shadow-xl border-none text-white' 
                      : 'bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white'
                  }`}
                  size="lg"
                >
                  Pilih Paket Ini
                </Button>

                <div className="space-y-2 sm:space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 sm:gap-3">
                      <div className={`rounded-full p-1 mt-0.5 flex-shrink-0 ${
                        plan.highlighted ? 'bg-secondary' : 'bg-muted'
                      }`}>
                        <Check className={`w-3 h-3 sm:w-4 sm:h-4 ${
                          plan.highlighted ? 'text-white' : 'text-primary'
                        }`} />
                      </div>
                      <span className="text-foreground text-xs sm:text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Carousel - Visible on Mobile Only */}
        <div className="md:hidden">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full max-w-md mx-auto"
          >
            <CarouselContent className="-ml-2">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                return (
                  <CarouselItem key={index} className="pl-2 basis-[85%] flex">
                    <div className="w-full py-5 px-1">
                      <div className={`rounded-2xl p-5 bg-white flex flex-col relative h-full ${
                        plan.highlighted
                          ? 'border-[3px] border-secondary'
                          : 'border-2 border-border'
                      }`}>
                        {plan.highlighted && (
                          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-secondary to-orange-400 text-white px-4 py-1.5 rounded-full text-[11px] font-semibold shadow-lg whitespace-nowrap z-10">
                            ⭐ Paling Populer
                          </div>
                        )}
                        
                        {/* Header Section */}
                        <div className="flex-shrink-0 text-center mb-4">
                          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} shadow-lg ${
                            plan.highlighted ? 'mb-4 mt-2' : 'mb-3'
                          }`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>

                          <h3 className="text-xl font-playfair font-bold text-primary mb-2">
                            {plan.name}
                          </h3>
                          
                          <p className="text-xs text-muted-foreground mb-4 leading-relaxed min-h-[34px] px-2">{plan.description}</p>
                          
                          <div className="mb-4">
                            <div className="flex items-baseline justify-center gap-0.5">
                              <span className="text-3xl font-playfair font-bold text-primary">
                                {plan.price.split('.')[0]}
                              </span>
                              <span className="text-xl font-playfair font-bold text-primary">.{plan.price.split('.')[1]}</span>
                            </div>
                            <span className="text-muted-foreground text-[11px]">per undangan</span>
                          </div>

                          <Button 
                            className={`w-full mb-4 h-10 text-sm font-semibold ${
                              plan.highlighted 
                                ? 'bg-gradient-to-r from-secondary to-orange-400 hover:shadow-xl border-none text-white' 
                                : 'bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white'
                            }`}
                          >
                            Pilih Paket Ini
                          </Button>
                        </div>

                        {/* Features Section */}
                        <div className="space-y-2 pt-4 border-t border-border/50">
                          {plan.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2.5">
                              <div className={`rounded-full p-0.5 mt-0.5 flex-shrink-0 ${
                                plan.highlighted ? 'bg-secondary' : 'bg-muted'
                              }`}>
                                <Check className={`w-3 h-3 ${
                                  plan.highlighted ? 'text-white' : 'text-primary'
                                }`} />
                              </div>
                              <span className="text-foreground text-[11px] leading-relaxed">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
          
          {/* Swipe Indicator */}
          <div className="text-center mt-2 text-xs text-muted-foreground animate-pulse">
            👈 Swipe untuk melihat paket lainnya
          </div>
        </div>

        <div className="text-center mt-8 sm:mt-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 px-4">
            Semua paket sudah termasuk hosting gratis selamanya
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground px-4">
            Butuh paket custom? <a href="#" className="text-secondary font-semibold hover:underline">Hubungi kami</a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
