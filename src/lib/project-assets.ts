import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  PROJECTS,
  type Project,
  type ProjectMedia,
} from "@/src/lib/projects-data";

/**
 * Só para Server Components: usa o sistema de arquivos. As páginas que
 * dependem daqui são estáticas, então a checagem roda no build, nunca na
 * visita.
 */

export interface ProjectSlide {
  slug: string;
  title: string;
  tagline: string;
  /** Ausente enquanto a imagem não existir: o slider usa a capa tipográfica */
  cover?: ProjectMedia;
}

/** A mídia, se o arquivo já estiver em /public. */
export function availableMedia(media: ProjectMedia): ProjectMedia | undefined {
  const root = /* turbopackIgnore: true */ process.cwd();
  return existsSync(join(root, "public", media.src)) ? media : undefined;
}

export function availableGallery(project: Project): ProjectMedia[] {
  return project.gallery.filter((media) => availableMedia(media));
}

export function getFeaturedSlides(): ProjectSlide[] {
  return PROJECTS.filter((p) => p.featured).map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: p.tagline,
    cover: availableMedia(p.cover),
  }));
}
