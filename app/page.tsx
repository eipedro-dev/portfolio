import Hero from "@/src/components/hero";
import Introducing from "@/src/components/Introducing";
import About from "@/src/components/about";
import Services from "@/src/components/services";
import CaseStudies from "@/src/components/case-studies";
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
      <CaseStudies />
      <Services />
      <Partners />
      <Introducing />
      <Contact />
      <Footer />
    </main>
  );
}
