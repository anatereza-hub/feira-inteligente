import { Image, StyleSheet } from 'react-native';

import { raio } from '../theme';

// Duas versões da logo do Feira Inteligente:
// completa: cesta + nome em fundo areia (Login, Cadastro e Splash).
// recorte: cesta + nome numa linha só, fundo transparente (cabeçalho da Feira).
const IMAGENS = {
  completa: { fonte: require('../../assets/brand/logo-feira-inteligente.jpg'), proporcao: 1408 / 768 },
  recorte: { fonte: require('../../assets/brand/logo-feira-inteligente-recorte.png'), proporcao: 1398 / 224 },
};

// `altura` é a altura da imagem; a largura sai da proporção do arquivo (a logo nunca distorce).
export default function Logo({ altura = 120, variante = 'completa' }) {
  const imagem = IMAGENS[variante] ?? IMAGENS.completa;
  return (
    <Image
      source={imagem.fonte}
      resizeMode="contain"
      accessibilityRole="image"
      accessibilityLabel="Feira Inteligente"
      style={[
        styles.logo,
        {
          height: altura,
          width: altura * imagem.proporcao,
          // Cantos suaves no retângulo areia sem cortar as letras em alturas pequenas.
          borderRadius: Math.min(raio.bloco, altura / 4),
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    alignSelf: 'center',
  },
});
