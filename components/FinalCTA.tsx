"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/constants";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

const defaultTrustPoints = [
  "Diagnóstico inicial sem compromisso",
  "Você não precisa saber qual tecnologia usar",
  "Avaliamos se a automação faz sentido antes de qualquer proposta",
  "Projetos podem começar pequenos, por um processo específico",
];

export function FinalCTA() {
  const content = useLandingContent()?.finalCta;
  const trustPoints = content?.trustPoints ?? defaultTrustPoints;

  return (
    <section id="contato" className="relative grow overflow-hidden flex items-center">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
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
            <p className="text-muted leading-relaxed mb-10">
              {content?.sideDescription ??
                "Envie um processo que toma tempo na sua empresa. Nós avaliamos o que é viável e qual seria o melhor caminho para começar pequeno."}
            </p>

            <ul className="space-y-5 mb-10">
              {trustPoints.map((point, i) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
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

          {/* Coluna direita — form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-surface border border-white/[0.10] rounded-2xl p-5 sm:p-8 shadow-[0_2px_28px_rgba(0,0,0,0.32)]"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
