export const PAGINAS = [
  ["inicio", "Início"],
  ["problema", "O gargalo"],
  ["arquitetura", "Prophet + XGBoost"],
  ["simulador", "Simulador"],
  ["hackathon", "Bastidores"],
  ["stack", "Stack"],
] as const;

export const LINKS = PAGINAS.slice(1).map(([id, nome]) => [`#${id}`, nome] as const);
