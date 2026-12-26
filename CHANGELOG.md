# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/). Versões seguem
`MAIOR.MENOR.CORREÇÃO` (regras em [docs/04-versionamento.md](docs/04-versionamento.md)).

## 0.13.3 — v18.3 (26/12/2026)
Interface refeita com a Taste Skill (`design-taste-frontend`, direção "worktop").
### Mudou
- O canvas ocupa a janela de ponta a ponta. Ferramentas presas à esquerda, linha do tempo embaixo, painéis à direita. Saíram a moldura bege e as caixas flutuantes.
- Uma barra em cima no lugar de duas, com **Exportar** sempre à vista. Prévia, grid, snap e zoom ficam na faixa sobre a arte.
- Tocar mora na linha do tempo. Com ela fechada, aparece a barra do loop.
- Fonte Instrument Sans em toda a interface, dentro do arquivo (licença em `motor-kv/OFL-InstrumentSans.txt`). Cinza neutro em volta da arte, no claro e no escuro.
- Rodapé só com ferramenta, seleção e fps. Tamanho da prévia e tempo por quadro foram para a dica do fps; camadas ficam no painel. A contagem do histórico saiu.
- Balão de novidade sem brilho e sem maiúsculas.
- Celular: a arte vem primeiro, ferramentas numa fita que rola, linha do tempo fechada até você abrir.
### Corrigido
- Em janelas de 1024 px, o fps cobria a barra de composições, e Snap e Semente ficavam cortados.
- Página com o idioma marcado (pt-BR) para leitores de tela.
### Limite conhecido
- Em janelas estreitas (por volta de 1024 px), o fim do cabeçalho da linha do tempo aparece rolando para o lado.

## 0.13.2 — v18.2 (26/12/2026)
### Corrigido (app)
- ProRes saía só com a matriz etiquetada como Rec. 709. Primárias e transferência ficavam como desconhecidas no FFmpeg 9. Agora as três saem.
- Cancelar o ProRes antes do primeiro quadro podia deixar o FFmpeg vivo. Ao fechar o app, ele esvaziava um arquivo exportado depois com o mesmo nome (visto no Linux).

## 0.13.1 — v18.1 (26/12/2026)
### Novo
- Dicas próprias nos botões, com o nome e o atalho.
- Ponto azul nas seções com algum valor fora do padrão. "Voltar ao padrão" só aparece nelas.
- Alvos de 44 px em telas de toque.
### Mudou
- Controles em uma linha (nome, controle, valor). O formato antigo volta em Preferências › Controles em uma linha.
- Nenhum texto da interface abaixo de 12 px; três pesos de fonte; sombras mais leves e nenhum desfoque de fundo.
- "Semente" sempre visível, alinhar com ícones, cadeado de verdade na paleta, fila vazia com atalho para Exportar.
### Corrigido
- Excluir uma composição guardada apagava na hora, sem perguntar e sem volta. Agora pede confirmação.
- A linha do tempo cortava o botão Gráfico e o zoom em telas de 1280 px.

## 0.13.0 — v18 (26/12/2026)
### Novo
- Lista de atalhos: menu Ajuda ou a tecla `?`.
- Vídeos com partículas e reação-difusão repetem sem corte: os últimos quadros se fundem com os primeiros.
- Transformar, Repetir e Simetria saem no SVG como curvas. No Lottie, só Transformar.
### Mudou
- "Mostrar ou esconder novidades" foi de Preferências para Ajuda. A Fila ganhou ícone próprio.
### Corrigido
- O Histórico de versões abria sem o cartão de fundo, com o texto solto sobre a tela.

## 0.12.0 — v17 (26/12/2026)
Todos os controles foram conferidos um por um: mudam a imagem, fecham o loop e se repetem iguais.
### Novo
- Título da janela com o nome do projeto e • quando falta salvar (veio da v13.2 feita no PC).
- App: as janelas de salvar abrem na última pasta usada.
- Quique com "Fechar o loop": sobe de novo no fim, sem corte. Projetos antigos continuam como eram.
- SVG, sequência SVG e Lottie dizem o nome de cada efeito que ficou de fora.
### Mudou
- Controles que não fazem nada na opção escolhida somem (por exemplo, Ângulo em Anéis). O ∿ sai dos controles em que daria saltos.
### Corrigido
- O ∿ não fazia nada em Fluxo, Autômato, Partículas e na velocidade da Reação-difusão.
- Gradiente espelhado com número ímpar de voltas dava um corte no fim do loop. Agora anda de duas em duas voltas.
- Quique e Mola não funcionavam em Opacidade, e a Mola em Escala encolhia demais o elemento.
- Exportar duas vezes uma camada de partículas ou reação-difusão podia dar vídeos diferentes.
- SVG com dois módulos vetoriais lia as cores erradas no de baixo.
- Linha do tempo: o cursor passava por cima dos comportamentos e o primeiro e o último número da régua saíam cortados.

