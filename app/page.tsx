import Hero from "@/src/components/hero";
import About from "@/src/components/about";
import Services from "@/src/components/services";
import Tools from "@/src/components/tools";
import Partners from "@/src/components/partners";
import Contact from "@/src/components/contact";
import Footer from "@/src/components/Layout/footer";
import {
  IntroducingSection,
  ProjectsSection,
} from "@/src/components/lazy-sections";
import { getFeaturedSlides } from "@/src/lib/project-assets";

export default function Home() {
  return (
    <main className="grow bg-white">
      <Hero />
      <About />
      <Tools />
      <ProjectsSection slides={getFeaturedSlides()} />
      <Services />
      <Partners />
      <IntroducingSection />
      <Contact />
      <Footer />
    </main>
  );
}
