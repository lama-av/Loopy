# 04 — Versionamento e roteiro

**Resumo:** versão `MAIOR.MENOR.CORREÇÃO`. Cada versão fecha com `CHANGELOG.md`, entrada no `PROGRESSO.md`
e, quando houver a ferramenta, a documentação da versão em `.docx` em `docs/versoes/`.

## Regras

- **MAIOR:** muda algo que quebra peças já feitas (ex.: troca de fonte da marca, renomear tokens).
- **MENOR:** acrescenta (novo token, novo estilo, novo formato, novo preset).
- **CORREÇÃO:** ajuste de valor ou texto sem mudar o significado.
- O Motor KV tem numeração própria (v1–v5). Quando o design system depender de uma versão do motor, anotar
  "requer Motor KV vX".

## Loopy: plano até a v20 (proposta de 26/12/2026)

Meta do Lama: chegar à v20, a "2.0", com uma versão bem polida do que já existe. Cada versão sai com testes, e o que o Lama achar nos testes entra na versão seguinte.

| Versão | Foco | O que entra | Situação |
| --- | --- | --- | --- |
| v13.2 | Confiança | Defeitos graves, salvar em arquivo, polimento | **Feita** (26/12) |
| v14 | Pranchetas | Mover, mudar o tamanho, tornar independente | **Feita** (26/12) |
| v15 | Linha do tempo | Selecionar, mover e copiar várias chaves; curva com alças | **Feita** (26/12) |
| v16 | Velocidade | Cancelar exportação, tempo que falta, linha do tempo leve com muitos elementos | **Feita** (26/12) |
| v17 | Ferramentas conferidas | Cada efeito, gerador, módulo e controle testado um por um; defeitos corrigidos; v13.2 do PC juntada | **Feita** (26/12) |
| v18 | Revisão de uso | Caminho completo do zero à exportação, lista de atalhos, loop das simulações, mais efeitos no SVG | **Feita** (26/12) |
| v18.1 | Interface | Controles em uma linha, dicas com atalho, marca do que mudou, textos e alvos maiores | **Feita** (26/12) |
| v18.2 | Cor do ProRes | Etiqueta de cor completa e cancelamento seguro no app | **Feita** (26/12) |
| v18.3 | Interface com a Taste Skill | A arte ocupa a janela, ferramentas nas bordas, Exportar à vista, fonte e cores novas | **Feita** (26/12) |
| v19 | Outros ambientes | App no Windows, Safari, Firefox, placa de vídeo real, vídeos longos | Próxima, precisa dos testes do Lama |
| v20 | Fechamento (2.0) | Sem recurso novo: manual, formato do arquivo estável, últimos acertos | Proposta |

**Fora do plano por enquanto (Lama, 25/12):** marca Pico. **Para depois da v20:** parâmetros que reagem ao som.

## Roteiro do design system (proposta, ajustar com o Raphael)

| Versão | Nome | O que entra | Situação |
| --- | --- | --- | --- |
| 0.0.0 | Organização | Pasta, contexto, registro, arquitetura proposta | **Feita** (18/12) |
| 0.1.0 | Fundações | Cor, fonte e eixos, grid, textura, movimento decididos em `docs/05` | Próxima |
| 0.2.0 | Tokens | `tokens.json` com base, papel e peça | Roteiro |
| 0.3.0 | Presets no Motor KV | Paleta Pico, estilos de texto, composições-modelo por formato | Roteiro |
| 0.4.0 | Guia de uso | Regras, exemplos do que pode e não pode, logo | Roteiro |
| 1.0.0 | Lançamento | Sistema usado em conteúdo real da Pico | Roteiro |