## 0.11.0 — v16 (26/12/2026)
### Novo
- Cancelar uma exportação no meio, em todos os formatos e na fila. O aviso no alto mostra o quadro, o tempo que falta e o botão Cancelar.
### Mudou
- Durante a exportação o resto da tela fica parado, para nada mudar no meio do arquivo.
- Linha do tempo cerca de 10 vezes mais leve com muitos elementos (de 97 para 9 ms com 240 elementos, no computador de teste).
- Sequências PNG e SVG não ficam mais inteiras na memória. Acima de 4 GB, o limite do .zip, o Loopy avisa.
### Corrigido
- App: ao cancelar ou falhar, o ProRes pela metade é apagado depois que o FFmpeg fecha (no Windows ele podia ficar no disco).
- App: abrir um projeto pelo Windows durante uma exportação trocava o projeto no meio.
- Se o codificador de vídeo falhasse com a fila cheia, a exportação ficava esperando para sempre.

## 0.10.0 — v15 (26/12/2026)
### Novo
- Várias chaves de uma vez: retângulo em volta, Shift+clique, mover juntas, Alt+setas move um quadro (Shift ×10).
- Copiar, recortar e colar chaves, inclusive em outro elemento, a partir do tempo atual.
- Curva livre: alças no Gráfico para a chave selecionada (Shift deixa reta). A curva escolhida vale para todas as selecionadas.
- J e K vão para a chave anterior e a próxima.
### Mudou
- Com chaves selecionadas, Delete apaga as chaves, não o elemento.
- Clicar numa chave leva o tempo até ela; Shift+clique só soma à seleção.
### Corrigido
- Apagar, mover ou trocar a curva de uma chave podia criar outra chave no tempo atual.

## 0.9.0 — v14 (26/12/2026)
### Novo
- Pranchetas livres no canvas: arrastar o nome move, com encaixe nas vizinhas (Alt desliga, Shift prende num eixo).
- Ferramenta Prancheta (Shift+O): alças nas bordas mudam o tamanho com a medida ao vivo, e o desenho fica parado. Arrastar no vazio cria no lugar desenhado. Ctrl+D duplica e Delete exclui.
- "Tornar independente" numa composição usada em mais de um lugar.
- Painel Pranchetas com renomear, duplicar, excluir e "Organizar em fila".
### Mudou
- Clicar numa prancheta vizinha não mexe mais no zoom nem na posição da tela.
- As setas do painel mudam só a ordem (a mesma da exportação de todas), sem mover no canvas.
- Prancheta parada ou fora da tela não é redesenhada; com mais de três vizinhas animadas, elas se revezam na prévia.
- Elemento pode passar para uma prancheta em qualquer direção, mantendo lugar e tamanho.
- Estrutura do arquivo 11 (ADR-011). Projetos antigos abrem em fila. A v13.2 e as anteriores não abrem arquivos da v14.

## 0.8.0 — v13.2 (26/12/2026)
### Corrigido
- Vídeo, sequência, GIF, SVG em sequência e Lottie saem com as chaves animando.
- Ctrl+S grava um arquivo de verdade (no navegador baixa; no app grava sempre no mesmo arquivo, com "Salvar como…").
- Projeto, histórico e imagens guardados no banco do navegador, num registro só, com aviso se faltar espaço (ADR-009).
- Trocar de prancheta e fechar em seguida não perde mais nada.
- Desfazer vale para o projeto inteiro: mover entre pranchetas, criar, excluir, renomear, reordenar e abrir projeto.
- Abrir outro projeto guarda antes uma versão do atual; arquivo com defeito não mexe no que está aberto.
- Imagens ficam no projeto e vão dentro do `.motorkv.json`.
- Atalhos Ctrl+Alt+D e Ctrl+Alt+Y; Ctrl+Z e Espaço funcionam depois de mexer em sliders e botões.
- MP4 limitado ao tamanho que o formato aceita; GIF de 30 quadros por segundo na velocidade certa; ProRes convertido e etiquetado em Rec. 709; fila mostra "falhou" quando falha; SVG com máscara e recorte.
- Prévia leve; elemento com chaves arrastado enquanto toca; exclusão de composição em uso avisa onde ela aparece.
### Mudou
- MP4, WebM e GIF funcionam sem internet (bibliotecas dentro do arquivo, ADR-010).
- Exportar vem primeiro no painel, com o botão sempre à vista; textos de 11 px ou mais; contraste maior; nomes inteiros na faixa de painéis; painel Cartaz agora se chama Documento; duração só na linha do tempo; um balão de novidade por vez; celular sem estourar a largura.
### Novo
- Ver todas as pranchetas (Ctrl+Alt+0). Renomear prancheta com clique duplo no nome. Fila do app pergunta a pasta uma vez só.
- Testes automáticos em `testes/` (`npm test`).

## 0.7.3 — v13.1.2 (19/12/2026)
- App abre o projeto clicado duas vezes no Windows.

## 0.7.2 — v13.1.1 (19/12/2026)
- Corrige quebra ao reabrir com projeto salvo (menus sumiam).

