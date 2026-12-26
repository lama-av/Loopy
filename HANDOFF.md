# HANDOFF.md — pedidos de implementação

Ponte entre as conversas:

- **claude.ai (chat):** onde o Raphael testa, dá feedback e decide UI/UX. Cada decisão vira um **pedido** aqui.
- **VS Code (Claude Code):** onde os pedidos viram código. Não reabra o design: implemente o que está escrito.
  Se algo for impossível, ambíguo ou contrariar o `CLAUDE.md`, anote em **Dúvidas do VS Code** e pare.

## Como usar

1. Leia o `CLAUDE.md`, o `PROGRESSO.md` e depois este arquivo, de cima para baixo.
2. Pegue os pedidos **A fazer** por prioridade (P1 antes de P2).
3. Para cada pedido: marque **Fazendo**; faça só o que está em **O que fazer**; confira **Pronto quando**;
   adicione uma linha no `CHANGELOG.md` e uma entrada no `PROGRESSO.md`; marque **Feito** e preencha
   **Resposta** (o que mudou, arquivos, o que ficou de fora, **o que testar**).
4. Nunca apague pedidos feitos. Quando **Feitos** ficar longo, mova para `docs/handoff-arquivo.md`.

## Modelo de pedido

```markdown
### #000 — Título curto
- **Status:** A fazer · **Prioridade:** P1 (bloqueia) | P2 (melhora clara) | P3 (detalhe)
- **Versão alvo:** 0.x.0
- **Origem:** pedido do Raphael | teste de DD/MM
- **Problema:** o que acontece hoje e por que atrapalha.
- **O que fazer:**
  - comportamento esperado, do ponto de vista de quem usa; valores concretos.
- **Não fazer:** limites.
- **Pronto quando:**
  - [ ] critério verificável
- **Arquivos prováveis:** `...`
- **Resposta:** _(preenchido por quem implementou)_
```

---

## Fila

