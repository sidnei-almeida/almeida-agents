"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import { useMotionPrefs } from "@/lib/motion";

const defaultPains = [
  {
    n: "01",
    title: "Relatórios feitos à mão",
    desc: "Toda semana alguém coleta dados de lugares diferentes e monta o mesmo relatório novamente.",
  },
  {
    n: "02",
    title: "Dados espalhados",
    desc: "Informações divididas entre planilhas, WhatsApp, e-mail e sistemas que não se falam.",
  },
  {
    n: "03",
    title: "Follow-ups esquecidos",
    desc: "Clientes, leads e tarefas ficam sem retorno porque tudo depende de controle manual.",
  },
];

export function PainPoints() {
  const m = useMotionPrefs();
  const content = useLandingContent()?.painPoints;
  const mainPains = content?.pains ?? defaultPains;
  const bridge =
    content?.bridge ??
    "Se isso se repete toda semana, provavelmente dá para simplificar.";
  const cta = content?.cta ?? {
    label: "Ver soluções possíveis",
    href: "#solucoes",
  };
  const showExtraFooter = !content?.pains;
  const bridgeHighlight = content?.bridgeHighlight ?? false;
  const refined = content?.refinedLayout ?? false;
  const bridgeClassName = bridgeHighlight
    ? refined
      ? "text-sm leading-relaxed mb-5 max-md:mb-4 max-w-md border-l-2 border-accent/45 pl-4 py-0.5 text-foreground/[0.78]"
      : "text-sm leading-relaxed mb-5 max-md:mb-4 max-w-sm border-l border-accent/35 pl-4 text-foreground/[0.72]"
    : "text-muted/60 text-sm leading-relaxed mb-5 max-md:mb-4 max-w-xs";

  const gridClassName = refined
    ? "grid md:grid-cols-[1fr_1fr] lg:grid-cols-[1.18fr_0.82fr] gap-10 lg:gap-14 items-start"
    : "grid md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start";

  const titleClassName = refined
    ? "text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight mb-5 text-balance max-w-[34rem]"
    : "text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight mb-5";

  const subtitleClassName = refined
    ? "text-foreground/[0.74] leading-relaxed max-w-md"
    : "text-muted leading-relaxed max-w-sm";

  const painDescClassName = refined
    ? "text-foreground/[0.64] text-sm leading-[1.65]"
    : "text-foreground/[0.58] text-sm leading-[1.65]";

  const painNumberClassName = refined
    ? "text-[0.7rem] font-bold tabular-nums text-accent/58 tracking-[0.16em] shrink-0 pt-0.5"
    : "text-[0.7rem] font-bold tabular-nums text-accent/50 tracking-[0.16em] shrink-0 pt-0.5";

  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-surface-soft pt-20 pb-20 md:pt-28 md:pb-28">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className={gridClassName}>
          <motion.div {...m.section} viewport={m.viewport}>
            <p className="text-accent text-xs type-eyebrow mb-5">
              {content?.eyebrow ?? "O problema"}
            </p>
            <h2 className={titleClassName}>
              {content?.title ??
                "Tarefas manuais que travam a operação da sua empresa"}
            </h2>
            <p className={subtitleClassName}>
              {content?.subtitle ??
                "Relatórios manuais, planilhas desatualizadas e processos repetitivos consomem horas da equipe e dificultam decisões com dados confiáveis."}
            </p>
            {content?.subtitleNote && (
              <p
                className={
                  refined
                    ? "mt-4 text-xs leading-relaxed text-foreground/[0.62] max-w-md"
                    : "mt-4 text-xs leading-relaxed text-muted/60 max-w-sm"
                }
              >
                {content.subtitleNote}
              </p>
            )}
          </motion.div>

          <div className="flex flex-col">
            {content?.painsIntro && (
              <p className="text-muted/55 text-xs leading-relaxed mb-4 max-w-sm">
                {content.painsIntro}
              </p>
            )}
            {mainPains.map((pain, i) => (
              <motion.div
                key={pain.n}
                {...m.card(i)}
                viewport={m.viewport}
                className="flex gap-5 md:gap-6 py-5 md:py-6 border-t border-white/[0.07]"
              >
                <span className={painNumberClassName}>{pain.n}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-foreground text-sm font-semibold leading-snug mb-1.5">
                    {pain.title}
                  </p>
                  <p className={painDescClassName}>{pain.desc}</p>
                </div>
              </motion.div>
            ))}

            {showExtraFooter && (
              <motion.p
                {...m.sectionChild(0.24)}
                viewport={m.viewport}
                className="pt-5 border-t border-white/[0.07] text-muted/50 text-xs leading-relaxed"
              >
                Também são comuns: retrabalho constante, falta de visibilidade
                e dependência de uma única pessoa para tocar a rotina.
              </motion.p>
            )}

            <div className="pt-6 mt-2 border-t border-white/[0.07]">
              <p className={bridgeClassName}>{bridge}</p>
              <a
                href={cta.href}
                className="inline-flex items-center gap-2 text-accent hover:text-accent-soft text-sm font-medium transition-colors group"
              >
                {cta.label}
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
