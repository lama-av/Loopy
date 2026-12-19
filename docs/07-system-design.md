# 07 — Desenho do sistema: Motor KV + Design System PICO

**Resumo:** o Motor KV hoje é um estado único em JSON, desenhado a cada quadro a partir de uma fase de 0 a 1.
Isso funciona até a v6.1, mas o plano (prancheta, grupos, timeline, comportamentos, módulos vetoriais, tokens
da marca) pede quatro mudanças de estrutura: **(1)** um documento com versão e migração, **(2)** um parâmetro
animável único (valor + keyframes + comportamentos + token), **(3)** separar "calcular a cena" de "desenhar",
com uma **lista de desenho** que serve ao WebGL, ao SVG e ao Lottie, e **(4)** a marca entrando como
`tokens.json` que os parâmetros apontam, em vez de valores copiados. Escrito em 18/12/2026, a partir da leitura
do `motor-kv/index.html` v6.1. É proposta: nada aqui está decidido até virar ADR aceito.

---

## 1. Requisitos

### O que o sistema faz (funcional)
- Criar cartazes e motion em loop com camadas de conteúdo (texto, formas, caminhos) e geradores (shader).
- Animar qualquer número: hoje por "voltas por loop"; da v8 em diante também por keyframes na timeline.
- Aplicar a marca Pico: paleta por papel, estilos de texto, grid e formatos, regras de movimento.
- Exportar: PNG, sequência PNG, MP4, WebM (com alfa), GIF, SVG; depois sequência SVG e Lottie.
- Salvar, abrir, desfazer; abrir arquivos de versões antigas sem perder nada.

### Como ele precisa se comportar (não funcional)
| Requisito | Meta |
| --- | --- |
| Determinismo | Mesmo arquivo + mesma semente + mesmo quadro = mesmo pixel e mesmo SVG. Exportar não pode depender do relógio da tela. |
| Prévia | ~60 fps com qualidade 25–50% em notebook comum; calcular a cena em menos de 4 ms por quadro. |
| Exportação | Quadro a quadro, sem perder quadro; 4K e 60 fps aceitos, mesmo que devagar. |
| Compatibilidade | Todo arquivo salvo desde a v3 abre na versão nova (já existe em parte no `normalize`). |
| Offline e no artefato | Um único `index.html`, abre com duplo clique e no artefato do claude.ai (CSP: sem buscar arquivos de outros sites, salvo bibliotecas já usadas). |
| Coerência de marca | Trocar um token da Pico recolore e reestiliza todas as peças que usam esse token. |

### Restrições
- Uma pessoa (Raphael) mais o Claude. Sem servidor, sem banco, sem conta.
- Fonte da verdade é o arquivo local (ADR-002). Trabalhar só nesta pasta.
- Navegador: Chrome é o alvo; Safari não testado.
- Dados da marca ainda **a definir** (docs/05). O desenho não pode depender deles.

---

## 2. Como está hoje (v6.1)

```
 entrada (mouse, painéis)
        │ muta direto
        ▼
   state (global) ──serial()──► localStorage 'motorkv4:auto' / 'motorkv4:cartazes'
        │                         HIST: até 30 cópias JSON inteiras (desfazer)
        │  phase 0..1 (avança no loop() pelo relógio da tela)
        ▼
 renderFrame():  por camada → prepareLayer (Canvas 2D desenha elementos)
                             → passSrc / passBlur / passRet (WebGL)
                 composição das camadas (tinta, máscara, clipping, mistura)
                 passe final (grão, aberração, colorama, lentes, rastro)
        │
        ├─► tela
        └─► exportar: runFrames() força phase=i/N e chama renderFrame()
            SVG: svgCtx() finge ser um Canvas 2D e grava formas
```

**O que já é bom e fica:**
- Parâmetros descritos por tabelas (`LSECS`, `ESECS` → `LAYER_DEFS`, `EL_DEFS`): a UI, os padrões e a validação
  saem da mesma definição. Isso é a base do "parâmetro animável" da seção 4.