## 0.7.1 — v13.1 (19/12/2026)
- Modo escuro; botão Novidades liga/desliga os balões.

## 0.7.0 — v13 (19/12/2026)
- App local (Electron) com exportação ProRes pelo FFmpeg do computador; coluna de pai na timeline.

## 0.6.1 — v12.4 (19/12/2026)
- Curva procedural na timeline, cronômetro em contorno e cores, coluna de máscara.

## 0.6.0 — v12.3 (19/12/2026)
- Números arrastáveis, nulos, parenting com espiral, ícones por tipo, objeto em Propriedades, contorno tracejado.

## 0.5.2 — v12.2.1 (19/12/2026)
- Histórico de versões automático; caminho de contexto no topo do canvas.

## 0.5.1 — v12.2 (19/12/2026)
- Pranchetas de formatos diferentes ao vivo; menus em linha própria; faixa reordenável; área de trabalho na régua.

## [Não lançado]

## [0.5.0] — 2026-12-19

### Adicionado
- Motor KV v11.3–v12: medidor de FPS, pré-comp em 4 níveis, preview leve, pré-comp vetorial, canvas com pranchetas (ADR-008).

## [0.4.2] — 2026-12-18

### Adicionado
- Motor KV v11.2: fila de exportação.

## [0.4.1] — 2026-12-18

### Adicionado
- Motor KV v11.1: pré-composição (composição dentro de composição) e painel Projeto.

## [0.4.0] — 2026-12-18

### Adicionado
- Motor KV v11: composições com duração em segundos, timeline com camadas e entrada/saída, zoom no tempo, painel Efeitos, 16 modos de mesclagem.

## [0.3.0] — 2026-12-18

### Adicionado
- Motor KV v10: várias pranchetas, barra de menus, projeto schema 8 com pranchetas.

## [0.2.1] — 2026-12-18

### Adicionado
- Motor KV v9.1: exportação de animação vetorial em sequência SVG (.zip) e Lottie (.json).

## [0.2.0] — 2026-12-18

### Adicionado
- Motor KV v9: módulo vetorial (pontos, pixel, dither Bayer/Floyd, ASCII, emoji, linhas) que lê as camadas abaixo e exporta em SVG.

## [0.1.1] — 2026-12-18

### Adicionado
- Motor KV v8.1: comportamentos (oscilar, ruído, aleatório, quique, mola, squash e stretch) e membro rubber hose.

## [0.1.0] — 2026-12-18

### Adicionado
- Motor KV v8: linha do tempo com réguas em frames/segundos/batidas, FPS, BPM, loop em batidas; keyframes por elemento com chave automática; editor de gráfico com 6 curvas.

## [0.0.6] — 2026-12-18

### Adicionado
- Motor KV v7.3: balões laranja "Novo" com tutorial de uma linha para cada novidade; botão Novidades.

## [0.0.5] — 2026-12-18

### Adicionado
- Motor KV v7.1: grupos de elementos (Ctrl+G) e pastas de camadas.
- Motor KV v7.2: painéis encaixáveis (coluna da direita) e faixa de ícones com painéis minimizados.

## [0.0.4] — 2026-12-18

### Alterado
- Motor KV v7.0.1: interface v2 (sans na interface, números em mono, cantos arredondados, sliders e interruptores novos, barra de cima numa linha).

## [0.0.3] — 2026-12-18

### Adicionado
- Motor KV v7: documento em px/mm/cm com dpi e presets; resolução de exportação separada; área de trabalho em volta da prancheta; PNG e sequência com fundo transparente; PNG com dpi gravado; SVG em mm/cm; Salvar/Abrir `.motorkv.json` (schema 7).
- `motor-kv/versoes/motor-kv-v7.html` e `motor-kv/amostras/`.

## [0.0.2] — 2026-12-18

### Adicionado
- Motor KV v6.1: painel Exportar com PNG, sequência PNG (.zip), MP4, WebM VP9, GIF e SVG vetorial; escolha de fps, resolução e duração.
- `motor-kv/versoes/motor-kv-v6.1.html`.

## [0.0.1] — 2026-12-18

### Adicionado
- `motor-kv/index.html` (Motor KV v6, versão atual) e `motor-kv/versoes/` com v5 e v6.
- Motor KV v6: preview de cada fonte no seletor de fontes.
- `docs/adr/ADR-002-versionamento-local-e-artefato.md` (aceito) e `docs/06-plano-v6.md`.

## [0.0.0] — 2026-12-18

Organização: pasta do projeto e documentação de base. Nenhuma decisão de marca ainda.

### Adicionado
- `CLAUDE.md` (contexto), `PROGRESSO.md` (diário), `HANDOFF.md` (fila de pedidos), `README.md`.
- `docs/01-contexto.md` a `docs/05-fundacoes.md`.
- `docs/adr/ADR-000-template.md` e `docs/adr/ADR-001-motor-kv-como-base.md` (proposto).
