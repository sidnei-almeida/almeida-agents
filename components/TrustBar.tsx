"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const badges = [
  "Diagnóstico gratuito",
  "Sem compromisso",
  "Comece pequeno",
  "Escopo claro",
  "IA com controle humano",
] as const;

const caption =
  "Primeiro entendemos a rotina. Depois indicamos o caminho mais simples.";

export function TrustBar() {
  return (
    <section
      className="relative z-20 bg-gradient-to-b from-surface/[0.25] via-background to-background"
      aria-labelledby="trust-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 pt-14 pb-6 md:pt-18 md:pb-8 lg:pt-20 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] gap-12 lg:gap-14 xl:gap-16 items-start lg:items-center">
          {/* Coluna esquerda */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.5 }}
            className="text-left lg:pr-2"
          >
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.22em] mb-4">
              Confiança
            </p>
            <h2
              id="trust-heading"
              className="text-2xl sm:text-[1.65rem] md:text-3xl font-bold text-foreground leading-[1.2] tracking-tight mb-4 max-w-xl"
            >
              Construído por quem entende de automação, dados e processos
              reais.
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed mb-8 md:mb-9 max-w-lg">
              Projetos pensados para começar com clareza, validar rápido e
              evoluir com segurança.
            </p>

            <ul className="flex flex-wrap gap-x-5 gap-y-2.5 sm:gap-x-6 sm:gap-y-3">
              {badges.map((label) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 text-foreground/85 text-[13px] sm:text-sm font-medium tracking-wide"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-accent"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span className="whitespace-nowrap">{label}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Coluna direita — imagem editorial, sem card aninhado */}
          <motion.figure
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="w-full max-w-lg mx-auto lg:max-w-none lg:mx-0"
          >
            <div
              className="
                relative aspect-[5/6] w-full max-h-[min(380px,52vw)] sm:max-h-[400px] lg:max-h-[min(420px,38vw)]
                rounded-2xl overflow-hidden
                border border-white/[0.08]
                shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)]
              "
            >
              <Image
                src="/photo-consulting.png"
                alt="Profissional em ambiente de escritório, análise consultiva"
                fill
                sizes="(max-width: 1024px) 92vw, 38vw"
                className="object-cover object-center"
                loading="lazy"
              />
              <div
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-background/45 via-transparent to-background/15"
                aria-hidden
              />
            </div>
            <figcaption className="mt-3.5 text-center sm:text-left text-[11px] sm:text-xs text-muted/60 leading-relaxed tracking-wide max-w-md mx-auto sm:mx-0">
              {caption}
            </figcaption>
          </motion.figure>
        </div>
      </div>

      {/* Divisor + respiro antes de “O problema” */}
      <div className="max-w-6xl mx-auto px-6 pb-14 md:pb-18 lg:pb-20">
        <div
          className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
          aria-hidden
        />
      </div>
    </section>
  );
}
