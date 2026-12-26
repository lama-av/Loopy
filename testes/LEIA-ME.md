# Testes do Loopy

Abrem o `motor-kv/index.html` num Chromium de verdade, sem internet, e conferem salvar, desfazer, exportar, atalhos e interface.

```
npm install
npx playwright install chromium
npm test
```

- `node rodar.js 005 009` roda só os testes desses pedidos. O número é o do pedido no `HANDOFF.md`.
- O arquivo do motor não é alterado: o teste usa uma cópia na memória com uma porta de acesso.
- Defeito corrigido ganha um teste aqui.

## Auditoria (testes 016)

Os arquivos de `auditoria/` rodam dentro do motor e mexem em todos os controles, um por um. Cada um precisa mudar a
imagem, fechar o loop e dar a mesma imagem no mesmo tempo. Um controle novo entra sozinho. Se um achado for esperado,
some a exceção na lista `ok` do fim do arquivo e explique o motivo.
