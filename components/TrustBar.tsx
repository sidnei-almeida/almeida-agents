"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

const defaultBadges = [
  "Diagnóstico inicial gratuito",
  "Sem compromisso",
  "Comece pequeno",
  "Escopo claro",
  "IA com controle humano",
] as const;

const defaultCaption =
  "Primeiro entendemos a rotina. Depois indicamos o caminho mais simples.";

const defaultImage = "/photo-team.png";
const defaultImageAlt =
  "Ambiente de trabalho com computadores, dados e automação para pequenas empresas";

export function TrustBar() {
  const content = useLandingContent()?.trustBar;
  const badges = content?.badges ?? defaultBadges;
  const caption = content?.caption ?? defaultCaption;
  const imageSrc = content?.image ?? defaultImage;
  const imageAlt = content?.imageAlt ?? defaultImageAlt;
  const imageAspect = content?.imageAspect ?? "aspect-[5/6]";

  return (
    <section
      className="relative z-20 overflow-x-clip bg-gradient-to-b from-surface/[0.25] via-background to-background"
      aria-labelledby="trust-heading"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-10 md:pt-20 md:pb-12 lg:pt-[5.25rem] lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,1fr)] gap-12 lg:gap-14 xl:gap-16 items-start">
          {/* Coluna esquerda */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-48px" }}
            transition={{ duration: 0.5 }}
            className="text-left min-w-0 lg:pr-3"
          >
            <p className="text-accent text-xs type-eyebrow mb-5">
              {content?.eyebrow ?? "Confiança"}
            </p>
            <h2
              id="trust-heading"
              className="text-[1.375rem] sm:text-[1.6rem] md:text-[1.875rem] font-bold text-foreground leading-[1.22] tracking-tight mb-5 max-w-[30rem]"
            >
              {content?.title ??
                "Construído por quem entende de automação, dados e processos reais."}
            </h2>
            <p className="text-sm sm:text-[0.9375rem] leading-[1.65] mb-8 md:mb-9 max-w-[28rem] text-pretty text-foreground/[0.72]">
              {content?.description ??
                "Projetos pensados para começar com clareza, validar rápido e evoluir com segurança."}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 max-w-xl">
              {badges.map((label) => (
                <li
                  key={label}
                  className="flex items-start gap-2.5 min-w-0 text-[13px] sm:text-sm text-foreground/78 font-medium leading-snug tracking-wide"
                >
                  <Check
                    className="h-4 w-4 shrink-0 text-accent mt-0.5"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  <span className="min-w-0">{label}</span>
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
            className="w-full max-w-lg mx-auto lg:max-w-none lg:mx-0 shrink-0"
          >
            <div
              className={`
                relative ${imageAspect} w-full max-h-[min(380px,52vw)] sm:max-h-[400px] lg:max-h-[min(420px,38vw)]
                rounded-2xl overflow-hidden
                border border-white/[0.08]
                shadow-[0_20px_50px_-12px_rgba(0,0,0,0.45)]
              `}
            >
              <Image
                src={imageSrc}
                alt={imageAlt}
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
            <figcaption className="mt-3.5 w-full text-center sm:text-left text-xs text-muted/72 leading-relaxed tracking-wide text-pretty">
              {caption}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
