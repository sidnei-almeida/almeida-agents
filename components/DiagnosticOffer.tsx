"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Compass } from "lucide-react";

const points = [
  "Sem compromisso",
  "Foco em um problema real da sua operação",
  "Próximo passo claro para começar pequeno",
];

export function DiagnosticOffer() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-stretch">

          {/* Card da oferta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-surface border border-white/[0.09] rounded-2xl px-6 py-8 sm:p-10 overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.22)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(201,162,76,0.05)_0%,transparent_60%)] pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Compass size={18} className="text-accent" />
                </div>
                <p className="text-accent text-xs type-eyebrow">
                  Oferta inicial
                </p>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3 leading-snug">
                Diagnóstico inicial gratuito do processo
              </h3>
              <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
                Em uma conversa rápida, mapeamos um processo manual da sua
                empresa e indicamos se há potencial para automação, dashboard
                ou agente de IA — o próximo passo e valores entram na proposta.
              </p>

              <ul className="flex flex-col gap-3">
                {points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-foreground/90"
                  >
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                      <Check size={10} className="text-accent" strokeWidth={2.5} />
                    </span>
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Foto editorial */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative aspect-square md:aspect-auto md:h-full w-full max-w-sm mx-auto md:max-w-none overflow-hidden rounded-2xl border border-white/[0.12] shadow-[0_6px_40px_rgba(0,0,0,0.40)]"
          >
            <Image
              src="/photo-team.png"
              alt="Equipe trabalhando em automação e análise de dados em escritório"
              fill
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover brightness-110 contrast-[1.04] saturate-[1.08]"
              loading="lazy"
            />
            {/* Overlay sutil — só na base, sem escurecer a imagem toda */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/15 via-transparent to-transparent pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
