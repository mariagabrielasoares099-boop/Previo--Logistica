import { calcularRisco } from "@/services/risk";
import { entradaRiscoSchema } from "@/services/risk-schema";
import { criarRateLimiter } from "@/services/rate-limit";

const consumir = criarRateLimiter(60, 60_000);
const TAMANHO_MAXIMO = 1024;

const erro = (status: number, mensagem: string, extra?: Record<string, unknown>, headers?: HeadersInit) =>
  Response.json({ erro: mensagem, ...extra }, { status, headers });

/** Sem headers CORS, o navegador não libera a resposta a outros sites; aqui eles também são recusados. */
function origemPermitida(request: Request) {
  const origem = request.headers.get("origin");
  if (!origem) return true; // chamadas fora do navegador não enviam Origin
  const host = request.headers.get("host") ?? new URL(request.url).host;
  return URL.canParse(origem) && new URL(origem).host === host;
}

export async function POST(request: Request) {
  if (!origemPermitida(request)) return erro(403, "Origem não permitida.");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const { permitido, esperarSegundos } = consumir(ip);
  if (!permitido) {
    return erro(429, "Muitas requisições. Tente novamente em instantes.", undefined, {
      "Retry-After": String(esperarSegundos),
    });
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return erro(415, "Envie application/json.");
  }

  const texto = await request.text();
  if (texto.length > TAMANHO_MAXIMO) return erro(413, "Corpo grande demais.");

  let corpo: unknown;
  try {
    corpo = JSON.parse(texto);
  } catch {
    return erro(400, "JSON inválido.");
  }

  const entrada = entradaRiscoSchema.safeParse(corpo);
  if (!entrada.success) {
    return erro(422, "Parâmetros inválidos.", { campos: entrada.error.issues.map((i) => i.path.join(".")) });
  }

  return Response.json(calcularRisco(entrada.data), { headers: { "Cache-Control": "no-store" } });
}
