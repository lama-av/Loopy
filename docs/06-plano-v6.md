# 06 — Plano do Motor KV v6 em diante

**Resumo:** os pedidos de 18/12 organizados por ordem de entrega. O preview das fontes já entrou na v6.
O resto vai em etapas, porque alguns pedidos mudam a estrutura do arquivo (pranchetas, grupos) e precisam
vir antes dos menus.

## Respostas rápidas
- **Vetor ou bitmap?** Os elementos (texto, formas, caminhos) são guardados como vetor. O desenho final
  passa por shaders WebGL e sai em pixels. Hoje a saída é só PNG e MP4. Dá para criar **exportar SVG** das
  camadas de conteúdo (logo, texto, formas). Efeitos de shader (retícula, grão, lente, ruído) não viram vetor;
  a retícula pode virar vetor se for desenhada como módulos (ver etapa 4).
- **Artcraft:** pode mandar o link. Uso só como referência de organização de menus e pranchetas, sem copiar código ou visual.

## Etapas (revisada em 18/12, depois do pedido de timeline e exportação profissional)

| Versão | O que entra | Por quê nessa ordem |
| --- | --- | --- |
| **v6** ✓ | Preview de cada fonte no seletor (o nome escrito na própria fonte). Carrega só as letras do nome, só das fontes visíveis | Pedido direto, baixo risco |
| **v6.1** ✓ | **Exportação nova:** janela única com formato, fps (12 a 60), resolução, trecho, fundo transparente. Formatos: PNG, sequência PNG (.zip), MP4 H.264, WebM VP9 (com alfa), GIF, SVG do quadro. ProRes (.mov) em teste à parte | Base de tudo que exporta; o SVG responde "posso fazer minha logo aqui?" |
| **v7** ✓ | **Prancheta + área de trabalho em volta** (como o Illustrator). **Documento novo** com tamanho da prancheta em px, mm ou cm e DPI (presets A3, A4, 1080×1920, 4K…), separado da **resolução de exportação** (escala ou px finais). Fundo transparente | Muda coordenadas e a vista; base para várias pranchetas |
| **v7.1** ✓ | **Grupos** no painel de camadas | Precisa da estrutura de árvore, que a timeline também usa |
| **v8** ✓ | **Timeline** (ver abaixo): duração do projeto, faixas por camada, keyframes, loops viram comportamentos. **Editor de gráfico** (curva de valor e de velocidade, alças de Bézier, easing por preset) | Maior mudança; vem depois da estrutura estar firme |
| **v8.1** ✓ | **Rubber hose** e comportamentos tipo Cavalry (ver seção Cavalry) | Usa a timeline e as relações que já existem |
| **v9** ✓ | **Módulos por ponto (SINAL):** cada célula vira ponto, quadrado, pixel, ASCII, emoji ou SVG. Pixelizar e dithering **vetoriais** | Cada ponto vira elemento vetorial; anima e sai em SVG/Lottie |
| **v9.1** ✓ | Exportar animação vetorial (sequência SVG e Lottie) | Depende dos módulos vetoriais |
| **v7.2** ✓ | **Painéis encaixáveis estilo Adobe:** coluna de painéis à direita onde as janelas encaixam e empilham uma embaixo da outra (abas agrupadas, como já existe), e uma **faixa de ícones** ao lado onde painéis menores (ex.: Caractere, Parágrafo) ficam minimizados e abrem ao clicar. Arrastar painel para a faixa minimiza; arrastar para fora solta. Layout salvo | Pedido do Lama 18/12; o sistema de janelas (WM) já agrupa abas, falta encaixe em coluna e a faixa |
| **v10** ✓ | Várias pranchetas + **barra de menus** File / Edit / Tools / Window / Preferências | Os menus organizam tudo o que veio antes |
| v10.1 | Linha do tempo com todas as camadas e elementos ao mesmo tempo (faixas, estilo After/EffectCraft) | Pedido do Lama, 18/12 |
| v10.2 | Composição aninhada: prancheta vira elemento, tempo próprio, abre isolada (pré-comp) | Depende da v10 |

## Timeline + loops (como juntar)
- **Tempo em três unidades (Lama, 18/12):** FPS com régua em frames, segundos e **BPM**. O BPM define a velocidade dos loops (as fases). Motor continua em **um arquivo só**.
- O projeto ganha **duração** (ex.: 15 s) e cada camada vira uma **faixa** com entrada e saída.
- O que hoje é "voltas por loop" continua existindo como **comportamento**: cada faixa tem o próprio
  período de loop (ex.: 4 s), que se repete dentro da duração. Projeto com duração = loop funciona igual a hoje.
- **Keyframes** em qualquer parâmetro com número (posição, peso da fonte, eixos, cor…), com curvas de easing.
  Keyframe e comportamento somam, como no Cavalry (comportamentos ligados a atributos).
- Exportação usa o trecho escolhido da timeline; "exportar loop perfeito" continua como opção.

## Exportação profissional: o que o navegador permite
- Codifica nativo (WebCodecs): **H.264/MP4**, **VP9 e AV1/WebM** (VP9 com transparência), HEVC só em alguns
  Chrome/Edge com placa compatível. Mais **GIF** (codificador em JS) e **sequência PNG** (zip).
- **ProRes:** nenhum navegador codifica ProRes nativo. Existe codificador em WebAssembly (`prores-wasm-encoder`,
  LGPL, ~1 MB). Funciona no arquivo local; no artefato do Claude o arquivo .wasm precisa ir junto do artefato
  (o artefato bloqueia baixar de outros sites). Fica como teste separado antes de prometer.
- Áudio, render queue e codecs de broadcast (DNxHR etc.) ficam fora por enquanto.

