# Decisões Técnicas

Documento para registrar decisões arquiteturais e técnicas importantes do projeto.

---

## ADR 001: Arquitetura Monolítica com Express + React

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Projeto inicial de gestão de peladas com time pequeno.

**Decisão:**
Utilizar arquitetura monolítica com Express servindo tanto API quanto frontend React via Vite.

**Consequências:**
- ✅ Simplifica deployment inicial
- ✅ Facilita desenvolvimento local
- ✅ Menos complexidade de infraestrutura
- ⚠️ Pode dificultar escala futura
- ⚠️ Backend e frontend acoplados no mesmo processo

**Alternativas Consideradas:**
- Arquitetura separada (API separada do frontend)
- Serverless com Next.js

---

## ADR 002: Socket.IO para Comunicação em Tempo Real

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Necessidade de atualizar presença de jogadores em tempo real.

**Decisão:**
Utilizar Socket.IO para comunicação WebSocket entre cliente e servidor.

**Consequências:**
- ✅ Biblioteca madura e bem documentada
- ✅ Fallback automático para polling
- ✅ Suporte a rooms e namespaces
- ⚠️ Adiciona complexidade ao backend
- ⚠️ Pode impactar performance com muitos usuários simultâneos

**Alternativas Consideradas:**
- WebSocket nativo
- Server-Sent Events (SSE)
- Polling tradicional

---

## ADR 003: Banco de Dados In-Memory para MVP

**Data:** 2026-03-30
**Status:** Temporário (Migrar para Supabase)
**Contexto:**
MVP rápido para validação.

**Decisão:**
Iniciar com banco in-memory (arrays no servidor) para acelerar desenvolvimento.

**Consequências:**
- ✅ Setup zero
- ✅ Prototipagem rápida
- ❌ Dados perdidos ao reiniciar servidor
- ❌ Não escalável
- ⚠️ DEVE ser migrado para Supabase

**Próximos Passos:**
- Migrar para Supabase PostgreSQL
- Implementar migrations
- Adicionar Row Level Security (RLS)

---

## ADR 004: Sistema de Níveis com Estrelas (0.5 - 5.0)

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Necessidade de categorizar jogadores por nível técnico para sorteio equilibrado.

**Decisão:**
Utilizar escala de 0.5 a 5.0 estrelas com incrementos de 0.5.

**Consequências:**
- ✅ Granularidade suficiente (10 níveis)
- ✅ Intuitivo (similar a avaliações de apps)
- ✅ Fácil de visualizar
- ⚠️ Subjetividade na classificação inicial
- 🔮 Futuro: ML pode ajustar níveis automaticamente

**Alternativas Consideradas:**
- Sistema de categorias (Bronze, Prata, Ouro, etc)
- Escala 1-10
- Percentis

---

## ADR 005: TailwindCSS para Estilização

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Necessidade de UI consistente e desenvolvimento rápido.

**Decisão:**
Utilizar TailwindCSS v4 como framework de estilização principal.

**Consequências:**
- ✅ Desenvolvimento rápido
- ✅ Design system integrado
- ✅ Performance (CSS otimizado)
- ✅ Ótima DX com autocomplete
- ⚠️ Classes longas no HTML
- ⚠️ Curva de aprendizado inicial

**Alternativas Consideradas:**
- CSS Modules
- Styled Components
- Material UI / Chakra UI

---

## ADR 006: Autenticação Mock (Temporário)

**Data:** 2026-03-30
**Status:** Temporário (Implementar Firebase Auth)
**Contexto:**
Foco inicial em features core.

**Decisão:**
Implementar autenticação mock com localStorage para MVP.

**Consequências:**
- ✅ Desbloqueia desenvolvimento de outras features
- ✅ Permite testar fluxos autenticados
- ❌ Totalmente inseguro
- ❌ Não utilizável em produção
- ⚠️ DEVE ser substituído por Firebase Auth

**Próximos Passos:**
- Implementar Firebase Authentication
- Adicionar email/password
- Considerar providers sociais (Google, Facebook)

---

## ADR 007: Ordem de Chegada Manual

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Organizadores precisam controlar ordem de prioridade dos jogadores.

**Decisão:**
Permitir reordenação manual com botões de setas (up/down).

**Consequências:**
- ✅ Controle total do organizador
- ✅ Simples de implementar
- ✅ Familiar (similar a playlists)
- ⚠️ Pode ser trabalhoso em listas grandes
- 🔮 Futuro: Drag and drop

**Alternativas Consideradas:**
- Drag and drop
- Ordem automática por timestamp
- Sistema de prioridades

---

## ADR 008: React Router para Navegação

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Aplicação SPA com múltiplas páginas.

**Decisão:**
Utilizar React Router v7 para roteamento client-side.

**Consequências:**
- ✅ Biblioteca padrão do ecossistema React
- ✅ Suporte a rotas protegidas
- ✅ Navegação sem reload
- ✅ Lazy loading de rotas

**Alternativas Consideradas:**
- TanStack Router
- Next.js (descartado por ser overkill para MVP)

---

## ADR 009: Sorteio de Times (A Implementar)

**Data:** 2026-03-30
**Status:** Proposto
**Contexto:**
Feature core: equilibrar times automaticamente.

**Decisão Proposta:**
Algoritmo que distribui jogadores baseado na média de estrelas por time.

**Abordagem Inicial:**
1. Ordenar jogadores confirmados por nível (descendente)
2. Distribuir alternadamente entre times (snake draft)
3. Calcular média de estrelas de cada time
4. Permitir re-sorteio se organizador não aprovar

**Considerações:**
- Deve respeitar jogadores confirmados apenas
- Deve considerar número de jogadores por time
- Pode gerar múltiplos times simultaneamente
- 🔮 Futuro: Considerar histórico de jogos juntos (evitar panelas)

---

## ADR 010: TypeScript Strict Mode

**Data:** 2026-03-30
**Status:** Aceito
**Contexto:**
Garantir qualidade de código e evitar bugs.

**Decisão:**
Utilizar TypeScript com configurações rigorosas.

**Consequências:**
- ✅ Menos bugs em runtime
- ✅ Melhor autocomplete e DX
- ✅ Documentação viva no código
- ⚠️ Desenvolvimento inicial pode ser mais lento
- ⚠️ Curva de aprendizado para novos membros

---

## Template para Novas Decisões

```markdown
## ADR XXX: [Título da Decisão]

**Data:** YYYY-MM-DD
**Status:** [Proposto | Aceito | Rejeitado | Deprecated | Substituído por ADR-XXX]
**Contexto:**
[Descreva o problema ou situação que motivou a decisão]

**Decisão:**
[Descreva a decisão tomada]

**Consequências:**
- ✅ [Benefícios]
- ❌ [Desvantagens]
- ⚠️ [Considerações]
- 🔮 [Possibilidades futuras]

**Alternativas Consideradas:**
- [Opção 1]
- [Opção 2]

**Referências:**
- [Links relevantes]
```

---

## Revisão de Decisões

Este documento deve ser revisado:
- Ao início de cada sprint
- Quando surgirem problemas relacionados a decisões passadas
- Antes de mudanças arquiteturais significativas

**Última Revisão:** 2026-03-30
