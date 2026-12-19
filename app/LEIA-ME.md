# Loopy como app (v13)

O mesmo Loopy do navegador, rodando como programa no computador. A diferença é a exportação **ProRes (.mov)**, feita pelo FFmpeg instalado na máquina.

## Rodar pela primeira vez (Windows)

1. Instale o Node.js (nodejs.org, versão LTS).
2. Confira que o FFmpeg responde no terminal: `ffmpeg -version`. Se ele não estiver no PATH, defina a variável `LOOPY_FFMPEG` com o caminho do `ffmpeg.exe`.
3. Nesta pasta (`app/`): `npm install` e depois `npm start`.

## Gerar um .exe portátil

`npm run dist` cria um executável em `app/dist/`.

## Exportar ProRes

Painel **Exportar › ProRes .mov (app)**. Sem fundo transparente sai ProRes 422 HQ; com fundo transparente sai ProRes 4444 com canal alfa. O app pergunta onde salvar e abre a pasta no fim.

## Como funciona

- `main.js` abre `../motor-kv/index.html` (a mesma fonte da verdade do artefato).
- `preload.js` expõe só `window.loopyNative` (início, quadro, fim, cancelar). A página continua sem acesso ao resto do computador.
- Os quadros vão em PNG pelo pipe para `ffmpeg -c:v prores_ks`.
