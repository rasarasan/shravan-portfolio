import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import VideoGallery from "@/components/VideoGallery";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <VideoGallery />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
    </div>
  );
}
