import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/shravan-drummer-heroimage.jpg";

export default function HeroSection() {
  const scrollToVideos = () => {
    const element = document.getElementById("videos");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Drummer performing with energy and passion"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1
          className="font-display font-bold text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight mb-6"
          data-testid="text-hero-title"
        >
          Drummer. Student. Artist.
        </h1>
        <p
          className="text-white/90 text-xl sm:text-2xl md:text-3xl font-medium mb-12 max-w-3xl mx-auto"
          data-testid="text-hero-subtitle"
        >
          Bringing rhythm to life through music videos and creative passion
        </p>
        <Button
          size="lg"
          onClick={scrollToVideos}
          className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 px-8 py-6 text-lg font-semibold"
          data-testid="button-view-videos"
        >
          Watch My Videos
        </Button>
      </div>

      <button
        onClick={scrollToVideos}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 hover:text-white transition-colors animate-bounce"
        data-testid="button-scroll-down"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
}
