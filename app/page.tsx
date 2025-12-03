import Footer from "@/components/footer";
import Header from "@/components/header";
import Contact from "@/components/sections/contact";
import CTA from "@/components/sections/cta";
import Hero from "@/components/sections/hero";
import Industries from "@/components/sections/industries";
import Partners from "@/components/sections/partners";
import Projects from "@/components/sections/projects";
import Services from "@/components/sections/services";
import WhyUs from "@/components/sections/why-us";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="bg-slate-950">
        <Hero />
        <Partners />
        <Services />
        <Industries />
        <WhyUs />
        <Projects />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
