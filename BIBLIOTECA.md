# Peão Valente v72

O tutor escolhe explicações locais por tema e usa a última peça para entender perguntas curtas. “Não entendi” alterna a regra e o exemplo. A prática acontece em um tabuleiro separado. A biblioteca não envia perguntas a serviços externos. Ela tem vocabulário limitado e pode interpretar mal perguntas compostas.

## Referências para as explicações originais

- [Leis da FIDE em português](https://arbiters.fide.com/wp-content/uploads/Publications/VariousContributions/20230101-FIDE_Laws_2023-POR-ver2.pdf) para movimentos, lances especiais e fim da partida.
- [Guia introdutório](https://www.chess.com/pt-BR/como-jogar-xadrez) para aprendizado dos movimentos e primeiros planos.
- [Táticas básicas](https://www.chesskid.com/download/resources/CK_Poster_Basic%20Chess%20Tactics.pdf) para garfo, cravada e espeto.

## Verificação

Execute node testes-biblioteca.cjs, node testes.cjs, node testes-robo.cjs e node testes-trilhas.cjs. A cobertura das sugestões verifica se há resposta, sem avaliar automaticamente a didática. Para testar no app, pergunte como o cavalo anda, toque em Praticar, b1 e c3. Pergunte se ele pode voltar. Depois faça a mesma sequência de perguntas com o peão, que não volta.
