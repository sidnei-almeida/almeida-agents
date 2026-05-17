export type DiagnosisNeedType =
  | "automacao"
  | "integracao"
  | "agente_ia"
  | "dashboard"
  | "indefinido";

export type PreDiagnosticoLead = {
  nome: string;
  empresa?: string;
  contato: string;
  necessidade_principal: string;
  ferramentas?: string;
  tipo_necessidade: DiagnosisNeedType;
};

export type ChatDiagnosis = {
  potencial: "baixo" | "medio" | "alto";
  tipo_solucao: string;
  por_que_faz_sentido: string;
  pontos_validar: string[];
  proximo_passo: string;
  ferramentas_resumo?: string;
  lead: PreDiagnosticoLead;
};

export type PrivacyRequestCategory =
  | "duvida_privacidade"
  | "acesso_dados"
  | "correcao_dados"
  | "exclusao_dados"
  | "reclamacao"
  | "outro";

export type PrivacyRequestLead = {
  nome: string;
  contato: string;
  categoria: PrivacyRequestCategory;
  descricao: string;
};

export type ChatPrivacyRequest = {
  lead: PrivacyRequestLead;
};

export type ChatIntent = "pre_diagnosis" | "privacy_request";
