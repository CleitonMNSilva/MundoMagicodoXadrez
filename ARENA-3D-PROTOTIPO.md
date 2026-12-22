# Arena Mágica 3D — versão para aprovação
- Abra `arena-magica-3d.html` ao lado de `motor82.js` e dos recursos existentes. A página não grava progresso nem solicita informações pessoais.
- A partida experimental é independente do modo tradicional (continuará em `index.html#jogar`).
- Escolha um adversário, toque em uma peça e no destino marcado. A IA responde automaticamente. O botão Clássico muda apenas o visual da mesma partida.
- Peças e retratos originais do projeto, profundidade simulada com CSS (2,5D), animações por eventos concretos, opção de movimento reduzido e efeitos sonoros gerados localmente. Não são modelos 3D articulados nem novas gravações de voz. O mapa `approvedVoice` aguarda arquivos originais aprovados.
- Teste de lógica: `node testes-arena-3d.cjs`. Teste DOM simulado: `node testes-arena-interface.cjs`. Teste em navegador móvel real ainda pendente (o Chromium do ambiente não está instalado).
- Não integra XP, estatísticas, banco de dados, cronômetro, IA conversacional ou cache PWA da arena experimental. A página original conserva essas funções que já existiam.
- Não fazer merge nem mudar GitHub Pages até o idealizador aprovar a experiência.