## Efeitos vetoriais
- Pixelizar, retícula e dithering hoje são shader (pixel). Na v9 ganham versão **vetorial**: a camada é lida
  numa grade e cada célula vira um quadrado/ponto/caractere de verdade. Fica nítido em qualquer tamanho e sai em SVG.
- Animações de elemento e de eixos de fonte variável já são vetoriais por natureza; na exportação SVG/Lottie,
  o texto vai como contorno (forma) em cada quadro.

## Cavalry: o que dá para trazer (lido em 18/12/2026, só a documentação pública)
O Cavalry é fechado; a base é a lista de comportamentos e a página de cada um em cavalry.studio/docs.
A ideia central dele é a mesma que o Motor KV já tem: **comportamentos ligados a atributos** em vez de keyframe para tudo,
e um **duplicador** que espalha instâncias (o nosso Clonador).

| Do Cavalry | No Motor KV | Quando |
| --- | --- | --- |
| Behaviours ligados a qualquer atributo (Oscillator, Noise, Random, Wave) | Hoje: "Movimento em loop" e ondas fixas. Vira: botão "+ comportamento" em **qualquer** parâmetro numérico (peso, eixo, cor, raio…) | v8 |
| Stagger | Defasagem por clone ou por letra, com curva | v8 |
| Spring (massa, amortecimento) | Mola em posição, escala e giro, seguindo keyframes ou outro elemento | v8.1 |
| Squash and Stretch, Motion Stretch | Esticar na direção do movimento, conforme a velocidade | v8.1 |
| Rubber Hose Limb (IK de 2 ossos: início, fim, joelho, comprimento, curvatura, afinamento, esticar, inverter) | Novo elemento "membro": linha com dois pontos de controle que dobra como braço/perna de desenho animado | v8.1 |
| Look At | Já existe ("mira") | ✓ |
| Distance, Number Range | Já existe parcialmente ("escala por distância"); vira comportamento genérico | v8 |
| Travel Deformer, Path Offset, Chop Path | Objeto andando num caminho; desenhar/apagar caminho (trim path) | v8.1 |
| Bend, Pinch, Four Point Warp, Lattice | Deformadores vetoriais de forma e texto convertido em contorno | v9 |
| Boolean, Pathfinder, Bevel/Round | Unir, subtrair, cruzar formas; arredondar cantos | v9 |
| Voxelize, Resample Path, Subdivide | Pixelizar vetorial (cada célula vira quadrado de verdade) | v9 |
| Sound | Áudio movendo parâmetros | depois |

**Gravidade:** o Cavalry não tem um comportamento com esse nome; o equivalente é mola + ruído, ou simulação.
No Motor KV: gravidade e queda com quique como comportamento de posição (v8.1).

## Efeitos: o que fica vetorial
| Efeito atual | Vetorial? | Como |
| --- | --- | --- |
| Clonador, Simetria, Repetir, Transformar, Movimento em loop, Texto em movimento, Relações | Sim | Já são vetoriais por natureza; já saem no SVG da v6.1 (só o quadro) |
| Pixelizar, Retícula, Grid | Sim (v9) | Ler a imagem numa grade; cada célula vira quadrado, ponto, caractere ou emoji |
| Dithering (do SINAL) | Sim (v9) | Mesma grade; ordered/Bayer e difusão de erro decidem quais células ficam acesas |
| Onda, Domain warp | Sim, em formas (v9) | Deformar os pontos do caminho (texto convertido em contorno) |
| Contorno, Preenchimento, Tinta, Máscara | Sim | Traço, cor, gradiente e clipPath do SVG |
| Geradores linhas, truchet, gradiente, sólido, campo (como linhas de contorno) | Sim (v9) | Gerar as formas em vez de pixels |
| Desfoque, Grão, Aberração cromática, Lente, Rastro, Colorama, Tom | Não de verdade | Continuam pixel. Desfoque e aberração podem virar filtro SVG, mas o Illustrator ignora |
| Reação-difusão, Partículas, Autômato, Fluxo | Parcial | Pixel no cartaz; versão vetorial possível via grade (v9) ou partículas como pontos |

## Sobre "cada ponto vira um elemento"
O texto é desenhado pelo navegador, então o motor não sabe onde fica cada ponto do contorno. O caminho
mais forte é o do SINAL: rasterizar a camada numa grade e trocar cada célula por um módulo. Funciona com
qualquer camada (texto, forma, gerador), anima junto com o loop e pode sair em SVG. Ler o código do
SINAL só para estudo, sem mexer na pasta dele.

## Depois da aplicação: wireframes e menus
Rodar as skills de UI/UX para: mapa de todos os painéis e menus atuais, wireframe de cada menu,
proposta de File (novo, abrir, salvar, salvar como, importar, exportar), Edit, Tools, Window (mostrar e
esconder janelas) e Preferências (tema, qualidade da prévia, atalhos, pasta de fontes).

## Referências externas (só para consulta, sem copiar código nem visual)
Do GitHub que o Raphael mandou (github.com/storytold, licença MIT/Apache):
- **VectorCraft** (storytold/vectorcraft): editor vetorial. Referência para prancheta, Pathfinder, máscara de recorte, painéis Appearance/Properties e exportação SVG.
- **EffectCraft** (storytold/effectcraft): motion graphics e composição. Referência para composições, camadas, timeline, menus e fila de render.
- **Cavalry** (cavalry.studio, fechado, tem versão grátis): referência de comportamentos (Oscillator, Noise,
  Spring), conexões entre atributos e o Time Editor (como mistura timeline e procedural). Docs: cavalry.studio/docs.
- **ArtCraft** (storytold/artcraft): IDE de imagem e vídeo com IA. É menos útil aqui; vale só pela organização geral da interface.
