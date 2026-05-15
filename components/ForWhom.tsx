"use client";

import { motion } from "framer-motion";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

const defaultChips = [
  "Processos em planilhas",
  "Equipe sobrecarregada",
  "Dados espalhados",
  "Gestão sem visibilidade",
];

export function ForWhom() {
  const content = useLandingContent()?.forWhom;
  const chips = content?.chips ?? defaultChips;

  return (
    <section className="relative overflow-hidden py-20 md:py-28 border-y border-white/[0.06]">
      {/* Gradiente ambiental sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_60%_50%,rgba(201,162,76,0.032)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">

          {/* Coluna esquerda — identificação */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <p className="text-accent text-xs type-eyebrow mb-5">
              {content?.eyebrow ?? "Para quem é"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight mb-5 max-w-md">
              {content?.title ?? (
                <>
                  Para empresas que ainda dependem{" "}
                  <span className="text-muted font-normal">demais do manual</span>
                </>
              )}
            </h2>
            <p className="text-sm sm:text-[0.9375rem] leading-[1.65] max-w-sm text-pretty text-foreground/[0.72]">
              {content?.description ??
                "Se a operação depende de planilhas, mensagens, conferências e controles espalhados, provavelmente existe algo que pode ser simplificado."}
            </p>
          </motion.div>

          {/* Coluna direita — statement + chips */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6 min-w-0 lg:pt-1"
          >
            <div className="flex gap-5 items-start">
              <div
                className="w-px self-stretch min-h-[3.5rem] bg-gradient-to-b from-accent/60 via-accent/30 to-transparent shrink-0 mt-0.5"
                aria-hidden
              />
              <blockquote className="min-w-0">
                <p className="text-lg sm:text-xl font-semibold text-foreground leading-snug tracking-tight text-pretty">
                  {content?.blockquote?.line1 ??
                    "Não é sobre substituir sua equipe."}
                </p>
                <p className="mt-2 text-sm sm:text-[0.9375rem] font-normal text-muted/85 leading-relaxed text-pretty max-w-md">
                  {content?.blockquote?.line2 ??
                    "É sobre tirar peso das tarefas que travam a rotina."}
                </p>
              </blockquote>
            </div>

            {/* Chips */}
            <div className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-lg border border-white/[0.09] bg-surface/60 text-foreground/65 text-xs font-medium tracking-wide"
                >
                  {chip}
                </span>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-muted/55 max-w-sm text-pretty">
              {content?.closing ??
                "Se alguma dessas situações parece familiar, as soluções abaixo mostram por onde começar."}
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
