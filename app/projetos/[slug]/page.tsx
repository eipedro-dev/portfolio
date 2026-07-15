import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Hero from "@/src/components/hero";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";
import SectionBadge from "@/src/components/section-badge";
import ProjectMediaView from "@/src/components/project-media";
import {
  getNextProject,
  getProject,
  PROJECTS,
} from "@/src/lib/projects-data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Projeto — Pedro H" };
  return { title: `${project.title} — Pedro H`, description: project.summary };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);

  return (
    <main className="grow">
      <Hero
        label={`${project.category} · ${project.year}`}
        headline={project.title}
        ctaLabel="Começar um projeto"
        ctaHref="#contato"
      />

      {/* Sobre o projeto (esquerda) + galeria (direita) */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/projetos"
            className="group mb-12 inline-flex items-center gap-2 text-[13px] font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Todos os projetos
          </Link>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_1.15fr] lg:gap-16">
            {/* Coluna esquerda: sobre + stack + meta (sticky) */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionBadge number="1" label="Sobre o projeto" className="mb-8" />
              <div className="space-y-5">
                {project.about.map((p, i) => (
                  <p
                    key={i}
                    className="text-[15px] leading-relaxed text-gray-600 sm:text-[17px]"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Stack */}
              <div className="mt-10 border-t border-gray-200 pt-8">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                  Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-gray-300 px-4 py-1.5 text-[13px] font-medium text-gray-900"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Meta + live link */}
              <div className="mt-10 flex items-end justify-between gap-4 border-t border-gray-200 pt-8">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-400">
                    Ano
                  </p>
                  <p className="mt-2 text-[15px] font-medium text-gray-900">
                    {project.year}
                  </p>
                </div>
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-[#F26522]"
                  >
                    Ver no ar
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                )}
              </div>
            </div>

            {/* Coluna direita: galeria */}
            <div className="flex flex-col gap-5 sm:gap-6">
              {project.gallery.map((media, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-3xl bg-[#111111]"
                >
                  <ProjectMediaView
                    media={media}
                    alt={`${project.title} — imagem ${i + 1}`}
                    className="w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA: próximo projeto */}
      <section className="bg-[#111111] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <Link href={`/projetos/${next.slug}`} className="group block">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Próximo projeto
              </p>
              <h2 className="mt-3 text-[clamp(2rem,5vw,4rem)] font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#F26522]">
                {next.title}
              </h2>
              <p className="mt-2 text-[15px] text-neutral-400">
                {next.category}
              </p>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-black lg:w-[380px]">
              <ProjectMediaView
                media={next.cover}
                alt={next.title}
                className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900">
                <ArrowRight size={16} aria-hidden="true" className="-rotate-45" />
              </span>
            </div>
          </div>
        </Link>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
