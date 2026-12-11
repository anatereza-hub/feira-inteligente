import { collection, deleteDoc, doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';

import { db } from '../config/firebase';
import { semChavesReservadas } from '../utils/dadosFirestore';

// CRUD genérico do Firestore (Criar, Ler, Atualizar e Excluir).
// Todo documento leva `uid` (quem criou), `criadoEm` e `atualizadoEm`.
// O `uid` só é gravado na criação e nunca muda: `salvar` descarta de `dados` as chaves
// reservadas (id, pendente, uid, criadoEm, atualizadoEm), então um item da lista pode ser
// salvo de volta sem risco de trocar o dono.

// Cria (sem `id`) ou atualiza (com `id`) e devolve na hora, sem esperar o servidor:
// o id nasce no aparelho, então funciona mesmo sem internet (sincroniza depois).
// Quem chama trata o erro e volta de tela sem aguardar:
//   const { promessa } = salvar('anuncios', dados, uid);
//   promessa.catch((e) => avisar('Erro', mensagemErro(e)));
export function salvar(colecao, dados, uid, id) {
  if (id) {
    // Atualizar: só os campos do formulário + a data da alteração.
    const promessa = updateDoc(doc(db, colecao, id), {
      ...semChavesReservadas(dados),
      atualizadoEm: serverTimestamp(),
    });
    return { id, promessa };
  }

  // Criar: gera o id no aparelho e grava o dono (uid) e as datas.
  const ref = doc(collection(db, colecao));
  const promessa = setDoc(ref, {
    ...semChavesReservadas(dados),
    uid,
    criadoEm: serverTimestamp(),
    atualizadoEm: serverTimestamp(),
  });
  return { id: ref.id, promessa };
}

// Exclui um documento. As regras do Firestore só deixam o dono excluir.
export function excluir(colecao, id) {
  return deleteDoc(doc(db, colecao, id));
}

// Leitura única: { id, ...dados } ou null se o documento não existe.
export async function buscarDoc(colecao, id) {
  const snap = await getDoc(doc(db, colecao, id));
  return snap.exists() ? { ...snap.data(), id: snap.id } : null;
}
