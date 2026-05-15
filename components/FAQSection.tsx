"use client";

import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqAccordionTransition, useMotionPrefs } from "@/lib/motion";
import {
  landingSectionContainerClass,
  LandingSectionHeader,
} from "@/components/landing/LandingSection";

export type FaqEntry = {
  question: string;
  answer: string;
};

/** ~832px — faixa confortável entre 760px e 860px */
const faqContentWidthClass = "mx-auto w-full max-w-[52rem]";

function FAQItem({
  faq,
  index,
  defaultOpen = false,
  refined = false,
}: {
  faq: FaqEntry;
  index: number;
  defaultOpen?: boolean;
  refined?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const reduced = useReducedMotion();
  const baseId = useId();
  const questionId = `${baseId}-q-${index}`;
  const panelId = `${baseId}-a-${index}`;

  return (
    <div className="border-b border-white/[0.08]">
      <button
        type="button"
        id={questionId}
        onClick={() => setOpen(!open)}
        className={`group flex w-full items-center justify-between gap-4 text-left ${
          refined ? "py-5 sm:py-6" : "py-6"
        }`}
        aria-expanded={open}
        aria-controls={panelId}
      >
        <span
          className={`min-w-0 flex-1 text-pretty transition-colors duration-200 ${
            refined
              ? "text-[0.9375rem] font-semibold leading-snug text-foreground/[0.94] sm:text-base group-hover:text-accent"
              : "text-sm font-medium text-foreground sm:text-base group-hover:text-accent"
          }`}
        >
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={faqAccordionTransition(reduced)}
          className={`flex shrink-0 items-center justify-center rounded-full border text-muted/75 transition-colors duration-200 group-hover:border-white/20 group-hover:text-foreground/80 motion-ease-premium ${
            refined ? "h-7 w-7 border-white/[0.12]" : "h-8 w-8 border-white/[0.15]"
          }`}
          aria-hidden
        >
          <Plus size={refined ? 13 : 14} strokeWidth={2.25} />
        </motion.span>
      </button>

      <motion.div
        id={panelId}
        role="region"
        aria-labelledby={questionId}
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        transition={faqAccordionTransition(reduced)}
        className="overflow-hidden"
      >
        <p
          className={`text-pretty ${
            refined
              ? "pb-5 text-sm leading-[1.7] text-foreground/[0.68] sm:pb-6 sm:text-[0.9375rem]"
              : "pb-6 text-sm leading-relaxed text-muted"
          }`}
        >
          {faq.answer}
        </p>
      </motion.div>
    </div>
  );
}

export type FAQSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  faqs: readonly FaqEntry[];
  includeJsonLd?: boolean;
  /** Alinha header à esquerda no container largo (legado) */
  alignStart?: boolean;
  /** Layout centralizado com bloco mais largo (landing de automação) */
  layout?: "landing";
};

export function FAQSection({
  id = "faq",
  eyebrow = "Dúvidas frequentes",
  title,
  description,
  faqs,
  includeJsonLd = false,
  alignStart = false,
  layout,
}: FAQSectionProps) {
  const m = useMotionPrefs();
  const isLanding = layout === "landing";
  const refined = isLanding;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const header = isLanding ? (
    <header className="mb-10 text-center md:mb-12">
      <p className="text-accent text-sm type-eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-pretty text-foreground sm:text-4xl mb-4">
        {title}
      </h2>
      {description && (
        <p className="mx-auto max-w-2xl text-sm leading-[1.65] text-pretty text-foreground/[0.72] sm:text-[0.9375rem]">
          {description}
        </p>
      )}
    </header>
  ) : alignStart ? (
    <LandingSectionHeader
      eyebrow={eyebrow}
      title={title}
      description={description}
      className="max-w-none"
      titleClassName="text-2xl sm:text-[1.65rem] md:text-[1.75rem] lg:text-[1.875rem] lg:whitespace-nowrap"
    />
  ) : (
    <header className="mb-10 text-center md:mb-12">
      <p className="text-accent text-sm type-eyebrow mb-4">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-[1.2] tracking-tight mb-4 text-pretty">
        {title}
      </h2>
      {description && (
        <div className="text-sm sm:text-[0.9375rem] leading-[1.65] text-foreground/[0.72] text-pretty [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-accent-soft [&_a]:transition-colors">
          {description}
        </div>
      )}
    </header>
  );

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-surface-soft py-20 md:py-28"
    >
      {includeJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <div
        className={
          isLanding || alignStart
            ? landingSectionContainerClass
            : "relative z-10 mx-auto w-full max-w-3xl px-6"
        }
      >
        <motion.div
          className={isLanding ? faqContentWidthClass : alignStart ? "max-w-3xl" : undefined}
          {...m.section}
          viewport={m.viewport}
        >
          {header}

          <div className={isLanding ? "border-t border-white/[0.08]" : undefined}>
            {faqs.map((faq, i) => (
              <FAQItem
                key={faq.question}
                faq={faq}
                index={i}
                defaultOpen={i === 0}
                refined={refined}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
