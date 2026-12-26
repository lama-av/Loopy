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

> **Estado (25/12/2026):** revisão da v13.1.2 feita. **Aguardando o ok do Lama para começar a v13.2.** Depois: v14 (pranchetas)
> e v15 (presets da Pico, depende de `docs/05-fundacoes.md`).

### #001 — Exportar aplica as chaves
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Elemento com chaves sai parado em vídeo e sequência quando a prancheta não tem outra composição dentro. `runFrames` muda `phase` e chama `renderFrame`, mas nunca `applyKeys`; `loop()` não roda com `busy`. Com pré-comp funciona porque `renderPrecomps` chama `applyKeys`.
- **O que fazer:** aplicar as chaves em cada quadro (inclusive no aquecimento) e voltar ao tempo original no fim.
- **Pronto quando:**
  - [ ] retângulo com X de 0 a 700 em 12 quadros gera 12 imagens diferentes, com e sem pré-comp
- **Onde:** runFrames
- **Resposta:** _(a preencher)_

### #002 — Salvar grava arquivo de verdade
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Fora do artefato, `offer(...,"json")` mostra um texto para copiar; PNG não tem botão de baixar.
- **O que fazer:** navegador: baixar direto. App: janela de salvar na primeira vez, depois Ctrl+S grava no mesmo arquivo; "Salvar como…" no menu.
- **Pronto quando:**
  - [ ] Ctrl+S gera um `.motorkv.json` que reabre igual, no navegador e no app; PNG tem Baixar
- **Onde:** offer, saveProject, app/main.js, app/preload.js
- **Resposta:** _(a preencher)_

### #003 — Avisar e não perder quando o espaço enche
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `LS.set` engole o erro, então o aviso de `boardsPersist` e o corte do histórico em `histSnap` nunca disparam.
- **O que fazer:** guardar projeto, histórico e imagens em IndexedDB, com migração do que está no localStorage; avisar se falhar.
- **Pronto quando:**
  - [ ] com o localStorage cheio, o projeto é salvo ou aparece aviso
- **Onde:** LS, saveSoon, boardsPersist, histSnap
- **Resposta:** _(a preencher)_

### #004 — Troca de prancheta grava tudo junto
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** A lista é gravada na hora com `data:null` na aberta, mas o estado dela só vai 600 ms depois. Fechar nesse intervalo perde a prancheta aberta.
- **O que fazer:** gravar lista e estado juntos na troca; gravar o pendente ao fechar a página.
- **Pronto quando:**
  - [ ] trocar e recarregar em 100 ms mantém as duas
- **Onde:** switchBoard, boardsPersist, saveSoon
- **Resposta:** _(a preencher)_

### #005 — Desfazer do projeto inteiro
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `checkTransfer` muda a outra prancheta fora do histórico: desfazer duplica o elemento. `boardLoad` zera o histórico.
- **O que fazer:** histórico que guarda as pranchetas afetadas; trocar de prancheta não apaga.
- **Pronto quando:**
  - [ ] mover entre pranchetas e desfazer deixa o elemento só na origem
- **Onde:** HIST, checkTransfer, boardLoad, deleteBoard
- **Resposta:** _(a preencher)_

### #006 — Abrir projeto guarda o atual antes
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `openProject` substitui sem aviso nem cópia (também no duplo clique do app).
- **O que fazer:** guardar no histórico antes de abrir e dizer isso no aviso.
- **Pronto quando:**
  - [ ] abrir outro projeto cria uma entrada com o anterior
- **Onde:** openProject
- **Resposta:** _(a preencher)_

### #007 — Imagem fica no projeto
- **Status:** A fazer · **Prioridade:** P1
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** `L._img` vive só na memória: some ao trocar de prancheta e não vai no arquivo.
- **O que fazer:** guardar a imagem junto do projeto e no `.motorkv.json`.
- **Pronto quando:**
  - [ ] trocar, recarregar e reabrir o arquivo mantêm a imagem
