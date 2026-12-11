# Ialla — Aplicativo Mobile

Aplicativo mobile do **Ialla**, plataforma de eventos desenvolvida como projeto de TCC do curso de Análise e Desenvolvimento de Sistemas da FacPiaget. O app permite explorar eventos, acompanhar um feed de publicações, favoritar eventos, gerenciar os próprios eventos e acessar eventos por QR Code.

O Ialla é um projeto completo, composto por este aplicativo, uma API própria e sites de apresentação e para produtores de eventos.

## Tecnologias

- React Native com Expo
- React Navigation (abas e pilha de telas)
- Axios (consumo da API do Ialla)
- Expo Camera, Image Picker, Location, Notifications e Video
- React Native Maps
- Async Storage

## Funcionalidades

- Login e cadastro de usuários
- Exploração e busca de eventos, com tela de detalhes
- Feed de publicações e criação de novos posts
- Favoritos e gerenciamento dos próprios eventos ("Meus Eventos")
- Leitura de QR Code para acesso a eventos
- Perfil do usuário e configurações

## Como executar

Pré-requisitos: Node.js e o aplicativo Expo Go no celular (ou um emulador Android/iOS).

```bash
npm install
npx expo start
```

Depois, leia o QR Code exibido no terminal com o Expo Go. O app consome a API do Ialla, que precisa estar em execução e acessível para as funcionalidades com dados funcionarem.

## Autor

**Bruno Mota** — Desenvolvedor Full Stack Júnior

- GitHub: https://github.com/BrunoMotaBr
- Portfólio: https://bruno-mota-dev.vercel.app
