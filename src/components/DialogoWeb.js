import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

import { cores, espaco, raio, sombraVidro, tipografia } from '../theme';
import { registrarDialogoWeb } from '../utils/dialogos';
import Botao from './Botao';

// Janela de aviso/confirmação desenhada pelo próprio app, usada só no navegador.
// (O alert()/confirm() do navegador pode ser bloqueado e não combina com o visual do app.)
// Fica montada uma vez no topo do app e é aberta pelas funções avisar() e confirmar().
export default function DialogoWeb() {
  const [dialogo, setDialogo] = useState(null);

  useEffect(() => {
    registrarDialogoWeb(setDialogo);
    return () => registrarDialogoWeb(null);
  }, []);

  if (!dialogo) return null;

  // Fecha a janela e depois roda a ação do botão escolhido (se houver).
  function escolher(botao) {
    setDialogo(null);
    botao.aoPressionar?.();
  }

  return (
    <Modal transparent animationType="fade" onRequestClose={() => setDialogo(null)}>
      <View style={styles.fundo}>
        <View style={styles.caixa} accessibilityRole="alert">
          <Text style={tipografia.titulo}>{dialogo.titulo}</Text>
          {dialogo.mensagem ? <Text style={styles.mensagem}>{dialogo.mensagem}</Text> : null}
          <View style={styles.botoes}>
            {dialogo.botoes.map((botao) => (
              <Botao
                key={botao.texto}
                titulo={botao.texto}
                variante={botao.variante}
                aoPressionar={() => escolher(botao)}
                estilo={styles.botao}
              />
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'rgba(28,27,24,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: espaco.lg,
  },
  caixa: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: cores.areia50,
    borderRadius: raio.card,
    padding: espaco.lg,
    gap: espaco.md,
    ...sombraVidro,
  },
  mensagem: { ...tipografia.corpo, color: cores.textoSecundario },
  botoes: { flexDirection: 'row', gap: espaco.sm, marginTop: espaco.sm },
  botao: { flex: 1 },
});
