# 01 — Contexto: de onde o design system vem

**Resumo:** o design system da Pico nasce do Motor KV, que já tem as peças de um sistema (paleta por papel,
fonte variável, grid, loop, presets). Falta colocar a marca da Pico dentro dele.

## Onde está o Motor KV

- **Artefato no claude.ai:** "Motor KV" — https://claude.ai/artifact/KWkyFTRQuMMoiiWj2M5aE7
  (privado, só o Raphael abre). Versão atual: **v5**, 18/12/2026.
- O código **nunca esteve no computador**; vive só no artefato. Na v5 ele foi reconstruído a partir do próprio
  artefato, porque os arquivos de trabalho da conversa antiga tinham se apagado.
- Conversa de origem: "Sistema modular de motion design" (projeto antigo do claude.ai, de 03/11 a 18/12/2026).

## Linha do tempo do Motor KV

| Versão | Data | O que trouxe |
| --- | --- | --- |
| v1 | antes de 03/11 | Pilha livre de módulos com 8 modos de mistura. |
| — | 03/11 | Estudo de p5.js, Hydra e three.js. Conclusão: caminho de sinal fixo (Campo → Deformação → Forma → Retícula → Paleta), um shader só, tudo em loop. |
| v2 | 03/11 | Cartazes generativos: até 4 camadas (tintas, como serigrafia/riso), máscaras, grid com snap, 1.949 fontes do Google, paletas por papel com gerador OKLCH, loop em "voltas por loop", PNG e MP4. |
| v3 | 03/11 | Vira editor: camadas de Conteúdo e Gerador (ruído, gradiente, Truchet, reação-difusão, autômato, partículas…), até 10 camadas, clipping mask, ferramentas (seleção, texto, formas, caneta bezier, laço), desfazer, janelas flutuantes, texto em movimento por letra/palavra. Manual da v3 escrito. |
| v4 | 03/11 | Grid único com liga/desliga e snap, grão estático, aberração cromática, colorama, prévia 25%, texto editado no cartaz, cores e gradiente de até 4 cores nos elementos, liga/desliga/reset por seção, **Clonador** (estilo Cinema 4D), **Relações** (pai, apontar para, atração), **Lentes**. 8 exemplos. |
| v5 | 18/12 | Catálogo do Google Fonts atualizado (2.013 famílias, 587 variáveis), **3 vagas de eixo variável** além de peso e largura (largura agora contínua), qualquer eixo animável, **centro e raio do gradiente editáveis no cartaz**, **pixelizar chapado**, menu "Exemplos..." na barra de cima. |

## Limites conhecidos do Motor KV (v5)

- Simulações (reação-difusão, partículas, rastro) não fecham o loop.
- Atração entre elementos não tem inércia (campo de força simples).
- Edição de texto no cartaz pode desalinhar o cursor com tracking alto.
- Eixos extras de fonte testados só com fonte local; Safari não testado.

## O que já é "design system" dentro do Motor KV

- **Tintas por papel** (paleta → tinta 1, 2, 3, 4): é um sistema de tokens de cor semânticos.
- **Grid único** com colunas, linhas, margem e gutter: base de diagramação.
- **Loop com duração fixa** e movimento em voltas por loop: base de um sistema de motion.
- **Composições salvas e exemplos:** base de templates.
- **Semente:** variação controlada, a mesma peça sempre se repete.

## O que o Raphael disse que quer (18/12)

- "Quero que o Motor KV vire um design system que eu possa usar para as criações de conteúdo da Pico."
- Está explorando a fonte da Pico (fonte variável, com mais de um eixo).
- Os pedidos de 18/12 (fontes, eixos, centro do gradiente, pixelizar chapado) já entraram na v5.

## Projeto irmão relevante

- **SINAL** (`E:\CODE\AI PROJECTS\SINAL`): ferramenta de dithering e tipografia variável da Pico, v0.4.0.
  Tem uma direção visual própria (`docs/08-direcao-visual.md`: preto e branco, mono, cantos retos) e o logo
  "se desfaz em dithering". Vale alinhar o design system com o que o SINAL já decidiu sobre a marca.
