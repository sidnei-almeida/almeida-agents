"use client";

import Link from "next/link";
import { ServiceLandingPage } from "@/components/landing/ServiceLandingPage";
import { agentesIaContent } from "@/lib/landing/agentes-ia-content";

const faqLinkClass =
  "text-accent underline-offset-4 hover:text-accent-soft hover:underline transition-colors";

const agentesLandingContent = {
  ...agentesIaContent,
  faq: {
    ...agentesIaContent.faq!,
    description: (
      <>
        Respostas diretas sobre agentes de IA, documentos, dados internos,
        automação e diagnóstico para pequenas empresas. Veja também{" "}
        <Link
          href="/automacao-de-processos-para-pequenas-empresas"
          className={faqLinkClass}
        >
          automação de processos
        </Link>
        ,{" "}
        <Link
          href="/integracao-de-planilhas-e-sistemas"
          className={faqLinkClass}
        >
          integração de planilhas e sistemas
        </Link>{" "}
        ou volte à{" "}
        <Link href="/" className={faqLinkClass}>
          página inicial
        </Link>
        . Política de{" "}
        <Link href="/privacidade" className={faqLinkClass}>
          privacidade
        </Link>
        .
      </>
    ),
  },
};

export function AgentesIALanding() {
  return <ServiceLandingPage content={agentesLandingContent} />;
}
