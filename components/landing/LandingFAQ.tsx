"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { LandingSection, LandingSectionHeader } from "./LandingSection";

export type FaqItem = {
  question: string;
  answer: string;
};

function FAQItem({
  faq,
  index,
  defaultOpen = false,
}: {
  faq: FaqItem;
  index: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/[0.08]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left gap-4 group"
        aria-expanded={open}
      >
        <span className="text-foreground font-medium text-sm sm:text-base group-hover:text-accent transition-colors duration-200">
          {faq.question}
        </span>
        <span className="shrink-0 w-8 h-8 rounded-full border border-white/[0.15] flex items-center justify-center text-muted">
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-muted text-sm leading-relaxed">{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type LandingFAQProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  faqs: readonly FaqItem[];
  includeJsonLd?: boolean;
};

export function LandingFAQ({
  id = "faq",
  eyebrow = "Dúvidas frequentes",
  title,
  description,
  faqs,
  includeJsonLd = true,
}: LandingFAQProps) {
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

  return (
    <LandingSection id={id} variant="soft" narrow>
      {includeJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <LandingSectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="mx-auto text-center max-w-2xl"
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        {faqs.map((faq, i) => (
          <FAQItem key={faq.question} faq={faq} index={i} defaultOpen={i === 0} />
        ))}
      </motion.div>
    </LandingSection>
  );
}
