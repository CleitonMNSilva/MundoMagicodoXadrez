# Progressão de 1.000 fases e XP
Proposta inicial, não publicada. Banco sugerido: PostgreSQL via Supabase, sujeito à aprovação de custos, região e privacidade.
- Visitante mantém progresso local; conta opcional gerenciada por responsável quando necessário.
- Seis avatares existentes; apelido gerado, sem nome real, foto, chat ou localização no ranking.
- Ranking desligado por padrão; responsável pode desativar e excluir conta e dados.
- 10 reinos de 100 fases: fundamentos, movimentos, capturas, defesa, estratégia, xeque e mate, matemática, lógica, finanças e desafios avançados.
- Catálogo começa vazio: publicar apenas fases com conteúdo e respostas revisados. Fase seguinte desbloqueada após conclusão validada da anterior.
- XP inicial: 50 por primeira conclusão de fase; 500 por primeira conclusão de reino. Outros eventos dependem de validação e limites contra repetição.
- Servidor calcula XP, não aceita pontuação enviada pelo navegador. Chaves únicas e transação evitam duplicação.
- Ranking por XP semanal/mensal/total, com fase como informação adicional; empates compartilham posição. Sem penalidade por ausência.
- Retrospectiva usa eventos datados; não inventar histórico anterior.
- Antes de produção: avaliação LGPD e melhor interesse da criança, fluxo de autorização do responsável, retenção e exclusão, autenticação, testes de isolamento entre contas, fraude, concorrência, acessibilidade e PWA.
- Não sincronizar dados locais antigos automaticamente nem publicar credenciais.
