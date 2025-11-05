import { ExternalLink, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const portfolioItems = [
  {
    id: 1,
    title: "Elegant Rose Garden",
    couple: "Sarah & Ahmad",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=1200&q=80&fit=crop",
    category: "Classic"
  },
  {
    id: 2,
    title: "Modern Minimalist",
    couple: "Dina & Rizky",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=1200&q=80&fit=crop",
    category: "Modern"
  },
  {
    id: 3,
    title: "Traditional Javanese",
    couple: "Putri & Andi",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=1200&q=80&fit=crop",
    category: "Traditional"
  },
  {
    id: 4,
    title: "Beach Paradise",
    couple: "Maya & Budi",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=1200&q=80&fit=crop",
    category: "Beach"
  },
  {
    id: 5,
    title: "Garden Romance",
    couple: "Siti & Dimas",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=1200&q=80&fit=crop",
    category: "Garden"
  },
  {
    id: 6,
    title: "Luxury Gold",
    couple: "Ayu & Faris",
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&h=1200&q=80&fit=crop",
    category: "Luxury"
  }
];

const Portfolio = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            Portfolio Undangan Kami
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Inspirasi dari undangan digital yang telah kami ciptakan untuk pasangan-pasangan istimewa
          </p>
        </div>

        {/* Desktop Grid - Hidden on Mobile */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl hover-lift animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 text-white/80 text-xs sm:text-sm mb-2">
                      <Heart className="w-3 h-3 sm:w-4 sm:h-4 fill-white" />
                      <span>{item.couple}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-playfair font-bold text-white mb-2 sm:mb-3">
                      {item.title}
                    </h3>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="gap-2 text-xs sm:text-sm"
                    >
                      <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                      Lihat Detail
                    </Button>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/90 backdrop-blur-sm px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold text-primary">
                  {item.category}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel - Visible on Mobile Only */}
        <div className="md:hidden">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {portfolioItems.map((item, index) => (
                <CarouselItem key={item.id} className="pl-2 md:pl-4 basis-[85%] sm:basis-[70%]">
                  <div className="group relative overflow-hidden rounded-2xl animate-scale-in">
                    <div className="aspect-[3/4] relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      
                      {/* Mobile Always Visible Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent">
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <div className="flex items-center gap-2 text-white/80 text-xs mb-2">
                            <Heart className="w-3 h-3 fill-white" />
                            <span>{item.couple}</span>
                          </div>
                          <h3 className="text-xl font-playfair font-bold text-white mb-2">
                            {item.title}
                          </h3>
                          <Button
                            variant="secondary"
                            size="sm"
                            className="gap-2 text-xs"
                          >
                            <ExternalLink className="w-3 h-3" />
                            Lihat Detail
                          </Button>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary">
                        {item.category}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
          
          {/* Swipe Indicator */}
          <div className="text-center mt-4 text-sm text-muted-foreground">
            👈 Swipe untuk melihat lebih banyak
          </div>
        </div>

        <div className="text-center mt-8 sm:mt-12 animate-fade-up">
          <Button variant="outline" size="lg" className="gap-2">
            Lihat Semua Portfolio
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
