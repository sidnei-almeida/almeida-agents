/** Chave única para pré-preencher o formulário de contato após o pré-diagnóstico. */
export const PREDIAG_STORAGE_KEY = "annt:preDiagnostico";

/** Evento disparado quando há texto para colar no formulário (form já montado). */
export const PREDIAG_PREFILL_EVENT = "annt:prefill-contact";

export type PreDiagnosticoPrefill = {
  process: string;
  tools: string;
};
