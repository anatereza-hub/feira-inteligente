import { Alert, Platform } from 'react-native';

// Caixas de diálogo que funcionam no celular e no navegador.
// No Android/iOS usamos o Alert nativo. No navegador o Alert do React Native Web
// não mostra nada, então abrimos a janela do próprio app (components/DialogoWeb.js).

// Função que abre a janela no navegador; o DialogoWeb se registra aqui ao aparecer na tela.
let abrirNaWeb = null;
export function registrarDialogoWeb(funcao) {
  abrirNaWeb = funcao;
}

// Mostra o diálogo: botoes = [{ texto, variante, aoPressionar }].
function mostrar(titulo, mensagem, botoes) {
  if (Platform.OS === 'web') {
    if (abrirNaWeb) abrirNaWeb({ titulo, mensagem, botoes });
    return;
  }
  Alert.alert(
    titulo,
    mensagem,
    botoes.map((b) => ({
      text: b.texto,
      style: b.variante === 'perigo' ? 'destructive' : b.variante === 'secundario' ? 'cancel' : 'default',
      onPress: b.aoPressionar,
    })),
  );
}

// Aviso simples com um botão OK. `aoFechar` (opcional) roda depois do OK.
export function avisar(titulo, mensagem, aoFechar) {
  mostrar(titulo, mensagem, [{ texto: 'OK', variante: 'primario', aoPressionar: aoFechar }]);
}

// Pergunta "tem certeza?" antes de uma ação destrutiva (excluir, sair).
export function confirmar(titulo, mensagem, textoBotao, aoConfirmar) {
  mostrar(titulo, mensagem, [
    { texto: 'Cancelar', variante: 'secundario' },
    { texto: textoBotao, variante: 'perigo', aoPressionar: aoConfirmar },
  ]);
}
