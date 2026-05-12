"use client";

import { motion } from "framer-motion";
import {
  Clock,
  TrendingUp,
  Database,
  FileText,
  Link2,
  Lightbulb,
} from "lucide-react";

const outcomes = [
  {
    icon: Clock,
    text: "Economize horas de trabalho toda semana",
  },
  {
    icon: TrendingUp,
    text: "Reduza erros operacionais e retrabalho",
  },
  {
    icon: Database,
    text: "Organize e centralize os dados do seu negócio",
  },
  {
    icon: FileText,
    text: "Automatize relatórios e processos internos",
  },
  {
    icon: Link2,
    text: "Conecte todos os seus sistemas e ferramentas",
  },
  {
    icon: Lightbulb,
    text: "Tome decisões com informação clara e em tempo real",
  },
];

export function Results() {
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
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Resultados
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            O que você vai ganhar
          </h2>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Focamos em resultados práticos. Sem promessas vagas de
            &quot;transformação digital&quot; — apenas soluções que funcionam no
            dia a dia da sua operação.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {outcomes.map((outcome, i) => (
            <motion.div
              key={outcome.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="h-full flex items-start gap-4 bg-surface border border-white/[0.08] rounded-xl p-6"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <outcome.icon size={20} className="text-accent" />
              </div>
              <p className="text-muted text-sm leading-relaxed">{outcome.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
