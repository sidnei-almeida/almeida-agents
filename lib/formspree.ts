const DEFAULT_FORMSPREE_URL = "https://formspree.io/f/xlgzyerd";

export function resolveFormspreeEndpoint(): string {
  const raw =
    process.env.FORMSPREE_VALUE?.trim() ||
    process.env.FORMSPREE_FORM_URL?.trim();
  if (!raw) return DEFAULT_FORMSPREE_URL;
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  const id = raw.replace(/^\/?f\/?/i, "").replace(/^\/+/, "");
  return `https://formspree.io/f/${id}`;
}

export type FormspreeResult = {
  ok: boolean;
  message: string;
};

export async function postToFormspree(
  body: Record<string, string>
): Promise<FormspreeResult> {
  const endpoint = resolveFormspreeEndpoint();

  try {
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

    if (!res.ok || data.ok === false) {
      const firstError =
        data.errors && Object.values(data.errors)[0]
          ? String(Object.values(data.errors)[0])
          : data.error;
      return {
        ok: false,
        message:
          firstError ||
          "Não foi possível enviar. Tente novamente ou use o formulário manual.",
      };
    }

    return { ok: true, message: "Enviado com sucesso." };
  } catch (err) {
    console.error("Formspree error:", err);
    return {
      ok: false,
      message: "Erro de conexão. Tente novamente em instantes.",
    };
  }
}
