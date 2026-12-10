import { Resend } from "resend";

export type MailTag = {
  name: string;
  value: string;
};

export type MailMessage = {
  subject: string;
  text: string;
  html: string;
  tags?: MailTag[];
};

export type MailResult =
  | { ok: true }
  | { ok: false; reason: "missing_config" | "send_failed"; detail?: string };

/** Aviso por correo. Los demás formularios del sitio usan esta misma función. */
export async function sendNotification(message: MailMessage): Promise<MailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !from || !to) {
    console.error(
      "Falta configurar RESEND_API_KEY, CONTACT_FROM_EMAIL o CONTACT_TO_EMAIL.",
    );
    return { ok: false, reason: "missing_config" };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    subject: message.subject,
    text: message.text,
    html: message.html,
    tags: message.tags,
  });

  if (error) {
    console.error("Resend no pudo enviar el correo:", error.name, error.message);
    return { ok: false, reason: "send_failed", detail: error.message };
  }

  return { ok: true };
}
