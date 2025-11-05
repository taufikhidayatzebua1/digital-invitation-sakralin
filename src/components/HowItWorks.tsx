const steps = [
  {
    number: "01",
    title: "Pilih Desain",
    description: "Jelajahi koleksi template premium kami dan pilih yang paling sesuai dengan tema pernikahan Anda"
  },
  {
    number: "02",
    title: "Kustomisasi Detail",
    description: "Personalisasi setiap elemen undangan dengan nama, tanggal, lokasi, dan foto-foto spesial Anda"
  },
  {
    number: "03",
    title: "Bagikan Undangan",
    description: "Kirimkan undangan digital Anda melalui link unik dan pantau RSVP secara real-time"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-24 px-6 bg-primary text-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4">
            Hanya <span className="text-gradient-gold">3 Langkah Mudah</span>
          </h2>
          <p className="text-lg text-background/80 max-w-2xl mx-auto">
            Proses sederhana untuk menciptakan undangan pernikahan impian Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-fade-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-secondary/30" 
                  style={{ transform: 'translateX(-50%)' }} 
                />
              )}
              
              <div className="relative z-10 bg-background/5 backdrop-blur-sm rounded-3xl p-8 border border-background/10 hover:bg-background/10 transition-all duration-300">
                <div className="text-7xl font-playfair font-bold text-secondary/30 mb-4">
                  {step.number}
                </div>
                <h3 className="text-2xl font-playfair font-semibold mb-4">
                  {step.title}
                </h3>
                <p className="text-background/70 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
