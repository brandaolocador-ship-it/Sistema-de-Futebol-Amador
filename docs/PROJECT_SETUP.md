# Setup do Projeto

## Passo 1: Criar Organização no GitHub

### Opção A: Organização Nova

1. Acesse https://github.com/organizations/new
2. Escolha o nome da organização (ex: `pelada-manager-team`)
3. Selecione plano Free
4. Preencha informações básicas

### Opção B: Transferir Repositório Existente

1. Settings do repositório > Transfer ownership
2. Transferir para a organização

### Adicionar Membros

1. Na organização, vá em **People**
2. Clique em **Invite member**
3. Envie convites para os membros do time
4. Defina roles:
   - **Owner**: Acesso total
   - **Member**: Pode ver e contribuir
   - **Billing manager**: Gerencia pagamentos

### Configurar Teams

1. Na organização, vá em **Teams**
2. Criar times:
   - `@frontend-team`
   - `@backend-team`
   - `@code-reviewers`
3. Adicionar membros aos times
4. Configurar permissões por time

### Branch Protection Rules

1. Repositório > Settings > Branches
2. Add rule para `main`:
   - ✅ Require pull request before merging
   - ✅ Require approvals (mínimo 1)
   - ✅ Require conversation resolution before merging
   - ✅ Include administrators
3. Add rule para `develop`:
   - ✅ Require pull request before merging
   - ✅ Require approvals (mínimo 1)

---

## Passo 2: Configurar Board de Acompanhamento

### Opção A: GitHub Projects

1. Na organização, clique em **Projects** > **New project**
2. Escolha template **Board**
3. Customizar colunas:
   - 📋 Backlog
   - 📝 To Do
   - 🏗️ In Progress
   - 👀 In Review
   - ✅ Done

4. **Automatizações:**
   - Issues novas → Backlog
   - PR aberto → In Review
   - PR merged → Done

5. **Views:**
   - Board (Kanban)
   - Table (Lista detalhada)
   - Sprint planning

### Opção B: Trello

1. Criar board "Pelada Manager"
2. Criar listas:
   - 📋 Backlog
   - 🎯 Sprint Atual
   - 🏗️ Doing
   - 👀 Code Review
   - ✅ Done
   - 🚀 Deployed

3. **Power-Ups úteis:**
   - GitHub (integração automática)
   - Calendar (deadlines)
   - Custom Fields (estimativas)

4. **Labels por tipo:**
   - 🐛 bug
   - ✨ feature
   - 📝 documentation
   - 🎨 design
   - ⚡ performance

### Opção C: Notion

1. Criar workspace do projeto
2. Criar database "Tasks"
3. Properties:
   - Status (Select)
   - Assignee (Person)
   - Sprint (Select)
   - Priority (Select)
   - Type (Multi-select)
   - Estimate (Number)

4. **Views:**
   - Kanban board por Status
   - Tabela por Sprint
   - Calendário por Due Date
   - Galeria por Feature

---

## Passo 3: Estrutura de Issues e Labels

### Criar Labels no GitHub

```bash
# Features
✨ feature - Nova funcionalidade
🎨 ui - Interface e design
📱 mobile - Responsividade

# Bugs e Problemas
🐛 bug - Algo não funciona
🔥 critical - Urgente, quebra produção
⚠️ warning - Precisa atenção

# Manutenção
♻️ refactor - Melhoria de código
📝 docs - Documentação
🧪 test - Testes
⚡ performance - Otimização

# Organização
🎯 sprint-1, sprint-2... - Por sprint
👍 good-first-issue - Para iniciantes
🙋 help-wanted - Precisa ajuda
❓ question - Dúvida
💬 discussion - Discussão aberta

# Prioridade
🔴 priority-high
🟠 priority-medium
🟢 priority-low
```

### Templates de Issues

Criar em `.github/ISSUE_TEMPLATE/`:

**feature_request.md:**
```markdown
---
name: Feature Request
about: Sugerir nova funcionalidade
title: '[FEATURE] '
labels: '✨ feature'
---

## Descrição da Feature
<!-- Descreva a funcionalidade desejada -->

## Problema que Resolve
<!-- Qual problema esta feature resolve? -->

## Solução Proposta
<!-- Como você imagina esta feature funcionando? -->

## Alternativas Consideradas
<!-- Outras formas de resolver o problema -->

## Critérios de Aceitação
- [ ] Critério 1
- [ ] Critério 2
```

**bug_report.md:**
```markdown
---
name: Bug Report
about: Reportar problema
title: '[BUG] '
labels: '🐛 bug'
---

## Descrição do Bug
<!-- Descreva o que está acontecendo -->

## Como Reproduzir
1.
2.
3.

## Comportamento Esperado
<!-- O que deveria acontecer? -->

## Screenshots
<!-- Se aplicável, adicione prints -->

## Ambiente
- Navegador:
- Sistema Operacional:
- Versão do Node:
```

---

## Passo 4: Configurar CI/CD (Opcional para MVP)

### GitHub Actions Básico

Criar `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  pull_request:
    branches: [main, develop]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '22'

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Build
        run: npm run build
```

---

## Passo 5: Wiki e Documentação

### GitHub Wiki

1. Habilitar Wiki no repositório
2. Criar páginas:
   - **Home**: Visão geral do projeto
   - **Getting Started**: Como começar
   - **Architecture**: Arquitetura do sistema
   - **API Documentation**: Endpoints e contratos
   - **Deployment**: Como fazer deploy
   - **Troubleshooting**: Problemas comuns

### Documentação no Código

- JSDoc para funções complexas
- README em subpastas importantes
- Comentários para lógica não óbvia

---

## Checklist de Setup Completo

### GitHub
- [ ] Organização criada
- [ ] Membros adicionados
- [ ] Teams configurados
- [ ] Branch protection habilitada
- [ ] Labels criadas
- [ ] Templates de issue criados
- [ ] PR template criado

### Project Management
- [ ] Board criado (GitHub Projects/Trello/Notion)
- [ ] Colunas/listas configuradas
- [ ] Integração com GitHub (se aplicável)
- [ ] Primeira sprint planejada

### Documentação
- [ ] README atualizado
- [ ] CONTRIBUTING.md criado
- [ ] TEAM.md criado
- [ ] TECH_DECISIONS.md criado
- [ ] PROJECT_SETUP.md criado (este arquivo)

### Comunicação
- [ ] Canal de chat definido (Discord/Slack/Teams)
- [ ] Horário de daily definido
- [ ] Processo de code review alinhado

---

## Próximos Passos

1. **Sprint 5: Sorteio de Times**
   - Implementar algoritmo de balanceamento
   - UI para visualizar times gerados
   - Opção de re-sortear

2. **Sprint 6: Migração para Supabase**
   - Setup do Supabase
   - Migrations de schema
   - Substituir APIs in-memory
   - Implementar RLS

3. **Sprint 7: Autenticação Real**
   - Integrar Firebase Auth
   - Fluxos de login/registro
   - Proteção de rotas

4. **Sprint 8: Features Avançadas**
   - Histórico de peladas
   - Estatísticas de jogadores
   - Sistema de pagamentos
   - Notificações

---

**Última Atualização:** 2026-03-30
