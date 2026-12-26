# ADR-010 — Bibliotecas de vídeo e GIF dentro do index.html

- **Status:** aceito em 26/12/2026, dentro da v13.2 aprovada pelo Lama.

## Contexto

MP4, WebM e GIF baixavam bibliotecas da internet na hora. Sem rede, ou com o site bloqueado, a exportação falhava.

## Decisão

mp4-muxer 5.2.2, webm-muxer 5.1.4 e gifenc 1.0.3 (licença MIT, aviso mantido) entram minificadas no próprio `index.html`, cerca de 70 KB.
O motor continua num arquivo só.

## Consequências

- Exporta sem internet, no navegador, no artefato e no app.
- Atualizar uma biblioteca é trocar o bloco dela no começo do arquivo.
- As fontes do Google continuam precisando de internet.
