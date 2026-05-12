/**
 * Centralized contact configuration.
 * Set via environment variables to avoid exposing placeholder values publicly.
 *
 * In .env.local:
 *   NEXT_PUBLIC_CONTACT_EMAIL=contato@almeidaagents.com.br
 *   NEXT_PUBLIC_WHATSAPP_NUMBER=5511999999999   (country code + DDD + number, digits only)
 */

export const CONTACT_EMAIL: string | null =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? null;

const rawWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? null;

export const WHATSAPP_URL: string | null = rawWhatsApp
  ? `https://wa.me/${rawWhatsApp.replace(/\D/g, "")}`
  : null;
