# ADR-007 — Projeto com composições (modelo do After Effects)

- **Status:** aceito (18/12/2026). v11 fez composições, timeline com camadas, duração, efeitos e mesclagem; pré-comp, painel Projeto e fila de exportação vêm na v11.1/v11.2
- **Contexto:** o Lama pediu timeline com camadas dentro dela, composições aninhadas (pré-comp), painel Projeto (comps, grupos, mídias), painel Efeitos separado e duração em segundos por composição. Isso muda a estrutura do arquivo, então é feito de uma vez, com migração.

## Decisão

```
projeto (.motorkv.json, schema 9)
├─ comps[]      composição: id, nome, w×h (doc), fps, duração (s), loop (sim/não), bpm (opcional), fundo
│   └─ layers[] camada da timeline: id, nome, tipo, entrada/saída (s), pai, visível, travada, blend, opac
│        tipo = conteúdo (elementos) | gerador | comp (referência a outra comp = pré-comp) | mídia
│        efeitos[]: lista ordenada {id, tipo, ligado, params}  ← painel Efeitos
├─ media[]      imagens/vídeos importados (id, nome, dados ou caminho)
├─ folders[]    pastas do painel Projeto (só organização: comps e mídias)
└─ ui           comp aberta, abas abertas, zoom da timeline
```

- **Prancheta = composição.** As pranchetas da v10 viram `comps`; a faixa de pranchetas vira abas de composições abertas, como no After.
- **Pré-comp:** camada tipo `comp` aponta para outra comp pelo id, com tempo próprio (offset, velocidade, loop). Clique duplo abre a comp isolada. Ciclos (A dentro de B dentro de A) são bloqueados.
- **Efeitos fora da camada:** os efeitos de letra e de imagem saem dos parâmetros fixos da camada e viram a lista `efeitos[]`, que o painel Efeitos liga, desliga e reordena.
- **Blending por camada:** modo de mesclagem fica na própria faixa da timeline (como no After), com os modos completos: normal, multiplicar, tela, sobrepor, luz suave, luz forte, subexpor/superexpor cor, escurecer, clarear, diferença, exclusão, matiz, saturação, cor, luminosidade.
- **Tempo:** duração em segundos é o valor principal. BPM fica opcional, só para quem quer régua em batidas.
- **Timeline:** uma faixa por camada, expansível para elementos e propriedades, com barra de entrada/saída, rolagem e zoom horizontal.

## Migração

schema 8 → 9: cada prancheta vira uma comp; `loop` vira `duração`; parâmetros de efeito da camada viram `efeitos[]` com os mesmos valores; `state.groups` vira pastas de camada. Projetos 6, 7 e 8 continuam abrindo.

## Consequências

- O motor renderiza por composição (comp aninhada = render para textura e usar como camada). Custo de GPU cresce com o aninhamento; limite inicial de 4 níveis.
- Backup antes da mudança: `backups/backup-2026-12-18-v10.zip`.
