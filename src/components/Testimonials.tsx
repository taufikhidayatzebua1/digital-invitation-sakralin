import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rina & Dimas",
    role: "Pasangan Pengantin",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=400&q=80",
    content: "Undangan dari Sakralin benar-benar memukau! Tamu-tamu kami sangat terkesan dengan desain parallax yang elegan. Prosesnya juga sangat mudah dan cepat.",
    rating: 5
  },
  {
    name: "Sarah & Ahmad",
    role: "Pasangan Pengantin",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&q=80",
    content: "Platform terbaik untuk undangan digital! Customer service sangat responsif dan membantu. Hasil akhirnya melebihi ekspektasi kami.",
    rating: 5
  },
  {
    name: "Maya & Rizki",
    role: "Pasangan Pengantin",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&q=80",
    content: "Fitur RSVP dan manajemen tamu sangat memudahkan kami. Desainnya premium dan modern, persis seperti yang kami inginkan untuk momen spesial kami.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-4">
            Dipercaya Ribuan <span className="text-gradient-gold">Pasangan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cerita mereka yang telah mempercayai Sakralin untuk momen spesial
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-3xl p-8 border border-border hover:shadow-2xl transition-all duration-300 animate-fade-up hover:scale-105"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>

              <p className="text-foreground mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-secondary/20"
                />
                <div>
                  <h4 className="font-semibold text-primary">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
