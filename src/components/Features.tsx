import { Sparkles, Edit3, Gift } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Desain Parallax Menawan",
    description: "Efek parallax sinematik yang menciptakan pengalaman visual memukau dan tak terlupakan"
  },
  {
    icon: Edit3,
    title: "Editor yang Mudah Digunakan",
    description: "Kustomisasi undangan Anda dengan mudah tanpa perlu keahlian desain profesional"
  },
  {
    icon: Gift,
    title: "Manajemen RSVP & Hadiah Digital",
    description: "Kelola daftar tamu dan terima ucapan serta hadiah digital dengan sistem terintegrasi"
  }
];

const Features = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-4">
            Semua yang Anda <span className="text-gradient-gold">Butuhkan</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fitur lengkap untuk membuat undangan pernikahan digital yang sempurna
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="text-center group animate-fade-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary/20 mb-6 group-hover:bg-secondary/30 transition-all duration-300 group-hover:scale-110">
                  <Icon className="w-10 h-10 text-secondary" />
                </div>
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-4">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
