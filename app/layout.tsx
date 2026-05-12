import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const SITE_URL = "https://almeidaagents.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Almeida & Agents — Automação e Agentes de IA para PMEs",
    template: "%s | Almeida & Agents",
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
  authors: [{ name: "Almeida & Agents" }],
  creator: "Almeida & Agents",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Almeida & Agents",
    title: "Almeida & Agents — Automação e Agentes de IA para PMEs",
    description:
      "Criamos agentes de IA, automações, dashboards e integrações sob medida para PMEs reduzirem trabalho manual e operarem melhor.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Almeida & Agents — Automação e Agentes de IA para PMEs",
    description:
      "Criamos agentes de IA, automações, dashboards e integrações sob medida para PMEs reduzirem trabalho manual e operarem melhor.",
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
  name: "Almeida & Agents",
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
    <html lang="pt-BR" className={geist.variable}>
      <body className="bg-background text-foreground font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
