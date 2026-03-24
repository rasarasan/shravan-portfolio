import VideoCard from "../VideoCard";

export default function VideoCardExample() {
  return (
    <div className="p-8 max-w-2xl">
      <VideoCard
        title="Rock Performance"
        description="Live drum solo from spring concert"
        embedUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
      />
    </div>
  );
}
