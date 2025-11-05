import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Search, Eye, Heart, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Template Data
const templates = [
  {
    id: 1,
    name: "Elegant Rose",
    category: "Modern",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1519741497674-611481863552",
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
    preview: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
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
    preview: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3",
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
    preview: "https://images.unsplash.com/photo-1606800052052-a08af7148866",
    price: "Starter",
    views: "2.1k",
    likes: 198,
    featured: false,
    description: "Kesederhanaan klasik yang timeless",
    tags: ["Klasik", "Simple", "Timeless"]
  },
  {
    id: 5,
    name: "Bohemian Love",
    category: "Artistic",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
    price: "Premium",
    views: "2.9k",
    likes: 267,
    featured: true,
    description: "Artistic bohemian dengan sentuhan romantis",
    tags: ["Bohemian", "Artistic", "Romantic"]
  },
  {
    id: 6,
    name: "Minimalist Chic",
    category: "Modern",
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1591604466107-ec97de577aff",
    price: "Starter",
    views: "1.6k",
    likes: 154,
    featured: false,
    description: "Minimalis modern yang chic dan stylish",
    tags: ["Minimalis", "Chic", "Modern"]
  },
  {
    id: 7,
    name: "Rustic Elegance",
    category: "Rustic",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1478146896981-b80fe463b330",
    price: "Premium",
    views: "2.7k",
    likes: 289,
    featured: true,
    description: "Perpaduan rustic dan elegance yang sempurna",
    tags: ["Rustic", "Elegant", "Warm"]
  },
  {
    id: 8,
    name: "Beach Wedding",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
    price: "Starter",
    views: "1.4k",
    likes: 142,
    featured: false,
    description: "Tema pantai dengan nuansa tropis yang refreshing",
    tags: ["Beach", "Tropical", "Fresh"]
  },
  {
    id: 9,
    name: "Vintage Romance",
    category: "Classic",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e",
    price: "Premium",
    views: "3.1k",
    likes: 298,
    featured: true,
    description: "Vintage charm dengan sentuhan romantis",
    tags: ["Vintage", "Romance", "Classic"]
  },
  {
    id: 10,
    name: "Floral Garden",
    category: "Nature",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6",
    price: "Starter",
    views: "1.9k",
    likes: 176,
    featured: false,
    description: "Taman bunga yang colorful dan ceria",
    tags: ["Floral", "Colorful", "Garden"]
  },
  {
    id: 11,
    name: "Modern Luxury",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3",
    price: "Premium",
    views: "3.5k",
    likes: 342,
    featured: true,
    description: "Luxury modern dengan detail yang memukau",
    tags: ["Luxury", "Modern", "Sophisticated"]
  },
  {
    id: 12,
    name: "Sunset Romance",
    category: "Romantic",
    image: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&auto=format&fit=crop",
    preview: "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
    price: "Starter",
    views: "2.2k",
    likes: 215,
    featured: false,
    description: "Romantisme sunset yang memesona",
    tags: ["Sunset", "Romantic", "Dreamy"]
  }
];

const categories = ["Semua", "Modern", "Luxury", "Nature", "Classic", "Artistic", "Rustic", "Romantic"];

const Templates = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("popular");

  // Filter templates
  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "Semua" || template.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Sort templates
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.views.localeCompare(a.views);
      case "likes":
        return b.likes - a.likes;
      case "newest":
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const handlePreview = (templateId: number) => {
    console.log("Preview template:", templateId);
    // Implement preview functionality
  };

  const handleUseTemplate = (templateId: number) => {
    const phoneNumber = "6281234567890"; // Ganti dengan nomor WhatsApp Anda
    const template = templates.find(t => t.id === templateId);
    const message = encodeURIComponent(
      `Halo, saya tertarik dengan template "${template?.name}". Bisa dibantu untuk pembuatan undangannya?`
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent via-white to-muted">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-secondary/20">
            <p className="text-sm font-semibold text-primary flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-secondary" />
              {templates.length}+ Template Premium
            </p>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-primary mb-4">
            Koleksi <span className="text-gradient-rose">Template</span> Kami
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Pilih dari berbagai template undangan pernikahan digital yang indah dan elegan
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="pb-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft p-6 border border-secondary/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Cari template..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-secondary/20 focus:ring-secondary"
                />
              </div>

              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="border-secondary/20 focus:ring-secondary">
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Sort By */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="border-secondary/20 focus:ring-secondary">
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Terpopuler</SelectItem>
                  <SelectItem value="likes">Paling Disukai</SelectItem>
                  <SelectItem value="newest">Terbaru</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Active Filters Info */}
            <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <span>Menampilkan {sortedTemplates.length} template</span>
              {searchQuery && (
                <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                  Pencarian: "{searchQuery}"
                </Badge>
              )}
              {selectedCategory !== "Semua" && (
                <Badge variant="secondary" className="bg-secondary/10 text-secondary">
                  {selectedCategory}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="pb-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedTemplates.map((template) => (
              <Card
                key={template.id}
                className="group overflow-hidden hover:shadow-gold transition-all duration-300 border-secondary/10 bg-white/90 backdrop-blur-sm flex flex-col h-full"
              >
                <CardHeader className="p-0 relative overflow-hidden">
                  {template.featured && (
                    <Badge className="absolute top-3 right-3 z-10 bg-gradient-to-r from-secondary to-orange-400 text-white border-none">
                      Featured
                    </Badge>
                  )}
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={template.image}
                      alt={template.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handlePreview(template.id)}
                        className="bg-white/90 text-primary hover:bg-white"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow flex flex-col">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-lg font-playfair text-primary mb-1">
                        {template.name}
                      </CardTitle>
                      <CardDescription className="text-sm">
                        {template.description}
                      </CardDescription>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {template.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {template.likes}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1 mt-auto">
                    {template.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs border-secondary/30 text-primary"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0 mt-auto">
                  <Button
                    onClick={() => handleUseTemplate(template.id)}
                    className="w-full bg-gradient-to-r from-secondary to-orange-400 hover:shadow-gold text-white border-none font-semibold"
                  >
                    Gunakan Template
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* No Results */}
          {sortedTemplates.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-secondary" />
              </div>
              <h3 className="text-2xl font-playfair font-bold text-primary mb-2">
                Template Tidak Ditemukan
              </h3>
              <p className="text-muted-foreground mb-6">
                Coba ubah kata kunci atau filter pencarian Anda
              </p>
              <Button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("Semua");
                }}
                variant="outline"
                className="border-secondary text-primary hover:bg-accent"
              >
                Reset Filter
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Templates;
