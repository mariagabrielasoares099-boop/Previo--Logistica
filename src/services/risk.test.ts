import { describe, expect, it } from "vitest";
import { POST } from "../app/api/risco/route";
import { criarRateLimiter } from "./rate-limit";
import { CENARIOS, calcularRisco } from "./risk";

const base = { atrasoWms: 14, shelfLife: 72, horasRota: 28, valorCarga: 35000 };
const post = (body: string, ip: string, headers: Record<string, string> = {}) =>
  POST(
    new Request("http://x/api/risco", {
      method: "POST",
      body,
      headers: { "content-type": "application/json", "x-forwarded-for": ip, ...headers },
    }),
  );

describe("calcularRisco", () => {
  it("reproduz a fórmula da primeira versão", () => {
    expect(calcularRisco(base)).toEqual({ probabilidade: 57, prejuizo: 19950, horasTotais: 42, consumoPct: 58, nivel: "moderado" });
  });

  it("limita a probabilidade entre 4 e 99", () => {
    expect(calcularRisco({ ...base, atrasoWms: 48, shelfLife: 24, horasRota: 96 }).probabilidade).toBe(99);
    expect(calcularRisco({ ...base, atrasoWms: 1, shelfLife: 240, horasRota: 4 }).probabilidade).toBe(4);
  });
});

describe("CENARIOS", () => {
  it("cada atalho cai no nível que o nome promete", () => {
    expect(CENARIOS.map((c) => calcularRisco(c.entrada).nivel)).toEqual(["seguro", "moderado", "critico", "moderado"]);
  });
});

describe("POST /api/risco", () => {
  it("responde 200, 400 e 422", async () => {
    expect((await post(JSON.stringify(base), "a")).status).toBe(200);
    expect((await post("{", "a")).status).toBe(400);
    expect((await post(JSON.stringify({ ...base, shelfLife: 0 }), "a")).status).toBe(422);
  });

  it("recusa outra origem, outro content-type e corpo grande", async () => {
    const corpo = JSON.stringify(base);
    expect((await post(corpo, "c", { origin: "http://x" })).status).toBe(200);
    expect((await post(corpo, "c", { origin: "https://outro.example" })).status).toBe(403);
    expect((await post(corpo, "c", { origin: "null" })).status).toBe(403);
    expect((await post(corpo, "c", { "content-type": "text/plain" })).status).toBe(415);
    expect((await post(" ".repeat(2000), "c")).status).toBe(413);
  });

  it("responde 429 com Retry-After acima do limite", async () => {
    for (let i = 0; i < 60; i++) await post(JSON.stringify(base), "b");
    const resposta = await post(JSON.stringify(base), "b");
    expect(resposta.status).toBe(429);
    expect(Number(resposta.headers.get("Retry-After"))).toBeGreaterThan(0);
  });
});

describe("rate limiter", () => {
  it("libera de novo na janela seguinte", () => {
    const consumir = criarRateLimiter(1, 1000);
    expect(consumir("k", 0).permitido).toBe(true);
    expect(consumir("k", 500).permitido).toBe(false);
    expect(consumir("k", 1000).permitido).toBe(true);
  });
});
