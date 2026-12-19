# ADR-006 — Tempo em três réguas: frames (FPS), segundos e BPM

- **Status:** Aceito
- **Data:** 18/12/2026
- **Quem decidiu:** Raphael; detalhamento do Claude (`docs/07-system-design.md`, seção 5.1)

## Contexto
Hoje o tempo é uma fase de 0 a 1 e um loop em segundos (`state.loop`, lista `LOOPS`). A timeline da v8 precisa
de tempo absoluto, faixas com entrada e saída e keyframes. O Raphael trabalha com VJing e quer pensar em
quadros, em segundos e em batidas.

## Decisão
- O projeto tem **FPS**, **BPM** e **duração**. A timeline mostra o mesmo instante em **frames**, **segundos** ou
  **batidas/compassos**, à escolha.
- **O BPM define a velocidade dos loops:** o período de loop pode ser em batidas (`loop: { beats: 16 }`) ou em
  segundos (`loop: { s: 8 }`); com BPM, `segundos = batidas × 60 / BPM`. Mudar o BPM acelera todos os loops juntos.
  "Voltas por loop" e comportamentos podem andar por batida ou compasso.
- **Por dentro, tudo é guardado em segundos** (keyframes, entrada e saída das faixas). A régua só muda a exibição e
  o ímã (grudar em frame inteiro ou em batida).
- Para o loop fechar sem corte, `loop em s × fps` precisa ser inteiro; o motor avisa e sugere o BPM mais próximo.
- Arquivos antigos: `state.loop` vira `loop: { s }`, BPM desligado.

## Opções consideradas
| Opção | A favor | Contra |
| --- | --- | --- |
| Guardar em segundos, mostrar nas três réguas | Trocar FPS ou BPM não move keyframes | Converter na exibição |
| Guardar em frames | Exato por quadro | Trocar o FPS desloca tudo |
| Guardar em batidas | Natural para VJ | Sem BPM não faz sentido; trocar BPM muda a duração real |
| Manter só fase 0..1 (hoje) | Nada a fazer | Não comporta timeline |

## Consequências
- O avaliador recebe `t` em segundos; prévia e exportação usam a mesma função (exportação: `t = i / fps`).
- Sincronizar com áudio ou MIDI no futuro fica mais fácil (o BPM já existe).
- Rever se entrar áudio com tempo variável (mudanças de BPM no meio): aí o BPM vira uma faixa com keyframes.
