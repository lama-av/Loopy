# ADR-001 — Motor KV como base do design system

- **Status:** Proposto
- **Data:** 18/12/2026
- **Quem decidiu:** proposta do Claude, aguardando o Raphael

## Contexto
O Raphael quer que o Motor KV vire o design system da Pico. O Motor KV já tem tintas por papel, grid, loop,
fonte variável e composições salvas. Falta definir **onde os valores da marca moram** e como o motor os usa.
Hoje o código do Motor KV existe só no artefato do claude.ai.

## Decisão (proposta)
1. As **decisões** da marca ficam nesta pasta (`docs/05-fundacoes.md`).
2. Os **valores** ficam num arquivo de tokens (`tokens.json`, formato W3C Design Tokens) nesta pasta.
3. Primeiro os tokens entram no Motor KV **como presets embutidos** (Opção A). Quando estabilizarem, o motor
   ganha **"Importar sistema (JSON)"** (Opção B).
4. Uma cópia do código do Motor KV passa a ser guardada nesta pasta a cada versão (a confirmar, pergunta P2).

## Opções consideradas
| Opção | A favor | Contra |
| --- | --- | --- |
| A — presets embutidos no motor | Rápido; testa a marca já | Mudar a marca exige nova versão do motor |
| B — motor importa `tokens.json` | Marca e ferramenta separadas; outras ferramentas (SINAL) podem ler o mesmo arquivo | Mais trabalho no motor |
| C — só documento, sem tokens | Nenhum código | Ninguém garante que o motor siga o documento |

## Consequências
- O mesmo `tokens.json` pode servir ao SINAL e ao GRÃO no futuro, deixando a família Pico coerente.
- Precisamos manter o arquivo de tokens e os presets do motor em sincronia até a Opção B existir.
