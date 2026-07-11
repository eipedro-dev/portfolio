import Hero from "@/src/components/hero";
import About from "@/src/components/about";
import CaseStudies from "@/src/components/case-studies";

export default function Home() {
  return (
    <main className="grow">
      <Hero />
      <About />
      <CaseStudies />
    </main>
  );
}
