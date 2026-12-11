// Formata centavos inteiros como dinheiro brasileiro. Ex.: 150050 → "R$ 1.500,50".
// Guardamos dinheiro em centavos (número inteiro) para não ter erro de arredondamento.
export function formatarMoeda(centavos) {
  const negativo = centavos < 0;
  const abs = Math.abs(Math.round(centavos));
  // Põe o ponto de milhar: 1500 → "1.500".
  const reais = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const cents = String(abs % 100).padStart(2, '0');
  return `${negativo ? '-' : ''}R$ ${reais},${cents}`;
}
