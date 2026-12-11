// Deixa o texto pronto para comparar em buscas: sem acentos, minúsculo e sem espaços sobrando.
// Ex.: "  Feijão  de Corda " vira "feijao de corda".
export function normalizarTexto(s) {
  return String(s ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}
