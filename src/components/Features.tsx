import { Sparkles, Edit3, Gift, Smartphone, Clock, Shield } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Desain Visual Menawan",
    description: "Tampilan sinematik yang menciptakan pengalaman visual memukau dan tak terlupakan",
    color: "from-pink-500 to-rose-500"
  },
  {
    icon: Edit3,
    title: "Editor yang Mudah Digunakan",
    description: "Kustomisasi undangan Anda dengan mudah tanpa perlu keahlian desain profesional",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Gift,
    title: "Manajemen RSVP & Hadiah Digital",
    description: "Kelola daftar tamu dan terima ucapan serta hadiah digital dengan sistem terintegrasi",
    color: "from-amber-500 to-orange-500"
  },
  {
    icon: Smartphone,
    title: "Responsive & Mobile Friendly",
    description: "Tampil sempurna di semua perangkat, dari smartphone hingga desktop",
    color: "from-emerald-500 to-teal-500"
  },
  {
    icon: Clock,
    title: "Proses Cepat & Instan",
    description: "Undangan Anda siap dalam hitungan menit, langsung bisa dibagikan",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    description: "Data Anda dijamin aman dengan sistem keamanan berlapis",
    color: "from-violet-500 to-purple-500"
  }
];

const Features = () => {
  return (
    <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-secondary via-transparent to-primary" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            Semua yang Anda <span className="text-gradient-rose">Butuhkan</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Fitur lengkap untuk membuat undangan pernikahan digital yang sempurna
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white border border-border hover:border-secondary/50 hover-lift animate-scale-in shadow-soft"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${feature.color} mb-4 sm:mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-playfair font-semibold text-primary mb-2 sm:mb-3 group-hover:text-secondary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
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
