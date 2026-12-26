# ADR-009 — Projeto, histórico e imagens no IndexedDB

- **Status:** aceito em 26/12/2026, dentro da v13.2 aprovada pelo Lama.
- **Complementa:** ADR-003 (arquivo de projeto) e ADR-008 (pranchetas).

## Contexto

O navegador guardava tudo no localStorage, que tem cerca de 5 MB. Cheio, ele parava de salvar sem avisar. A lista de pranchetas e a
prancheta aberta ficavam em chaves separadas e podiam sair de sincronia. Imagem não cabia, então sumia.

## Decisão

- Banco `loopy`, tabela `kv`: `projeto` (um registro com todas as pranchetas), `historico` (índice), `hist:<id>` (cada versão) e `img:<id>`.
- A camada guarda só o id da imagem (`p.img`). O arquivo `.motorkv.json` leva as imagens dentro, em `images`.
- O localStorage fica com preferências e com `motorkv:projeto`, uma cópia de emergência gravada ao fechar a página. Ao abrir, vale a mais nova.
- Sem IndexedDB, o projeto usa essa mesma chave. Se nem ela couber, aparece um aviso para salvar em arquivo.

## Consequências

- As chaves antigas (`motorkv4:auto`, `motorkv:pranchetas`) são lidas uma vez e ficam como cópia. A v13.1 não vê o que for feito na v13.2.
- O início do motor agora espera o banco abrir (limite de 2,5 s).
- Duas abas abertas ao mesmo tempo continuam valendo a última que gravou.
