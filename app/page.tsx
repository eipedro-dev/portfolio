import Hero from "@/src/components/hero";
import Introducing from "@/src/components/Introducing";
import About from "@/src/components/about";
import Services from "@/src/components/services";
import Projects from "@/src/components/project";
import Tools from "@/src/components/tools";
import Partners from "@/src/components/partners";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";

export default function Home() {
  return (
    <main className="grow bg-white">
      <Hero />
      <About />
      <Tools />
      <Projects />
      <Services />
      <Partners />
      <Introducing />
      <Contact />
      <Footer />
    </main>
  );
}
