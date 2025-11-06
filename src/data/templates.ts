export interface Template {
  id: number;
  name: string;
  category: string;
  image: string;
  price: string;
  views: string;
  likes: number;
  featured: boolean;
  description: string;
  tags: string[];
}

export const templates: Template[] = [
  {
    id: 1,
    name: "Elegant Rose",
    category: "Modern",
    image: "/src/assets/template-1.jpg",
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
    image: "/src/assets/template-2.jpg",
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
  {
    id: 5,
    name: "Bohemian Love",
    category: "Artistic",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop",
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
    price: "Starter",
    views: "2.2k",
    likes: 215,
    featured: false,
    description: "Romantisme sunset yang memesona",
    tags: ["Sunset", "Romantic", "Dreamy"]
  }
];

export const categories = ["Semua", "Modern", "Luxury", "Nature", "Classic", "Artistic", "Rustic", "Romantic"];
