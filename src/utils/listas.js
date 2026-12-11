// Ajudantes para as listas de opções {valor, rotulo} de src/constantes.js.

// Valor do chip "Todas" no filtro de categoria (mostra anúncios de qualquer categoria).
export const TODAS = 'todas';

// Devolve o rótulo de um valor da lista. Se o valor não existir na lista, mostra como veio.
export function rotuloDe(lista, valor) {
  if (valor == null) return '';
  return lista.find((opcao) => opcao.valor === valor)?.rotulo ?? String(valor);
}
