import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PhotoSection from "@/components/PhotoSection";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <div id="main-content">
        <HeroSection />
        <ServicesSection />
        <PhotoSection />
        <AboutSection />
        <ReviewsSection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
