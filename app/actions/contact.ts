"use server";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const process = formData.get("process") as string;

  if (!name?.trim() || !email?.trim() || !process?.trim()) {
    return {
      status: "error",
      message: "Preencha todos os campos obrigatórios.",
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { status: "error", message: "Informe um email válido." };
  }

  // TODO: integrar com serviço de email (ex.: Resend, SendGrid, Brevo)
  // Exemplo com Resend:
  // import { Resend } from "resend";
  // const resend = new Resend(process.env.RESEND_API_KEY);
  // await resend.emails.send({
  //   from: "site@almeidaagents.com.br",
  //   to: "contato@almeidaagents.com.br",
  //   subject: `Novo lead: ${name}`,
  //   text: `Nome: ${name}\nEmail: ${email}\nEmpresa: ${company}\nProcesso: ${process}`,
  // });

  return {
    status: "success",
    message: "Recebemos sua mensagem! Retornamos em até 24 horas.",
  };
}
