import { Users, Heart, Award } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const stats = [
  {
    icon: Heart,
    value: 5000,
    label: "Pasangan Bahagia",
    suffix: "+"
  },
  {
    icon: Users,
    value: 150000,
    label: "Tamu Terundang",
    suffix: "+"
  },
  {
    icon: Award,
    value: 100,
    label: "Tingkat Kepuasan",
    suffix: "%"
  }
];

const Counter = ({ target, suffix = "", shouldStart }: { target: number; suffix?: string; shouldStart: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, shouldStart]);

  return (
    <span>
      {target < 10 ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentSection = sectionRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.3, // Trigger when 30% of the section is visible
      }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-20 bg-gradient-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-secondary/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16 animate-fade-up">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-primary mb-3 sm:mb-4 px-4">
            Dipercaya oleh Ribuan Pasangan
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Bergabunglah dengan ribuan pasangan yang telah mempercayai kami untuk momen spesial mereka
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center text-center animate-scale-in hover-lift bg-white/60 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-6 md:p-8 border border-white/50 min-h-[140px] sm:min-h-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-r from-secondary to-orange-400 mb-2 sm:mb-4 flex-shrink-0">
                <stat.icon className="w-5 h-5 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
              </div>
              <div className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-1 sm:mb-2 font-playfair whitespace-nowrap">
                <Counter target={stat.value} suffix={stat.suffix} shouldStart={isVisible} />
              </div>
              <div className="text-[9px] sm:text-sm md:text-base text-muted-foreground font-medium leading-tight px-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
