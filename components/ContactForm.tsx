"use client";

import { useActionState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { submitContact, type ContactFormState } from "@/app/actions/contact";

const initialState: ContactFormState = { status: "idle" };

const inputClass =
  "w-full bg-[rgba(7,10,15,0.55)] border border-[rgba(255,255,255,0.08)] rounded-xl px-4 py-3.5 text-foreground placeholder:text-muted/40 focus:outline-none focus:border-[rgba(218,176,74,0.35)] transition-colors text-base sm:text-sm";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState
  );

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
          <label htmlFor="name" className="block text-xs text-muted mb-2">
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
          <label htmlFor="email" className="block text-xs text-muted mb-2">
            Email <span className="text-accent">*</span>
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
      </div>

      <div>
        <label htmlFor="company" className="block text-xs text-muted mb-2">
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

      <div>
        <label htmlFor="process" className="block text-xs text-muted mb-2">
          Qual tarefa manual mais toma tempo hoje?{" "}
          <span className="text-accent">*</span>
        </label>
        <textarea
          id="process"
          name="process"
          required
          rows={4}
          placeholder="Ex.: Preenchimento manual de relatórios, triagem de emails, integração entre sistemas..."
          className={`${inputClass} resize-none`}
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
        className="group w-full flex items-center justify-center gap-2 bg-accent text-surface font-semibold px-6 py-4 rounded-full hover:bg-accent-soft transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {pending ? (
          "Enviando..."
        ) : (
          <>
            Enviar — respondemos em até 24h
            <Send
              size={16}
              className="group-hover:translate-x-0.5 transition-transform duration-200"
            />
          </>
        )}
      </button>
    </form>
  );
}
