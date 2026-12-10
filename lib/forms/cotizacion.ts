import type { MailMessage } from "@/lib/mail/send-notification";

export type CotizacionData = {
  nombre: string;
  empresa: string;
  celular: string;
  servicio: string;
};

export type CotizacionParseResult =
  | { ok: true; ignored: true }
  | { ok: true; ignored: false; data: CotizacionData }
  | { ok: false; message: string };

const LIMITS = {
  nombre: 80,
  empresa: 120,
  celular: 30,
  servicio: 120,
} as const;

export function parseCotizacion(input: unknown): CotizacionParseResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, message: "El envío no es válido." };
  }

  const record = input as Record<string, unknown>;
  const website = clean(record.website);
  if (website) return { ok: true, ignored: true };

  const nombre = clean(record.nombre);
  const empresa = clean(record.empresa);
  const celular = clean(record.celular);
  const servicio = clean(record.servicio);

  if (!nombre) return { ok: false, message: "Escribe tu nombre." };
  if (nombre.length > LIMITS.nombre) {
    return { ok: false, message: "El nombre es demasiado largo." };
  }
  if (empresa.length > LIMITS.empresa) {
    return { ok: false, message: "El nombre de la empresa es demasiado largo." };
  }

  const digits = celular.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15 || celular.length > LIMITS.celular) {
    return { ok: false, message: "Escribe un celular o WhatsApp válido." };
  }

  if (!servicio) return { ok: false, message: "Selecciona un servicio." };
  if (servicio.length > LIMITS.servicio) {
    return { ok: false, message: "El servicio es demasiado largo." };
  }

  if (record.privacidad !== true) {
    return { ok: false, message: "Acepta la política de privacidad para continuar." };
  }

  return {
    ok: true,
    ignored: false,
    data: { nombre, empresa, celular, servicio },
  };
}

export function buildCotizacionMail(data: CotizacionData): MailMessage {
  const empresa = data.empresa || "No indicó";
  const rows: Array<[string, string]> = [
    ["Nombre", data.nombre],
    ["Empresa", empresa],
    ["Celular / WhatsApp", data.celular],
    ["Servicio", data.servicio],
  ];

  const text = ["Nueva solicitud de cotización", "", ...rows.map(([label, value]) => `${label}: ${value}`)].join(
    "\n",
  );

  const html = `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#f6f1ea;color:#151312;font-family:Georgia,serif;">
    <table role="presentation" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff;border-radius:16px;padding:28px;">
      <tr>
        <td>
          <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#D6004F;">Michi</p>
          <h1 style="margin:0 0 18px;font-size:24px;line-height:1.2;">Nueva solicitud de cotización</h1>
          <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-family:Arial,sans-serif;">
            ${rows
              .map(
                ([label, value]) => `<tr>
              <td style="padding:8px 16px 8px 0;color:#4A4440;font-size:14px;vertical-align:top;">${escapeHtml(label)}</td>
              <td style="padding:8px 0;color:#151312;font-size:14px;">${escapeHtml(value)}</td>
            </tr>`,
              )
              .join("")}
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: `Nueva cotización: ${data.servicio} — ${data.nombre}`.slice(0, 180),
    text,
    html,
    tags: [{ name: "form", value: "cotizacion" }],
  };
}

function clean(value: unknown) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
