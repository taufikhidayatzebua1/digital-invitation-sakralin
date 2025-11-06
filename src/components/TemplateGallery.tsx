import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const templates = [
  {
    id: 1,
    name: "Elegant Rose",
    category: "Modern",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop",
    price: "Premium",
    views: "2.5k",
    likes: 245,
    featured: true,
    description: "Desain elegan dengan nuansa rose gold yang mewah",
    tags: ["Elegan", "Minimalis", "Modern"]
  },
  {
    id: 2,
    name: "Royal Gold",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop",
    price: "Premium",
    views: "3.2k",
    likes: 312,
    featured: true,
    description: "Kemewahan royal dengan sentuhan gold glamor",
    tags: ["Mewah", "Royal", "Gold"]
  },
  {
    id: 3,
    name: "Garden Dream",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&auto=format&fit=crop",
    price: "Starter",
    views: "1.8k",
    likes: 189,
    featured: false,
    description: "Tema garden dengan nuansa natural yang segar",
    tags: ["Natural", "Garden", "Fresh"]
  },
  {
    id: 4,
    name: "Classic White",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&auto=format&fit=crop",
    price: "Starter",
    views: "2.1k",
    likes: 198,
    featured: false,
    description: "Kesederhanaan klasik yang timeless",
    tags: ["Klasik", "Simple", "Timeless"]
  },
];

const TemplateGallery = () => {
  const navigate = useNavigate();

  return (
    <section id="template-gallery" className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-4">
            Template <span className="text-gradient-gold">Premium</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilih desain yang sempurna untuk pernikahan Anda
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {templates.map((template) => (
            <Card 
              key={template.id} 
              className="group overflow-hidden hover:shadow-gold transition-all duration-300 border-secondary/10 bg-white/90 backdrop-blur-sm flex flex-col h-full"
            >
              <CardHeader className="p-0 relative overflow-hidden">
                {template.featured && (
                  <Badge className="absolute top-2 md:top-3 right-2 md:right-3 z-10 bg-gradient-to-r from-secondary to-orange-400 text-white border-none text-xs">
                    <Sparkles className="w-3 h-3 mr-1" />
                    <span className="hidden md:inline">Featured</span>
                  </Badge>
                )}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </CardHeader>

              <CardContent className="p-3 md:p-4 flex-grow flex flex-col">
                <div className="flex items-start justify-between mb-1 md:mb-2">
                  <div>
                    <CardTitle className="text-base md:text-lg font-playfair text-primary mb-1 line-clamp-1">
                      {template.name}
                    </CardTitle>
                    <CardDescription className="text-xs md:text-sm line-clamp-2">
                      {template.description}
                    </CardDescription>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 md:gap-3 text-[10px] md:text-xs text-muted-foreground mb-2 md:mb-3">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {template.views}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3" />
                    {template.likes}
                  </span>
                </div>

                <div className="flex gap-1 mt-auto overflow-x-auto scrollbar-hide">
                  {template.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-[10px] md:text-xs border-secondary/30 text-primary whitespace-nowrap shrink-0">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="p-2 md:p-4 pt-0 mt-auto">
                <Button 
                  className="w-full bg-gradient-to-r from-secondary to-orange-400 hover:shadow-gold text-white border-none font-semibold text-xs md:text-sm h-8 md:h-10"
                  onClick={() => console.log('Preview template:', template.id)}
                >
                  <Eye className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" />
                  Preview
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => navigate("/template")}
            className="gap-2 text-base sm:text-lg px-6 sm:px-8 py-6 sm:py-7 border-2 border-primary text-primary hover:bg-primary hover:text-white"
          >
            Lihat Semua Template
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TemplateGallery;