- Cores por papel (`'p'`, `'1'`…`'6'` → `colorOf`): já é token semântico.
- `elAnim` com cache por quadro (`ANIM`) e relações com limite de profundidade.
- `normalize()` como porta de entrada de qualquer arquivo.
- `svgCtx()`: o mesmo código de desenho serve ao pixel e ao vetor. É a semente da lista de desenho (seção 6).

**O que vai travar o plano:**
| Hoje | Problema a partir de | Por quê |
| --- | --- | --- |
| Arquivo sem número de versão; `normalize` adivinha ("se não tem grid, é v3") | v7 | Cada mudança de estrutura vira mais um "se". Um erro aqui perde trabalho salvo. |
| `layers[] → els[]` com no máximo 10 camadas | v7.1 (grupos) | Grupo precisa de árvore. |
| Tempo = `phase` de 0 a 1 e `state.loop` em segundos | v8 (timeline) | Timeline precisa de tempo em segundos, faixa com entrada e saída, loop por faixa. |
| Animação espalhada: `mods` (camada), campos `oscX`, `girar`, `pulsar` (elemento), `colorVoltas` (global) | v8 | Cada tipo de movimento tem seu código. "+ comportamento em qualquer parâmetro" precisa de um modelo só. |
| Formato é só proporção (`FORMATS`) e a resolução vem da qualidade | v7 | Prancheta precisa de tamanho em px/mm + DPI, separado da resolução de saída. |
| Desfazer guarda o JSON inteiro | v8 | Com keyframes o JSON cresce; 30 cópias a cada arrasto pesam. |
| Desenho de elementos e desenho final no mesmo passo | v9 / v9.1 | Módulos vetoriais e Lottie precisam da cena calculada, não de pixels. |
| Paletas da marca seriam cópias de cor | 0.3.0 | Mudar a marca não atualizaria peças já feitas. |

---

## 3. Arquitetura alvo

Cinco blocos com uma direção só: o documento entra, quadros e arquivos saem.

```
  tokens.json (marca Pico) ─────┐
                                ▼
 ┌────────────┐  comandos  ┌───────────┐  t (segundos)  ┌─────────────┐
 │  Interface │──────────► │ Documento │──────────────► │  Avaliador  │
 │  (painéis, │ ◄───────── │ (JSON com │                │ (resolve    │
 │  prancheta,│  mudanças  │  versão)  │                │  tokens,    │
 │  timeline) │            └───────────┘                │  keyframes, │
 └────────────┘                 │ salvar/abrir          │  comporta-  │
                                ▼                       │  mentos,    │
                        migrações v3→v7→…               │  relações)  │
                                                        └──────┬──────┘
                                                               │ Cena resolvida
                                                               │ (números finais)
                                                               ▼
                                                     ┌──────────────────┐
                                                     │ Lista de desenho │
                                                     │ (caminhos, texto,│
                                                     │  cor, máscara)   │
                                                     └───┬──────────┬───┘
                                   ┌─────────────────────┘          └───────────────┐
                                   ▼                                                ▼
                        Render pixel (WebGL)                               Render vetor
                        geradores + efeitos de pixel                       SVG / seq. SVG / Lottie
                                   │                                                │
                                   └──────────────► Exportadores ◄──────────────────┘
                                                    PNG, seq PNG, MP4, WebM, GIF, ProRes(teste)
```

Regras de convivência:
1. **Só o Documento guarda verdade.** Avaliador e renderizadores não guardam nada entre quadros, salvo
   simulações (seção 5.4).
2. **A interface muda o documento por comandos** (`set`, `add`, `remove`, `move`, `group`…). Um comando sabe se
   desfazer. Isso substitui as cópias inteiras do desfazer quando elas pesarem.
3. **O avaliador é uma função:** `avaliar(documento, t) → cena`. Mesmo `t`, mesma cena. A prévia e a exportação
   chamam a mesma função; só muda quem escolhe o `t`.
