import { buildCotizacionMail, parseCotizacion } from "@/lib/forms/cotizacion";
import { clientAddress, isRateLimited } from "@/lib/forms/rate-limit";
import { sendNotification } from "@/lib/mail/send-notification";

const FAILURE = "No pudimos enviar tu solicitud. Inténtalo de nuevo en unos minutos.";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return jsonError("El envío no es válido.", 400);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("El envío no es válido.", 400);
  }

  if (isRateLimited(`cotizacion:${clientAddress(request)}`)) {
    return jsonError(
      "Recibimos varios envíos seguidos. Espera unos minutos e inténtalo de nuevo.",
      429,
    );
  }

  const parsed = parseCotizacion(body);
  if (!parsed.ok) return jsonError(parsed.message, 400);
  if (parsed.ignored) return Response.json({ ok: true });

  const result = await sendNotification(buildCotizacionMail(parsed.data));
  if (result.ok) return Response.json({ ok: true });

  if (process.env.NODE_ENV === "development") {
    if (result.reason === "missing_config") {
      return jsonError(
        "Falta configurar RESEND_API_KEY, CONTACT_FROM_EMAIL y CONTACT_TO_EMAIL en .env.local.",
        503,
      );
    }
    if (result.detail) return jsonError(result.detail, 502);
  }

  return jsonError(FAILURE, result.reason === "missing_config" ? 503 : 502);
}

function jsonError(message: string, status: number) {
  return Response.json({ ok: false, message }, { status });
}
