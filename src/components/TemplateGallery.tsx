import { useState } from "react";
import template1 from "@/assets/template-1.jpg";
import template2 from "@/assets/template-2.jpg";
import template3 from "@/assets/template-3.jpg";
import template4 from "@/assets/template-4.jpg";

const templates = [
  { id: 1, image: template1, title: "Classic Navy" },
  { id: 2, image: template2, title: "Minimalist Gold" },
  { id: 3, image: template3, title: "Romantic Floral" },
  { id: 4, image: template4, title: "Modern Geometric" },
];

const TemplateGallery = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-4">
            Desain yang Menceritakan
            <br />
            <span className="text-gradient-gold">Kisah Anda</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pilih dari koleksi template premium yang dirancang dengan detail sempurna
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              onMouseEnter={() => setHoveredId(template.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={template.image}
                  alt={template.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredId === template.id ? 'scale-110' : 'scale-100'
                  }`}
                />
              </div>
              
              <div className={`absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent transition-opacity duration-500 ${
                hoveredId === template.id ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                  <h3 className="text-2xl font-playfair font-semibold mb-2">{template.title}</h3>
                  <p className="text-background/80 text-sm">Lihat Detail</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplateGallery;
