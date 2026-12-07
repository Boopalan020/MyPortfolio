import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import ProofArrival from "@/components/ProofArrival";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      {/* top bar is for small screens; on desktop the sticky intro column carries the nav */}
      <Navbar />
      <div className="mx-auto w-full max-w-6xl px-6 lg:flex lg:gap-16 lg:px-12">
        <Hero />
        <main className="flex-1 pb-12 lg:w-[54%] lg:py-24">
          <About />
          <Certifications />
          <ProofArrival />
          <Testimonials />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
          <Footer />
        </main>
      </div>
    </div>
  );
}
