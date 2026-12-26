# Loopy como app (v13.2)

O mesmo Loopy do navegador, rodando como programa no computador. As diferenças: o projeto é salvo **direto no arquivo**, e existe a exportação **ProRes (.mov)**, feita pelo FFmpeg instalado na máquina.

## Rodar pela primeira vez (Windows)

1. Instale o Node.js (nodejs.org, versão LTS).
2. Confira que o FFmpeg responde no terminal: `ffmpeg -version`. Se ele não estiver no PATH, defina a variável `LOOPY_FFMPEG` com o caminho do `ffmpeg.exe`.
3. Nesta pasta (`app/`): `npm install` e depois `npm start`.

## Gerar um .exe portátil

`npm run dist` cria `Loopy.exe` (portátil) e `Loopy Setup.exe` (instalador) em `app/dist/`. O nome é sempre o mesmo, então o atalho da área de trabalho continua valendo. Cada versão nova grava por cima da anterior: guarde uma cópia do `Loopy.exe` antigo antes.

## Salvar e abrir

- **Ctrl+S** pergunta onde salvar na primeira vez; depois grava no mesmo arquivo. **Ctrl+Shift+S** é o Salvar como.
- **Ctrl+O** abre um projeto, e o Ctrl+S passa a gravar nele.
- **Exportar fila** pergunta a pasta uma vez e grava todos os arquivos nela.

## Exportar ProRes

Painel **Exportar › ProRes .mov (app)**. Sem fundo transparente sai ProRes 422 HQ; com fundo transparente sai ProRes 4444 com canal alfa. O app pergunta onde salvar e abre a pasta no fim. A cor sai em Rec. 709, já etiquetada.

## Como funciona

- `main.js` abre `../motor-kv/index.html` (a mesma fonte da verdade do artefato).
- `preload.js` expõe só `window.loopyNative` (salvar, abrir, fila e ProRes). A página não informa nem escolhe caminhos: quem pergunta e grava é o `main.js`.
- Os quadros vão em PNG pelo pipe para `ffmpeg -c:v prores_ks`.
