# CLAUDE.md — contexto do projeto DESIGN SYSTEM (PICO)


> **Nome novo (18/12/2026): o Motor KV agora se chama Loopy.** Nos docs antigos "Motor KV" = Loopy. A pasta `motor-kv/`, a extensão `.motorkv.json` e as chaves do localStorage continuam iguais, pra não quebrar arquivos salvos.

Leia antes de qualquer mudança. Responda e documente em **português do Brasil**, em linguagem simples.
Depois deste arquivo, leia o `PROGRESSO.md` (onde paramos) e, se houver pedidos, o `HANDOFF.md`.

## O que é

O design system do estúdio **PICO**: as regras visuais e de movimento que todas as criações de conteúdo da Pico
seguem (cor, fonte, grid, textura, movimento, peças prontas). Ele nasce do **Motor KV**, a ferramenta de cartazes
e motion generativos que o Raphael já construiu. A ideia: o Motor KV deixa de ser só uma ferramenta livre e passa
a ter a marca da Pico "dentro" dele (presets, paletas, estilos de texto e regras), para produzir conteúdo da marca
rápido e sempre coerente.

Projeto de Raphael Magalhães (LAMA), designer de animação e motion. Domina p5.js/JavaScript, faz VJing e trabalha
com TVs de tubo reais. Escreve de forma solta, junta muitos pedidos numa mensagem. Explique decisões sem jargão,
ou traduza o jargão.

## Família de projetos (pastas irmãs em `E:\CODE\AI PROJECTS`)

- **Motor KV** — motion procedural e cartazes generativos. Código em `motor-kv/index.html` (fonte da verdade),
  versão atual **v18.3** (também como app local em `app/`). O artefato do claude.ai (link em `docs/01-contexto.md`) é republicado a partir desse
  arquivo, nunca editado à parte (ADR-002). Versões antigas em `motor-kv/versoes/`.
- **GRÃO** — caderno de animação riso para tablet (`lama-av/Grao`).
- **SINAL** — dithering + tipografia variável (pasta `SINAL`). Já é "da Pico".
- **DESIGN SYSTEM** — esta pasta.

**Regra do Raphael (18/12):** trabalhar **só dentro desta pasta** (no PC: `E:\CODE\AI PROJECTS\LOOPY`, renomeada de DESIGN SYSTEM em 19/12; nunca recriar DESIGN SYSTEM). Pode ler as outras para entender a estrutura,
mas nunca alterar nada fora de `DESIGN SYSTEM`.

## Como trabalhamos (mesmo modelo do GRÃO e do SINAL)

- **Chat do claude.ai:** feedback, UI/UX e decisões. Cada decisão vira registro aqui.
- **VS Code (Claude Code), quando houver código:** implementa os pedidos do `HANDOFF.md`, sem reabrir o design.
- **Registro de progresso:** toda sessão termina com uma entrada no `PROGRESSO.md` (data, o que foi feito,
  decisões, o que ficou pendente, próximo passo).
- **Versões documentadas:** a cada versão, entrada no `CHANGELOG.md`. Quando houver ferramenta de geração, a
  documentação de cada versão também sai em `.docx` em `docs/versoes/` (preferência do Raphael nos outros
  projetos). Nunca sobrescrever o `.docx` de uma versão anterior.
- **Decisão de arquitetura nova → ADR** em `docs/adr/` (copie `ADR-000-template.md`).

## Skills que o Raphael pediu para usar

- Documentação: `engineering:documentation`.
- Arquitetura e engenharia: `engineering:architecture` (ADRs), `engineering:system-design`.
- Design system: `design:design-system`, `design-skills:design-systems`, `design-superpowers:ds-make`.
- UI/UX quando houver interface: `design:design-critique`, `design-skills:interaction-design`,
  `design-skills:ux-writing`, `design:accessibility-review`, as skills `vectorlab-ux-skills:*`.

## Mapa dos documentos

| Arquivo | Para quê |
| --- | --- |
| `PROGRESSO.md` | Diário: onde paramos e o próximo passo. **Comece por aqui.** |
| `HANDOFF.md` | Fila de pedidos de implementação (quando houver código). |
| `CHANGELOG.md` | O que mudou em cada versão. |
| `docs/01-contexto.md` | História do Motor KV (v1 a v5) e o que já existe. |
| `docs/02-escopo-e-perguntas.md` | O que o design system cobre, o que não cobre, perguntas abertas. |
| `docs/03-arquitetura.md` | Como o sistema se organiza: fundações → tokens → componentes → presets no Motor KV. |
| `docs/04-versionamento.md` | Regras de versão e roteiro. |
| `docs/05-fundacoes.md` | Cor, tipografia, grid, textura, movimento, voz. Preenchido conforme decidimos. |
| `docs/06-plano-v6.md` | Plano do Motor KV v6 em diante (SVG, prancheta, grupos, módulos do SINAL, menus). |
| `docs/07-system-design.md` | Desenho do sistema: documento, parâmetro animável, avaliador, lista de desenho, tokens. |
| `docs/adr/` | Decisões de arquitetura. |

## Princípios (vindos das conversas sobre o Motor KV)

1. **Simples, elegante e limitado de propósito.** Poucas escolhas boas valem mais que muitas.
   A coerência é o que transforma um gerador em identidade visual.
2. **Tudo é loop.** Movimento contado em voltas por loop; vídeo fecha sem corte.
3. **Tinta e paleta por papel.** Camadas apontam para "tinta 1, 2, 3", não para uma cor fixa; trocar a paleta
   recolore tudo. Isso já é um sistema de tokens semânticos.
4. **Fonte variável de verdade.** Eixos reais da fonte, animáveis.
5. **Determinístico.** Mesma semente + mesmos controles = mesma peça.

## Convenções

- Documentação em português; nomes de tokens e código em inglês curto (`color-ink-1`, `type-display`).
- Datas no formato DD/MM/AAAA. Fuso do Raphael: São Paulo (UTC−3).
- Não inventar dados da marca (cores, fonte, logo). Se não foi decidido, marcar **a definir**.

- **Testes:** antes de fechar uma versão, `npm test` em `testes/` (Playwright). Defeito corrigido ganha um teste.
- **Toda versão nova do Motor KV** acrescenta suas novidades na lista `NEWS` do motor-kv/index.html (balões laranja "Novo", uma linha cada). Pedido do Raphael, 18/12/2026.
