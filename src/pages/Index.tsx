import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TemplateGallery from "@/components/TemplateGallery";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import HowItWorks from "@/components/HowItWorks";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import WhatsAppContact from "@/components/WhatsAppContact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <section id="hero">
        <Hero />
      </section>
      <Stats />
      <section id="template-gallery">
        <TemplateGallery />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <section id="portfolio">
        <Portfolio />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="faq">
        <FAQ />
      </section>
      <WhatsAppContact />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