4. **A lista de desenho é o único contrato** entre "o que existe na cena" e "como vira arquivo".

Tudo continua em um `index.html`. Os blocos viram seções do script com nomes claros (ver seção 9).

---

## 4. Modelo de dados

### 4.1 Documento

```js
{
  schema: 7,                        // número da estrutura; sobe a cada mudança que precisa de migração
  app: "motor-kv 7.0",              // quem salvou (só informativo)
  seed: 1234,
  brand: { ref: "pico", version: "0.2.0" } | null,   // tokens em uso (seção 7)
  palette: { paper: "{color.paper}", inks: ["{color.ink.1}", "#ff4f7b", …] }, // valor ou referência
  artboards: [{
    id, name,
    size: { w: 297, h: 420, unit: "mm", dpi: 300 },  // v7: tamanho real
    time: { fps: 30, bpm: 120, duration: 8, loop: { beats: 16 } },  // v8: ver seção 5.1
    grid: { … },
    root: "n_root"                                    // nó raiz da árvore
  }],
  nodes: {                          // árvore plana por id (fácil de achar, mover e desfazer)
    "n_root": { kind: "group", children: ["n1", "n2"] },
    "n1": { kind: "layer", layerKind: "conteúdo", on: true, params: {…}, children: ["e1", "e2"] },
    "e1": { kind: "text", params: {…}, geom: { x, y, w, h, rot, skx, sky, pts, closed } },
    "g1": { kind: "group", params: { opac, pos, … }, children: [...] }
  },
  effects: { grao: {…}, aber: {…}, lentes: [...] },   // passe final, por prancheta na v10
  ui: { quality, guides, snap, active, view }          // NÃO entra no arquivo exportado nem no desfazer
}
```

Escolhas e por quê:
- **Nós num dicionário por id, filhos como lista de ids.** Grupos (v7.1), mover entre grupos e várias pranchetas
  (v10) viram troca de ids numa lista. Relações (`pai`, `mira`, `caminho`) já usam id; continuam iguais.
- **Camada continua existindo** como nó com efeitos de pixel (tinta, retícula, máscara). Grupo é só transformação
  e opacidade. Assim a composição WebGL por camada não muda na v7.1.
- **`ui` separado.** Hoje `quality`, `guides`, `snap`, `active` vão para o arquivo e para o desfazer; isso faz
  "desfazer" voltar a qualidade da prévia. Separar resolve.
- **Limite de 10 camadas** passa a ser limite de memória de vídeo (cada camada tem 2–3 texturas), medido, não fixo.

### 4.2 Parâmetro animável (o centro da v8)

Todo número do motor passa a ter a mesma forma. Valor simples continua aceito, para os arquivos ficarem pequenos:

```js
params: {
  peso: 700,                                    // forma curta: só o valor
  opac: { v: 1, keys: [ {t:0, v:0, ease:"out-cubic"}, {t:1.2, v:1} ] },
  wght: { v: "{type.display.wght}" },           // aponta para token da marca
  x:    { v: 540, beh: [ {type:"oscilar", amp:40, forma:"seno", voltas:2},
                         {type:"ruído", amp:6, freq:1.5, seed:3} ] }
}
```

Como o valor final sai, sempre na mesma ordem:
1. **Base:** `v`, resolvendo token se for `{…}`.
2. **Keyframes:** se houver, substituem a base no tempo `t` (interpolação + curva do editor de gráfico).
3. **Comportamentos:** somam por cima, em ordem (oscilar, ruído, aleatório, onda, mola, stagger…). Cada um recebe
   `t`, o período de loop da faixa e uma semente própria (`seed do documento + id do nó + índice`).
4. **Limites:** `clamp` pelo `min/max` da definição em `LSECS/ESECS`.

