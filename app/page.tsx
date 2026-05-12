import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DiagnosticOffer } from "@/components/DiagnosticOffer";
import { PainPoints } from "@/components/PainPoints";
import { Services } from "@/components/Services";
import { Examples } from "@/components/Examples";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Results } from "@/components/Results";
import { HowWeWork } from "@/components/HowWeWork";
import { TrustDelivery } from "@/components/TrustDelivery";
import { FAQ } from "@/components/FAQ";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DiagnosticOffer />
        <PainPoints />
        <Services />
        <Examples />
        <BeforeAfter />
        <Results />
        <HowWeWork />
        <TrustDelivery />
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
