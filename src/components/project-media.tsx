import Image from "next/image";
import type { ProjectMedia } from "@/src/lib/projects-data";

/**
 * Renderiza mídia de projeto (imagem ou vídeo autoplay).
 *
 * Imagens passam pelo next/image, que serve AVIF/WebP no tamanho certo
 * para cada viewport (as originais têm 4000px+ de largura).
 *
 * - `fill`: preenche o container (que precisa ser `relative` com altura
 *   definida) — usado nas capas com proporção fixa.
 * - padrão: usa width/height reais e preserva o aspecto natural —
 *   usado na galeria, onde cada imagem tem sua própria proporção.
 */
export default function ProjectMediaView({
  media,
  className,
  alt = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = false,
}: {
  media: ProjectMedia;
  className?: string;
  alt?: string;
  /** Larguras candidatas para o srcset */
  sizes?: string;
  /** true apenas para a mídia acima da dobra */
  priority?: boolean;
  /** Preenche o container em vez de usar as dimensões naturais */
  fill?: boolean;
}) {
  if (media.type === "video") {
    return (
      <video
        src={media.src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className={className}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={media.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <Image
      src={media.src}
      alt={alt}
      width={media.width ?? 1920}
      height={media.height ?? 1080}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
