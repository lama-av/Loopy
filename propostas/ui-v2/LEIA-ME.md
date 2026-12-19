# Proposta — interface v2 do Motor KV (18/12/2026)

**Resumo:** uma reforma só de aparência na interface do Motor KV, para ficar mais limpa e moderna.
Não muda nenhuma função, nenhum nome de classe, nenhum JS e nada no cartaz. Tudo está num bloco de
CSS (`ui-v2.css`) que entra **depois** do `<style>` atual. Para desfazer, basta apagar o bloco.

**Estado:** proposta. O `motor-kv/index.html` **não foi alterado**, porque a v7 está sendo feita nele
agora. Quando a v7 fechar, o pedido abaixo entra no `HANDOFF.md`.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| `ui-v2.css` | O bloco de estilo novo (a única coisa a aplicar). |
| `preview.html` | O Motor KV v6.1 com o bloco já aplicado. Abra no navegador para testar. |
| `img/antes-depois-claro.png` / `-escuro.png` | Comparação: em cima o atual, embaixo a proposta. |
| `img/after-mobile.png` | Como fica no celular (390 px). |

## O que muda e por quê

| Antes | Depois | Por quê |
| --- | --- | --- |
| Tudo em fonte mono (Martian Mono), títulos em CAIXA ALTA espaçada | Texto da interface em sans (Inter / Segoe UI do sistema); **números continuam em Martian Mono** | Mono em tudo pesa e alarga os controles. Mono só nos números mantém o caráter "técnico" e alinha valores. |
| Barra de cima quebrava em duas linhas a 1440 px | Uma barra só, dentro de um cartão arredondado; rola de lado se faltar espaço | Menos ruído; o cartaz ganha altura. |
| Cantos retos, bordas em todo controle | Cantos de 4 / 6 / 10 px; campos com fundo cinza claro e sem borda até passar o mouse | Hierarquia por fundo, não por linha. Fica mais leve. |
| Sliders com quadrado azul | Trilho de 4 px arredondado e bolinha com borda azul que cresce no hover | Mais fácil de pegar e de ler. |
| Interruptor quadrado | Interruptor em pílula | Padrão que todo mundo reconhece. |
| Janelas a 94% de opacidade | Janelas opacas com sombra suave em camadas | Transparência deixava o texto turvo sobre o cartaz. |
| Abas em caixa alta com barra de destaque grossa | Abas em caixa normal com sublinhado fino arredondado | Mais calmo, mesmo sinal de "aba ativa". |
| Seções com "+ / −" | Seta que gira ao abrir | Indica direção, não soma. |
| Camadas separadas por linhas | Linhas sem divisória; a ativa ganha fundo azul claro; amostra de cor redonda | Lista mais limpa, a ativa salta mais. |
| Fundo da prancheta com borda | Sem borda, cantos arredondados, pontos do grid mais sutis | O cartaz vira o centro da tela. |

O tema escuro segue os mesmos tokens. Movimento: transições de 120 a 150 ms e tudo desligado com
"reduzir movimento" do sistema.

## Tokens novos (nomes em inglês, como pede o CLAUDE.md)

`--raise` (fundo de campo/hover), `--faint` (texto terciário), `--line-2` (divisória interna),
`--accent-soft` (fundo do item ativo), `--sh-1/2/3` (sombras), `--r-1/2/3/pill` (cantos 4/6/10/999),
`--h` (altura de controle, 28 px), `--sans` e `--num` (fontes da interface e dos números).

**Isto é a interface da ferramenta, não a marca da Pico.** Nenhum valor aqui é cor ou fonte da Pico.

## Limites honestos

- Testado no Chrome (Playwright) em 1440×900 claro e escuro e em 390 px. Não testei Firefox nem Safari.
- Inter não é carregada: usa a do sistema se existir, senão Segoe UI (Windows) ou a sans do sistema.
- Se a v7 trouxer elementos novos (prancheta, menus), eles herdam os tokens, mas podem precisar de
  ajuste fino.

## Pedido pronto para o HANDOFF.md

```markdown
### #00X — Interface v2 (visual mais limpo)
- **Status:** A fazer · **Prioridade:** P2
- **Versão alvo:** v7.x (depois da prancheta)
- **Origem:** pedido do Raphael, 18/12/2026 ("UI mais limpa e moderna")
- **Problema:** a interface toda em mono e caixa alta, com bordas em todo controle, pesa; a barra de
  cima quebra em duas linhas a 1440 px.
- **O que fazer:**
  - Colar o conteúdo de `propostas/ui-v2/ui-v2.css` num `<style id="ui-v2">` logo depois do `</style>`
    principal do `motor-kv/index.html`.
  - Conferir os elementos novos da v7 (prancheta, área em volta) com os tokens novos.
- **Não fazer:** mudar JS, nomes de classe ou qualquer coisa que o cartaz desenha.
- **Pronto quando:**
  - [ ] Barra de cima numa linha só a 1440 px.
  - [ ] Claro e escuro parecidos com `propostas/ui-v2/img/after-*.png`.
  - [ ] Nenhum erro novo no console; exportação continua funcionando.
- **Arquivos prováveis:** `motor-kv/index.html`
```
