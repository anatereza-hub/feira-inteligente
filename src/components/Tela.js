import { HeaderHeightContext } from '@react-navigation/elements';
import { useContext } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { espaco } from '../theme';
import FundoTela from './FundoTela';

// Tela padrão: fundo areia + área segura + teclado + rolagem opcional.
// rolavel: true = o conteúdo rola (formulários); false = a própria tela controla a rolagem (listas).
export default function Tela({ children, rolavel = true }) {
  const insets = useSafeAreaInsets();
  // Cabeçalho transparente das pilhas (opcoesPilha): o fundo passa por trás dele, mas o conteúdo
  // começa embaixo. A altura já inclui a barra de status; fora de navegador (ou sem cabeçalho) é 0.
  const alturaCabecalho = useContext(HeaderHeightContext) ?? 0;
  const comCabecalho = alturaCabecalho > 0;
  // Espaço embaixo para o conteúdo não ficar atrás da barra de navegação do Android.
  const espacoInferior = espaco.lg + insets.bottom;
  const conteudo = [styles.conteudo, { paddingBottom: espacoInferior }];

  return (
    <FundoTela>
      <SafeAreaView
        edges={comCabecalho ? ['left', 'right'] : ['top', 'left', 'right']}
        style={styles.preencher}
      >
        {/* Expo é edge-to-edge no Android: a janela não encolhe com o teclado, então 'padding' nas duas plataformas. */}
        <KeyboardAvoidingView
          behavior="padding"
          style={[styles.preencher, comCabecalho && { marginTop: alturaCabecalho }]}
        >
          {rolavel ? (
            <ScrollView
              contentContainerStyle={conteudo}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {children}
            </ScrollView>
          ) : (
            <View style={[styles.preencher, conteudo]}>{children}</View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </FundoTela>
  );
}

const styles = StyleSheet.create({
  preencher: {
    flex: 1,
  },
  conteudo: {
    flexGrow: 1,
    paddingHorizontal: espaco.md,
    paddingTop: espaco.md,
  },
});
