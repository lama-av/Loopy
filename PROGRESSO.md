# PROGRESSO — registro do projeto DESIGN SYSTEM (PICO)


## v18.3 (26/12/2026)
- **Pedido do Lama:** usar a Taste Skill para melhorar a interface do Loopy.
- **Feito:** interface refeita na direção "worktop": a arte domina, as ferramentas ficam presas nas bordas (#020). Nenhum recurso saiu.
- **Testado:** 71 testes; claro, escuro, 1440, 1366, 1280, 1024 e celular no Chromium. Falta ver no app do Windows.
- **PC:** continua na v18. Só atualizar quando o Lama pedir.
- **Próximo passo:** ouvir o Lama sobre a interface nova e seguir a v19.

## v18.2 (26/12/2026)
- **PC:** a v18 foi levada ao app do PC em 25/12, com cópia em `LOOPY\backups\backup-2026-12-25-antes-da-v18`. Abre, salva e exporta ProRes 422 HQ de 2 s (1080×1920) no Windows.
- **Feito:** os dois defeitos do ProRes que esses testes mostraram (#019).
- **Testado:** ProRes 422 e 4444 no app em Linux (FFmpeg 6.1). Falta conferir a etiqueta no Windows com o FFmpeg 9 e a cor no Premiere ou no Resolve.
- **Taste skill:** é a `design-taste-frontend`, no PC. Ela é feita para sites, não para programas; por isso a v18.1 seguiu o VectorLab.
- **Próximo passo:** levar a v18.2 ao PC, se o Lama aprovar, e seguir a v19.

## v18.1 (26/12/2026)
- **Pedido do Lama:** usar as skills novas de UI/UX e a "taste skill" para melhorar a interface.
- **Feito:** revisão visual e de uso com o pacote VectorLab (parte "visual taste") e a skill design-elevation. Lista no CHANGELOG (#018).
- **Decisão:** as regras da skill valem onde ajudam num editor denso. Os textos ficaram em 12 e 13 px, não em 14 e 16, para não perder espaço.
- **Pendente:** nenhuma skill com o nome "Taste Skill" apareceu na conta; o Lama vai conferir.
- **Testado:** 68 testes no Chromium, mais telas clara, escura, 1280 px e celular.
- **Próximo passo:** v19, com os testes no PC do Lama.

## v18 (26/12/2026)
- **Feito:** caminho completo do projeto novo à exportação, lista de atalhos, loop das simulações e SVG com Transformar, Repetir e Simetria (#017).
- **Decisão:** as simulações só fecham o loop na exportação. Na tela elas continuam correndo soltas.
- **Correção da entrada da v17:** faltava mais uma coisa da v13.2 do PC, o cartão de fundo do Histórico. Entrou agora.
- **Testado:** 63 testes no Chromium, inclusive todos os itens de menu e o nome de cada controle visível.
- **Não testado:** partículas dentro de uma composição aninhada ainda não fecham o loop.
- **Próximo passo:** v19, que depende de testar no Windows, no Safari, no Firefox e numa placa de vídeo real.

## v17 (26/12/2026)
- **Feito:** auditoria de todos os controles (`testes/auditoria/`), correção do que ela achou e junção com a v13.2 do PC (#016).
- **v13.2 do PC:** outra sessão fez uma v13.2 direto na pasta LOOPY, fora do GitHub. Comparada com esta linha, só faltavam o título com • e a última pasta usada, que entraram agora. Cópia guardada em `motor-kv/versoes/motor-kv-v13.2-pc.html`. **Antes de atualizar a pasta do PC, guardar uma cópia dela**, porque os documentos e testes de lá só existem lá.
- **Lista de testes:** uma só, no documento "Loopy: lista de testes e plano até a v20". A `docs/testes-v13.2.md` do PC foi juntada nela.
- **Testado:** 59 testes no Chromium; título e última pasta no app em Linux; eixos de três fontes do Google.
- **Onde dá para melhorar:** partículas e reação-difusão não fecham o loop; Transformar, Repetir e Simetria ainda não saem em SVG; falta uma lista de atalhos.
- **Próximo passo:** v18, revisão de uso.

## v16 (26/12/2026)
- **Feito:** cancelar exportação, tempo que falta, linha do tempo mais leve, sequências fora da memória (#015).
- **Decisão do Lama (25/12):** a marca Pico sai do plano por enquanto. O foco é ter as ferramentas que já existem funcionando, testadas, e achar onde melhorar. O plano até a v20 mudou em `docs/04-versionamento.md`.
- **Testado:** 51 testes no Chromium; cancelar e refazer um ProRes no app em Linux.
- **Não testado:** app no Windows, Safari, Firefox, placa de vídeo real, sequência perto de 4 GB. MP4 e WebM ainda são montados na memória.
- **Próximo passo:** v17, conferir cada efeito, gerador e ferramenta, um por um.

## v15 (26/12/2026)
- **Feito:** seleção de várias chaves, copiar e colar, curva livre com alças, J e K, e um defeito que criava chaves sozinhas (#014).
- **Decisões:** a curva livre é `e:'curva'` com `c:[x1,y1,x2,y2]` na chave, valendo até a próxima. A estrutura continua 11: a v14 abre o arquivo e lê a curva livre como Suave. A seleção vale para um elemento por vez.
- **Testado:** 43 testes no Chromium. Continua sem teste em placa de vídeo real, app no Windows, Safari e Firefox.
- **Próximo passo:** ouvir os testes do Lama. A v16 (marca Pico) depende das cores, fonte, logo e formatos; se demorar, a v17 (velocidade) pode vir antes.

## v14 (26/12/2026)
- **Feito:** pranchetas livres (#013): mover, mudar o tamanho, criar no lugar, duplicar, excluir, organizar em fila, "Tornar independente" e prévia mais leve.
- **Decisões:** cada prancheta ganha x, y e cw, e por dentro continua com 1080 de largura (ADR-011). O Lama pediu para seguir sem esperar os testes dele e para projetar o plano até a v20 (`docs/04-versionamento.md`).
- **Limites:** ao mudar a largura, camadas geradoras se ajustam à nova área em vez de ficar paradas. Grão animado, geradores e efeitos contam como animação.
- **Testado:** 39 testes no Chromium. Não testado: placa de vídeo real, app no Windows, Safari e Firefox.
- **Próximo passo:** v15 (linha do tempo), conforme o plano; ajustar com o que o Lama achar nos testes.

## v13.2 (26/12/2026)
- **Feito:** pedidos #001 a #012 do `HANDOFF.md` (7 defeitos graves, os menores, polimento de UI e UX e testes). O Lama escolheu "v13.2 completa"; as pranchetas livres ficaram para a v14.
- **Decisões:** projeto num registro só no IndexedDB (ADR-009); bibliotecas de vídeo e GIF dentro do `index.html` (ADR-010); desfazer guarda o projeto inteiro; a estrutura do arquivo continua 10 (campos novos `images` e `p.img` são opcionais). Se um projeto da v13.2 for aberto na v13.1, só as imagens não aparecem.
- **App no PC:** o executável agora se chama sempre `Loopy.exe` (atalho da área de trabalho aponta para `dist\Loopy.exe`). Cada geração grava por cima; guardar o anterior antes.
- **Testado:** 31 testes no Chromium (`testes/`), incluindo MP4, WebM e GIF sem internet, projetos antigos (v6, v7 e v13.1) e celular em 390 px. App Electron 45 no Linux: salvar, salvar como, abrir, fila e ProRes 422 HQ e 4444 (rosa #FF4F7B saiu #FE4D7A e #FF4F7B).
- **Não testado:** app no Windows, Safari, Firefox, vídeos longos.
- **Pendente do Lama:** no PC, em `LOOPY\app`, rodar `npm install` e `npm run dist`; testar um ProRes real no Windows.
- **Próximo passo:** v14 (pranchetas livres, #013). A v15 (presets) depende das cores, fonte, logo e formatos da Pico.

## Revisão da v13.1.2 (25/12/2026)
- **Feito:** revisão do código (salvar, abrir, exportar, linha do tempo, pranchetas, app) e testes no Chromium e no app Electron 45 no Linux. O motor não foi alterado.
- **Achados:** 7 defeitos P1 (o mais grave: chaves não animam na exportação) e uma lista de P2. Tudo virou pedido no `HANDOFF.md` (#001 a #013).
- **Funcionou:** 11 painéis sem erro, amostras v6 e v7 abrem, ProRes 422 HQ e 4444 gravados com FFmpeg real.
- **Não testado:** ProRes no Windows em tamanho cheio, Safari, Firefox, vídeos longos, desempenho com placa de vídeo. Efeitos e geradores tiveram só leitura rápida.
- **Proposta (falta o ok do Lama):** v13.2 defeitos e polimento; v14 pranchetas; v15 presets da Pico.
- **Próximo passo:** Lama aprova a v13.2 e, para a v15, define cores, fonte, logo e formatos.

## v13.1.2 (19/12/2026)
- App abre o projeto com dois cliques no arquivo `.motorkv.json` (o Windows passa o caminho; `main.js` lê e manda pra página via `loopyNative.onOpenFile`). Com o app já aberto, o arquivo vai pra janela existente (uma instância só).
- Sem associação automática de `.json` no instalador (pegaria todo .json do Windows); o Lama já escolheu "Abrir com › Loopy".

## v13.1.1 (19/12/2026)
- Corrigido: ao reabrir o app com projeto salvo, o motor quebrava ("Cannot access 'BOARDS' before initialization") e a barra de menus sumia. `BOARDS` virou `var`; depois de carregar as pranchetas, redesenha a timeline; o botão Novidades da barra de status é criado uma vez só.
- App no PC do Lama: `app\dist\Loopy 13.1.1.exe` e `Loopy Setup 13.1.1.exe` (package.json 13.1.1).

## v13.1 (19/12/2026)
- Botão Novidades liga e desliga todos os balões (`toggleNews`).
- Preferências › Modo escuro (Ctrl+Alt+D), guardado em `motorkv:tema` (`:root.dark` troca as variáveis de cor).
- Menu "sem pai" da timeline mais largo (setinha não cobre o texto).

## v13 (19/12/2026)
- App local em `app/` (Electron): abre o mesmo `motor-kv/index.html`; `preload.js` expõe só `window.loopyNative`; `main.js` grava ProRes com o FFmpeg do PC (422 HQ, ou 4444 com alfa) via pipe de PNGs. Como rodar: `app/LEIA-ME.md`.
- Exportar ganha "ProRes .mov (app)" só quando roda no app; no navegador nada muda.
- Coluna de pai (parenting) na timeline: menu "sem pai / elementos", igual às colunas de mesclagem e máscara (pedido do Lama).
- Testes: t33 sem erros; t43 coluna de pai; t42 quadros saindo da página para o app simulado; FFmpeg local gerou ProRes HQ válido com esses quadros.
- Instalado no PC do Lama (19/12): `npm install` + `npm run dist` geraram `app\dist\Loopy 13.0.0.exe` (portátil) e `Loopy Setup 13.0.0.exe`, com ícone ∞ (`app/build`). Pasta local agora é `E:\CODE\AI PROJECTS\LOOPY`.
- Fechamento: code review do app (corrigido: FFmpeg parando no meio travava/derrubava a exportação); Electron 45 e electron-builder 26 no package.json (rodar `npm install` e `npm run dist` de novo pra valer). Falta testar ProRes real no app.

## v12.4 (19/12/2026)
- Procedural visível na timeline: curva laranja na faixa da propriedade com comportamento e valor ao vivo (`behSpark`, usa `behAt`).
- Reloginho (ícone de cronômetro) em cada propriedade; novas propriedades com chave: contorno, cor e cor do contorno (cor troca de tinta na chave, easing segurar; `KCOL`, `CTOK`).
- Coluna de máscara em cada camada da timeline: sem máscara / recorte / outra camada, e + / − para positiva ou negativa (usa `clip`, `mask`, `maskInv`). Coluna de nomes da timeline mais larga (320 px).
- Testes: t33 sem erros; t41 curva procedural e máscara.
- Próximo: v13 (app local Electron + ProRes via FFmpeg do PC do Lama; precisa de sessão no PC dele).

## v12.3 (19/12/2026)
- Números arrastáveis em todo controle deslizante (arrastar o valor; Shift 10×, Alt fino; clique digita e aceita conta).
- Nulo (Ferramentas › Novo nulo, Ctrl+Alt+Y): elemento invisível só para ser pai.
- Parenting com espiral @ na linha do tempo: arrastar até outro elemento (lista ou canvas); clique solta. Usa o `p.pai` que já existia em Relações.
- Tipos com ícone e cor: shape △, tipografia T, mídia ▣, nulo ⊕ (`elKind`, `KIND_UI`).
- Propriedades mostra o objeto selecionado no topo (X, Y, largura, altura, giro, opacidade, contorno, peso, cor).
- Contorno: pontas, cantos, tracejado e tracejado andando em loop (`cPonta`, `cJunta`, `cTraco`, `cVao`, `cAnda`).
- Testes: t33 (64 itens de menu) sem erros; t40 nulo, parenting, números arrastáveis.
- Ficou para v12.4: procedural visível na timeline (curva e valor), cronômetro em toda propriedade (cor, contorno), coluna de máscara.

## v12.2.1 (19/12/2026)
- Arquivo › Histórico de versões: guarda o projeto inteiro a cada 5 min se mudou (10 últimas, chave `motorkv:historico`); voltar guarda a atual antes.
- Caminho de contexto no topo do canvas: prancheta › camada ativa › elemento selecionado (`.ctxsel`).
- Estados vazios já existiam nos painéis Elemento, Tipografia e Efeitos; mantidos.
- Testes: t33 (63 itens de menu) sem erros; t39 histórico.

## v12.2 (19/12/2026)
- Corrigido: pranchetas e pré-comps de formatos diferentes agora renderizam no próprio formato (antes usavam o tamanho da prancheta aberta e ficavam cortadas/sumiam). Framebuffers guardados por tamanho (`swapSize`, `FBC`).
- Barra de menus numa linha própria (`.mrow`), acima dos controles.
- Ícones da faixa vertical reordenáveis arrastando (`reorderStrip`).
- Área de trabalho na régua (`state.time.wa`, frações do loop): alças laranja, arrastar o trecho todo, clique duplo zera. Vale para tocar, repetir e exportar.
- Testes: t33 (11 painéis, 62 itens de menu) sem erros; t36 pranchetas; t37 área de trabalho e faixa.
- Próximo: cabeçalho de contexto, estados vazios, histórico de salvamento (v12.2.1), depois v12.3.

## Renomeado: Motor KV → Loopy (18/12/2026)
Só o nome visível mudou (título, marca no topo, textos). Pasta, extensão `.motorkv.json` e chaves salvas ficaram iguais.

Diário do projeto, do mais novo para o mais antigo. Cada sessão adiciona uma entrada no topo com:
**o que foi feito · decisões · pendências · próximo passo.**

---

## Onde estamos agora

- **Fase:** 0 — organização. Pasta e documentação criadas. Nenhuma decisão de marca registrada ainda.
- **Loopy (ex-Motor KV):** v13.1.2 em `motor-kv/index.html` (+ app local em `app/`) e no artefato (mesmo arquivo). Todas as versões em `motor-kv/versoes/`.
- **Próximo passo:** Lama testa ProRes real no app; depois, sessão de revisão (code review do motor inteiro). Cada versão nova: GitHub + gerar o .exe de novo.
  Em paralelo: reunir a identidade da Pico para `docs/05-fundacoes.md`.

---

## 18/12/2026 — Backup e respostas sobre tempo e arquivo

**Feito**
- Backup da pasta inteira em `backups/backup-2026-12-18-v6.1.zip` (19 arquivos; `index.html` sha256 `0619cd3b…`).
- `docs/07-system-design.md` atualizado: seção 5.1 (três réguas de tempo) e seção 9 (um arquivo só).

**Decisões (Raphael)**
- Tempo com três réguas: FPS/frames, segundos e BPM. O BPM define a velocidade dos loops (loop em batidas).
- Motor continua em um arquivo só (`motor-kv/index.html`). Nada de `src/`.

- Arquivo do projeto: `.motorkv.json` (JSON comum), já na v7.

**Próximo passo**
- Abrir ADR-003 (documento com versão e `.motorkv.json`) e ADR-006 (tempo), depois começar a v7.

---

## 18/12/2026 — Desenho do sistema (system design)

**Feito**
- Lido o `motor-kv/index.html` v6.1 (estado, `normalize`, `mods`, `elAnim`, `renderFrame`, `svgCtx`, desfazer).
- Escrito `docs/07-system-design.md`: requisitos, diagnóstico, arquitetura alvo (Documento → Avaliador →
  Lista de desenho → render pixel/vetor → exportadores), modelo de dados com `schema`, parâmetro animável único,
  tempo em segundos, tokens por referência, migrações em cadeia, trocas e caminho por versão.

**Decisões**
- Nenhuma ainda. Proposta de ADR-003 a 006 e de aceitar o ADR-001 com a seção 7.

**Perguntas para o Raphael**
- `.motorkv.json` já na v7? Tempo em segundos na v8? Um arquivo só ou `src/` separado?

**Próximo passo**
- Raphael responde as 3 perguntas; abrir ADR-003 antes de começar a v7.

---

## 18/12/2026 — Motor KV v9: módulos vetoriais (do SINAL)

**Feito**
- Elemento novo **Módulo vetorial** (botão no painel Elemento): uma grade que lê tudo o que está nas camadas abaixo (no meio da composição, sem atraso de quadro) e desenha cada célula como forma vetorial.
- Módulos: pontos (tamanho pelo tom), pixel (cor da amostra), **dither** (Bayer 4×4 ou difusão de erro Floyd–Steinberg), **ASCII** (rampa editável), **emoji** (lista editável) e linhas (giro pelo tom).
- Controles: colunas, espaço entre células, contraste, inverter, usar a cor da amostra e cobrir o que está abaixo com o papel.
- Tudo sai no **SVG** como formas e texto. A grade só é selecionada pela borda, para não atrapalhar o clique nos elementos de baixo.
- Algoritmos padrão (Bayer e Floyd–Steinberg). O código do SINAL não foi copiado nem alterado.

**Ainda não**
- Animar a grade célula a célula (cada célula vira elemento com comportamento) e fonte variável por célula.

---

## 18/12/2026 — Motor KV v8.1: comportamentos e rubber hose

**Feito**
- **Comportamentos** por elemento em X, Y, giro, escala e opacidade (botão ∿ em cada linha da linha do tempo). Eles somam por cima do valor e das chaves. Tipos:
  - oscilar, ruído (fecha o loop) e aleatório (degraus);
  - gravidade com quique: altura, quedas por loop e elasticidade;
  - mola: segue as chaves com sobra; tem rigidez e amortecimento;
  - squash e stretch: estica com a velocidade e amassa no impacto.
- **Membro (rubber hose):** botão no painel Elemento. É um IK de 2 ossos, com o início no topo da caixa e o fim no "pé" (qualquer elemento), mais comprimento, espessura, curvatura, inverter e esticar. Sai no SVG também.
- Arquivo: `b` (lista de comportamentos) em cada elemento; tipo de elemento novo `membro`.

**Ainda não**
- Afinar o membro ao longo do comprimento (taper) e controladores de rotação nas pontas.
- Comportamentos em parâmetros de camada (geradores) e migração dos loops antigos; alças Bézier no gráfico.

---

## 18/12/2026 — Motor KV v8: linha do tempo

**Feito**
- Painel **Linha do tempo** embaixo da prancheta (recolhe). Régua em **frames, segundos ou batidas**, FPS (12 a 60), **BPM** e **loop em batidas** (muda a duração; as chaves acompanham em proporção). ADR-006.
- **Chaves** por elemento em X, Y, largura, altura, giro, opacidade e peso da fonte. O ◆ marca ou apaga a chave no tempo atual. Arrastar a chave muda o tempo (gruda nos frames); duplo clique apaga.
- **Chave automática:** com o tempo parado, mexer num parâmetro que já tem chaves grava a chave sozinho.
- **Editor de gráfico:** curva do parâmetro com pontos arrastáveis (tempo e valor). Curvas por chave: linear, suave, entrada, saída, segurar e elástico.
- Teclas `,` e `.` andam um frame. Chaves vão no arquivo (`k` em cada elemento, cabe no schema 7).
- Balões "Novo" da v8.

**Ainda não (vai para a v8.1)**
- Comportamentos ("+ comportamento") em qualquer parâmetro, inclusive camadas, e migração dos loops antigos para comportamentos.
- Alças de Bézier livres no gráfico e curva de velocidade.

---

## 18/12/2026 — Motor KV v7.3: balões "Novo"

- Pedido do Lama: a cada versão, balões laranja "Novo · vX" apontam cada novidade com uma linha de tutorial. "Entendi" some com o balão (fica guardado no navegador); o botão "Novidades" na barra de status mostra todos de novo. No máximo 3 por vez, só dos lugares visíveis.
- **Regra daqui pra frente:** toda versão nova acrescenta suas entradas na lista `NEWS` (id, versão, seletor do elemento, lado, texto).

---

## 18/12/2026 — Motor KV v7.1 (grupos) e v7.2 (painéis encaixáveis)

**v7.1**
- Elementos: Ctrl+G agrupa a seleção (mesma camada), Ctrl+Shift+G desfaz. Clicar num membro seleciona o grupo; duplicar e colar criam grupos novos.
- Camadas: pastas. Botão "Pasta" no painel Camadas, seletor "Pasta" no painel Camada, arrastar para dentro ou para fora. A pasta recolhe, mostra ou oculta tudo e pode ser renomeada (duplo clique) ou desfeita.
- No arquivo: `groups` no documento e `grp` em camadas e elementos (cabe no schema 7, campos opcionais).

**v7.2**
- As janelas podem flutuar, **encaixar na coluna da direita** (empilhadas; a borda de baixo muda a altura) ou ficar **minimizadas na faixa de ícones**. Clicar no ícone abre o painel ao lado; clicar fora fecha.
- Para mudar, basta arrastar a aba ou o cabeçalho até a coluna ou a faixa (aparece um aviso tracejado), ou usar os botões do cabeçalho. Soltar sobre outra janela junta em abas, como antes.
- Layout novo por padrão: Camadas e Camada/Elemento encaixadas; Paleta/Cartaz/Exportar na faixa. O "ajustar à tela" desconta a coluna.

Testado no Chrome: pastas, Ctrl+G, encaixar, minimizar e soltar. Sem erros.

---

## 18/12/2026 — Motor KV v7.0.1: interface v2 aplicada

- Bloco `propostas/ui-v2/ui-v2.css` aplicado como `<style id="ui-v2">` logo depois do estilo principal. Só aparência; para desfazer, apagar o bloco.
- Conferido no Chrome com a seção Documento nova da v7: sem erros, controles novos herdam o visual.

---

## 18/12/2026 — Motor KV v7: documento, resolução e arquivo de projeto

**Feito**
- **Documento:** seção nova no painel Cartaz. Tamanho em px, mm ou cm, com dpi, presets (A2, A3, A4, 50×70, post, story, 1:1, 16:9, 4K) e botão de girar. O seletor do topo usa os mesmos presets.
- **Resolução de exportação** separada: tamanho do documento (px reais no dpi escolhido), escalas ou outra largura em px. O PNG grava o dpi no arquivo, e o SVG sai com largura e altura em mm/cm.
- **Área de trabalho em volta da prancheta:** o que sai da prancheta aparece apagado em volta e continua selecionável.
- **Fundo transparente** (PNG e sequência PNG): a composição das camadas passou a levar alfa. O papel começa vazio e a cor do papel nos mapas de cor vira transparência. Rastro e grão ficam desligados nesse modo.
- **Salvar e Abrir projeto** em `.motorkv.json`, com `schema: 7`, `ui` separado e migração da estrutura 6 (ADR-003). Amostras em `motor-kv/amostras/`.
- Testado no Chrome: troca de documento, conversão de unidade, salvar e abrir (v7 e arquivo antigo), PNG com alfa e dpi. Sem erros.

**Ainda não**
- Coordenadas por unidade real (ADR/07 seção 4.3): por dentro a prancheta continua com 1080 de largura lógica; só a escala muda.
- Chaves do localStorage continuam `motorkv4:*`.

---

## 18/12/2026 — Motor KV v6.1: exportação

**Feito**
- Painel Exportar unificado: formato, resolução, quadros por segundo (12 a 60) e duração (1 a 4 loops).
- Formatos: PNG, sequência PNG (.zip, um arquivo por quadro), MP4 H.264, WebM VP9, GIF (até 50 fps) e SVG vetorial do quadro atual.
- SVG: as camadas de conteúdo são redesenhadas num contexto que grava formas em vez de pixels, então posição,
  clones, gradientes e eixos da fonte variável batem com o cartaz. Texto sai como texto. Geradores de shader ficam de fora.
- Bibliotecas carregadas só quando usadas: gifenc 1.0.3 e webm-muxer 5.1.4 (jsdelivr).
- Testado no Chrome: SVG, PNG, GIF, WebM e sequência PNG geraram arquivos sem erro. MP4 usa o mesmo caminho da v6.

**Limites honestos**
- ProRes: o navegador não codifica. Candidato: `prores-wasm-encoder` (LGPL, ~1 MB), a testar.
- Fundo transparente: ainda não (o canvas WebGL é opaco). Fica para junto da prancheta (v7).

**Próximo passo**
- Teste do ProRes, depois v7 (prancheta com área em volta).

---

## 18/12/2026 — Versionamento local e Motor KV v6

**Feito**
- Código do Motor KV v5 trazido do artefato para `motor-kv/versoes/motor-kv-v5.html` (conferido: idêntico ao artefato).
- Fluxo decidido em `docs/adr/ADR-002-versionamento-local-e-artefato.md`: local é a fonte, artefato é republicado dele.
- **v6:** o seletor de fontes mostra o nome de cada família escrito na própria fonte. Carrega só as letras
  do nome e só das fontes que aparecem na tela (6 por vez), com nome de família separado para não
  interferir na fonte usada no cartaz. Testado no Chrome: prévias carregam sem erro.
- Pedidos novos organizados em `docs/06-plano-v6.md` (SVG, prancheta, grupos, módulos/dithering do SINAL, menus).

**Decisões**
- Ordem: SVG → prancheta com área em volta → grupos → módulos por ponto → várias pranchetas → menus.

**Próximo passo**
- v6.1 exportar SVG. Raphael pode mandar o link do Artcraft como referência.

---

## 18/12/2026 — Criação da pasta e da documentação

**Feito**
- Criada a pasta `E:\CODE\AI PROJECTS\DESIGN SYSTEM`.
- Lidas (sem alterar) as pastas GRÃO e SINAL para seguir o mesmo modelo: `CLAUDE.md`, `HANDOFF.md`,
  `CHANGELOG.md`, `docs/` numerados e `docs/adr/`.
- Escritos: `CLAUDE.md`, `PROGRESSO.md`, `HANDOFF.md`, `CHANGELOG.md`, `README.md`, `docs/01` a `05`,
  `docs/adr/ADR-000-template.md` e `ADR-001-motor-kv-como-base.md` (proposto).
- Contexto recuperado da conversa antiga "Sistema modular de motion design" (Motor KV v1 → v5).

**Decisões**
- Trabalhar só dentro desta pasta (pedido do Raphael).
- Mesmo fluxo dos outros projetos: decisões no chat, registro aqui, código pelo `HANDOFF.md`.

**Pendências / perguntas abertas** (detalhe em `docs/02-escopo-e-perguntas.md`)
- O design system vive **dentro** do Motor KV (presets da marca) ou é um documento/arquivo de tokens separado
  que o Motor KV lê? Proposta em ADR-001.
- Trazer o código do Motor KV v5 para o computador (hoje só existe no artefato)?
- Qual a fonte da Pico em exploração e quais eixos ela tem?
- Cores da marca, logo, onde o conteúdo é publicado (formatos: post, story, cartaz, vídeo, TV).

**Próximo passo**
- Raphael manda o que já tem da identidade; registramos as fundações e criamos o primeiro preset "Pico" no Motor KV.

## 2026-12-18 — Motor KV v9.1 (exportar animação vetorial)

- Exportar ganhou **Sequência SVG (.zip)**: um SVG por quadro, só camadas de conteúdo.
- Exportar ganhou **Lottie (.json)**: cada quadro vira uma camada de forma (caminhos com a matriz aplicada; arcos e curvas Q viram Bézier cúbica) visível só naquele quadro; texto vira camada de texto Lottie; papel vira camada sólida. Testado no lottie-web 5.12.2.
- `exportSVG` foi dividido em `svgString(o)` (gera) + oferta do arquivo.
- Balões "Novo" v9.1 no formato de exportação.
- Limite conhecido: Lottie por quadro fica pesado (cartaz padrão a 12 fps, 1 loop: 2,3 MB). Peso da fonte variável não passa para o Lottie.

## 2026-12-18 — Motor KV v10 (pranchetas + menus)

- **Várias pranchetas:** faixa no topo do palco (+ cria, clique duplo renomeia, Ctrl+[ e Ctrl+] trocam). Só a ativa renderiza; as outras guardam estado serializado e miniatura (localStorage `motorkv:pranchetas`).
- **Barra de menus:** Arquivo (abrir/salvar Ctrl+O/Ctrl+S, exportar Ctrl+E, exportar todas as pranchetas em .zip de PNG), Editar, Ferramentas, Prancheta, Janela, Preferências. Navegação por setas e Esc.
- Projeto schema 8: campo `boards` quando há mais de uma prancheta. Projetos 6 e 7 continuam abrindo.
- Excluir prancheta pede confirmação (escolher de novo em 4 s).
- Pedido novo do Lama: linha do tempo com várias camadas visíveis e composições aninhadas (pré-comp). Planejado como v10.1 e v10.2.

## 2026-12-18 — Motor KV v11 (composições, primeira parte do ADR-007)

- Pranchetas viraram **composições**. Nova composição (Ctrl+K ou +) abre janela com nome, formato, fps, duração em segundos e repetir.
- **Timeline com todas as camadas** (topo primeiro): olho, modo de mesclagem, barra de entrada/saída arrastável (`L.tin`/`L.tout`), ▸ abre os elementos, elemento selecionado abre as propriedades com chaves. Zoom no tempo (+/−, Ctrl+roda) e rolagem horizontal.
- **Duração em segundos** no lugar do loop em batidas; BPM só aparece na régua de batidas. **Repetir** liga/desliga o loop.
- **Painel Efeitos** separado: efeitos da camada (Tom, Transformar, Simetria, Onda, Domain warp, Repetir, Desfoque, Pixelizar, Retícula) e do elemento (texto em movimento, movimento em loop, relações, clonador) saíram de Camada/Elemento.
- **16 modos de mesclagem** (novos: luz suave, luz forte, subexpor/superexpor cor, exclusão, matiz, saturação, cor, luminosidade), também no SVG.
- Projeto schema 9.
- Falta do ADR-007: pré-comp (camada que aponta para outra composição), painel Projeto (comps/pastas/mídias) e fila de exportação. Próximas: v11.1 e v11.2.

## 2026-12-18 — Motor KV v11.1 (pré-comp e painel Projeto)

- **Pré-comp:** elemento `comp` aponta para outra composição pelo id (`e.p.ref`), com velocidade e deslocamento no tempo. Antes de cada quadro, `renderPrecomps()` troca o estado para a composição filha, renderiza e copia para um canvas; o elemento desenha esse canvas na caixa. Duplo clique abre a composição original. Limite atual: 1 nível (a inserida não pode ter outra pré-comp).
- **Painel Projeto:** lista as composições (tamanho, fps, duração), abre com clique, "Usar aqui" insere como pré-comp; lista as mídias (camadas de imagem) da composição aberta.
- Composições ganharam `id` (projeto e localStorage).
- No SVG/Lottie a pré-comp sai como retângulo marcador (ainda não vetorial).
- Próximo: v11.2 fila de exportação.

## 2026-12-18 — Motor KV v11.2 (fila de exportação)

- Painel **Fila** (estilo Render Queue): "Adicionar à fila" no Exportar guarda composição + formato + resolução + fps + duração. "Exportar fila" abre cada composição e exporta em sequência; status por item (na fila, exportando, pronto, falhou), subir, tirar, limpar prontos, refazer tudo. Fila salva no navegador (`motorkv:fila`).
- Testado: fila com 2 composições em PNG gerou os 2 arquivos.
- ADR-007 completo, exceto pré-comp em mais de um nível e pré-comp vetorial no SVG/Lottie.

## 2026-12-18 — Motor KV v11.2.1 (correção)

- Lama viu os painéis piscando no ritmo do loop (Windows). Aqui o DOM dos painéis não muda entre quadros e as capturas ficam idênticas, então é composição da GPU: painéis, faixa, timeline e abas de composição agora ficam em camada própria (`transform:translateZ(0);contain:paint;isolation:isolate`). Falta ele confirmar.
- Faixa de ícones: botões ocupam a largura toda (o estilo geral `.sbtn` de 24 px tirava do centro) e ganharam divisória entre eles.

## 2026-12-19 — Motor KV v11.3

- Medidor de FPS no viewport (fps real do preview / fps da composição; verde, amarelo, laranja).
- Pré-comp em até 4 níveis, com bloqueio de ciclo (`compContains`) e trilha de hierarquia (Comp 1 › Comp 2) clicável ao entrar por duplo clique.
- Painéis pulando (Windows): não reproduzido aqui em 1280–1920 px e 125% de escala. Travado tudo o que podia mudar de altura por quadro: barra de status e barra do topo sem quebra de linha, tempo com largura fixa, barras de rolagem escondidas nas abas (Windows mostra barra clássica de 17 px que podia aparecer e sumir), `scrollbar-gutter:stable` nos painéis, cabeçalho das janelas com altura fixa.
- Decisão do Lama (18/12): virar app local com Electron (v12), ProRes pelo FFmpeg dele.

## 2026-12-19 — Motor KV v11.4 + ADR-008

- ADR-008 aceito: canvas com pranchetas (cada uma com timeline própria) + projeto com composições (instâncias estilo Figma, "Tornar independente").
- Preferências › Preview leve ao tocar: tocando cai para 50%, pausado volta à qualidade escolhida (`PVW`).
- Preferências › Desligar grão, rastro e aberração no preview: exportação continua com eles.
- Pré-comp vetorial: no SVG, sequência SVG e Lottie a pré-comp desenha os elementos da composição de dentro (até 4 níveis), com o papel dela como fundo, no tempo certo.
- Próximo: v12 canvas e pranchetas (ADR-008).

## 2026-12-19 — Motor KV v12 (canvas com pranchetas, ADR-008)

- Itens do projeto ganharam `kind`: `prancheta` ou `comp`. Pranchetas ficam lado a lado no canvas (ordem do painel, 160 de espaço); a ativa é a editável (WebGL ao vivo), as outras são renderizadas a meia resolução a cada quadro (`renderOthers`, troca de estado igual à pré-comp) e tocam no próprio tempo (`GT`).
- Clique numa prancheta do canvas para editá-la. Elemento arrastado para dentro de outra prancheta muda de dono (`checkTransfer`).
- Aba **Pranchetas** (lista, nova, reordenar ←/→, fundo do canvas). **Projeto** lista só composições. "Nova prancheta…" Ctrl+Shift+K, "Nova composição…" Ctrl+K.
- Migração: projeto sem pranchetas vira Prancheta 1 com a composição aberta dentro como pré-comp em tela cheia. Schema 10 (`boards` com `kind` e `bg`).
- Falta: instância x "Tornar independente" (hoje a mesma comp em várias pranchetas já funciona como instância; o botão de tornar independente vem depois), arrastar pranchetas livremente no canvas.

## 2026-12-19 — Motor KV v12.1 (revisão e correções pedidas pelo Lama)

- **Bug grave:** painel minimizado a partir da coluna abria com 3 px de altura (o `hh` do dock é peso, não pixel). Fly-out agora usa 72% da altura quando `hh` < 120.
- **Bug achado no teste:** com 4 abas numa janela encaixada, as abas excedentes ficavam fora de alcance (barra de rolagem escondida na v11.3). Abas agora quebram linha.
- Abas do alto mostram só composições (+ "Prancheta: nome"). Prancheta se escolhe clicando nela ou com a **ferramenta Prancheta (Shift+O)**: arrastar cria (tamanho em px), clicar escolhe.
- Aba **Tipografia** (seções Texto e Texto em movimento saíram de Elemento/Efeitos). Painel "Camada" renomeado **Propriedades**; camada de conteúdo com ícone de camadas (não mais o T); botões "Camada" e "Camada geradora".
- Teste automático novo (t33): abre os 11 painéis encaixados e minimizados e aciona 62 itens de menu, sem erros.
- Pendências: posicionar pranchetas livremente (hoje em fileira), redimensionar prancheta arrastando, "Tornar independente".
