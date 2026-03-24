import { Button } from "@/components/ui/button";
import { Mail, Youtube } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p
          className="text-primary font-semibold text-sm uppercase tracking-wider mb-3"
          data-testid="text-contact-label"
        >
          Get in Touch
        </p>
        <h2
          className="font-display font-bold text-4xl md:text-5xl mb-6"
          data-testid="text-contact-title"
        >
          Let's Connect
        </h2>
        <p
          className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto"
          data-testid="text-contact-description"
        >
          I'm always excited to collaborate on new projects or discuss music.
          Whether you're a fellow musician, college admissions officer, or just
          want to chat about drums—reach out!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Button
            size="lg"
            onClick={() =>
              (window.location.href = "mailto:r.shravankarthik@gmail.com")
            }
            className="gap-2"
            data-testid="button-email"
          >
            <Mail className="w-5 h-5" />
            Email Me
          </Button>
          
          <Button
            size="lg"
            onClick={() =>
              window.open("https://www.youtube.com/@shravanrajarajan", "_blank")
            }
            className="gap-2 bg-red-600 hover:bg-red-700 text-white border-red-600"
            data-testid="button-youtube"
          >
            <Youtube className="w-5 h-5" />
            Visit My Channel
          </Button>
        </div>

        <div className="mt-20 pt-8 border-t">
          <p
            className="text-sm text-muted-foreground"
            data-testid="text-footer"
          >
            © 2025 Shravan Rajarajan's Music Portfolio. Built with passion and
            rhythm.
          </p>
        </div>
      </div>
    </section>
  );
}