O que acontece com o que já existe (migração, sem perder nada):
| Hoje | Vira |
| --- | --- |
| `L.mods[k] = {on, amt, shape, cyc}` | comportamento `oscilar` em `params[k]`, `amp = amt·(max−min)/2` |
| `oscX`, `oscY`, `oscForma`, `oscVoltas` | dois `oscilar` em `x` e `y` (o `y` com fase +0,25, como hoje) |
| `girar` | comportamento `girar` (voltas por loop) em `rot` |
| `pulsar`, `pulsVoltas` | `oscilar` em `escala` |
| `caminho`, `camVoltas`, `orientar` | comportamento `seguir caminho` (já previsto como Travel Deformer na v8.1) |
| `colorVoltas` | `girar` em `colorama.fase` |

Assim a timeline e o "+ comportamento" usam um código só, e o painel ganha um pino de keyframe e um botão
de comportamento ao lado de **qualquer** controle gerado pelas tabelas.

### 4.3 Unidades e coordenadas
- A cena calcula em **unidades da prancheta** (px da prancheta em 72 dpi lógicos, ou mm convertido). A tela
  e a exportação só escalam. Hoje tudo é relativo à resolução da prévia; isso some na v7.
- Resolução de exportação = tamanho da prancheta × escala, ou px finais (pedido da v7).

---

## 5. Tempo e avaliação

### 5.1 Relógio: frames, segundos e BPM (decidido pelo Raphael em 18/12)
O tempo tem **três réguas** que mostram o mesmo instante, e o projeto guarda as três configurações:

| Régua | O que é | Exemplo |
| --- | --- | --- |
| **Frames** | quadro 1, 2, 3… Depende do **FPS** do projeto | 30 fps: o segundo 2 é o frame 60 |
| **Segundos** | tempo de relógio | 2,0 s |
| **BPM (batidas)** | batida e compasso; define a **velocidade dos loops** | 120 BPM: 1 batida = 0,5 s; 4 batidas = 2 s |

- **BPM manda no loop.** O período de loop pode ser dado em batidas (`loop: { beats: 16 }`) ou em segundos
  (`loop: { s: 8 }`). Com BPM, `loop em s = batidas × 60 / BPM`. Mudar o BPM acelera ou desacelera todos os
  loops juntos, como num set de VJ. As "voltas por loop" de hoje continuam valendo dentro desse período.
- **Comportamentos também podem andar em batidas:** um oscilar com "1 volta por batida" ou "1 por compasso".
- **Por dentro, o motor guarda segundos** (keyframes, entrada e saída das faixas). Assim, trocar o FPS de 30 para
  60 não move nada de lugar. A régua escolhida só muda a exibição e o ímã: com a régua em frames, keyframes
  grudam em frames inteiros; em BPM, grudam nas batidas.
- Cada faixa tem `in`, `out` e o próprio loop. Dentro da faixa, `fase = ((t − in) / loop em s) mod 1`.
  Projeto com `duration = loop` e faixas cheias se comporta como hoje.
- Na exportação o FPS do projeto é o padrão, e a janela Exportar pode trocar (12 a 60, como na v6.1).
  Para o loop fechar sem corte, o número de frames do loop (`loop em s × fps`) precisa ser inteiro; o motor avisa
  quando não for (ex.: 7 batidas a 130 BPM em 30 fps) e sugere o BPM mais próximo que fecha.
- Hoje: `state.loop` em segundos (lista `LOOPS`) vira `loop: { s }`; o BPM começa desligado nos arquivos antigos.
- **Prévia:** `t` avança pelo relógio da tela. **Exportação:** `t = início + i / fps`, sem relógio. É o que
  `runFrames` já faz com `phase`; passa a fazer com `t`.

### 5.2 Ordem de cálculo
1. Resolver tokens (uma vez por mudança do documento, não por quadro).
2. Para cada nó, na ordem da árvore: parâmetros no tempo `t` (seção 4.2).
3. Relações (`pai`, `mira`, `atração`, `escala por distância`): grafo de dependência ordenado uma vez por
   mudança; ciclos são recusados na edição (já existe `wouldCycle`) e o limite de profundidade 6 continua como rede.
