import ProjectMediaView from "@/src/components/project-media";
import { availableMedia } from "@/src/lib/project-assets";
import type { Project } from "@/src/lib/projects-data";

/**
 * Capa do projeto: a imagem, ou uma capa tipográfica enquanto o arquivo
 * não existir. O container precisa ser `relative` com altura definida.
 */
export default function ProjectCover({
  project,
  sizes,
  className,
}: {
  project: Project;
  sizes?: string;
  className?: string;
}) {
  const cover = availableMedia(project.cover);

  if (!cover) {
    return (
      <div className="cover-type" aria-hidden="true">
        <span>{project.title}</span>
      </div>
    );
  }

  return (
    <ProjectMediaView
      media={cover}
      alt={project.title}
      fill
      sizes={sizes}
      className={className}
    />
  );
}
