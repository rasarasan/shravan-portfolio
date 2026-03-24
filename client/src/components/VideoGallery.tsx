import VideoCard from "./VideoCard";

const videos = [
  {
    title: "VIP",
    description: "Favorite music piece of our band",
    embedUrl: "https://www.youtube.com/embed/kClNpGIz_-4",
  },
  {
    title: "Band performance at Vitality Living, Milton",
    description: "Our band performed for seniors at Vitality Living",
    embedUrl: "https://www.youtube.com/embed/WPs98tqUhlU",
  },
  {
    title: "A compilation of drums highlights",
    description: "Key moments of drums at Atlanta India Festival",
    embedUrl: "https://www.youtube.com/embed/MaWBW5E9xWc",
  },
  {
    title: "Playing Bass drum at FETNA National Festival",
    description: "Lead the team with Bass drum at FETNA",
    embedUrl: "https://www.youtube.com/embed/7yO5LvhFHtQ",
  },
  {
    title: "GAMA Performance",
    description:
      "Live performance with the band at Greater Atlanta Malayalam Association",
    embedUrl: "https://www.youtube.com/embed/9ZxTLlvQs84",
  },
];

export default function VideoGallery() {
  return (
    <section id="videos" className="py-20 md:py-32 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-3"
            data-testid="text-section-label"
          >
            My Work
          </p>
          <h2
            className="font-display font-bold text-4xl md:text-5xl mb-4"
            data-testid="text-gallery-title"
          >
            Music Videos
          </h2>
          <p
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            data-testid="text-gallery-subtitle"
          >
            A collection of performances showcasing my journey as a drummer and
            storyteller
          </p>
        </div>

        {/* Featured/Highlight Video */}
        <div className="mb-12">
          <VideoCard {...videos[0]} featured />
        </div>

        {/* Remaining Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.slice(1).map((video, index) => (
            <VideoCard key={index + 1} {...video} />
          ))}
        </div>
      </div>
    </section>
  );
}
