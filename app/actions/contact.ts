"use server";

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

  // Validação básica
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

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error("WEB3FORMS_ACCESS_KEY não configurada.");
    return {
      status: "error",
      message: "Erro de configuração. Tente novamente mais tarde.",
    };
  }

  try {
    const payload = {
      access_key: accessKey,
      name,
      email,
      company: company || "Não informado",
      message: task,
      subject: `Novo diagnóstico: ${name}`,
      from_name: "Almeida & Agents — Site",
    };

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!res.ok || !data.success) {
      console.error("Web3Forms error:", data);
      return {
        status: "error",
        message: "Não foi possível enviar. Tente novamente ou use o WhatsApp.",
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
