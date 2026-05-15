import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { PainPoints } from "@/components/PainPoints";
import { ForWhom } from "@/components/ForWhom";
import { Services } from "@/components/Services";
import { WhatCanBeAutomated } from "@/components/WhatCanBeAutomated";
import { Examples } from "@/components/Examples";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Authority } from "@/components/Authority";
import { Credentials } from "@/components/Credentials";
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
        {/* Wrapper compartilhado: glow dourado flui do Hero para baixo */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_90%_40%_at_50%_0%,rgba(201,162,76,0.055)_0%,transparent_58%)]" />
          <Hero />
        </div>
        <TrustBar />
        <PainPoints />
        <ForWhom />
        <Services />
        <WhatCanBeAutomated />
        <Examples />
        <BeforeAfter />
        <Authority />
        <Credentials />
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
