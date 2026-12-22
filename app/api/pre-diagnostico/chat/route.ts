import { NextResponse } from "next/server";
import { PRE_DIAGNOSTICO_CHAT_SYSTEM } from "@/lib/pre-diagnostico-chat-prompt";
import type {
  ChatDiagnosis,
  ChatIntent,
  ChatPrivacyRequest,
  DiagnosisNeedType,
  PreDiagnosticoLead,
  PrivacyRequestCategory,
  PrivacyRequestLead,
} from "@/lib/pre-diagnostico-types";

const NEED_TYPES: DiagnosisNeedType[] = [
  "automacao",
  "integracao",
  "agente_ia",
  "dashboard",
  "indefinido",
];

const PRIVACY_CATEGORIES: PrivacyRequestCategory[] = [
  "duvida_privacidade",
  "acesso_dados",
  "correcao_dados",
  "exclusao_dados",
  "reclamacao",
  "outro",
];

function parseLead(raw: unknown): PreDiagnosticoLead | null {
  if (!raw || typeof raw !== "object") return null;
  const rec = raw as Record<string, unknown>;
  const tipo = rec.tipo_necessidade;
  if (typeof tipo !== "string" || !NEED_TYPES.includes(tipo as DiagnosisNeedType))
    return null;
  if (typeof rec.nome !== "string" || !rec.nome.trim()) return null;
  if (typeof rec.contato !== "string" || !rec.contato.trim()) return null;
  if (
    typeof rec.necessidade_principal !== "string" ||
    !rec.necessidade_principal.trim()
  )
    return null;
  return {
    nome: rec.nome.trim(),
    empresa:
      typeof rec.empresa === "string" ? rec.empresa.trim() : undefined,
    contato: rec.contato.trim(),
    necessidade_principal: rec.necessidade_principal.trim(),
    ferramentas:
      typeof rec.ferramentas === "string" ? rec.ferramentas.trim() : undefined,
    tipo_necessidade: tipo as DiagnosisNeedType,
  };
}

export const runtime = "nodejs";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// Groq retires models on short notice; the next one answers if the first fails.
const GROQ_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

async function requestChat(
  apiKey: string,
  messages: { role: string; content: string }[]
): Promise<string | null> {
  for (const model of GROQ_MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          temperature: 0.38,
          // Reasoning tokens count against this budget.
          max_completion_tokens: 2400,
          reasoning_effort: "low",
          response_format: { type: "json_object" },
          messages,
        }),
        signal: AbortSignal.timeout(20_000),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        console.error("Groq chat error:", model, res.status, errText.slice(0, 400));
        continue;
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data.choices?.[0]?.message?.content?.trim();
      if (content) return content;
      console.error("Groq chat empty response:", model);
    } catch (e) {
      console.error("Groq chat request failed:", model, e);
    }
  }
  return null;
}

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_MSG = 4000;
const MAX_TURNS = 28;

function clamp(s: string, max: number): string {
  const t = s.trim();
  return t.length <= max ? t : t.slice(0, max);
}

function validateMessages(body: unknown): ChatMessage[] | null {
  if (!body || typeof body !== "object") return null;
  const raw = (body as { messages?: unknown }).messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  if (raw.length > MAX_TURNS) return null;
  const out: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const role = (m as { role?: string }).role;
    const content = (m as { content?: string }).content;
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    out.push({ role, content: clamp(content, MAX_MSG) });
  }
  if (out[out.length - 1]?.role !== "user") return null;
  return out;
}

function extractJsonObject(raw: string): string | null {
  const t = raw.trim();
  const fence = /^```(?:json)?\s*([\s\S]*?)```$/m.exec(t);
  if (fence) return fence[1].trim();
  const i = t.indexOf("{");
  const j = t.lastIndexOf("}");
  if (i >= 0 && j > i) return t.slice(i, j + 1);
  return null;
}

function parsePrivacyLead(raw: unknown): PrivacyRequestLead | null {
  if (!raw || typeof raw !== "object") return null;
  const rec = raw as Record<string, unknown>;
  const categoria = rec.categoria;
  if (
    typeof categoria !== "string" ||
    !PRIVACY_CATEGORIES.includes(categoria as PrivacyRequestCategory)
  )
    return null;
  if (typeof rec.nome !== "string" || !rec.nome.trim()) return null;
  if (typeof rec.contato !== "string" || !rec.contato.trim()) return null;
  if (typeof rec.descricao !== "string" || !rec.descricao.trim()) return null;
  return {
    nome: rec.nome.trim(),
    contato: rec.contato.trim(),
    categoria: categoria as PrivacyRequestCategory,
    descricao: rec.descricao.trim(),
  };
}

