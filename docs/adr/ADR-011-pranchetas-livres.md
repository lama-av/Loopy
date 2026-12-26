# ADR-011 — Lugar e tamanho das pranchetas no canvas

- **Status:** aceito em 26/12/2026 (pedido #013, decisão do Lama em ADR-008).
- **Complementa:** ADR-008.

## Contexto

As pranchetas ficavam em fila, todas com a mesma largura. Por dentro, cada uma mede 1080 de largura, seja qual for o documento.

## Decisão

- Cada prancheta guarda `x`, `y` (canto de cima) e `cw` (largura com que aparece no canvas). A altura vem da proporção do documento.
- Por dentro continua com 1080. Mudar a largura pela borda recalcula posições, tamanhos, medidas em px e chaves dos elementos, para o desenho ficar parado.
- Estrutura do arquivo 11. Quem não tem posição entra na fila, com 160 de espaço, como na v13.
- A ordem da lista vale para exportar todas; não depende da posição.

## Consequências

- Exportação, efeitos e geradores não mudaram: eles não conhecem `cw`.
- Trocar o formato no painel Documento mantém `cw`: a prancheta aparece com a mesma largura.
- Camada geradora preenche a prancheta, então muda junto quando a largura muda.
- Arquivos da v14 não abrem na v13.2, que avisa que o projeto é de uma versão mais nova.
