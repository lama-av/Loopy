# ADR-002 — Motor KV: arquivo local é a fonte, artefato é a vitrine

**Status:** Aceito (18/12/2026)

## Contexto
Até a v5, o Motor KV existia só no artefato do claude.ai. O Raphael quer duas coisas ao mesmo tempo:
ter o código versionado no computador e continuar abrindo o motor pelo link do Claude, de qualquer lugar.

## Decisão
- O arquivo `motor-kv/index.html` nesta pasta é a **fonte da verdade** (sempre a versão atual).
- Cada versão fechada ganha uma cópia congelada em `motor-kv/versoes/motor-kv-vN.html`.
- O artefato (https://claude.ai/artifact/KWkyFTRQuMMoiiWj2M5aE7) é **republicado a partir do arquivo local**,
  nunca editado à parte. Toda mudança: edita o local → testa → atualiza o artefato → copia para `versoes/`.
- A v5 local foi conferida byte a byte com o artefato (sha256 `4ed4832f…c627c9`).

## Consequências
- Dá para abrir o motor offline (duplo clique no `index.html`). Fora do claude.ai, o download usa o
  modo alternativo (janela com o arquivo) e o MP4 precisa de internet para o `mp4-muxer`.
- Se alguém mexer direto no artefato, essa mudança tem de ser trazida de volta para o local antes da próxima edição.
- Git é opcional e pode vir depois (VS Code), sem mudar este fluxo.
