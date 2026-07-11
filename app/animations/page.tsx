import {
  AppearByWords,
  AppearTitle,
  ButtonLink,
  InfiniteText,
  LinkText,
  PerspectiveText,
  TextOpacity,
} from "@/src/components/animation";

export const metadata = {
  title: "Animações — Pedro H",
  robots: { index: false },
};

function Label({ children }: { children: string }) {
  return (
    <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F26522]">
      {children}
    </p>
  );
}

export default function AnimationsPage() {
  return (
    <main className="grow bg-[#EFEFEF] pt-32">
      <div className="mx-auto max-w-[1440px] space-y-32 px-5 pb-32 sm:px-8 lg:px-12">
        <section>
          <Label>AppearByWords — revela por caractere ao entrar na tela</Label>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.1] tracking-tight text-gray-900">
            <AppearByWords>Design com intenção.</AppearByWords>
          </h2>
        </section>

        <section>
          <Label>AppearTitle — linhas sobem com stagger</Label>
          <AppearTitle className="text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.15] tracking-tight text-gray-900">
            <span className="block">Estratégia primeiro.</span>
            <span className="block">Estética a serviço dela.</span>
            <span className="block text-[#F26522]">Resultado no final.</span>
          </AppearTitle>
        </section>

        <section>
          <Label>ButtonLink — preenchimento cresce do ponto de entrada do cursor</Label>
          <ButtonLink href="#" label="Iniciar um projeto" />
        </section>

        <section className="overflow-hidden py-10">
          <Label>InfiniteText — marquee com stroke alternado</Label>
          <div className="h-[10vw] sm:h-[6vw]">
            <InfiniteText text="PEDRO H — DESIGN & CÓDIGO —" length={6} />
          </div>
        </section>

        <section>
          <Label>LinkText — seta desliza no hover</Label>
          <LinkText href="#" title="ver projetos" className="w-max text-[clamp(1.25rem,2vw,2rem)] font-medium text-gray-900">
            Ver projetos
          </LinkText>
        </section>

        <section>
          <Label>PerspectiveText — flip 3D no hover</Label>
          <div className="h-16 w-64 rounded-full bg-gray-900 text-[14px] font-medium text-white">
            <PerspectiveText label="Entre em contato" label2="Vamos conversar" />
          </div>
        </section>

        <section className="pb-40">
          <Label>TextOpacity — palavras se montam em 3D com o scroll</Label>
          <TextOpacity className="text-[clamp(1.5rem,3vw,2.75rem)] font-medium leading-[1.3] text-gray-900">
            Cada projeto nasce de pesquisa, estratégia e iteração — até que
            design e código se tornem uma vantagem competitiva real para a sua
            marca.
          </TextOpacity>
        </section>
      </div>
    </main>
  );
}
