import type { Metadata } from "next";
import { Manrope, Montserrat } from "next/font/google";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { PreDiagnosticoAgent } from "@/components/PreDiagnosticoAgent";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_HOME_URL,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "automação de processos para pequenas empresas",
    "automação de processos",
    "automação de tarefas manuais",
    "processos repetitivos",
    "automação de relatórios",
    "planilhas manuais",
    "dashboards para pequenas empresas",
    "integração de planilhas e sistemas",
    "automação com Google Sheets",
    "automação com Excel",
    "automação com WhatsApp",
    "agentes de IA para empresas",
    "IA aplicada para pequenas empresas",
    "consultoria em automação de processos",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_HOME_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — automação de processos e IA para pequenas empresas`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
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
    canonical: SITE_HOME_URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#professional-service`,
  name: SITE_NAME,
  description:
    "Automação de processos, dashboards, integrações e IA aplicada para pequenas empresas.",
  url: SITE_HOME_URL,
  areaServed: {
    "@type": "Country",
    name: "Brazil",
  },
  availableLanguage: "Portuguese",
  serviceType: [
    "Automação de processos",
    "Dashboards",
    "Integração de sistemas",
    "Agentes de IA",
    "Automação de relatórios",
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
        <PageTransitionProvider>{children}</PageTransitionProvider>
        <PreDiagnosticoAgent />
      </body>
    </html>
  );
}
