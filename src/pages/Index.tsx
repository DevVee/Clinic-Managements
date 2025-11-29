import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { AboutSection } from "@/components/landing/AboutSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { GallerySection } from "@/components/landing/GallerySection";
import { TechStackSection } from "@/components/landing/TechStackSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { NurseAnggeSection } from "@/components/landing/NurseAnggeSection";
import { DownloadSection } from "@/components/landing/DownloadSection";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <StatsSection />
      <GallerySection />
      <TechStackSection />
      <TestimonialsSection />
      <NurseAnggeSection />
      <DownloadSection />
      <Footer />
    </main>
  );
};

export default Index;
