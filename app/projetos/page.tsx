import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import Hero from "@/src/components/hero";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";
import SectionBadge from "@/src/components/section-badge";
import ProjectCover from "@/src/components/project-cover";
import { PROJECTS } from "@/src/lib/projects-data";

export const metadata: Metadata = {
  title: "Projetos — Pedro H",
  description:
    "Projetos selecionados de design e desenvolvimento: aplicações full stack, software, sites e interfaces.",
};

export default function ProjectsPage() {
  return (
    <main className="grow bg-white">
      <Hero
        label="Projetos"
        headline="Trabalhos que unem design limpo e estratégia precisa."
        ctaLabel="Ver projetos"
        ctaHref="#lista"
      />

      {/* Lista de projetos */}
      <section id="lista" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <SectionBadge number="1" label="Projetos" className="mb-6" />
          <h2 className="mb-12 max-w-2xl text-[clamp(1.75rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-gray-900 sm:mb-16">
            Projetos selecionados
          </h2>

          <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
            {PROJECTS.map((project, i) => {
              // Com total ímpar, o primeiro ocupa a linha inteira e a
              // grade fecha sem deixar um buraco no fim.
              const isLead = i === 0 && PROJECTS.length % 2 === 1;

              return (
                <Link
                  key={project.slug}
                  href={`/projetos/${project.slug}`}
                  className={clsx("group block", isLead && "md:col-span-2")}
                >
                  {/* Cover */}
                  <div
                    className={clsx(
                      "relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#111111]",
                      isLead && "md:aspect-video"
                    )}
                  >
                    <ProjectCover
                      project={project}
                      sizes={isLead ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover:opacity-100 group-focus-visible:opacity-100">
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="-rotate-45"
                      />
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[clamp(1.2rem,2vw,1.6rem)] font-semibold tracking-tight text-gray-900 transition-colors duration-300 group-hover:text-[#F26522]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-gray-500">
                        {project.category}
                        {project.status && ` · ${project.status}`}
                      </p>
                      <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-gray-600 sm:text-[15px]">
                        {project.summary}
                      </p>
                    </div>
                    <span className="mt-1 text-[13px] font-medium text-gray-500">
                      {project.year}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}
