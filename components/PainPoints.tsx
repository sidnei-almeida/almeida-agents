"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLandingContent } from "@/components/landing/LandingContentProvider";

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
  const bridgeClassName = bridgeHighlight
    ? "text-sm leading-relaxed mb-5 max-md:mb-4 max-w-sm border-l border-accent/35 pl-4 text-foreground/[0.72]"
    : "text-muted/60 text-sm leading-relaxed mb-5 max-md:mb-4 max-w-xs";

  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-surface-soft pt-20 pb-20 md:pt-28 md:pb-28">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-xs type-eyebrow mb-5">
              {content?.eyebrow ?? "O problema"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight mb-5">
              {content?.title ??
                "Tarefas manuais que travam a operação da sua empresa"}
            </h2>
            <p className="text-muted leading-relaxed max-w-sm mb-8">
              {content?.subtitle ??
                "Relatórios manuais, planilhas desatualizadas e processos repetitivos consomem horas da equipe e dificultam decisões com dados confiáveis."}
            </p>

            <div className="hidden md:block">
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
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-5 md:gap-6 py-5 md:py-6 border-t border-white/[0.07]"
              >
                <span className="text-[0.7rem] font-bold tabular-nums text-accent/50 tracking-[0.16em] shrink-0 pt-0.5">
                  {pain.n}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-foreground text-sm font-semibold leading-snug mb-1.5">
                    {pain.title}
                  </p>
                  <p className="text-foreground/[0.58] text-sm leading-[1.65]">
                    {pain.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            {showExtraFooter && (
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-5 border-t border-white/[0.07] text-muted/50 text-xs leading-relaxed"
              >
                Também são comuns: retrabalho constante, falta de visibilidade
                e dependência de uma única pessoa para tocar a rotina.
              </motion.p>
            )}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="md:hidden mt-10 pt-8 border-t border-white/[0.07]"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