function parsePrivacyRequest(raw: unknown): ChatPrivacyRequest | null {
  if (!raw || typeof raw !== "object") return null;
  const lead = parsePrivacyLead((raw as Record<string, unknown>).lead);
  if (!lead) return null;
  return { lead };
}

function parseDiagnosis(raw: unknown): ChatDiagnosis | null {
  if (!raw || typeof raw !== "object") return null;
  const rec = raw as Record<string, unknown>;
  const pot = rec.potencial;
  if (pot !== "baixo" && pot !== "medio" && pot !== "alto") return null;
  if (typeof rec.tipo_solucao !== "string" || !rec.tipo_solucao.trim())
    return null;
  if (typeof rec.por_que_faz_sentido !== "string") return null;
  if (!Array.isArray(rec.pontos_validar)) return null;
  const pts = rec.pontos_validar.filter((x) => typeof x === "string") as string[];
  if (pts.length < 2) return null;
  if (typeof rec.proximo_passo !== "string") return null;
  const ferr =
    typeof rec.ferramentas_resumo === "string"
      ? rec.ferramentas_resumo.trim()
      : "";
  const lead = parseLead(rec.lead);
  if (!lead) return null;
  return {
    potencial: pot,
    tipo_solucao: rec.tipo_solucao.trim(),
    por_que_faz_sentido: rec.por_que_faz_sentido.trim(),
    pontos_validar: pts.map((s) => s.trim()).filter(Boolean),
    proximo_passo: rec.proximo_passo.trim(),
    ferramentas_resumo: ferr,
    lead,
  };
}

export type ChatApiPayload = {
  reply: string;
  ready: boolean;
  intent: ChatIntent;
  diagnosis: ChatDiagnosis | null;
  privacyRequest: ChatPrivacyRequest | null;
};

function parseChatPayload(raw: string): ChatApiPayload | null {
  const jsonStr = extractJsonObject(raw);
  if (!jsonStr) return null;
  try {
    const o = JSON.parse(jsonStr) as Record<string, unknown>;
    if (typeof o.reply !== "string" || !o.reply.trim()) return null;
    if (typeof o.ready !== "boolean") return null;
    const reply = o.reply.trim();
    const ready = o.ready;
    const intentRaw = o.intent;
    const intent: ChatIntent =
      intentRaw === "privacy_request" ? "privacy_request" : "pre_diagnosis";

    if (!ready) {
      if (o.diagnosis != null || o.privacyRequest != null) return null;
      return {
        reply,
        ready: false,
        intent,
        diagnosis: null,
        privacyRequest: null,
      };
    }

    if (intent === "privacy_request") {
      const privacyRequest = parsePrivacyRequest(o.privacyRequest);
      if (!privacyRequest || o.diagnosis != null) return null;
      return {
        reply,
        ready: true,
        intent: "privacy_request",
        diagnosis: null,
        privacyRequest,
      };
    }

    const diagnosis = parseDiagnosis(o.diagnosis);
    if (!diagnosis || o.privacyRequest != null) return null;
    return {
      reply,
      ready: true,
      intent: "pre_diagnosis",
      diagnosis,
      privacyRequest: null,
    };
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const apiKey =
    process.env.GROQ?.trim() || process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Serviço de pré-diagnóstico indisponível. Configure a chave no servidor.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const messages = validateMessages(body);
  if (!messages) {
    return NextResponse.json(
      { error: "Mensagens inválidas ou incompletas." },
      { status: 400 }
    );
  }

  const apiMessages: { role: string; content: string }[] = [
    { role: "system", content: PRE_DIAGNOSTICO_CHAT_SYSTEM },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  try {
    const content = await requestChat(apiKey, apiMessages);
    if (!content) {
      return NextResponse.json(
        {
          error:
            "Não foi possível obter resposta agora. Tente novamente em instantes.",
        },
        { status: 502 }
      );
    }

    const parsed = parseChatPayload(content);
    if (!parsed) {
      console.error("Groq chat parse failed:", content.slice(0, 500));
      return NextResponse.json(
        { error: "Não foi possível interpretar a resposta. Envie novamente." },
        { status: 502 }
      );
    }

    return NextResponse.json(parsed);
  } catch (e) {
    console.error("pre-diagnostico chat:", e);
    return NextResponse.json(
      { error: "Erro ao contatar o serviço." },
      { status: 500 }
    );
  }
}
