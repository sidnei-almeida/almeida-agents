"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section id="contato" className="py-16 sm:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-accent text-sm font-medium uppercase tracking-widest mb-4">
              Contato
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Vamos conversar sobre o seu negócio
            </h2>
            <p className="text-muted leading-relaxed mb-10">
              Preencha o formulário e entramos em contato em até 24 horas para
              agendar uma conversa rápida e entender como podemos ajudar.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-muted text-sm">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail size={16} className="text-accent" />
                </div>
                <span>contato@almeidaagents.com.br</span>
              </div>
              <div className="flex items-center gap-3 text-muted text-sm">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <MessageSquare size={16} className="text-accent" />
                </div>
                <span>Respondemos em até 24 horas</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-surface border border-white/[0.08] rounded-2xl p-5 sm:p-8"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
