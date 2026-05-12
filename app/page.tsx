import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { Services } from "@/components/Services";
import { Examples } from "@/components/Examples";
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
        <PainPoints />
        <Services />
        <Examples />
        <Results />
        <HowWeWork />
        <TrustDelivery />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
