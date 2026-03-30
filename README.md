# Sistema de Gestão de Futebol Amador

Gerenciador de peladas com cadastro de jogadores, níveis de estrelas e sorteio de times.

## Estrutura do Projeto

- `src/components`: Componentes reutilizáveis.
- `src/pages`: Páginas da aplicação.
- `src/services`: Lógica de integração com APIs e Firebase.
- `src/context`: Contextos do React para estado global.
- `src/utils`: Funções utilitárias.
- `server.ts`: Servidor Express com suporte a Socket.IO e integração com Vite.

## Tecnologias

- **Frontend**: React, Vite, Tailwind CSS, React Router, Socket.IO Client.
- **Backend**: Node.js, Express, Socket.IO.
- **Banco de Dados**: Firebase Firestore (em configuração).
- **Autenticação**: Firebase Auth (em configuração).

## Como Rodar

1. O projeto já está configurado para rodar automaticamente no ambiente AI Studio.
2. O servidor roda na porta 3000.
3. Para desenvolvimento local, use `npm install` e `npm run dev`.

## Sprints

- [x] Sprint 1: Configuração do Ambiente e Versionamento.
- [x] Sprint 2: Autenticação e Cadastro de Organizadores.
- [x] Sprint 3: Gestão de Jogadores.
- [x] Sprint 4: Criação e Gestão de Peladas.
