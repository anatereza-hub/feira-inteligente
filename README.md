# Feira Inteligente

<p align="center">
  <img src="assets/brand/logo-feira-inteligente.jpg" alt="Feira Inteligente" width="320" />
</p>

**Tema:** feira livre digital para pequenos produtores rurais. Quem vende publica um anúncio
(feijão, queijo, hortaliças, animais…) e quem compra encontra o produto e chama o vendedor
direto no WhatsApp.

**Integrantes (criadoras):** Ana Tereza e Kelry Apolinário

**APK para Android (download direto):** https://expo.dev/artifacts/eas/z3IIWtL3C5wLWToDWrzCl9aSd8YNTKdOsxFAa9vfQ5c.apk
Página do build: https://expo.dev/accounts/boyzin.dev/projects/feira-inteligente/builds/3a96c5f2-75b8-4cff-87b5-f59ca51b5581
(no celular Android, baixe o arquivo e permita "instalar de fontes desconhecidas")

---

## Funcionalidades

- **Conta de usuário** (Firebase Authentication, e-mail e senha)
  - Criar conta, entrar, sair e recuperar senha por e-mail.
  - A sessão fica salva: ao fechar e abrir o app, a pessoa continua logada.
- **Feira** (lista de anúncios)
  - Abas **Todos** e **Meus**, busca por título e filtro por categoria.
- **CRUD de anúncios** (coleção `anuncios`)
  - Criar, ver, editar e excluir anúncios.
  - Só o dono vê os botões **Editar** e **Excluir**; os outros usuários veem **Chamar no WhatsApp**.
- **Perfil** (coleção `usuarios`)
  - Ver e alterar nome, propriedade, município e WhatsApp.

## Telas (React Navigation)

| Login | Feira | Novo anúncio |
|:-:|:-:|:-:|
| <img src="docs/prints/01-login.png" width="220" /> | <img src="docs/prints/02-feira.png" width="220" /> | <img src="docs/prints/03-novo-anuncio.png" width="220" /> |

| Detalhe (dono) | Detalhe (outro usuário) | Perfil |
|:-:|:-:|:-:|
| <img src="docs/prints/04-detalhe-anuncio.png" width="220" /> | <img src="docs/prints/06-anuncio-de-outro-usuario.png" width="220" /> | <img src="docs/prints/05-perfil.png" width="220" /> |

Telas do app: Login, Cadastro, Esqueci a senha, Feira, Detalhe do anúncio, Formulário de anúncio e Perfil.

## Requisitos atendidos

| # | Requisito | Onde está |
|---|---|---|
| 1 | Expo (template blank), JavaScript | `App.js`, `index.js`, `package.json` |
| 2 | Firebase Auth: cadastro, login, logout e sessão persistente | `src/contexts/AuthContext.js`, `src/config/firebase.js` |
| 3 | Firestore com 2 coleções | `usuarios` e `anuncios` |
| 4 | CRUD completo | `src/screens/feira/*` + `src/services/firestore.js` |
| 5 | Cada registro guarda o `uid` do criador; só o dono altera | `src/utils/anuncios.js` (`uid`) + `firestore.rules` |
| 6 | Regras de segurança | `firestore.rules` (publicadas no projeto Firebase) |
| 7 | 4+ telas com React Navigation | `src/navigation/` (7 telas) |
| 8 | `.env` com prefixo `EXPO_PUBLIC_` e `.env.example` | `.env.example` |
| 9 | Projeto Firebase próprio | `feira-inteligente-e638b` |
| 10 | README | este arquivo |

## Estrutura do banco (Firestore)

```
usuarios/{uid}
  uid, nome, propriedade, municipio, whatsapp, criadoEm, atualizadoEm

anuncios/{id}
  uid            ← dono do anúncio (quem criou)
  titulo, categoria, precoCentavos, unidade, descricao, ativo
  nomeVendedor, municipio, whatsapp
  criadoEm, atualizadoEm
```

Resumo das regras (`firestore.rules`):

- `usuarios/{uid}`: cada pessoa só lê e grava o próprio documento.
- `anuncios`: qualquer usuário logado lê. Para criar, o `uid` do anúncio tem que ser o de quem está
  logado. Só o dono edita ou exclui, e ninguém consegue trocar o dono de um anúncio.

## Como rodar

Pré-requisitos: Node.js 20 ou mais novo e o app **Expo Go** no celular (ou um emulador Android).

```bash
# 1. Instalar as dependências
npm install

# 2. Criar o arquivo .env a partir do modelo e preencher com as chaves do Firebase
#    (Console do Firebase → Configurações do projeto → Seus apps → App da Web)
cp .env.example .env

# 3. Iniciar
npx expo start          # depois leia o QR code com o Expo Go
npx expo start --web    # ou abra no navegador
```

Para usar outro projeto Firebase: ative **Authentication → E-mail/senha**, crie o **Firestore**
e cole o conteúdo de `firestore.rules` na aba **Regras**.

### Conta de demonstração

Já existem anúncios cadastrados com esta conta:

- E-mail: `maria.demo@feirainteligente.test`
- Senha: `Feira2026demo`

### Gerar o APK

```bash
npx eas-cli build -p android --profile preview
```

As variáveis `EXPO_PUBLIC_*` ficam cadastradas no ambiente `preview` do EAS (o `.env` não vai para o build).

## Tecnologias

Expo SDK 58 · React Native · Firebase (Authentication + Cloud Firestore) · React Navigation 7
