"use server";

const DEFAULT_FORMSPREE_URL = "https://formspree.io/f/xlgzyerd";

function resolveFormspreeEndpoint(): string {
  const raw =
    process.env.FORMSPREE_VALUE?.trim() ||
    process.env.FORMSPREE_FORM_URL?.trim();
  if (!raw) return DEFAULT_FORMSPREE_URL;
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  const id = raw.replace(/^\/?f\/?/i, "").replace(/^\/+/, "");
  return `https://formspree.io/f/${id}`;
}

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const company = (formData.get("company") as string)?.trim();
  const task = (formData.get("process") as string)?.trim();
  const tools = (formData.get("tools") as string)?.trim();

  if (!name || !email || !task) {
    return {
      status: "error",
      message: "Preencha todos os campos obrigatórios.",
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { status: "error", message: "Informe um email válido." };
  }

  const endpoint = resolveFormspreeEndpoint();

  try {
    const isPrediag = task.includes("## Pré-diagnóstico de automação");
    const body = {
      name,
      email,
      company: company || "—",
      tools: tools || "—",
      processo: task,
      _subject: isPrediag
        ? `Pré-diagnóstico (site) — ${name}`
        : `Novo diagnóstico — ${name}`,
      _replyto: email,
    };

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      error?: string;
      errors?: Record<string, string>;
    };

    if (!res.ok) {
      console.error("Formspree error:", res.status, data);
      const firstError =
        data.errors && Object.values(data.errors)[0]
          ? String(Object.values(data.errors)[0])
          : data.error;
      return {
        status: "error",
        message:
          firstError ||
          "Não foi possível enviar. Tente novamente ou use o WhatsApp.",
      };
    }

    if (data.ok === false) {
      return {
        status: "error",
        message:
          "Não foi possível enviar. Tente novamente ou use o WhatsApp.",
      };
    }

    return {
      status: "success",
      message: "Recebemos sua mensagem! Retornamos em até 24 horas.",
    };
  } catch (err) {
    console.error("Erro ao enviar formulário:", err);
    return {
      status: "error",
      message: "Erro de conexão. Tente novamente ou use o WhatsApp.",
    };
  }
}
