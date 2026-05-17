"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Mail, MessageCircle } from "lucide-react";
import { DiagnosisContactCard } from "@/components/DiagnosisContactCard";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/constants";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import { useMotionPrefs } from "@/lib/motion";

const defaultTrustPoints = [
  "Diagnóstico inicial sem compromisso",
  "Você não precisa saber qual tecnologia usar",
  "Avaliamos se a automação faz sentido antes de qualquer proposta",
  "Projetos podem começar pequenos, por um processo específico",
];

export function FinalCTA() {
  const m = useMotionPrefs();
  const content = useLandingContent()?.finalCta;
  const trustPoints = content?.trustPoints ?? defaultTrustPoints;

  return (
    <section
      id="contato"
      className="relative grow overflow-hidden flex items-center"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(201,162,76,0.04)_0%,transparent_65%)]"
        aria-hidden
      />
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24">
        <motion.div
          {...m.section}
          viewport={m.viewport}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <p className="text-accent text-sm type-eyebrow mb-3">
            {content?.eyebrow ?? "Vamos começar"}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
            {content?.title ? (
              <>
                {content.title}{" "}
                {content.titleMuted && (
                  <span className="text-muted font-normal">{content.titleMuted}</span>
                )}
              </>
            ) : (
              <>
                Descreva uma tarefa manual.{" "}
                <span className="text-muted font-normal">
                  Nós avaliamos se vale automatizar.
                </span>
              </>
            )}
          </h2>
          <p className="text-muted leading-relaxed max-w-xl mx-auto">
            {content?.description ??
              "Pode ser um relatório, uma planilha, uma rotina de follow-up, uma busca recorrente em documentos ou outra rotina que costuma consumir tempo toda semana."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Coluna esquerda — trust */}
          <motion.div
            {...m.sectionChild(0.08)}
            viewport={m.viewport}
            className="lg:pt-2"
          >
            <Link
              href="/"
              className="inline-block mb-8 w-[min(100%,13.5rem)] sm:w-56 md:w-60 lg:w-[15rem]"
            >
              <Image
                src="/logo_horizontal.png"
                alt="Almeida & Nunes Tech"
                width={2172}
                height={226}
                sizes="(max-width: 640px) 220px, 280px"
                className="h-auto w-full object-contain object-left"
              />
            </Link>
            <p className="mb-10 inline-flex rounded-lg border border-white/[0.06] bg-surface-soft/40 px-3.5 py-2 text-sm font-medium text-foreground/85">
              {content?.sideDescription ?? "Diagnóstico inicial sem compromisso."}
            </p>

            <ul className="space-y-5 mb-10">
              {trustPoints.map((point, i) => (
                <motion.li
                  key={point}
                  {...m.slideX(i, -12)}
                  viewport={m.viewport}
                  className="flex items-start gap-3"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                    <Check size={11} className="text-accent" strokeWidth={2.5} />
                  </span>
                  <span className="text-foreground text-sm leading-relaxed">
                    {point}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-3">
              {CONTACT_EMAIL && (
                <div className="flex items-center gap-3 text-muted text-sm">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-accent" />
                  </div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-foreground transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              )}

              {WHATSAPP_URL && (
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                    <MessageCircle size={15} className="text-accent" />
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-foreground transition-colors"
                  >
                    Prefere WhatsApp?{" "}
                    <span className="text-accent underline underline-offset-4">
                      Fale direto conosco.
                    </span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>

          {/* Coluna direita — pré-diagnóstico + formulário */}
          <motion.div {...m.sectionChild(0.12)} viewport={m.viewport}>
            <DiagnosisContactCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