4. Clonador e stagger: expandem instâncias, cada uma com defasagem.
5. Saída: cena resolvida (só números finais) → lista de desenho.

### 5.3 Cache
- Cache por quadro como hoje (`ANIM`), chaveado por id do nó.
- Cache por mudança: tokens resolvidos, ordem das relações, contornos de texto (caro), métricas de fonte.
  Invalidado pelo comando que mudou o nó.

### 5.4 Simulações (reação-difusão, partículas, rastro, autômato)
São a exceção: dependem do quadro anterior, então não são função de `t`. Regra:
- Na exportação, sempre **aquecer** do quadro 0 (já existe "Aquecendo…") e rodar com passo fixo `1/fps`.
- Marcar na interface que elas não fecham o loop (limite conhecido da v5). Uma saída futura é misturar o fim
  com o começo (crossfade de N quadros) como opção de exportação.

---

## 6. Desenho e exportação

### 6.1 Lista de desenho
O `svgCtx` já prova a ideia: o código de desenho fala com algo que parece um Canvas 2D. O passo seguinte é
gravar uma lista neutra uma vez por quadro e mandar para quem precisar:

```js
[
  { op: "group", id: "g1", transform: [a,b,c,d,e,f], opacity: .8, clip: "e7" },
  { op: "path",  id: "e2", d: "M…", fill: {ink: 2}, stroke: {ink: 1, w: 8} },
  { op: "text",  id: "e1", text: "PICO", font: {family, wght, wdth, axes}, size, tracking, fill: {ink: 1} },
  { op: "end" }
]
```

- **Render pixel:** percorre a lista num Canvas 2D por camada e sobe como textura (o que `prepareLayer` faz hoje).
  Geradores e efeitos de pixel seguem em WebGL, sem mudança.
- **Render vetor:** a mesma lista vira SVG (texto como texto, ou como contorno para Lottie/seq. SVG).
- **Módulos vetoriais (v9):** um "rasterizador de grade" lê a camada em pixels e **devolve itens para a lista**
  (`rect`, `circle`, `char`, `use`). Assim pixelizar/dithering vetorial anima e exporta como qualquer forma.
- Cores na lista ficam **por papel** (`{ink: 2}`) até o último momento; o renderizador resolve a paleta.
  Isso mantém o SVG recolorível e o token da marca vivo até a saída.

### 6.2 Exportadores
Interface única: `exportar(documento, {formato, faixa de tempo, fps, resolução, fundo})`. Cada formato é um
"gravador" que recebe quadros (pixels ou lista de desenho). Bibliotecas continuam carregadas só quando usadas.
ProRes em wasm fica atrás do mesmo contrato, para entrar ou sair sem mexer no resto.

---

## 7. A marca dentro do motor (tokens)

Responde à pergunta P1 e completa o ADR-001.

```
tokens.json (esta pasta)          Motor KV
  base   pico-red: #…      ─┐
  papel  color.ink.1 → …    ├─► pacote de marca embutido (Opção A, já)
  peça   poster.title → …  ─┘    ou "Importar sistema (JSON)" (Opção B, depois)
                                       │
                                       ▼
                         parâmetros apontam: "{color.ink.1}", "{type.display}"
```

- **Referência, não cópia.** Um parâmetro guarda `"{type.display.wght}"`. Trocar o token muda todas as peças.
  "Desligar a marca" num parâmetro = converter a referência em valor (botão "soltar do token").
- **Modo marca.** Com a marca Pico ativa, os seletores mostram primeiro (ou só) os valores aprovados:
  paletas, estilos de texto, faixas de eixo, formatos, curvas e durações de loop permitidas. "Limitado de propósito".
- **Pacote no arquivo.** O documento guarda `brand.ref` + `brand.version` e uma cópia dos tokens usados. Um
  cartaz abre igual mesmo se o `tokens.json` mudar depois; o motor avisa "a marca mudou, atualizar?".
