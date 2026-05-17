import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { FaqEntry } from "@/components/FAQSection";

export type LandingHeroContent = {
  badge: string;
  title: string;
  /** Palavra destacada em dourado dentro do H1 (mesmo efeito do hero da home) */
  titleHighlight?: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  microcopy: string;
};

export type LandingTrustBarContent = {
  eyebrow?: string;
  title: string;
  description: string;
  badges: readonly string[];
  caption: string;
  image?: string;
  imageAlt?: string;
  /** Proporção do frame da imagem (ex.: aspect-[4/3]) */
  imageAspect?: string;
};

export type LandingPainPoint = {
  n: string;
  title: string;
  desc: string;
};

export type LandingPainPointsContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  /** Microfrase discreta abaixo do subtítulo (coluna esquerda) */
  subtitleNote?: string;
  /** Frase discreta acima da lista numerada (coluna direita) */
  painsIntro?: string;
  pains: readonly LandingPainPoint[];
  bridge?: string;
  /** Destaque sutil na frase de ponte (borda lateral, sem card) */
  bridgeHighlight?: boolean;
  /** Legibilidade e equilíbrio entre colunas (sem alterar outras landings) */
  refinedLayout?: boolean;
  closing?: string;
  cta?: { label: string; href: string };
};

export type LandingForWhomContent = {
  eyebrow?: string;
  title: string;
  description: string;
  blockquote: { line1: string; line2: string };
  chips: readonly string[];
  closing?: string;
};

export type LandingServiceItem = {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  icon?: LucideIcon;
};

export type LandingServicesContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  services: readonly LandingServiceItem[];
  /** Colunas do grid em desktop: 3 (2 linhas de 6) ou 4 (padrão home) */
  gridColumns?: 3 | 4;
};

export type LandingAutomatableItem = {
  title: string;
  desc: string;
  icon?: LucideIcon;
};

export type LandingWhatCanBeAutomatedContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  items: readonly LandingAutomatableItem[];
};

export type LandingExample = {
  title: string;
  before: string;
  after: string;
};

export type LandingExamplesContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  examples: readonly LandingExample[];
  footer?: string;
  cta?: { label: string; href: string };
};

export type LandingBeforeAfterRow = {
  before: string;
  after: string;
};

export type LandingBeforeAfterContent = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  rows?: readonly LandingBeforeAfterRow[];
  chartEyebrow?: string;
  chartBeforeLabel?: string;
  chartAfterLabel?: string;
  /** Valor exibido ao lado da barra “Antes” (ex.: “8h / semana”, “5 fontes”) */
  chartBeforeValue?: string;
  /** Valor exibido ao lado da barra “Depois” */
  chartAfterValue?: string;
  /** Largura da barra “Depois” em % da primeira (ex.: 25 para 2h de 8h) */
  chartAfterBarWidthPercent?: number;
  chartBadge?: string;
  chartDisclaimer?: string;
};

export type LandingAuthorityCard = {
  title: string;
  desc: string;
  icon?: LucideIcon;
};

export type LandingAuthorityContent = {
  eyebrow?: string;
  title: string;
  description: string;
  description2?: string;
  cards: readonly LandingAuthorityCard[];
};

export type LandingHowWeWorkStep = {
  number: string;
  title: string;
  description: string;
};

export type LandingHowWeWorkContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  steps: readonly LandingHowWeWorkStep[];
};

export type LandingSafetyControlContent = {
  eyebrow?: string;
  title: string;
  description: string;
  chips: readonly string[];
  closing?: string;
};

export type LandingTrustDeliveryContent = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  chips: readonly string[];
  closing?: string;
  /** `grid` — benefícios em colunas (seção Resultados) */
  chipLayout: "grid";
};

export type LandingFaqContent = {
  title: string;
  description?: ReactNode;
  faqs: readonly FaqEntry[];
  includeJsonLd?: boolean;
  /** Layout centralizado com bloco mais largo (landing de automação) */
  layout?: "landing";
};

export type LandingFinalCtaContent = {
  eyebrow?: string;
  title: string;
  titleMuted?: string;
  description: string;
  trustPoints?: readonly string[];
  sideDescription?: string;
  /** Placeholder do campo de processo/rotina (varia por página) */
  processPlaceholder?: string;
  /** Rótulo do botão de envio do formulário (padrão: Solicitar diagnóstico inicial) */
  submitLabel?: string;
};

export type LandingContent = {
  hero?: LandingHeroContent;
  trustBar?: LandingTrustBarContent;
  painPoints?: LandingPainPointsContent;
  forWhom?: LandingForWhomContent;
  services?: LandingServicesContent;
  whatCanBeAutomated?: LandingWhatCanBeAutomatedContent;
  examples?: LandingExamplesContent;
  beforeAfter?: LandingBeforeAfterContent;
  authority?: LandingAuthorityContent;
  howWeWork?: LandingHowWeWorkContent;
  safetyControl?: LandingSafetyControlContent;
  trustDelivery?: LandingTrustDeliveryContent;
  faq?: LandingFaqContent;
  finalCta?: LandingFinalCtaContent;
};
