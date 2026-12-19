# ADR-003 — Arquivo de projeto `.motorkv.json` com versão e migrações

- **Status:** Aceito
- **Data:** 18/12/2026
- **Quem decidiu:** Raphael (formato e "já na v7"), sobre proposta do Claude (`docs/07-system-design.md`, seções 4 e 8)

## Contexto
O Motor KV salva o estado só no navegador (`localStorage`, chaves `motorkv4:*`) e sem número de versão. O
`normalize()` adivinha de qual versão o dado veio ("se não tem grid, é v3"). A v7 (prancheta), a v7.1 (grupos) e
a v8 (timeline) mudam a estrutura; cada adivinhação a mais é risco de perder cartazes salvos.

## Decisão
- O projeto é salvo num arquivo **`.motorkv.json`**: JSON comum, legível por qualquer editor ou código JavaScript.
  Botões Salvar e Abrir entram na v7; na v10 vão para o menu Arquivo.
- O arquivo leva **`schema`** (número da estrutura, começa em 7) e `app` (versão do motor que salvou).
- Ao abrir, o motor aplica **migrações em cadeia** (`3→4`, `4→5`, … `6→7`), cada uma pequena. Sem `schema` = 3 ou 4,
  detectado como hoje. O `normalize` vira o último passo (preencher padrões), não o adivinhador.
- Configurações da tela (`quality`, `guides`, `snap`, `active`, zoom) ficam em `ui`, fora do desfazer e fora do
  que o arquivo considera "a peça".
- Um arquivo de amostra por versão em `motor-kv/amostras/` para testar as migrações.
- O `localStorage` continua só para salvamento automático e lista de cartazes (chaves `motorkv7:*`, lendo as antigas).

## Opções consideradas
| Opção | A favor | Contra |
| --- | --- | --- |
| `.motorkv.json` | Abre em qualquer lugar; o nome diz que é do motor | Nome com dois pontos |
| `.json` puro | Mais simples | Some no meio de outros JSON |
| `.motorkv` (formato próprio) | Ícone/associação própria no futuro | Esconde que é JSON; editores não reconhecem |
| Só `localStorage` (hoje) | Nada a fazer | Limpar o navegador apaga tudo; sem levar para outro PC |

## Consequências
- Cartazes viram arquivos de verdade: backup, troca entre computadores, leitura por outras ferramentas (SINAL, GRÃO).
- Toda mudança de estrutura passa a exigir: subir `schema`, escrever a migração, guardar uma amostra.
- Rever quando houver muitos projetos: talvez IndexedDB para a lista de cartazes (limite de 5–10 MB do `localStorage`).
