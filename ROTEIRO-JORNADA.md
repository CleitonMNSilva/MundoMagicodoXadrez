# Minha Jornada Mágica — cópia de teste
- Comece pelo menu “Minha Jornada”. Escolha um dos seis personagens e use o controle de áudio para ouvir a fala original.
- Passe pela fase 1 com uma resposta errada primeiro: aparece uma pista, e o acerto vale 50 XP. Repita a fase: o modo treino não soma XP de novo.
- O mapa representa 1.000 posições em dez reinos; 24 desafios de tabuleiro estão jogáveis. Os demais aparecem “em preparo”.
- Conquistas mostra fases, XP, estrelas, dias de conquista e medalha por semana, mês, ano ou todos os períodos. São dados do navegador, não estimativas ou números fictícios.
- O protótipo não cria contas, não sincroniza e não envia progresso. O SQL para PostgreSQL/Supabase fica separado e não é implantado na prévia.
- Antes de ligar o ranking: escolher hospedagem e política de retenção, preparar consentimento e remoção de dados com os responsáveis, usar desafios validados no servidor, testar somente com contas fictícias. Não importar automaticamente resultados locais como XP oficial. Nenhum segredo deve ir ao GitHub Pages.

## Teste de banco, sem serviço externo
Em uma cópia de desenvolvimento com Node.js, instale `@electric-sql/pglite` e execute `node validar-banco-jornada.mjs`. Ele usa PostgreSQL em memória com contas fictícias, não envia dados a nenhum serviço e não é uma homologação do Supabase real.
