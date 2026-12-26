// Regra de negócio pura: sem React nem Next, usada pela API e pelo fallback no navegador.
// É uma heurística de demonstração, não um modelo Prophet/XGBoost treinado.

export type NivelRisco = "seguro" | "moderado" | "critico";

export interface EntradaRisco {
  atrasoWms: number;
  shelfLife: number;
  horasRota: number;
  valorCarga: number;
}

export interface ResultadoRisco {
  probabilidade: number;
  prejuizo: number;
  horasTotais: number;
  consumoPct: number;
  nivel: NivelRisco;
}

export const LIMITES = {
  atrasoWms: { min: 1, max: 48, step: 1 },
  shelfLife: { min: 24, max: 240, step: 12 },
  horasRota: { min: 4, max: 96, step: 1 },
  valorCarga: { min: 5000, max: 150000, step: 5000 },
} as const satisfies Record<keyof EntradaRisco, { min: number; max: number; step: number }>;

export function calcularRisco({ atrasoWms, shelfLife, horasRota, valorCarga }: EntradaRisco): ResultadoRisco {
  const horasTotais = atrasoWms + horasRota;
  const razao = horasTotais / shelfLife;
  const bruto = Math.round((razao * 0.85 + (atrasoWms / LIMITES.atrasoWms.max) * 0.25) * 100);
  const probabilidade = Math.min(99, Math.max(4, bruto));

  return {
    probabilidade,
    prejuizo: Math.round(valorCarga * (probabilidade / 100)),
    horasTotais,
    consumoPct: Math.min(100, Math.round(razao * 100)),
    nivel: probabilidade >= 70 ? "critico" : probabilidade >= 40 ? "moderado" : "seguro",
  };
}