> **Estado (26/12/2026):** v13.2 feita (#001 a #012, em **Feitos**). v14 (#013) e v15 (#014) feitas. v16 (#015) e v17 (#016) e v18 (#017) e v18.1 (#018), v18.2 (#019) e v18.3 (#020) feitas. Próximo: v19, conforme `docs/04-versionamento.md`.
> A marca Pico está fora do plano por enquanto (decisão do Lama, 25/12).

_(nenhum)_

## Dúvidas do VS Code

_(nenhuma)_

## Feitos

### #020 — Interface com a Taste Skill
- **Status:** Feito (v18.3, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v18.3
- **Origem:** pedido do Lama, 25/12/2026
- **Pronto quando:**
  - [x] nada das bordas cobre a arte em 1440, 1280 e 1024
  - [x] Exportar sempre à vista
  - [x] claro, escuro e celular conferidos
- **Resposta:** bloco de estilo "v18.3" no fim do `ui-v2` e controles reagrupados no HTML (`.bar`, `.vbar`, `.transp`). Os ids não mudaram.

### #019 — Cor e cancelamento do ProRes
- **Status:** Feito (v18.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v18.2
- **Origem:** teste do app no Windows
- **Pronto quando:**
  - [x] matriz, primárias e transferência saem como bt709
  - [x] nenhum FFmpeg sobra depois de cancelar
- **Resposta:** `setparams` no filtro e `SIGKILL` no cancelamento, em `app/main.js`.

### #018 — Interface mais limpa
- **Status:** Feito (v18.1, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v18.1
- **Origem:** pedido do Lama por voz
- **Pronto quando:**
  - [x] controles em uma linha, com volta em Preferências
  - [x] nenhum texto abaixo de 12 px
  - [x] dicas com atalho e marca do que foi alterado
- **Resposta:** estilos no bloco "v18.1" do fim do CSS; a dica usa o `title` do elemento e o devolve ao fechar; atalho vai depois de " · ".

### #017 — Revisão de uso
- **Status:** Feito (v18, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v18
- **Origem:** plano até a v20 e lista "Onde dá para melhorar"
- **O que fazer:** percorrer o caminho completo, listar os atalhos, fechar o loop das simulações, levar mais efeitos ao SVG.
- **Pronto quando:**
  - [x] a emenda do loop não passa do passo normal entre dois quadros
  - [x] o SVG dos três efeitos bate com a tela
- **Resposta:** `simKeep` e `simBlend` guardam e fundem os quadros por camada; `layerMat`, `repTiles` e `svgFx` montam o SVG; `KEYS` é a lista de atalhos (atalho novo entra lá).

### #016 — Conferir cada ferramenta e juntar a v13.2 do PC
- **Status:** Feito (v17, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v17
- **Origem:** pedido do Lama (25/12): ferramentas funcionando e testadas
- **O que fazer:** testar cada efeito, gerador, módulo e controle; corrigir; trazer o que só existia no PC.
- **Pronto quando:**
  - [x] a auditoria passa sem achados
  - [x] nada da v13.2 do PC ficou de fora
- **Resposta:** `testes/auditoria/*.js` varre as listas `LSECS`, `ESECS`, `CSECS`, `BTYPES` e `GMODS`, então um controle novo entra sozinho. `lpOf` entrega os valores já animados aos geradores de processador; `NOMOD` lista os que não aceitam ∿; `PROJ` cuida do título.

### #015 — Velocidade e cancelar exportação
- **Status:** Feito (v16, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v16
- **Origem:** plano até a v20
- **O que fazer:** medir projetos grandes, deixar mais leve o que pesar, cancelar uma exportação no meio.
- **Pronto quando:**
  - [x] cancelar funciona em todos os formatos e na fila, sem mudar o projeto
  - [x] a linha do tempo aguenta centenas de elementos
- **Resposta:** `EXPJ` é a exportação em andamento; `runFrames` para com `CANCEL()` e `expFail` separa cancelamento de falha. A lista de pais só é montada ao abrir. Oito testes "015".

### #014 — Várias chaves e curva com alças
- **Status:** Feito (v15, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v15
- **Origem:** plano até a v20
- **O que fazer:** selecionar, mover, copiar e apagar várias chaves; curva livre no Gráfico.
- **Pronto quando:**
  - [x] mover, colar e apagar valem para todas as selecionadas e voltam com um Ctrl+Z
- **Resposta:** `TLU.ks` guarda as chaves selecionadas; `keysDone` fecha toda mudança (recalcula o quadro antes de guardar); `bezF` e `EASEC` cuidam da curva. Quatro testes "014".

### #013 — Pranchetas livres
- **Status:** Feito (v14, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v14
- **Origem:** ADR-008 e pedido do Lama de 19/12
- **O que fazer:** posição livre no canvas (x, y; estrutura 11, com migração lado a lado); redimensionar pelas bordas; "Tornar independente"; renomear, duplicar e excluir no painel; não redesenhar pranchetas paradas ou fora da tela (`renderOthers` redesenha todas a cada quadro).
- **Pronto quando:**
  - [x] projeto da v13 abre com a mesma aparência
- **Resposta:** x, y e cw por prancheta (`posOf`, `prPlace`, `relOf`), vista presa ao canvas (`cvGet`, `cvSet`), `prResize` e `scaleEl` para mudar a moldura sem mexer no desenho, `detachComp` e `isStill`/`prSeen` para não redesenhar à toa. ADR-011. Oito testes "013".

### #001 — Exportar aplica as chaves
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Elemento com chaves sai parado em vídeo e sequência quando a prancheta não tem outra composição dentro. `runFrames` muda `phase` e chama `renderFrame`, mas nunca `applyKeys`; `loop()` não roda com `busy`. Com pré-comp funciona porque `renderPrecomps` chama `applyKeys`.
- **O que fazer:** aplicar as chaves em cada quadro (inclusive no aquecimento) e voltar ao tempo original no fim.
- **Pronto quando:**
  - [x] retângulo com X de 0 a 700 em 12 quadros gera 12 imagens diferentes, com e sem pré-comp
- **Onde:** runFrames
- **Resposta:** `runFrames` aplica as chaves em cada quadro (também no aquecimento) e volta ao tempo de antes. Testar: exportar um GIF pequeno de um elemento com chaves.

### #002 — Salvar grava arquivo de verdade
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Fora do artefato, `offer(...,"json")` mostra um texto para copiar; PNG não tem botão de baixar.
- **O que fazer:** navegador: baixar direto. App: janela de salvar na primeira vez, depois Ctrl+S grava no mesmo arquivo; "Salvar como…" no menu.
- **Pronto quando:**
  - [x] Ctrl+S gera um `.motorkv.json` que reabre igual, no navegador e no app; PNG tem Baixar
- **Onde:** offer, saveProject, app/main.js, app/preload.js
- **Resposta:** Navegador baixa direto; imagem e vídeo mostram prévia com **Baixar**. App: `project:save/open/opened` em `app/main.js`; o caminho fica só no programa. Desfazer a abertura de um projeto esquece o caminho, para não gravar por cima do arquivo errado.

### #003 — Avisar e não perder quando o espaço enche
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `LS.set` engole o erro, então o aviso de `boardsPersist` e o corte do histórico em `histSnap` nunca disparam.
- **O que fazer:** guardar projeto, histórico e imagens em IndexedDB, com migração do que está no localStorage; avisar se falhar.
- **Pronto quando:**
  - [x] com o localStorage cheio, o projeto é salvo ou aparece aviso
- **Onde:** LS, saveSoon, boardsPersist, histSnap
- **Resposta:** IndexedDB (`STORE`, `kvPut`), migração do localStorage e aviso se faltar espaço. ADR-009.

### #004 — Troca de prancheta grava tudo junto
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** A lista é gravada na hora com `data:null` na aberta, mas o estado dela só vai 600 ms depois. Fechar nesse intervalo perde a prancheta aberta.
- **O que fazer:** gravar lista e estado juntos na troca; gravar o pendente ao fechar a página.
- **Pronto quando:**
  - [x] trocar e recarregar em 100 ms mantém as duas
- **Onde:** switchBoard, boardsPersist, saveSoon
- **Resposta:** Lista e conteúdo no mesmo registro (`projRecord`); cópia de emergência ao fechar a página (`saveOnExit`).

### #005 — Desfazer do projeto inteiro
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `checkTransfer` muda a outra prancheta fora do histórico: desfazer duplica o elemento. `boardLoad` zera o histórico.
- **O que fazer:** histórico que guarda as pranchetas afetadas; trocar de prancheta não apaga.
- **Pronto quando:**
  - [x] mover entre pranchetas e desfazer deixa o elemento só na origem
- **Onde:** HIST, checkTransfer, boardLoad, deleteBoard
- **Resposta:** Cada passo guarda o projeto inteiro (`snapNow`, `restoreSnap`). Mover um elemento com chaves entre pranchetas leva as chaves para o lugar certo.

### #006 — Abrir projeto guarda o atual antes
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `openProject` substitui sem aviso nem cópia (também no duplo clique do app).
- **O que fazer:** guardar no histórico antes de abrir e dizer isso no aviso.
- **Pronto quando:**
  - [x] abrir outro projeto cria uma entrada com o anterior
- **Onde:** openProject
- **Resposta:** `openProject` confere o arquivo antes, guarda uma versão e Ctrl+Z volta.

### #007 — Imagem fica no projeto
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `L._img` vive só na memória: some ao trocar de prancheta e não vai no arquivo.
- **O que fazer:** guardar a imagem junto do projeto e no `.motorkv.json`.
- **Pronto quando:**
  - [x] trocar, recarregar e reabrir o arquivo mantêm a imagem
- **Onde:** control(file), freeLayer, serial, normalize
- **Resposta:** `p.img` guarda o id; o arquivo da imagem mora no banco e vai em `images` no `.motorkv.json`. Maior que 4096 px é reduzida. Limpeza das que ninguém usa depois de um dia.

### #008 — Atalhos e teclado
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Os atalhos Ctrl+Alt+D/Y são registrados dentro de `openPicker` (só valem depois de abrir o seletor, e acumulam); o atalho de duplicar ignora o Alt. `typing` inclui `input[type=range]`, então Ctrl+Z e Espaço morrem depois de mexer num slider.
- **O que fazer:** registrar uma vez, checar Alt e tratar só campos de texto como digitação.
- **Pronto quando:**
  - [x] os três casos funcionam sem abrir o seletor
- **Onde:** openPicker, keydown
- **Resposta:** Registrados uma vez no teclado principal; `isText` separa campo de texto de slider, caixa e botão.

### #009 — Outros defeitos de exportação
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** MP4 em A3 passa do limite do H.264; ProRes sem etiqueta de cor bt709; GIF de 30 fps toca a 33; fila marca "pronto" quando falha (os exportadores engolem o erro); SVG sem máscara e recorte; MP4/WebM/GIF dependem do jsdelivr.
- **O que fazer:** limitar o tamanho padrão; converter e etiquetar bt709 no FFmpeg; distribuir o atraso do GIF entre quadros; exportadores devolverem sucesso ou erro; máscara no SVG; bibliotecas dentro do arquivo.
- **Pronto quando:**
  - [x] cada caso com teste
- **Onde:** exportCodec, exportGIF, queueRun, svgString, app/main.js
- **Resposta:** `mp4Fits`/`expScale`, atraso do GIF em centésimos, bt709 no FFmpeg, exportadores devolvem se deu certo, `<mask>` no SVG (camada geradora como máscara fica de fora e o aviso diz), bibliotecas embutidas (ADR-010).

### #010 — Outros defeitos de edição
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Prévia leve é desfeita por `loop()` (chama `setSize` com a qualidade cheia); `#loop` não passa por `setDuration`; mover elemento com chaves tocando é descartado; excluir composição em uso deixa referência órfã.
- **O que fazer:** respeitar a prévia leve no loop; usar `setDuration`; pausar ao arrastar; avisar onde a composição é usada.
- **Pronto quando:**
  - [x] cada caso com teste
- **Onde:** loop, prevLite, setDuration, deleteBoard
- **Resposta:** Os quatro casos corrigidos. Excluir composição tira as referências e volta com Ctrl+Z.

### #011 — Polimento de UI e UX
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Botão Exportar fora da tela; textos de 9 a 10,5 px; barra de status com contraste 2,28; abas em duas linhas; "sem máscara" cortado; nomes misturados; itens repetidos no menu Janela; três balões de uma vez; 390 px estoura a largura.
- **O que fazer:** Exportar primeiro e botão fixo; texto de 11 px ou mais; contraste de 4,5 ou mais; abas em uma linha; um nome por coisa; "Ver todas" as pranchetas; um balão por vez. Celular por último.
- **Pronto quando:**
  - [x] conferido em 1280 e 1440 px, claro e escuro
- **Onde:** motor-kv/index.html (CSS, buildExportar, MENUS, placeNews)
- **Resposta:** Conferido em 1280 e 1440 px, claro e escuro, e 390 px sem estourar. No celular alguns controles da linha do tempo ficam escondidos.

### #012 — Testes no repositório
- **Status:** Feito (v13.2, 26/12/2026) · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Os testes das versões anteriores não estão no repositório.
- **O que fazer:** testes Playwright dos pedidos 001 a 010 em `testes/`.
- **Pronto quando:**
  - [x] rodam com um comando e estão no LEIA-ME
- **Onde:** testes/
- **Resposta:** `testes/rodar.js`: `npm install` e `npm test` dentro de `testes/`. Ver `testes/LEIA-ME.md`.
