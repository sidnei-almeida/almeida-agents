"use client";

import { ServiceLandingPage } from "@/components/landing/ServiceLandingPage";
import { automacaoProcessosContent } from "@/lib/landing/automacao-processos-content";

export function AutomacaoLanding() {
  return <ServiceLandingPage content={automacaoProcessosContent} />;
}
