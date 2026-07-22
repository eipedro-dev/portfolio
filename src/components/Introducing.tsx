import TextOpacity from "@/src/components/animation/text-opacity";

/**
 * Citação — grande frase que se revela palavra a palavra conforme o
 * scroll avança (scrub), com o texto fixo (sticky) no centro da tela.
 * Port do componente Quote do giats-portfolio.
 */
export default function Introducing() {
  return (
    <section id="citacao" className="relative h-[250svh] w-full bg-[#EFEFEF]">
      <div className="sticky top-0 flex min-h-svh items-center justify-center px-5 sm:px-8 lg:px-12">
        <TextOpacity
          trigger="#citacao"
          className="mx-auto text-center text-[clamp(1.5rem,4vw,3rem)] font-medium leading-[1.3] tracking-[-0.02em] text-gray-900"
        >
          Ao iniciar um novo projeto, é fundamental escolher as ferramentas
          adequadas. Com experiência prévia nessa área, tenho confiança em
          selecionar as ferramentas que nos levarão ao sucesso.
        </TextOpacity>
      </div>
    </section>
  );
}
