import { Navbar } from "@/components/restaurant/Navbar";
import { HeroSection } from "@/components/restaurant/HeroSection";
import { AboutSection } from "@/components/restaurant/AboutSection";
import { MenuSection } from "@/components/restaurant/MenuSection";
import { GallerySection } from "@/components/restaurant/GallerySection";
import { ReservationSection } from "@/components/restaurant/ReservationSection";
import { ContactSection } from "@/components/restaurant/ContactSection";
import { Footer } from "@/components/restaurant/Footer";

const Index = () => {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <GallerySection />
      <ReservationSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Index;
