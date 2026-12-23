# Trilha rotativa · v97

A lista inclui **somente arquivos de música presentes no repositório**. A meta definida pelo idealizador é 21 faixas originais e distintas. Atualmente há 2 faixas publicadas no seletor; 19 faltam, das quais a primeira foi gerada externamente mas ainda não transferida ao repositório. Não usar efeitos, vozes, faixas repetidas ou links temporários para completar a lista.

## Comportamento
- Índice da próxima faixa fica no armazenamento local. A sequência é circular: `(índice+1) % total`.
- Navegação entre telas mantém a mesma música e busca retomar a posição, usando armazenamento de sessão.
- Cada nova sessão avança para a próxima faixa depois da última iniciada, inclusive se o jogador tiver escolhido uma manualmente. Se a PWA voltar de segundo plano após 5 minutos, considera nova sessão.
- No final natural de uma faixa, a seguinte é carregada. O seletor e botões permitem troca manual, respeitando o botão geral de música.
- Vozes, cinema e jogo tradicional continuam a usar o mesmo controlador de áudio. Não há envio de preferências ou histórico ao servidor.
- Restrições de reprodução automática do navegador são respeitadas: a primeira interação pode ser necessária.

## Acrescentar faixas
Publique cada MP3 original, adicione sua entrada única em `playlist` de `audio91.js`, atualize cache/versão do PWA e teste carregamento, volume, sequência e navegação. Não exiba entradas inexistentes.
