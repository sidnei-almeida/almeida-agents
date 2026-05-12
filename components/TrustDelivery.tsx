"use client";

import { motion } from "framer-motion";
import { ClipboardCheck, Layers, Eye } from "lucide-react";

const cards = [
  {
    icon: ClipboardCheck,
    title: "Escopo claro antes de começar",
    description:
      "Definimos juntos o que será entregue, em quanto tempo e por qual valor. Sem achismo, sem surpresa no meio do projeto.",
  },
  {
    icon: Layers,
    title: "Validação em etapas",
    description:
      "Você acompanha e aprova cada parte antes de avançar. Nada vai para produção sem você ver e validar.",
  },
  {
    icon: Eye,
    title: "IA com supervisão quando necessário",
    description:
      "Quando o processo exige julgamento humano, a automação alerta — e não decide sozinha. Você mantém o controle.",
  },
];

export function TrustDelivery() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Como entregamos
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Entrega clara, segura e acompanhada
          </h2>
          <p className="text-muted max-w-xl mx-auto leading-relaxed">
            Sabemos que adotar automação pode gerar dúvidas. Por isso trabalhamos
            de forma transparente, em etapas validadas com você.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full bg-surface border border-white/[0.08] rounded-2xl p-6 sm:p-7"
            >
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                <card.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-foreground font-semibold mb-3 leading-snug">
                {card.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
