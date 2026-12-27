import type { ProjectVideo } from "@/lib/content";

function buildVideoEmbedUrl(videoId: string) {
  if (videoId.includes("player.vimeo.com")) {
    return videoId;
  }

  const vimeoMatch = videoId.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}?title=0&byline=0&portrait=0&playsinline=1`;
  }

  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    vq: "hd1080",
    controls: "1",
  });

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

export function ProjectVideoFrame({
  video,
  fallbackTitle,
  loading = "lazy",
}: {
  video: ProjectVideo;
  fallbackTitle: string;
  loading?: "lazy" | "eager";
}) {
  return (
    <iframe
      className="h-full w-full"
      src={buildVideoEmbedUrl(video.source)}
      title={video.title ?? fallbackTitle}
      allow={
        video.allowAutoplay
          ? "autoplay; picture-in-picture; clipboard-write; encrypted-media; web-share"
          : "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      }
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      loading={loading}
    />
  );
}
