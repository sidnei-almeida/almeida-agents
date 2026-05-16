import type { Metadata } from "next";
import { IntegracaoLanding } from "@/components/landing/IntegracaoLanding";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const PATH = "/integracao-de-planilhas-e-sistemas";
const PAGE_URL = `${SITE_URL}${PATH}`;

const PAGE_TITLE = "Integração de Planilhas e Sistemas";
const TITLE = `${PAGE_TITLE} | ${SITE_NAME}`;
const DESCRIPTION =
  "Conecte planilhas, e-mails, formulários, sistemas internos e APIs para reduzir retrabalho e organizar dados em pequenas empresas.";

const OG_DESCRIPTION =
  "Veja como pequenas empresas podem conectar planilhas, sistemas e ferramentas do dia a dia para reduzir retrabalho e dados espalhados.";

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
        alt: `${SITE_NAME} — integração de planilhas e sistemas para pequenas empresas`,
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
    name: "Integração de planilhas e sistemas para pequenas empresas",
  },
};

export default function IntegracaoPlanilhasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <IntegracaoLanding />
    </>
  );
}
