import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Rina & Dimas",
    role: "Pasangan Pengantin",
    location: "Jakarta",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80",
    content: "Undangan dari Sakralin benar-benar memukau! Tamu-tamu kami sangat terkesan dengan desain yang elegan dan interaktif. Prosesnya juga sangat mudah dan cepat."
  },
  {
    name: "Sarah & Ahmad",
    role: "Pasangan Pengantin",
    location: "Bandung",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=80",
    content: "Platform terbaik untuk undangan digital! Customer service sangat responsif dan membantu. Hasil akhirnya melebihi ekspektasi kami."
  },
  {
    name: "Maya & Rizki",
    role: "Pasangan Pengantin",
    location: "Surabaya",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
    content: "Fitur RSVP dan manajemen tamu sangat memudahkan kami. Desainnya premium dan modern, persis seperti yang kami inginkan untuk momen spesial kami."
  }
];

const Testimonials = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-48 sm:w-64 h-48 sm:h-64 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 sm:w-96 h-64 sm:h-96 bg-primary rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            Dipercaya Ribuan <span className="text-gradient-rose">Pasangan</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Cerita mereka yang telah mempercayai Sakralin untuk momen spesial
          </p>
        </div>

        {/* Desktop Grid - Hidden on Mobile */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border-2 border-border hover:border-secondary/50 hover-lift animate-scale-in shadow-soft overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon Background */}
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Quote className="w-16 h-16 sm:w-20 sm:h-20 text-secondary" />
              </div>

              <div className="relative">
                <p className="text-foreground mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base italic">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-secondary/30 shadow-md"
                      loading="lazy"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-secondary rounded-full flex items-center justify-center border-2 border-white">
                      <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white fill-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary text-sm sm:text-base">{testimonial.name}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel - Visible on Mobile Only */}
        <div className="sm:hidden">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-2 basis-[90%]">
                  <div className="group relative bg-white rounded-2xl p-6 border-2 border-border shadow-soft overflow-hidden h-full">
                    {/* Quote Icon Background */}
                    <div className="absolute top-4 right-4 opacity-5">
                      <Quote className="w-16 h-16 text-secondary" />
                    </div>

                    <div className="relative">
                      <p className="text-foreground mb-6 leading-relaxed text-sm italic">
                        "{testimonial.content}"
                      </p>

                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-secondary/30 shadow-md"
                            loading="lazy"
                          />
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-secondary rounded-full flex items-center justify-center border-2 border-white">
                            <Star className="w-2.5 h-2.5 text-white fill-white" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-primary text-sm">{testimonial.name}</h4>
                          <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          
          {/* Swipe Indicator */}
          <div className="text-center mt-4 text-sm text-muted-foreground">
            👈 Swipe untuk melihat review lainnya
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
