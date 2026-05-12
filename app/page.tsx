import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DiagnosticOffer } from "@/components/DiagnosticOffer";
import { PainPoints } from "@/components/PainPoints";
import { Services } from "@/components/Services";
import { Examples } from "@/components/Examples";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Results } from "@/components/Results";
import { HowWeWork } from "@/components/HowWeWork";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Wrapper compartilhado: glow dourado flui pelo Hero e entra no DiagnosticOffer */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_90%_40%_at_50%_0%,rgba(201,162,76,0.055)_0%,transparent_58%)]" />
          <Hero />
          <DiagnosticOffer />
        </div>
        <PainPoints />
        <Services />
        <Examples />
        <BeforeAfter />
        <Results />
        <HowWeWork />
        <FAQ />
      </main>

      {/* CTA final + Footer: juntos em uma tela */}
      <div className="min-h-screen flex flex-col">
        <FinalCTA />
        <Footer />
      </div>
    </>
  );
}
