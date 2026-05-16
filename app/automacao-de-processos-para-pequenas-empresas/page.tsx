import type { Metadata } from "next";
import { AutomacaoLanding } from "@/components/landing/AutomacaoLanding";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = "/automacao-de-processos-para-pequenas-empresas";
const PAGE_URL = `${SITE_URL}${PATH}`;

const PAGE_TITLE = "Automação de Processos para Pequenas Empresas";
const TITLE = `${PAGE_TITLE} | ${SITE_NAME}`;
const DESCRIPTION =
  "Automatize tarefas manuais, relatórios, planilhas e processos repetitivos com soluções em automação de processos para pequenas empresas.";

const OG_DESCRIPTION =
  "Entenda como pequenas empresas podem reduzir tarefas manuais, organizar dados e simplificar processos repetitivos com automação.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — automação de processos para pequenas empresas`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  name: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  inLanguage: "pt-BR",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Automação de processos para pequenas empresas",
  },
};

export default function AutomacaoProcessosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AutomacaoLanding />
    </>
  );
}
