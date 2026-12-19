# Loopy

Ferramenta web de motion e cartazes generativos (antes chamada Motor KV), base do design system PICO.

- Abra `motor-kv/index.html` no navegador. É um arquivo único, sem instalação.
- Versões antigas em `motor-kv/versoes/`.
- Contexto e regras: `CLAUDE.md`. Onde paramos: `PROGRESSO.md`. Decisões: `docs/adr/`.

# DESIGN SYSTEM — PICO
# DESIGN SYSTEM — PICO

O sistema visual e de movimento do estúdio PICO, construído a partir do **Motor KV** (ferramenta de cartazes e
motion generativos). Serve para que todo conteúdo da Pico (posts, cartazes, vídeos, peças para tela e TV) saia
rápido e com a mesma cara.

**Estado:** 0.0.0 — organização (18/12/2026). Veja o [PROGRESSO.md](PROGRESSO.md).

## Por onde começar

1. [PROGRESSO.md](PROGRESSO.md) — onde paramos e o próximo passo.
2. [docs/01-contexto.md](docs/01-contexto.md) — de onde viemos (Motor KV v1 a v5).
3. [docs/02-escopo-e-perguntas.md](docs/02-escopo-e-perguntas.md) — o que o sistema cobre e o que falta decidir.
4. [docs/03-arquitetura.md](docs/03-arquitetura.md) — como as peças se encaixam.
5. [docs/05-fundacoes.md](docs/05-fundacoes.md) — cor, fonte, grid, textura e movimento da marca.

## Estrutura da pasta

```
DESIGN SYSTEM/
├─ CLAUDE.md          contexto para o Claude (ler primeiro)
├─ PROGRESSO.md       diário do projeto
├─ HANDOFF.md         pedidos de implementação
├─ CHANGELOG.md       mudanças por versão
├─ README.md          este arquivo
├─ backups/          cópias .zip da pasta inteira (por desencargo)
├─ motor-kv/
│  ├─ index.html      Motor KV atual (abre no navegador; é o mesmo do artefato)
│  └─ versoes/        cópias congeladas de cada versão
└─ docs/
   ├─ 01-contexto.md
   ├─ 02-escopo-e-perguntas.md
   ├─ 03-arquitetura.md
   ├─ 04-versionamento.md
   ├─ 05-fundacoes.md
   ├─ 06-plano-v6.md
   └─ adr/            decisões de arquitetura
```
