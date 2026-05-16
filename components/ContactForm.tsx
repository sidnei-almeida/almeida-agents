"use client";

import { useActionState, useEffect, useRef } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { submitContact, type ContactFormState } from "@/app/actions/contact";
import { useLandingContent } from "@/components/landing/LandingContentProvider";
import {
  PREDIAG_PREFILL_EVENT,
  PREDIAG_STORAGE_KEY,
  type PreDiagnosticoPrefill,
} from "@/lib/pre-diagnostico-storage";

const initialState: ContactFormState = { status: "idle" };

const labelClass = "block text-xs font-medium text-muted/80 mb-2 tracking-wide";

const inputClass =
  "w-full bg-surface-soft border border-white/[0.08] rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/45 focus:outline-none focus:border-accent/45 focus:bg-background/60 transition-all duration-200 text-base sm:text-sm";

export function ContactForm() {
  const submitLabel =
    useLandingContent()?.finalCta?.submitLabel ?? "Solicitar diagnóstico inicial";
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState
  );
  const processRef = useRef<HTMLTextAreaElement>(null);
  const toolsRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function apply(d: PreDiagnosticoPrefill) {
      if (processRef.current && d.process) {
        processRef.current.value = d.process;
        processRef.current.focus();
      }
      if (toolsRef.current && d.tools) {
        toolsRef.current.value = d.tools;
      }
      try {
        sessionStorage.removeItem(PREDIAG_STORAGE_KEY);
      } catch {
        /* ignore */
      }
    }

    function onPrefill(ev: Event) {
      const e = ev as CustomEvent<PreDiagnosticoPrefill>;
      if (e.detail?.process) apply(e.detail);
    }

    window.addEventListener(PREDIAG_PREFILL_EVENT, onPrefill);

    try {
      const raw = sessionStorage.getItem(PREDIAG_STORAGE_KEY);
      if (raw) {
        const d = JSON.parse(raw) as PreDiagnosticoPrefill;
        if (d?.process) apply(d);
        sessionStorage.removeItem(PREDIAG_STORAGE_KEY);
      }
    } catch {
      /* ignore */
    }

    return () =>
      window.removeEventListener(PREDIAG_PREFILL_EVENT, onPrefill);
  }, []);

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10 gap-4">
        <CheckCircle2 size={44} className="text-accent" />
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">
            Mensagem enviada!
          </h3>
          <p className="text-muted text-sm">{state.message}</p>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Nome <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Seu nome"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Empresa
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Nome da empresa"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail ou WhatsApp <span className="text-accent">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="seu@email.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="process" className={labelClass}>
          Qual processo ou tarefa manual você quer avaliar?{" "}
          <span className="text-accent">*</span>
        </label>
        <textarea
          id="process"
          name="process"
          ref={processRef}
          required
          rows={4}
          placeholder="Ex.: toda sexta preciso juntar dados de vendas de várias planilhas e mandar um resumo para o gestor."
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label htmlFor="tools" className={labelClass}>
          Ferramentas que você usa hoje{" "}
          <span className="text-muted/50">(opcional)</span>
        </label>
        <input
          id="tools"
          name="tools"
          ref={toolsRef}
          type="text"
          placeholder="Ex.: Excel, Google Sheets, WhatsApp, sistema interno..."
          className={inputClass}
        />
      </div>

      {state.status === "error" && (
        <div
          role="alert"
          className="flex items-center gap-2 text-red-400 text-sm"
        >
          <AlertCircle size={16} />
          {state.message}
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group w-full flex items-center justify-center gap-2 bg-accent text-surface font-bold px-6 py-3.5 rounded-[12px] hover:bg-accent-soft shadow-[0_2px_12px_rgba(201,162,76,0.18),inset_0_1px_0_rgba(255,255,255,0.10)] hover:shadow-[0_2px_18px_rgba(201,162,76,0.28)] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none"
      >
        {pending ? (
          "Enviando..."
        ) : (
          <>
            {submitLabel}
            <Send
              size={16}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </>
        )}
      </button>

      <p className="text-center text-xs text-muted/50">
        Diagnóstico inicial sem compromisso. Normalmente respondemos em até 24h úteis.
      </p>
    </form>
  );
}
