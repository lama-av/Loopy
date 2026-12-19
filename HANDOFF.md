# HANDOFF.md — pedidos de implementação

Ponte entre as conversas:

- **claude.ai (chat):** onde o Raphael testa, dá feedback e decide UI/UX. Cada decisão vira um **pedido** aqui.
- **VS Code (Claude Code):** onde os pedidos viram código. Não reabra o design: implemente o que está escrito.
  Se algo for impossível, ambíguo ou contrariar o `CLAUDE.md`, anote em **Dúvidas do VS Code** e pare.

## Como usar

1. Leia o `CLAUDE.md`, o `PROGRESSO.md` e depois este arquivo, de cima para baixo.
2. Pegue os pedidos **A fazer** por prioridade (P1 antes de P2).
3. Para cada pedido: marque **Fazendo**; faça só o que está em **O que fazer**; confira **Pronto quando**;
   adicione uma linha no `CHANGELOG.md` e uma entrada no `PROGRESSO.md`; marque **Feito** e preencha
   **Resposta** (o que mudou, arquivos, o que ficou de fora, **o que testar**).
4. Nunca apague pedidos feitos. Quando **Feitos** ficar longo, mova para `docs/handoff-arquivo.md`.

## Modelo de pedido

```markdown
### #000 — Título curto
- **Status:** A fazer · **Prioridade:** P1 (bloqueia) | P2 (melhora clara) | P3 (detalhe)
- **Versão alvo:** 0.x.0
- **Origem:** pedido do Raphael | teste de DD/MM
- **Problema:** o que acontece hoje e por que atrapalha.
- **O que fazer:**
  - comportamento esperado, do ponto de vista de quem usa; valores concretos.
- **Não fazer:** limites.
- **Pronto quando:**
  - [ ] critério verificável
- **Arquivos prováveis:** `...`
- **Resposta:** _(preenchido por quem implementou)_
```

---

## Fila

> **Estado (18/12/2026):** fila vazia. Fase 0 (organização). Os primeiros pedidos entram quando as fundações
> da marca forem decididas (`docs/05-fundacoes.md`).

## Dúvidas do VS Code

_(nenhuma)_

## Feitos

_(nenhum)_
