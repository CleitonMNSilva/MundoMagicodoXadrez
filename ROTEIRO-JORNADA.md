# Minha Jornada Mágica — versão 70
- Comece pelo menu “Minha Jornada”. Escolha um dos seis personagens e use o controle de áudio para ouvir a fala original.
- Passe pela fase 1 com uma resposta errada primeiro: aparece uma pista, e o acerto vale 50 XP. Repita a fase: o modo treino não soma XP de novo.
- As 1.000 fases ficam em dez reinos. As 24 iniciais foram preservadas. As outras 976 são variações geradas por regras de movimento, coordenadas, sequências, cálculo e garfos. Cada primeira vitória rende 50 XP. A fase 24 e o final de cada reino rendem medalhas.
- Conquistas mostra fases, XP, estrelas, dias de conquista e medalha por semana, mês, ano ou todos os períodos. São dados do navegador, não estimativas ou números fictícios.
- O protótipo não cria contas, não sincroniza e não envia progresso. O SQL para PostgreSQL/Supabase fica separado e não é implantado na prévia.
- Antes de ligar o ranking: escolher hospedagem e política de retenção, preparar consentimento e remoção de dados com os responsáveis, usar desafios validados no servidor, testar somente com contas fictícias. Não importar automaticamente resultados locais como XP oficial. Nenhum segredo deve ir ao GitHub Pages.

## Teste de banco, sem serviço externo
Em uma cópia de desenvolvimento com Node.js, instale `@electric-sql/pglite` e execute `node validar-banco-jornada.mjs`. Ele usa PostgreSQL em memória com contas fictícias, não envia dados a nenhum serviço e não é uma homologação do Supabase real.

## Verificação da versão 70

Na raiz, execute `node testes.cjs` e `node testes-trilhas.cjs`. Os testes usam uma interface simulada. A primeira suíte cobre o motor de xadrez, o banco de questões, os exercícios iniciais e exemplos de privacidade. A segunda verifica as 15 aulas guiadas e as mil fases, incluindo bloqueios, erros, desbloqueios e repetição sem XP duplicado.

O menu Aprender mostra as duas trilhas e o progresso da Jornada. Os resultados pertencem ao navegador usado. Não há classificação pública nem sincronização entre aparelhos.
