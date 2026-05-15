"use client";

import { FAQSection } from "@/components/FAQSection";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

export function FAQ() {
  const faqContent = useLandingContent()?.faq;

  if (!faqContent) {
    return null;
  }

  return (
    <FAQSection
      layout={faqContent.layout}
      alignStart={faqContent.layout !== "landing"}
      eyebrow="Dúvidas frequentes"
      title={faqContent.title}
      description={faqContent.description}
      faqs={faqContent.faqs}
      includeJsonLd={faqContent.includeJsonLd}
    />
  );
}