- **Validação.** Ao importar: formato W3C Design Tokens, tipos conferidos, referências sem ciclo, cores válidas.
  Token faltando cai no valor guardado no arquivo, nunca em erro.
- **Mesmo arquivo para a família.** SINAL e GRÃO podem ler o mesmo `tokens.json` (sem mexer nas pastas deles
  agora; só documentar o formato).

---

## 8. Salvar, abrir, desfazer

- **Arquivo `.motorkv.json`** (decidido 18/12): JSON comum, legível por qualquer ferramenta JavaScript. Entra na v7 com botões Salvar/Abrir; na v10 vai para o menu Arquivo. O localStorage
  continua só para salvamento automático e lista de cartazes. Chaves passam a `motorkv7:*`, lendo `motorkv4:*`
  e `motorkv3:*` na primeira vez.
- **Migrações em cadeia:** `m3→4`, `m4→5`, … `m6→7`, cada uma pequena e testada com arquivos reais guardados em
  `motor-kv/amostras/` (um por versão). Arquivo sem `schema` = 4 ou 3, como o `normalize` já detecta.
  O `normalize` vira o último passo (preencher padrões e limpar), não o adivinhador.
- **Desfazer:** manter as cópias JSON enquanto o documento for pequeno; trocar por comandos com inverso quando a
  cópia passar de ~200 KB ou o arrasto engasgar. A camada de comandos (seção 3) deixa essa troca sem dor.

---

## 9. Organização do código

**Decidido pelo Raphael (18/12): o motor continua em um arquivo só** (`motor-kv/index.html`). Um projeto,
um arquivo. Para não virar bagunça, o arquivo ganha seções fixas com prefixo: `DOC_` (modelo, migrações,
comandos), `EVAL_`, `DRAW_` (lista de desenho), `GL_`, `VEC_`, `EXP_`, `UI_`. Nenhuma seção de baixo chama a de
cima (UI → DOC → EVAL → DRAW → GL/VEC/EXP).

**Backup:** antes de começar o versionamento desta arquitetura, a pasta inteira foi guardada em
`backups/backup-2026-12-18-v6.1.zip` (18/12/2026, `index.html` sha256 `0619cd3b…5bb5014f44`). Daqui para frente
cada versão fechada segue o ADR-002 (cópia em `motor-kv/versoes/`).

---

## 10. Escala e desempenho

| Item | Estimativa | O que fazer |
| --- | --- | --- |
| Nós por prancheta | dezenas de elementos; clonador gera centenas a milhares de instâncias | Avaliar instâncias em laço simples, sem objeto por instância quando der |
| Keyframes | até alguns milhares por projeto | Busca binária por parâmetro; curvas pré-calculadas |
| Texturas | ~3 por camada, em 4K: 3 × 33 MB | Liberar camadas desligadas (`freeLayer` já existe); medir antes de subir o limite de 10 |
| Contorno de texto (SVG/Lottie/módulos) | caro | Cache por (fonte, eixos, texto); recalcular só quando eixo animado muda |
| Exportação 4K 60 fps 8 s | 480 quadros | Prévia pausada; barra de progresso; cancelar a qualquer momento |
| Medição | — | O contador `ms` já existe; mostrar "cálculo" e "desenho" separados no status |

---

## 11. Trocas (trade-offs)

