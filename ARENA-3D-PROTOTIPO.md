# Arena Mágica 3D — versão para aprovação
- Abra `arena-magica-3d.html` ao lado de `motor82.js` e dos recursos existentes. A página não grava progresso nem solicita informações pessoais.
- A partida experimental é independente do modo tradicional (continuará em `index.html#jogar`).
- Escolha um adversário, toque em uma peça e no destino marcado. A IA responde automaticamente. O botão Clássico muda apenas o visual da mesma partida.
- Peças e retratos originais do projeto, profundidade simulada com CSS (2,5D), animações por eventos concretos, opção de movimento reduzido e efeitos sonoros gerados localmente. Não são modelos 3D articulados nem novas gravações de voz. O mapa `approvedVoice` aguarda arquivos originais aprovados.
- Teste de lógica: `node testes-arena-3d.cjs`. Teste DOM simulado: `node testes-arena-interface.cjs`. Teste de cache: `node testes-arena-pwa.cjs`. Teste em navegador móvel real ainda pendente (o Chromium do ambiente não está instalado).
- Não integra XP, estatísticas, banco de dados, cronômetro ou IA conversacional da arena experimental. A página original conserva essas funções que já existiam.
- Experiência aprovada pelo idealizador. Versão 90 adiciona acesso em Mundos e Jogar, cache PWA, e reações também no adversário. O modo tradicional permanece intacto.


- 22/12: a geração das falas na voz original Nick Storyteller Prime foi bloqueada pela plataforma ElevenLabs. Nenhum áudio novo foi disponibilizado. Manter efeitos locais até que a gravação possa ser concluída.
