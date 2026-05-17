"use server";

import { postToFormspree } from "@/lib/formspree";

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

  const isPrediag = task.includes("## Pré-diagnóstico de processo");
  const result = await postToFormspree({
    name,
    email,
    company: company || "—",
    tools: tools || "—",
    processo: task,
    submittedVia: "manual-form",
    _subject: isPrediag
      ? `Pré-diagnóstico (site) — ${name}`
      : `Novo diagnóstico — ${name}`,
    _replyto: email,
  });

  if (!result.ok) {
    return { status: "error", message: result.message };
  }

  return {
    status: "success",
    message: "Recebemos sua mensagem! Retornamos em até 24 horas.",
  };
}
