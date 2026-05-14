"use client";

import { motion } from "framer-motion";
import { ShieldCheck, GitBranch, Users, Wrench, FileText, Layers } from "lucide-react";

const chips = [
  { icon: ShieldCheck, label: "Escopo definido" },
  { icon: GitBranch, label: "Validação em etapas" },
  { icon: Users, label: "Controle humano" },
  { icon: Wrench, label: "Integração com ferramentas existentes" },
  { icon: FileText, label: "Documentação do processo" },
  { icon: Layers, label: "Soluções sob medida" },
];

export function TrustDelivery() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
            Segurança e controle
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-5 leading-tight max-w-xl">
            Automação com controle, não com caixa-preta
          </h2>
          <p className="text-muted leading-relaxed max-w-xl">
            As soluções são pensadas para apoiar sua equipe, não para criar dependência
            de uma tecnologia que ninguém entende. Priorizamos escopo claro, validação,
            rastreabilidade e controle humano em cada etapa.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap gap-3"
        >
          {chips.map((chip, i) => (
            <motion.div
              key={chip.label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/[0.09] bg-surface text-sm text-foreground/90 shadow-[0_1px_10px_rgba(0,0,0,0.14)]"
            >
              <chip.icon size={15} className="text-accent shrink-0" />
              {chip.label}
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-muted text-sm leading-relaxed max-w-lg"
        >
          Quando há IA envolvida em decisões críticas, a automação alerta em vez de
          decidir sozinha. Você mantém o controle do processo.
        </motion.p>
      </div>
    </section>
  );
}
