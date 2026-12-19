# 02 — Escopo e perguntas abertas

**Resumo:** o design system cobre a aparência e o movimento do conteúdo da Pico. Ainda não sabemos os dados
da marca (cores, fonte final, logo) nem onde o sistema mora. Essas são as primeiras perguntas.

## O que entra

- **Fundações (perceptual):** cor, tipografia variável, grid e diagramação, textura (grão, retícula, dithering),
  movimento (loop, durações, curvas), voz dos textos.
- **Peças (funcional):** estilos de texto prontos, composições-modelo por formato (post, story, cartaz, vídeo),
  paletas da marca, presets do Motor KV, uso do logo.
- **Regras de uso:** o que pode e o que não pode, com exemplos.

## O que não entra (por enquanto)

- Interface de site ou app (botões, formulários). Se um dia o site da Pico usar o sistema, abrimos essa parte.
- Reescrever o Motor KV. O sistema se apoia nele; melhorias no motor viram pedidos no `HANDOFF.md`.

## Perguntas abertas

| # | Pergunta | Por que importa | Estado |
| --- | --- | --- | --- |
| P1 | O sistema mora **dentro** do Motor KV (presets da marca) ou num arquivo de tokens separado que o Motor KV lê? | Define a arquitetura. Proposta no ADR-001. | aberta |
| P2 | Trazemos o código do Motor KV v5 para esta pasta (cópia de segurança + versionamento)? | Hoje ele só existe no artefato; se o artefato se perder, perde tudo. | aberta |
| P3 | Qual é a fonte da Pico em exploração? Quais eixos ela tem? É própria ou do Google Fonts? | A tipografia é o centro da marca. | aberta |
| P4 | Quais são as cores da Pico? Já existe logo? | Fundação de cor e marca. | aberta |
| P5 | Onde o conteúdo é publicado e em quais formatos? (Instagram post/story/reels, cartaz A3, vídeo 16:9, TV de tubo) | Define os modelos de composição. | aberta |
| P6 | O sistema se alinha à direção visual do SINAL (preto e branco, mono, cantos retos) ou é outra coisa? | Coerência entre ferramentas da Pico. | aberta |
| P7 | Precisamos de `.docx` por versão, como no GRÃO e no SINAL? | Preferência registrada nos outros projetos. | assumido sim |
