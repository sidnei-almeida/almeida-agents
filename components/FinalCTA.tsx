"use client";

import { motion } from "framer-motion";
import { Check, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_EMAIL, WHATSAPP_URL } from "@/lib/constants";

const trustPoints = [
  "Conversa rápida de 30 minutos",
  "Sem compromisso",
  "Resposta em até 24h",
  "Primeiro passo claro para automatizar seu processo",
];

export function FinalCTA() {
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
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-3">
            Vamos começar
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
            Vamos encontrar uma automação viável para sua empresa?
          </h2>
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
            <p className="text-muted leading-relaxed mb-10">
              Conte qual tarefa manual mais toma tempo hoje. Nós avaliamos se
              ela pode ser automatizada e indicamos o melhor caminho para
              começar pequeno.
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
                    Preferir WhatsApp?{" "}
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
            className="[background:rgba(16,20,28,0.88)] border border-[rgba(218,176,74,0.14)] rounded-2xl p-5 sm:p-8 shadow-[0_4px_40px_rgba(0,0,0,0.45)]"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
