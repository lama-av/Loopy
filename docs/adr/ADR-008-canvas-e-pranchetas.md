# ADR-008 — Canvas com pranchetas, separado das composições

- **Status:** aceito pelo Lama em 19/12/2026. Implementar na v12.
- **Complementa:** ADR-007 (projeto → composições → camadas).

## Contexto

Na v10/v11, "prancheta" virou composição. O Lama quer as duas coisas:

- **Pranchetas**, no estilo do Illustrator: várias lado a lado num canvas, para carrossel, slides e séries.
- **Composições**, no estilo do After: blocos animados que entram dentro das pranchetas.

## Decisão

```
arquivo .motorkv.json (schema 10)
├─ canvas      fundo (cor), zoom/posição da vista
│   └─ pranchetas[]  id, nome, x, y, formato (w×h, unidade, dpi), fps, duração (s), repetir
│        └─ camadas[]  a timeline própria da prancheta (conteúdo, gerador, pré-comp)
└─ projeto
    ├─ composições[]  as composições de hoje (ADR-007): tamanho, fps, duração, camadas
    ├─ mídias[]       imagens, vídeos, referências
    ├─ fontes[]
    └─ pastas[]
```

- **Pranchetas no canvas.** Ficam lado a lado e aparecem todas no viewport. O que está dentro do retângulo é o que é renderizado e exportado. Elementos podem passar de uma prancheta para outra (arrastar no canvas muda o dono).
- **Tempo.** Cada prancheta tem a sua timeline (fps, duração, repetir), como uma composição, mas não é uma composição. A timeline mostra a prancheta selecionada. No preview todas tocam ao mesmo tempo, cada uma no seu tempo.
- **Composições dentro de pranchetas.** Entram como camada de pré-comp.
  - A mesma composição pode estar em várias pranchetas, como instância (modelo dos componentes do Figma): editar a original muda todas.
  - "Tornar independente" duplica a composição só para aquela prancheta.
- **Painéis.**
  - **Pranchetas** (aba nova): lista, criar, renomear, formato, ordem.
  - **Projeto:** composições, mídias, fontes e referências.
  - **Camadas:** as camadas da prancheta ou da composição aberta.
- **Fundo do canvas.** Cor escolhível. É diferente do papel da prancheta.
- **Exportação.** Cada prancheta exporta o próprio recorte. A fila de exportação aceita prancheta ou composição.

## Migração

- schema 9 → 10: cada composição de hoje vai para `projeto.composições`.
- É criada uma prancheta com o formato da composição que estava aberta, e essa composição entra nela como pré-comp em tela cheia.
- Assim, o projeto antigo abre com a mesma aparência.

## Consequências

- O viewport passa a renderizar várias pranchetas. O custo cresce com o número de pranchetas visíveis; o Lama aceitou.
- O preview leve (50% ao tocar, efeitos pesados desligáveis) vem antes, na v11.4.
- A ordem fica: v11.4 preview leve e pré-comp vetorial; v12 canvas e pranchetas; v13 app local (Electron) com ProRes.
