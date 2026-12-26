import { z } from "zod";
import { LIMITES } from "./risk";

const faixa = ({ min, max }: { min: number; max: number }) => z.number().min(min).max(max);

export const entradaRiscoSchema = z.strictObject({
  atrasoWms: faixa(LIMITES.atrasoWms),
  shelfLife: faixa(LIMITES.shelfLife),
  horasRota: faixa(LIMITES.horasRota),
  valorCarga: faixa(LIMITES.valorCarga),
});
