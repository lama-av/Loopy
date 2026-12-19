# 04 — Versionamento e roteiro

**Resumo:** versão `MAIOR.MENOR.CORREÇÃO`. Cada versão fecha com `CHANGELOG.md`, entrada no `PROGRESSO.md`
e, quando houver a ferramenta, a documentação da versão em `.docx` em `docs/versoes/`.

## Regras

- **MAIOR:** muda algo que quebra peças já feitas (ex.: troca de fonte da marca, renomear tokens).
- **MENOR:** acrescenta (novo token, novo estilo, novo formato, novo preset).
- **CORREÇÃO:** ajuste de valor ou texto sem mudar o significado.
- O Motor KV tem numeração própria (v1–v5). Quando o design system depender de uma versão do motor, anotar
  "requer Motor KV vX".

## Roteiro (proposta, ajustar com o Raphael)

| Versão | Nome | O que entra | Situação |
| --- | --- | --- | --- |
| 0.0.0 | Organização | Pasta, contexto, registro, arquitetura proposta | **Feita** (18/12) |
| 0.1.0 | Fundações | Cor, fonte e eixos, grid, textura, movimento decididos em `docs/05` | Próxima |
| 0.2.0 | Tokens | `tokens.json` com base, papel e peça | Roteiro |
| 0.3.0 | Presets no Motor KV | Paleta Pico, estilos de texto, composições-modelo por formato | Roteiro |
| 0.4.0 | Guia de uso | Regras, exemplos do que pode e não pode, logo | Roteiro |
| 1.0.0 | Lançamento | Sistema usado em conteúdo real da Pico | Roteiro |
