# 03 — Arquitetura do design system

**Resumo:** quatro camadas, da mais fixa para a mais livre: **Fundações → Tokens → Peças → Presets no
Motor KV.** As decisões ficam nos documentos; os valores ficam num arquivo de tokens; o Motor KV lê esse
arquivo. Isto é uma proposta (ver ADR-001), ainda não aprovada.

## As quatro camadas

```
Fundações (docs/05)     o porquê: princípios, cor, fonte, grid, textura, movimento, voz
      │
Tokens (tokens.json)    os valores com nome: color-ink-1, type-display, grid-post-4col, motion-loop-4s
      │
Peças                   estilos de texto, paletas, composições-modelo por formato, uso do logo
      │
Presets no Motor KV     o sistema aplicado: abrir o motor já "na marca Pico"
```

## Tokens em três níveis

Mesmo padrão dos design systems grandes, adaptado ao Motor KV:

| Nível | Exemplo | Quando muda |
| --- | --- | --- |
| **Base** (valores crus) | `pico-red: #…`, `space-8: 8px`, `dur-4s` | Quase nunca. Decisão de marca. |
| **Papel** (semântico) | `color-ink-1 → pico-red`, `color-paper → pico-cream`, `type-display → Fonte Pico 900` | Quando o significado muda. |
| **Peça** | `poster-title → type-display`, `story-bg → color-paper` | Quando a peça muda. |

O Motor KV **já pensa em papéis**: as camadas usam "tinta 1, 2, 3" e não uma cor fixa. Então a paleta da Pico
entra como um conjunto de tokens de papel, e trocar a paleta recolore tudo.

## Tipos de token que o Motor KV precisa

- **Cor:** papel/fundo, tintas 1–4, gradientes aprovados (até 4 cores).
- **Tipografia:** família, eixos e valores por estilo (peso, largura, até 3 eixos extras), tracking, entrelinha.
- **Grid:** colunas, linhas, margem, gutter por formato.
- **Textura:** grão (tamanho, quantidade), retícula padrão, pixelizar.
- **Movimento:** duração do loop, voltas por loop, formas de onda e curvas permitidas, BPM.
- **Formato:** tamanhos de saída (post 1080×1350, story 1080×1920, etc. — **a definir**).

## Formato do arquivo de tokens (proposta)

JSON no formato do W3C Design Tokens (simples de ler por pessoas e pelo Motor KV):

```json
{
  "color": {
    "base":  { "pico-black": { "$value": "#000000", "$type": "color" } },
    "ink":   { "1": { "$value": "{color.base.pico-black}" } }
  },
  "motion": { "loop": { "default": { "$value": "4s", "$type": "duration" } } }
}
```

Valores aqui são só exemplo. Nenhum valor de marca foi decidido.

## Como o Motor KV usaria (a decidir)

- **Opção A — presets embutidos:** os tokens da Pico entram direto no código do Motor KV como paletas, estilos de
  texto e composições "Pico". Simples; mas mudar a marca exige nova versão do motor.
- **Opção B — importar tokens:** o Motor KV ganha "Importar sistema (JSON)". O arquivo de tokens mora nesta pasta.
  Mais flexível; um pouco mais de trabalho no motor.
- Recomendação: **começar por A** (rápido, testa a marca) e **migrar para B** quando os tokens estabilizarem.
