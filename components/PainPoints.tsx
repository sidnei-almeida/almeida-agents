"use client";

import { motion } from "framer-motion";
import { FileText, Layers, Copy, BellOff, AlertCircle, MessageCircle } from "lucide-react";

const painPoints = [
  {
    icon: FileText,
    text: "Relatórios feitos manualmente",
    detail: "toda semana, do zero, por alguém da equipe",
  },
  {
    icon: Layers,
    text: "Planilhas espalhadas",
    detail: "sem uma fonte única de verdade na empresa",
  },
  {
    icon: Copy,
    text: "Copiar e colar entre sistemas",
    detail: "informações que deveriam estar integradas",
  },
  {
    icon: BellOff,
    text: "Follow-ups esquecidos",
    detail: "clientes sem retorno por falta de acompanhamento",
  },
  {
    icon: AlertCircle,
    text: "Dados difíceis de confiar",
    detail: "sempre desatualizados ou inconsistentes",
  },
  {
    icon: MessageCircle,
    text: "Perguntas repetitivas",
    detail: "da equipe ou de clientes, todo dia, sem fim",
  },
];

export function PainPoints() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 bg-surface-soft">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Você ainda perde tempo com isso?
          </h2>
          <p className="text-muted max-w-lg mx-auto leading-relaxed">
            Se você se reconhece em qualquer um desses pontos, existe solução —
            e ela não exige equipe de TI nem meses de projeto.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {painPoints.map((point, i) => (
            <motion.div
              key={point.text}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-start gap-4 bg-background border border-white/[0.07] rounded-xl p-5 group hover:border-white/[0.14] transition-colors duration-200"
            >
              <div className="w-9 h-9 rounded-lg bg-accent/[0.08] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-accent/[0.14] transition-colors">
                <point.icon size={17} className="text-accent/70" />
              </div>
              <div>
                <p className="text-foreground text-sm font-medium leading-snug">
                  {point.text}
                </p>
                <p className="text-muted/70 text-xs mt-1 leading-relaxed">
                  {point.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-10 text-muted text-sm"
        >
          Isso é exatamente o que a gente resolve.{" "}
          <a
            href="#contato"
            className="text-accent hover:text-accent-soft underline underline-offset-4 transition-colors"
          >
            Fale com a gente →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
