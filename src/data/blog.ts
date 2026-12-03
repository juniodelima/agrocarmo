export const CATEGORIAS = {
  "banho-e-tosa": "Banho e Tosa",
  "saude-e-cuidados": "Saúde e Cuidados",
  alimentacao: "Alimentação",
  agropecuaria: "Agropecuária",
  aquarismo: "Aquarismo",
  aves: "Aves",
} as const;

export function tempoLeitura(texto: string) {
  const palavras = texto.trim().split(/\s+/).length;
  return Math.max(2, Math.round(palavras / 200));
}
