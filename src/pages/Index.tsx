import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhyMeSection from "@/components/WhyMeSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import backgroundTexture from "@/assets/background-texture.jpg";

const Index = () => {
  return (
    <div className="relative min-h-screen">
      {/* Background with texture */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-20"
        style={{ backgroundImage: `url(${backgroundTexture})` }}
      />
      
      {/* Light overlay for readability */}
      <div className="fixed inset-0 bg-cream/80 -z-10" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyMeSection />
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
