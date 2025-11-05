import Hero from "@/components/Hero";
import TemplateGallery from "@/components/TemplateGallery";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import WhatsAppContact from "@/components/WhatsAppContact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <TemplateGallery />
      <Features />
      <HowItWorks />
      <Testimonials />
      <WhatsAppContact />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
