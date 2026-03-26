"use client";

interface YouTubeEmbedProps {
  videoId: string;
  title?: string;
  className?: string;
}

export default function YouTubeEmbed({
  videoId,
  title = "Video",
  className = "",
}: YouTubeEmbedProps) {
  return (
    <div
      className={`relative w-full aspect-video rounded-2xl overflow-hidden border border-dark-border shadow-2xl shadow-purple-deep/30 ${className}`}
    >
      <iframe
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
      />
    </div>
  );
}
