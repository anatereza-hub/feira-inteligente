import { createNativeStackNavigator } from '@react-navigation/native-stack';

import BotaoCabecalho from '../components/BotaoCabecalho';
import Logo from '../components/Logo';
import DetalheAnuncio from '../screens/feira/DetalheAnuncio';
import ListaFeira from '../screens/feira/Feira';
import FormAnuncio from '../screens/feira/FormAnuncio';
import Perfil from '../screens/perfil/Perfil';
import { opcoesPilha } from './opcoesPilha';

// Pilha de telas de quem está logado. O app é só a Feira:
//   Feira (lista)  →  DetalheAnuncio  →  FormAnuncio (editar)
//   Feira (lista)  →  FormAnuncio (novo)
//   Feira (lista)  →  Perfil (botão no canto do cabeçalho)
const Pilha = createNativeStackNavigator();

// Logo pequena no canto esquerdo do cabeçalho da Feira.
function LogoCabecalho() {
  return <Logo variante="recorte" altura={26} />;
}

export default function AppNavegacao() {
  return (
    <Pilha.Navigator screenOptions={opcoesPilha}>
      <Pilha.Screen
        name="Feira"
        component={ListaFeira}
        options={({ navigation }) => ({
          title: '',
          headerLeft: LogoCabecalho,
          headerLeftBackgroundVisible: false,
          // Botão do Perfil no canto direito do cabeçalho.
          headerRight: () => (
            <BotaoCabecalho
              icone="person-circle-outline"
              rotulo="Perfil"
              aoPressionar={() => navigation.navigate('Perfil')}
            />
          ),
        })}
      />
      <Pilha.Screen name="DetalheAnuncio" component={DetalheAnuncio} options={{ title: 'Anúncio' }} />
      <Pilha.Screen
        name="FormAnuncio"
        component={FormAnuncio}
        // Com id é edição; sem id é um anúncio novo.
        options={({ route }) => ({ title: route.params?.id ? 'Editar anúncio' : 'Novo anúncio' })}
      />
      <Pilha.Screen name="Perfil" component={Perfil} options={{ title: 'Perfil' }} />
    </Pilha.Navigator>
  );
}
