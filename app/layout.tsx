import type { Metadata } from "next";
import { Manrope, Montserrat } from "next/font/google";
import { PreDiagnosticoAgent } from "@/components/PreDiagnosticoAgent";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const SITE_URL = "https://almeidaagents.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Almeida & Nunes Tech — Automação e Agentes de IA para PMEs",
    template: "%s | Almeida & Nunes Tech",
  },
  description:
    "Criamos agentes de IA, automações, dashboards e integrações sob medida para PMEs reduzirem trabalho manual e operarem melhor.",
  keywords: [
    "agentes de IA",
    "automação de processos",
    "dashboards empresariais",
    "integrações de sistemas",
    "PMEs",
    "automação para empresas",
    "inteligência artificial para negócios",
    "automação de workflows",
  ],
  authors: [{ name: "Almeida & Nunes Tech" }],
  creator: "Almeida & Nunes Tech",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Almeida & Nunes Tech",
    title: "Almeida & Nunes Tech — Automação e Agentes de IA para PMEs",
    description:
      "Criamos agentes de IA, automações, dashboards e integrações sob medida para PMEs reduzirem trabalho manual e operarem melhor.",
    images: [
      {
        url: "/logo_horizontal.png",
        width: 2172,
        height: 226,
        alt: "Almeida & Nunes Tech",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Almeida & Nunes Tech — Automação e Agentes de IA para PMEs",
    description:
      "Criamos agentes de IA, automações, dashboards e integrações sob medida para PMEs reduzirem trabalho manual e operarem melhor.",
    images: [
      {
        url: "/logomagro.png",
        width: 1254,
        height: 1254,
        alt: "Almeida & Nunes Tech",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Almeida & Nunes Tech",
  description:
    "Estúdio premium de automação de negócios e agentes de IA sob medida para PMEs brasileiras.",
  url: SITE_URL,
  areaServed: "BR",
  availableLanguage: "Portuguese",
  serviceType: [
    "Agentes de IA personalizados",
    "Automação de processos",
    "Dashboards e soluções de dados",
    "Integrações de sistemas",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${manrope.variable} ${montserrat.variable}`}
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <PreDiagnosticoAgent />
      </body>
    </html>
  );
}
