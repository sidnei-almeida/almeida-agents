"use client";

import { ServiceLandingPage } from "@/components/landing/ServiceLandingPage";
import { integracaoPlanilhasContent } from "@/lib/landing/integracao-planilhas-content";

export function IntegracaoLanding() {
  return <ServiceLandingPage content={integracaoPlanilhasContent} />;
}
