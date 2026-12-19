import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Hero from "@/src/components/hero";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";
import SectionBadge from "@/src/components/section-badge";
import ProjectCover from "@/src/components/project-cover";
import ProjectMediaView from "@/src/components/project-media";
import { availableGallery } from "@/src/lib/project-assets";
import {
  getNextProject,
  getProject,
  PROJECTS,
} from "@/src/lib/projects-data";

type Params = { slug: string };

// Só existem os projetos da lista: qualquer outro slug é 404 direto
export const dynamicParams = false;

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
  const gallery = availableGallery(project);
  const hasGallery = gallery.length > 0;
  const meta = [
    { label: "Ano", value: project.year },
    ...(project.status ? [{ label: "Status", value: project.status }] : []),
  ];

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
            {/* Esquerda: sobre, stack, meta e links (sticky). Sem galeria,
                stack e meta ocupam a coluna da direita. */}
            <div
              className={clsx(
                hasGallery
                  ? "lg:sticky lg:top-28 lg:self-start"
                  : "grid gap-10 lg:col-span-2 lg:grid-cols-subgrid"
              )}
            >
              <div>
                <SectionBadge
                  number="1"
                  label="Sobre o projeto"
                  className="mb-8"
                />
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
              </div>

              <div className={clsx(hasGallery && "mt-10")}>
                {/* Stack */}
                <div className="border-t border-gray-200 pt-8">
                  <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500">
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

                {/* Meta */}
                <dl className="mt-10 flex flex-wrap gap-x-14 gap-y-6 border-t border-gray-200 pt-8">
                  {meta.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500">
                        {item.label}
                      </dt>
                      <dd className="mt-2 text-[15px] font-medium text-gray-900">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Links externos */}
                {project.links && (
                  <div className="mt-10 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#F26522]"
                      >
                        {link.label}
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Coluna direita: galeria */}
            {hasGallery && (
              <div className="flex flex-col gap-5 sm:gap-6">
                {gallery.map((media, i) => (
                  <div
                    key={media.src}
                    className="overflow-hidden rounded-3xl bg-[#111111]"
                  >
                    <ProjectMediaView
                      media={media}
                      alt={`${project.title} — imagem ${i + 1}`}
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Funcionalidades: o que existe hoje e o que está planejado */}
      {project.features && (
        <section className="bg-[#EFEFEF] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1440px]">
            <SectionBadge
              number="2"
              label="Funcionalidades"
              className="mb-10 sm:mb-12"
            />
            <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
              {project.features.map((group) => (
                <div key={group.title}>
                  <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold tracking-tight text-gray-900">
                    {group.title}
                  </h2>
                  <ul className="mt-6 border-t border-gray-300">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="border-b border-gray-300 py-4 text-[15px] leading-relaxed text-gray-700 sm:text-[16px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA: próximo projeto */}
      <section data-dark className="bg-[#111111] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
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
              <ProjectCover
                project={next}
                sizes="(max-width: 1024px) 100vw, 380px"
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
