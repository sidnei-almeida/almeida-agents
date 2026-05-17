/** Chave única para pré-preencher o formulário manual (fallback após erro na IA). */
export const PREDIAG_STORAGE_KEY = "annt:preDiagnostico";

/** Evento: preencher formulário manual (não abre automaticamente na conclusão da IA). */
export const PREDIAG_PREFILL_EVENT = "annt:prefill-contact";

/** Abrir painel de pré-diagnóstico com IA. */
export const PREDIAG_OPEN_EVENT = "annt:open-pre-diagnostico";

/** Abrir painel da Ana no modo solicitação de privacidade. */
export const PREDIAG_OPEN_PRIVACY_EVENT = "annt:open-privacy-request";

/** Abrir formulário manual na seção de contato (com pré-preenchimento opcional). */
export const PREDIAG_OPEN_MANUAL_FORM_EVENT = "annt:open-manual-form";

export type PreDiagnosticoPrefill = {
  process: string;
  tools: string;
  name?: string;
  company?: string;
  email?: string;
};
