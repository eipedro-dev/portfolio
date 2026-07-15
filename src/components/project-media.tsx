import type { ProjectMedia } from "@/src/lib/projects-data";

/**
 * Renderiza mídia de projeto (imagem ou vídeo autoplay) com classes
 * de preenchimento. `className` controla o enquadramento do container.
 */
export default function ProjectMediaView({
  media,
  className,
  alt = "",
}: {
  media: ProjectMedia;
  className?: string;
  alt?: string;
}) {
  if (media.type === "video") {
    return (
      <video
        src={media.src}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className={className}
      />
    );
  }
  return <img src={media.src} alt={alt} className={className} />;
}
