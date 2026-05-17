import type { Metadata } from "next";
import { AgentesIALanding } from "@/components/landing/AgentesIALanding";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = "/agentes-de-ia-para-empresas";
const PAGE_URL = `${SITE_URL}${PATH}`;

const PAGE_TITLE = "Agentes de IA para Empresas";
const TITLE = `${PAGE_TITLE} | ${SITE_NAME}`;
const DESCRIPTION =
  "Crie agentes de IA para apoiar tarefas internas, consultar informações, resumir documentos e automatizar atendimentos com controle humano.";

const OG_DESCRIPTION =
  "Veja como pequenas empresas podem usar agentes de IA para apoiar rotinas internas, consultar documentos, organizar informações e reduzir tarefas repetitivas.";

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
        alt: `${SITE_NAME} — agentes de IA para pequenas empresas`,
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
    name: "Agentes de IA para pequenas empresas",
  },
};

export default function AgentesIaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <AgentesIALanding />
    </>
  );
}
