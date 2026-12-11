// Identidade visual do Feira Inteligente: paleta "areia clara" com verde e efeito de vidro.
// Este é o ÚNICO arquivo do app com valores de cor literais: telas e componentes importam daqui.

// Paleta de cores do app.
export const cores = {
  verde: '#2F9E41',
  verdeClaro: '#34B54A',
  vermelho: '#CD191E',
  areia50: '#FAF8F4',
  areia100: '#F6F2EA',
  areia200: '#EFE9DE',
  areia300: '#E5DDD0',
  trilha: '#E8E2D5',
  texto: '#1C1B18',
  textoSecundario: '#6E6A61',
  textoTerciario: '#9B968B',
  divisor: 'rgba(60,50,35,0.07)',
  branco: '#FFFFFF',
};

// '#RRGGBB' + opacidade → 'rgba(r,g,b,a)'. Ex.: fundo do badge = comOpacidade(cores.verde, 0.1).
export function comOpacidade(hex, opacidade) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${opacidade})`;
}

// Gradientes prontos para espalhar no <LinearGradient {...gradienteX} />.
// Gradiente na diagonal, de um canto ao outro.
export const gradienteFundo = {
  colors: [cores.branco, cores.areia100, cores.areia200],
  locations: [0, 0.52, 1],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};

export const gradienteVidro = {
  colors: ['rgba(255,255,255,0.84)', 'rgba(255,255,255,0.58)'],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};

// Bordas especulares do vidro (luz vindo do alto à esquerda).
export const bordasVidro = {
  topo: 'rgba(255,255,255,0.96)',
  esquerda: 'rgba(255,255,255,0.88)',
  direitaBaixo: 'rgba(218,210,196,0.48)',
};

// Estilo pronto com as bordas especulares (cartões e pills de vidro).
export const bordaVidro = {
  borderWidth: 1,
  borderTopColor: bordasVidro.topo,
  borderLeftColor: bordasVidro.esquerda,
  borderRightColor: bordasVidro.direitaBaixo,
  borderBottomColor: bordasVidro.direitaBaixo,
};

// Sombra suave (props clássicas + elevation no Android). Só em superfícies OPACAS:
// no Android a sombra de elevation aparece através de fundos translúcidos.
export const sombra = {
  shadowColor: 'rgb(60,50,35)',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.06,
  shadowRadius: 22,
  elevation: 2,
};

// Sombra suave dos cartões de vidro.
// boxShadow (New Architecture, Android 9+) é desenhado só por fora da caixa,
// então não escurece o vidro translúcido.
export const sombraVidro = {
  boxShadow: '0px 20px 44px -12px rgba(60,50,35,0.06), 0px 4px 14px -2px rgba(60,50,35,0.03)',
};

// Brilho verde do botão primário (sombra esverdeada).
export const sombraPrimaria = {
  boxShadow: '0px 2px 10px rgba(47,158,65,0.25)',
};

// Superfícies translúcidas sobre o fundo areia.
export const superficies = {
  bloco: 'rgba(255,255,255,0.6)', // KPI tile e trilho do seletor (bg-white/60)
  campo: 'rgba(255,255,255,0.75)', // inputs
  pill: 'rgba(255,255,255,0.65)', // botão secundário e linhas de lista
  pillPressionada: 'rgba(255,255,255,0.92)', // botão secundário pressionado
};

// Orbes estáticos do FundoTela.
export const orbes = {
  areia: 'rgba(234,224,208,0.75)',
  verde: 'rgba(228,239,230,0.42)',
  rosado: 'rgba(245,228,228,0.36)',
};

export const raio = { card: 28, bloco: 16, pill: 999 };

export const espaco = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

// RN não sintetiza pesos para fontes customizadas: use sempre a família, nunca fontWeight.
export const fonte = {
  regular: 'Inter_400Regular',
  medio: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const tamanho = {
  legenda: 10,
  eyebrow: 11,
  pequeno: 13,
  normal: 15,
  cabecalho: 17,
  titulo: 22,
  kpi: 20,
};

// Ao pressionar: botões encolhem 0.97; cartões grandes 0.98 para não "pular".
export const escalaPressionado = { botao: 0.97, cartao: 0.98 };

// Estilos de texto prontos (fonte + tamanho + cor).
export const tipografia = {
  titulo: {
    fontFamily: fonte.semibold,
    fontSize: tamanho.titulo,
    letterSpacing: -0.2,
    color: cores.texto,
  },
  corpo: {
    fontFamily: fonte.regular,
    fontSize: tamanho.normal,
    color: cores.texto,
  },
  apoio: {
    fontFamily: fonte.regular,
    fontSize: tamanho.pequeno,
    color: cores.textoSecundario,
  },
};

