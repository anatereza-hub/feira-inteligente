import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, View } from 'react-native';

import { bordaVidro, escalaPressionado, gradienteVidro, raio, sombraVidro } from '../theme';

// Cartão com efeito de vidro: gradiente branco translúcido,
// bordas especulares e sombra suave. Sem blur real.
export default function CartaoVidro({ children, estilo, aoPressionar }) {
  const conteudo = (
    <>
      <LinearGradient {...gradienteVidro} style={StyleSheet.absoluteFill} />
      {children}
    </>
  );

  if (aoPressionar) {
    return (
      <Pressable
        onPress={aoPressionar}
        accessibilityRole="button"
        style={({ pressed }) => [styles.cartao, estilo, pressed && styles.pressionado]}
      >
        {conteudo}
      </Pressable>
    );
  }

  return <View style={[styles.cartao, estilo]}>{conteudo}</View>;
}

const styles = StyleSheet.create({
  cartao: {
    borderRadius: raio.card,
    padding: 20,
    overflow: 'hidden',
    ...bordaVidro,
    ...sombraVidro,
  },
  pressionado: {
    transform: [{ scale: escalaPressionado.cartao }],
  },
});
