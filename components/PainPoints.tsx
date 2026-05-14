"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const mainPains = [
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
  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] bg-surface-soft pt-20 pb-20 md:pt-28 md:pb-28">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1fr] lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-16 items-start">

          {/* Coluna esquerda — contexto */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-xs font-semibold uppercase tracking-[0.18em] mb-5">
              O problema
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.2] tracking-tight mb-5">
              Sua equipe ainda perde tempo{" "}
              <span className="text-muted font-normal">
                com tarefas que poderiam ser automáticas?
              </span>
            </h2>
            <p className="text-muted leading-relaxed max-w-sm mb-8">
              Quando dados, planilhas e relatórios dependem de trabalho manual,
              a empresa perde tempo, controle e previsibilidade.
            </p>

            {/* Bridge + CTA — visíveis só em desktop abaixo do texto */}
            <div className="hidden md:block">
              <p className="text-muted/60 text-sm leading-relaxed mb-5 max-w-xs">
                Se isso se repete toda semana, provavelmente dá para simplificar.
              </p>
              <a
                href="#solucoes"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-soft text-sm font-medium transition-colors group"
              >
                Ver soluções possíveis
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </a>
            </div>
          </motion.div>

          {/* Coluna direita — lista editorial */}
          <div className="flex flex-col">
            {mainPains.map((pain, i) => (
              <motion.div
                key={pain.n}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex gap-5 py-5 border-t border-white/[0.07]"
              >
                <span className="text-[0.65rem] font-bold tabular-nums text-accent/35 tracking-widest shrink-0 pt-[3px]">
                  {pain.n}
                </span>
                <div>
                  <p className="text-foreground text-sm font-semibold leading-snug mb-1">
                    {pain.title}
                  </p>
                  <p className="text-muted/70 text-sm leading-relaxed">
                    {pain.desc}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Linha de resumo dos outros problemas */}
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
          </div>

        </div>

        {/* Bridge + CTA — visíveis só em mobile abaixo do grid */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="md:hidden mt-10 pt-8 border-t border-white/[0.07]"
        >
          <p className="text-muted/60 text-sm leading-relaxed mb-4">
            Se isso se repete toda semana, provavelmente dá para simplificar.
          </p>
          <a
            href="#solucoes"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-soft text-sm font-medium transition-colors group"
          >
            Ver soluções possíveis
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