- **Onde:** control(file), freeLayer, serial, normalize
- **Resposta:** _(a preencher)_

### #008 — Atalhos e teclado
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Os atalhos Ctrl+Alt+D/Y são registrados dentro de `openPicker` (só valem depois de abrir o seletor, e acumulam); o atalho de duplicar ignora o Alt. `typing` inclui `input[type=range]`, então Ctrl+Z e Espaço morrem depois de mexer num slider.
- **O que fazer:** registrar uma vez, checar Alt e tratar só campos de texto como digitação.
- **Pronto quando:**
  - [ ] os três casos funcionam sem abrir o seletor
- **Onde:** openPicker, keydown
- **Resposta:** _(a preencher)_

### #009 — Outros defeitos de exportação
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** MP4 em A3 passa do limite do H.264; ProRes sem etiqueta de cor bt709; GIF de 30 fps toca a 33; fila marca "pronto" quando falha (os exportadores engolem o erro); SVG sem máscara e recorte; MP4/WebM/GIF dependem do jsdelivr.
- **O que fazer:** limitar o tamanho padrão; converter e etiquetar bt709 no FFmpeg; distribuir o atraso do GIF entre quadros; exportadores devolverem sucesso ou erro; máscara no SVG; bibliotecas dentro do arquivo.
- **Pronto quando:**
  - [ ] cada caso com teste
- **Onde:** exportCodec, exportGIF, queueRun, svgString, app/main.js
- **Resposta:** _(a preencher)_

### #010 — Outros defeitos de edição
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Prévia leve é desfeita por `loop()` (chama `setSize` com a qualidade cheia); `#loop` não passa por `setDuration`; mover elemento com chaves tocando é descartado; excluir composição em uso deixa referência órfã.
- **O que fazer:** respeitar a prévia leve no loop; usar `setDuration`; pausar ao arrastar; avisar onde a composição é usada.
- **Pronto quando:**
  - [ ] cada caso com teste
- **Onde:** loop, prevLite, setDuration, deleteBoard
- **Resposta:** _(a preencher)_

### #011 — Polimento de UI e UX
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Botão Exportar fora da tela; textos de 9 a 10,5 px; barra de status com contraste 2,28; abas em duas linhas; "sem máscara" cortado; nomes misturados; itens repetidos no menu Janela; três balões de uma vez; 390 px estoura a largura.
- **O que fazer:** Exportar primeiro e botão fixo; texto de 11 px ou mais; contraste de 4,5 ou mais; abas em uma linha; um nome por coisa; "Ver todas" as pranchetas; um balão por vez. Celular por último.
- **Pronto quando:**
  - [ ] conferido em 1280 e 1440 px, claro e escuro
- **Onde:** motor-kv/index.html (CSS, buildExportar, MENUS, placeNews)
- **Resposta:** _(a preencher)_

### #012 — Testes no repositório
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v13.2
- **Origem:** revisão de 25/12/2026
- **Problema:** Os testes das versões anteriores não estão no repositório.
- **O que fazer:** testes Playwright dos pedidos 001 a 010 em `testes/`.
- **Pronto quando:**
  - [ ] rodam com um comando e estão no LEIA-ME
- **Onde:** testes/
- **Resposta:** _(a preencher)_

### #013 — Pranchetas livres
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v14
- **Origem:** ADR-008 e pedido do Lama de 19/12
- **O que fazer:** posição livre no canvas (x, y; estrutura 11, com migração lado a lado); redimensionar pelas bordas; "Tornar independente"; renomear, duplicar e excluir no painel; não redesenhar pranchetas paradas ou fora da tela (`renderOthers` redesenha todas a cada quadro).
- **Pronto quando:**
  - [ ] projeto da v13 abre com a mesma aparência
- **Resposta:** _(a preencher)_

## Dúvidas do VS Code

_(nenhuma)_

## Feitos

_(nenhum)_
