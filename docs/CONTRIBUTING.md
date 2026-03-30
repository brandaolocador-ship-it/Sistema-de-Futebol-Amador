# Guia de Contribuição

## Padrões de Commit (Conventional Commits)

Este projeto segue a convenção [Conventional Commits](https://www.conventionalcommits.org/).

### Formato

```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

### Tipos

- **feat**: Nova funcionalidade
- **fix**: Correção de bug
- **docs**: Apenas documentação
- **style**: Formatação, ponto e vírgula, etc (sem mudança de código)
- **refactor**: Refatoração de código
- **perf**: Melhoria de performance
- **test**: Adição ou correção de testes
- **chore**: Tarefas de build, configurações, etc

### Exemplos

```bash
feat(auth): adicionar login com email e senha

fix(players): corrigir ordenação por nível de estrelas

docs(readme): atualizar instruções de instalação

refactor(pelada): extrair lógica de sorteio para service

perf(dashboard): implementar lazy loading de peladas

test(players): adicionar testes unitários para CRUD

chore(deps): atualizar react para versão 19
```

### Escopos Sugeridos

- `auth` - Autenticação e autorização
- `players` - Gestão de jogadores
- `pelada` - Gestão de peladas
- `teams` - Sorteio e gestão de times
- `dashboard` - Dashboard do organizador
- `ui` - Componentes de interface
- `api` - Endpoints e lógica de backend
- `db` - Banco de dados e migrations
- `ws` - WebSocket e tempo real

---

## Fluxo de Trabalho Git

### Branches

```
main (produção)
  ↑
develop (desenvolvimento)
  ↑
feature/nome-da-feature
fix/nome-do-bug
```

### Criar Feature Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/adicionar-sorteio-times
```

### Commit e Push

```bash
git add .
git commit -m "feat(teams): adicionar algoritmo de sorteio equilibrado"
git push origin feature/adicionar-sorteio-times
```

### Pull Request

1. Abrir PR de `feature/*` para `develop`
2. Preencher template do PR
3. Solicitar review
4. Aguardar aprovação
5. Fazer merge (squash se necessário)

---

## Code Style

### TypeScript

- Usar tipos explícitos sempre que possível
- Evitar `any`, preferir `unknown`
- Interfaces para objetos complexos
- Usar `const` por padrão

### React

- Componentes funcionais com hooks
- Props tipadas com TypeScript
- Usar destructuring para props
- Componentes pequenos e focados

### CSS/Tailwind

- Utilizar classes utilitárias do Tailwind
- Evitar CSS inline quando possível
- Manter consistência de espaçamento (8px system)
- Seguir design system do projeto

### Nomenclatura

- **Componentes:** PascalCase (`PlayerCard.tsx`)
- **Funções:** camelCase (`handleSubmit`)
- **Constantes:** UPPER_SNAKE_CASE (`MAX_PLAYERS`)
- **Interfaces/Types:** PascalCase com prefixo I opcional (`Player`, `IPlayer`)

---

## Estrutura de Arquivos

```
src/
├── components/     # Componentes reutilizáveis
├── pages/          # Páginas/Rotas
├── services/       # Lógica de API e integrações
├── context/        # Context API do React
├── utils/          # Funções utilitárias
├── types/          # Tipos TypeScript compartilhados
└── lib/            # Configurações de bibliotecas
```

---

## Testes

### Rodar Testes

```bash
npm test
```

### Cobertura

```bash
npm run test:coverage
```

### Boas Práticas

- Testar funcionalidades críticas
- Testar casos de erro
- Manter testes simples e legíveis
- Usar mocks quando necessário

---

## Code Review

### Para o Autor

- [ ] Código testado localmente
- [ ] Sem console.logs desnecessários
- [ ] Código formatado
- [ ] Commits seguem padrão
- [ ] PR com descrição clara

### Para o Revisor

- [ ] Código faz o que promete
- [ ] Não quebra funcionalidades existentes
- [ ] Segue padrões do projeto
- [ ] Performance adequada
- [ ] Sem vulnerabilidades óbvias

---

## Dúvidas?

Abra uma issue com a label `question` ou pergunte no canal de comunicação do time.
