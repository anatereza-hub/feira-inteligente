// Converte texto digitado em número decimal, aceitando vírgula ou ponto. Ex.: "12,5" → 12.5.
// Devolve null se o texto não for um número válido.
export function parseDecimal(texto) {
  if (typeof texto !== 'string') return null;
  let t = texto.trim();
  if (t === '') return null;
  // Com vírgula, o ponto é separador de milhar: "1.234,56" → "1234.56".
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  if (!/^-?\d*\.?\d+$|^-?\d+\.$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

// Dinheiro em pt-BR: sem vírgula, "1.500" é mil e quinhentos (o ponto é milhar), nunca 1,5.
// Centavos nunca têm 3 dígitos, então grupos de 3 depois do ponto só podem ser milhar.
export function parseDinheiro(texto) {
  if (typeof texto !== 'string') return null;
  const t = texto.trim();
  return parseDecimal(/^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, '') : t);
}