| Decisão | Ganha | Perde | Alternativa recusada |
| --- | --- | --- | --- |
| Avaliador como função pura de `t` | Exportação idêntica à prévia; scrub e timeline triviais | Simulações viram exceção | Estado que avança por quadro em tudo (como hoje): mais simples, mas não deixa pular para um instante |
| Parâmetro único (valor + keys + comportamentos) | Um código para tudo; UI gerada pelas tabelas | Migração de todos os campos de movimento | Timeline paralela ao sistema de loop: dois sistemas para manter |
| Nós em dicionário por id | Grupos, mover, várias pranchetas, desfazer por comando | Ler a ordem exige seguir `children` | Árvore aninhada: mais legível no JSON, pior para mover e achar |
| Lista de desenho intermediária | SVG, Lottie e módulos vetoriais sem desenhar duas vezes | Um passo a mais por quadro (~0,5 ms) | Continuar com `svgCtx` imitando Canvas: funciona para SVG de um quadro, não para Lottie |
| Tokens por referência | Marca viva em todas as peças | Precisa resolver referência e lidar com token sumido | Paletas copiadas: simples, mas a marca envelhece em cada arquivo |
| Um arquivo HTML (decidido) | Fluxo atual, artefato simples, abre com duplo clique | Arquivo grande; organizar por seções | Separar em `src/` com montagem: recusado pelo Raphael |
| Guardar tempo em segundos, mostrar em frames/segundos/BPM | Trocar FPS ou BPM não quebra keyframes | Converter na exibição e no ímã | Guardar em frames: trocar o FPS moveria tudo |

---

## 12. Caminho por versão

| Versão do motor | Mudança estrutural | Risco |
| --- | --- | --- |
| v7 | `schema: 7`, migrações em cadeia, `ui` separado, prancheta com tamanho real, coordenadas em unidades da prancheta, amostras por versão | Médio: mexe em coordenadas |
| v7.1 | Nós por id + grupos | Médio |
| v8 | Parâmetro animável único, tempo com três réguas (frames/FPS, segundos, BPM), migração de `mods`/oscilar/girar/pulsar, comandos no desfazer | Alto: maior mudança |
| v8.1 | Comportamentos com estado leve (mola, quique): calculados integrando de 0 até `t` com passo fixo, para continuarem determinísticos | Médio |
| v9 | Lista de desenho como contrato; módulos de grade devolvem itens vetoriais | Médio |
| v9.1 | Gravadores seq. SVG e Lottie sobre a lista de desenho | Baixo |
| 0.2.0 / 0.3.0 do DS | `tokens.json` + pacote Pico embutido; referências `{…}`; modo marca | Baixo (depende das fundações) |
| v10 | Várias pranchetas, menus; Arquivo › Salvar/Abrir `.motorkv.json` | Baixo |

## 13. ADRs a abrir

- **ADR-003** — Documento com `schema` e migrações em cadeia (v7). **Aceito, escrito.**
- **ADR-004** — Parâmetro animável único: valor + keyframes + comportamentos + token (v8).
- **ADR-005** — Lista de desenho como contrato entre cena e saídas (v9).
- **ADR-006** — Tempo: FPS, segundos e BPM; loop em batidas. **Aceito, escrito.**
- **ADR-001** — passa de Proposto para Aceito com a seção 7 (referência, não cópia; pacote no arquivo).

## 14. O que revisar quando crescer

- **Várias pessoas da Pico usando:** o `tokens.json` precisa de dono e de revisão (hoje é o Raphael). Talvez Git.
- **Muitos projetos salvos:** localStorage tem ~5–10 MB; passar a guardar em arquivos ou IndexedDB.
- **Áudio e render queue:** ficaram fora; entram como novos gravadores e um comportamento "som" no parâmetro.
- **Desempenho do cálculo:** se o clonador passar de alguns milhares de instâncias, mover o avaliador para um
  Web Worker (ele já é função pura, então dá).
- **Safari e tablet:** testar quando o GRÃO (tablet) quiser abrir peças do motor.

## Perguntas para o Raphael

1. ~~Formato do arquivo~~ **Respondido 18/12:** `.motorkv.json`, já na v7 (seção 8). É JSON comum (abre em
   qualquer editor ou código JavaScript); o `.motorkv` antes do `.json` só diz que é um projeto do motor.
2. ~~Tempo~~ **Respondido 18/12:** FPS/frames, segundos e BPM (seção 5.1).
3. ~~Um arquivo ou `src/`~~ **Respondido 18/12:** um arquivo só, com backup (seção 9).
