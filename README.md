# Sistema de Gestão de Futebol Amador

Gerenciador de peladas com cadastro de jogadores, níveis de estrelas e sorteio de times.

## Índice

- [Features](#features)
- [Tecnologias](#tecnologias)
- [Setup Local](#setup-local)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Documentação](#documentação)
- [Contribuindo](#contribuindo)
- [Sprints](#sprints)

## Features

- Autenticação de organizadores
- Cadastro e gestão de jogadores com sistema de estrelas (0.5 - 5.0)
- Criação e agendamento de peladas
- Inscrição e confirmação de presença em tempo real
- Reordenação manual de lista de jogadores
- Dashboard com visão geral das peladas
- Interface moderna e responsiva

## Tecnologias

### Frontend
- React 19 + TypeScript
- Vite (Build tool)
- TailwindCSS v4
- React Router v7
- Socket.IO Client
- Lucide Icons
- date-fns

### Backend
- Node.js + Express
- Socket.IO (WebSocket)
- TypeScript

### Banco de Dados (Planejado)
- Supabase (PostgreSQL)
- Row Level Security (RLS)

### Autenticação (Planejada)
- Firebase Authentication

## Setup Local

### Pré-requisitos

- Node.js 22+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone [url-do-repositorio]
cd sistema-futebol-amador

# Instale dependências
npm install

# Execute o projeto
npm run dev

# Acesse no navegador
http://localhost:3000
```

### Scripts Disponíveis

```bash
npm run dev      # Inicia servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
npm run lint     # Verifica erros de TypeScript
npm run clean    # Limpa pasta dist
```

## Estrutura do Projeto

```
sistema-futebol-amador/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── Layout.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/           # Páginas da aplicação
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Players.tsx
│   │   ├── PeladaDetail.tsx
│   │   ├── Profile.tsx
│   │   └── ForgotPassword.tsx
│   ├── context/         # Context API
│   │   └── AuthContext.tsx
│   ├── services/        # Integrações e API
│   │   └── socket.ts
│   ├── lib/            # Configurações de libs
│   │   └── utils.ts
│   ├── App.tsx         # Componente raiz
│   └── main.tsx        # Entry point
├── docs/               # Documentação do projeto
│   ├── TEAM.md
│   ├── CONTRIBUTING.md
│   ├── TECH_DECISIONS.md
│   └── PROJECT_SETUP.md
├── .github/
│   └── pull_request_template.md
├── server.ts           # Servidor Express + Socket.IO
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Documentação

- **[TEAM.md](docs/TEAM.md)** - Organização da equipe e divisão de responsabilidades
- **[CONTRIBUTING.md](docs/CONTRIBUTING.md)** - Guia de contribuição e padrões de commit
- **[TECH_DECISIONS.md](docs/TECH_DECISIONS.md)** - Decisões arquiteturais e técnicas (ADRs)
- **[PROJECT_SETUP.md](docs/PROJECT_SETUP.md)** - Setup de GitHub, boards e ferramentas

## Contribuindo

Por favor, leia o [CONTRIBUTING.md](docs/CONTRIBUTING.md) para detalhes sobre:

- Padrões de commit (Conventional Commits)
- Fluxo de trabalho Git
- Code style
- Processo de code review

### Quick Start para Contribuir

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/minha-feature`
3. Commit suas mudanças: `git commit -m 'feat(scope): descrição'`
4. Push para a branch: `git push origin feature/minha-feature`
5. Abra um Pull Request

## Sprints

### Completadas
- [x] Sprint 1: Configuração do Ambiente e Versionamento
- [x] Sprint 2: Autenticação e Cadastro de Organizadores (Mock)
- [x] Sprint 3: Gestão de Jogadores
- [x] Sprint 4: Criação e Gestão de Peladas

### Próximas
- [ ] Sprint 5: Sorteio de Times
- [ ] Sprint 6: Migração para Supabase
- [ ] Sprint 7: Autenticação Real (Firebase)
- [ ] Sprint 8: Features Avançadas (Histórico, Estatísticas, Pagamentos)

## Status do Projeto

🚧 **Em Desenvolvimento** - MVP funcional, algumas features ainda em mock.

### O que funciona:
- Cadastro e login (mock)
- CRUD de jogadores
- CRUD de peladas
- Inscrição em peladas
- Confirmação de presença
- Reordenação de jogadores
- WebSocket para atualizações em tempo real

### Próximos passos críticos:
- Implementar sorteio de times
- Migrar para Supabase
- Implementar autenticação real
- Deploy em produção

## Licença

[Definir licença]

## Contato

[Definir meios de contato]

---

**Desenvolvido com ⚽ para revolucionar a organização de peladas**
