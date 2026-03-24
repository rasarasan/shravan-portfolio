import { Card } from "@/components/ui/card";

interface VideoCardProps {
  title: string;
  description: string;
  embedUrl: string;
  thumbnailUrl?: string;
  featured?: boolean;
}

export default function VideoCard({
  title,
  description,
  embedUrl,
  featured = false,
}: VideoCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate transition-all duration-300"
      data-testid={`card-video-${title.toLowerCase().replace(/\s/g, "-")}`}
    >
      <div className="relative aspect-video bg-muted">
        <iframe
          src={embedUrl}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title}
        />
      </div>

      <div className={featured ? "p-8" : "p-6"}>
        <h3
          className={`font-display font-bold mb-2 ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}
          data-testid={`text-video-title-${title.toLowerCase().replace(/\s/g, "-")}`}
        >
          {title}
        </h3>
        <p
          className={`text-muted-foreground ${featured ? "text-lg" : ""}`}
          data-testid={`text-video-description-${title.toLowerCase().replace(/\s/g, "-")}`}
        >
          {description}
        </p>
      </div>
    </Card>
  );
}
