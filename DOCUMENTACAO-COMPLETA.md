# Mundo Mágico do Xadrez — documentação completa

**Idealizador:** Cleiton M N Silva  
**Desenvolvimento inicial assistido:** Claude (Anthropic)  
**Apoio técnico e atualização:** ChatGPT (OpenAI)

## Visão geral
Projeto educativo infantil que ensina xadrez por meio de personagens, histórias, quiz, partidas contra computador e canção.

## Objetivos
- Ensinar movimentos e papéis das peças.
- Apresentar história do xadrez de forma lúdica.
- Desenvolver atenção, planejamento e aprendizagem.
- Proporcionar experiência sem cadastro nas atividades locais.

## Funcionalidades
- Partidas contra o computador com níveis, dicas, tempo, reinício e desfazer.
- Tabuleiro interativo.
- História do xadrez em cenas ilustradas.
- Reino bagunçado: história fictícia.
- Conhecimento das peças e regras básicas.
- Historinhas de aberturas e jogadas.
- Quiz e Peão Valente.
- Música instrumental original, player, volume e letra visualmente destacada.
- Layout responsivo.
- PWA, cache offline e instalação pelo navegador, em navegadores compatíveis.

## Personagens
Peão Valente, Rainha Estrela, Rei Sábio, Bispo Sorriso, Cavalo Faísca e Torre Forte, representando movimentos e funções das seis peças.

## Canção — No Reino do Xadrez
Faixa instrumental original (aprox. 55 s, 108 BPM, 4/4, Dó maior). A letra é mostrada e as linhas são destacadas em tempos aproximados. O MP3 atual não tem voz cantada.

**Letra:**

No reino encantado, vamos brincar,  
No tabuleiro, aprender e pensar.  
Rei dá um passo, a torre vai reto,  
Cavalo pula — que jeito esperto!

Xadrez, xadrez, vem jogar!  
Pensa com carinho antes de mexer.  
Peão vai em frente, rainha faz magia,  
Juntos no tabuleiro, que alegria!

Bispo passeia na diagonal,  
Cuide do rei, isso é essencial.  
Ganha ou aprende, tudo bem,  
No reino do xadrez cabe todo mundo também!

Xadrez, xadrez, vem jogar!  
Juntos no tabuleiro, que alegria!

### Autoplay
O player tenta tocar ao abrir. Chrome, Safari e outros browsers podem bloquear som automático. Nesse caso, a primeira interação ou botão inicia. A faixa acompanha a navegação pelo site; o visitante pode pausar e ajustar volume. A sincronização da letra é aproximada, não vocal.

## Tecnologias
HTML5, CSS3, JavaScript, SVG, MP3, Web App Manifest e Service Worker.

## Arquivos
- index.html: página e player.
- style.css: layout e estilos.
- script.js: lógica, histórias, quiz e player.
- pwa.js: prompt de instalação e registro do Service Worker.
- sw.js: cache offline.
- manifest.webmanifest: identidade PWA.
- musica-mundo-magico.mp3: faixa instrumental.
- peca-*.svg e cenario-*.svg: peças e cenários.
- personagem-*.webp e fundo-xadrez.webp: imagens.
- LETRA-E-MUSICA-ORIGINAL.md: letra e créditos.
- LICENCAS-E-IMAGENS.md: registro de recursos.
- PUBLICACAO-MOBILE.md: guia para lojas.

## Instalação e lojas
PWA pode ser instalado por navegadores compatíveis: Chrome no Android e adicionar à Tela de Início pelo Safari. Isso não significa publicação oficial. Google Play requer build, assinatura, cadastro e testes; App Store requer build iOS, normalmente Xcode/macOS, cadastro e revisão. Publicação nas lojas ainda não concluída.

## Créditos
- Idealizador, direção e responsável: Cleiton M N Silva.
- Desenvolvimento inicial assistido: Claude (Anthropic).
- Apoio técnico, documentação, integração do player e atualização: ChatGPT (OpenAI).
Decisões finais e publicação são do idealizador.

## Limitações e próximos passos
- Instrumental sem voz cantada.
- Autoplay não pode ser garantido por políticas dos browsers.
- Destaque de letra aproximado.
- Testar em dispositivos reais.
- Confirmar licenças de imagens.
- Preparar e testar builds Android e iOS e passar pela revisão das lojas.

GitHub: https://github.com/CleitonMNSilva/MundoMagicodoXadrez  
Pages: https://cleitonmnsilva.github.io/MundoMagicodoXadrez/

## Atualização 2.0 — 01/12/2026
- Escolinha introdutória: nove aulas com questões e feedback; seis missões de movimento em tabuleiro; medalhas e progresso local; desafio diário rotativo de seis posições; certificado educativo imprimível após conclusão; área de pais e professores; museu textual; narração por síntese de voz do navegador; modo local para dois jogadores usando motor existente.
- Limitações: promoção automática para dama e regras de empate do motor original; sem multiplayer online; exercícios introdutórios de destino único; voz depende do navegador; certificado não é oficial. Testes de interface e dispositivos ainda pendentes.
- Música: instrumental existente mantido. Álbum planejado de 12 faixas, cantores fictícios e letras originais. Candidatas Suno (plano gratuito, sem licença comercial confirmada e sem MP3 disponível): https://suno.com/s/Sh79qvVglr3kG3SC ; https://suno.com/s/t5XNM4wwef3ITCKr ; https://suno.com/s/VHlzPIVwvR8uBg4D . Não incorporadas. Lojas oficiais pendentes.
- Equipe de funções assistidas por IA (não profissionais contratados): idealizador e diretor Cleiton M N Silva; liderança IA, gestão de projetos, arquitetura, desenvolvimento front-end, back-end e mobile, engenharia IA, liderança e criação de Skills, UX/UI, game design, xadrez, pedagogia, design gráfico, áudio, acessibilidade, segurança, QA, DevOps, marketing, redação técnica; direção musical, composição/letras, produção, arranjo, direção vocal, engenharia de áudio e licenciamento. ChatGPT como colaborador atual de IA.

## Ajuste de organização — 02/12/2026
Ordem da página: apresentação, história, peças e movimentos, jogo, escolinha, aventura e demais atividades. Letra retirada da interface pública e preservada em LETRA-E-MUSICA-ORIGINAL.md; controles de música instrumental mantidos em seção compacta posterior. Menu reorganizado. Cache v5.

## Versão 3.0 — 02/12/2026
Removidos museu duplicado, bloco de créditos intermediário, faixa promocional de privacidade e seção musical; controle musical único no cabeçalho, créditos no rodapé. Tabuleiros com peças ampliadas, temas e layout responsivo; indicador de turno e peças ausentes; academia com guias, progresso e fases; aventura com guias e movimento animado; nove novas sequências de abertura, reprodução automática e narração sob demanda. Cache v6. Validação em navegador ainda necessária. Música cantada e lojas permanecem pendentes.

## Tutor Peão Valente — revisão
Tutor local baseado em regras e 16 tópicos, perguntas digitadas, desafios, voz opcional com preferência por voz pt-BR, parada imediata, fechamento e reinício. Removidas aberturas automáticas e dependência do Claude no navegador. Não é IA generativa; não transmite conversas. Qualidade da voz depende do dispositivo. Teste visual pendente.

### Revisão v8 — áudio e atualização
Removidos controles de narração sintética e desativada a síntese de voz em toda a página. Música instrumental preservada. Tutor local textual permanece. Cache v8 e atualização explícita do service worker; falha de um recurso opcional não impede instalação. Vozes individuais gravadas ficam para etapa futura. Publicação e testes no navegador ainda precisam ser confirmados.

### v9 — revisão do tutor e atividades
Voz opcional apenas no tutor local, sem Claude em execução; demais personagens silenciosos, música instrumental mantida. Menu de seis peças, prevenção de repetição da missão concluída, ajustes visuais e cache alinhado v9. Sem IA generativa externa; teste em navegador pendente.

### v10 — Tabuleiros clássicos
Doze desenhos vetoriais originais de peças, estilo Staunton, verde e creme como padrão, temas alternativos preservados, coordenadas, destaques, transições e acionamento por teclado no componente Board compartilhado. Recursos versionados para cache. Teste visual e de partidas pendente.

### v11 — Central pedagógica
Painel responsivo de progresso local, contadores de aulas, missões e desafios, roteiros de família e sala de aula, estado do certificado e gerenciamento de dados recolhido. Sem cadastro, sincronização ou relatório individual de turma. Testes no navegador pendentes.

### v12 — Celebração de conquistas
Novas medalhas de missão e novos desafios diários exibem comemoração de 4,6 segundos com confetes, fogos virtuais, medalha animada e nome da conquista. Som sintetizado original somente quando a música está ligada; opção Continuar e Escape; respeita preferência por movimento reduzido. Progresso local preservado. Teste em navegador pendente.

### v13 — Celebrações de aprendizagem
Efeitos diferenciados para respostas do quiz, aulas, missões, desafio diário, vitórias, mate, níveis por progresso, conclusão da escolinha e certificado. Mensagens de incentivo em derrotas e empates. Fila de celebrações evita sobreposição. Vozes dos personagens permanecem desativadas. Teste funcional no navegador pendente.

### v14 — Identidade visual
Peão Valente como favicon e imagem do manifesto PWA, reutilizando personagem-peao.webp. Ícones instalados podem depender de reinstalação; compatibilidade e dimensões do arquivo ainda precisam ser verificadas, especialmente no iOS. Lojas de aplicativos ainda não publicadas.

### v15 — Variedade de celebrações
50 composições visuais com símbolos ilustrados (emoji), brilho colorido e símbolo da categoria; sorteio sem repetição até completar o ciclo na sessão. Dez mensagens positivas e nove fanfarras sintetizadas por categoria, respeitando o controle de música existente. Sem gravações de voz ou arquivos de imagem novos. Teste no navegador pendente.

### v16 — Laboratório do trigo
Lenda com tabuleiro de 64 casas, cálculo exato via BigInt, total acumulado, navegação e quatro perguntas interativas com feedback e celebrações existentes. Sem novas vozes. Teste no navegador pendente.

### v17 — Central pedagógica funcional
Referência funcional: ChessKid, relatórios e planejador de aulas. Painel local com progresso, recomendação, exportação TXT e planos de 15/30 minutos com checklist persistente. Sem contas, turmas remotas ou dados pessoais. Teste de navegador pendente.

### v18 — Continuidade e mascote móvel
Memória local da aula, missão selecionada e etapa das historinhas; relógio da partida não desconta tempo com aba oculta. Peão Valente arrastável com mouse/toque e animação durante movimento/fala. Partida e quiz não persistem após recarregar. Testes de navegador pendentes.

### v19 — Avanço automático pedagógico
Academia, missões regulares, quiz geral, laboratório do trigo e desafios do tutor avançam após acerto; erros permitem nova tentativa na mesma pergunta. Aulas e missões usam proteção contra temporizadores antigos e cliques repetidos. Quiz geral salva perguntas e pontuação localmente. Desafio diário termina sem avançar para outro. Testes no navegador pendentes.

### v20 — Academia: avanço síncrono
A resposta correta muda imediatamente a aba ativa e a pergunta antes da celebração, sem depender de temporizador. Ao abrir, recupera aula pendente se a salva já estiver concluída. Teste de navegador pendente.

### v21 — Efeitos sonoros independentes
Fogos festivos sintetizados e fanfarra de acerto via Web Audio, contexto reutilizado e ativado por interação, controle independente da música com preferência local. Teste auditivo no navegador pendente.

### v22 — Variedade de desafios e sons
Banco procedural de questões de coordenadas, movimentos, captura, promoção e perguntas conceituais; academia e quiz geral usam histórico local de acertos. 50 variantes sintetizadas de celebração com baralho persistente. Não equivale a mil questões autorais revisadas; tutor, missões e trigo ainda não usam banco geral. Testes pendentes.

### v23 — Jornada da Academia
Trilha sequencial de 10 fases de 100 desafios gerados, contador persistente, avanço automático e encerramento. Explicações somente após acerto. Questões procedurais ainda exigem revisão pedagógica e balanceamento de dificuldade; teste no navegador pendente.

### v24 — Correção pedagógica
Peões somente nas fileiras 2–7; retirado gerador inicial de movimentos com alternativas ambíguas; explicação do acerto na celebração. Enumeração independente de 168 casos de captura sem erros. Execução integral, revisão humana e navegador pendentes. Ordem do banco mudou; contador anterior preservado.

### v25 — Coordenadas visuais
Perguntas de linha, coluna e cor apresentam casa destacada em tabuleiro com coordenadas, sem revelar a casa no enunciado. Academia e quiz geral atualizados. Teste de navegador pendente.

### v26 — Identidade Peão Valente
Ícones SVG quadrados 192 e 512 e variante maskable com a imagem original incorporada; favicon e metadados sociais atualizados, cache alinhado. Instalação real, compatibilidade iOS e indexação externa não verificadas.

### v27 — Guia pedagógico do trigo
Explicação da lenda, tabela de duplicação, fórmulas, total exato, atividades em família e escola e leituras complementares. Layout responsivo. Sem alterações no jogo. Teste visual no navegador pendente.

### v28 — Acabamento visual
Removido parágrafo vazio da história que criava faixa branca. Espaçamentos, cartões, navegação, foco de teclado e telas pequenas ajustados. Sem alterações na lógica, música ou vozes. Validação visual no navegador pendente.

### v29 — Introdução às matrizes
Mapa interativo 4 × 4 com desafios de linha e coluna, avanço após acerto e nova tentativa após erro. Sintaxe do módulo verificada; navegador e funcionamento offline pendentes.

### v30 — Lógica e finanças
Duas áreas com oito desafios cada, avanço automático, repetição após erro, explicação após acerto e progresso local. Valores fictícios em reais. Menu e cache atualizados. Sintaxe e estrutura das alternativas verificadas; navegador pendente.

### v31 — Matrizes e recompensas
Mapas 3x3, 4x4 e 8x8, progresso local, alvo sem repetição imediata, layout responsivo. Matrizes, lógica e finanças chamam celebrateVictory após acerto. Padrão para novas atividades: recompensa compartilhada, nova tentativa após erro, avanço automático, persistência e revisão pedagógica. Sintaxe dos dois módulos verificada; navegador e áudio pendentes.

### v32 — Incentivo e perseverança
Banco compartilhado de dez mensagens sem repetição imediata, aplicado a quiz, tutor, academia, missões, trigo, matrizes, lógica e finanças. Incentivar dedicação, superação pessoal, novas estratégias e pausas quando necessário, sem humilhação ou perda de progresso por erro nessas atividades. Não revelar respostas antes do acerto. Sintaxe verificada; teste no navegador pendente.

### v33 — Peão Valente, tutor de descobertas
Desenvolvimento atual assistido por ChatGPT. Tutor local ampliado com dez tópicos, recompensas compartilhadas, incentivo e orientações de segurança. Créditos históricos preservados como registro da origem. Não é IA generativa; perguntas abertas universais exigem servidor seguro, controles infantis e autorização adequada. Sintaxe verificada; teste no navegador pendente.

### v34 — Organização da navegação
Reino e historinhas imediatamente após Jogar; matrizes, lógica e finanças após Aventura. Menu na mesma ordem. IDs preservados; teste visual pendente.

### v35 — Quiz educativo
Quiz movido para depois da Academia e antes da Aventura, inclusive no menu. Teste visual pendente.

### v36 — Revisão local
Números por extenso em português, totais, botão de leitura e classes numéricas. Teste DOM Chromium das 64 casas com valores exatos. Áudio real, idiomas e auditoria geral pendentes.

### v37 — revisão local
Leitura dos números em português, inglês americano e espanhol (escala longa), retomada da casa e idioma, mercadinho fictício com orçamento e meta de economia. Testes Chromium com HTML e scripts injetados: 192 combinações de casa/idioma, valores exatos e presença de texto; compra, economia e reinício. Auditoria estrutural inicial: 1.000 perguntas, alternativas válidas; revisão pedagógica integral, áudio audível, persistência real e publicação pendentes. IA generativa depende de infraestrutura externa.

## v39 — Jornada de desafios surpresa
- Total de perguntas e fases oculto na interface infantil da Escolinha; caixa verde apresenta somente a etapa e incentivo.
- Banco de 1.000 enunciados distintos, com 20 novos desafios factuais e sequência determinística intercalada. Auditoria Node: no máximo dois desafios consecutivos do mesmo assunto; cada fase contém de seis a nove assuntos. Ainda há predominância de movimentos (576); diversidade semântica e dificuldade progressiva não estão integralmente auditadas.
- Teste Chromium com HTML e scripts carregados diretamente: erro mantém pergunta, acerto avança, total oculto e abas ocultas; sem erros JS no cenário testado.
- A mudança de sequência arquiva a posição anterior e reinicia a Academia uma vez; demais dados locais preservados. Publicação e teste offline pendentes.

## v40 — protótipos de aventuras e proteção intelectual
- Guia do trigo: soma acumulada explicitada; valores mantidos.
- Promoção: regra oficial e comportamento automático do jogo distinguidos.
- Quatro modos de matrizes, seis de lógica e quatro de finanças em protótipo funcional, com armazenamento local separado; dados antigos não apagados.
- Central jurídica preliminar; não representa registro ou revisão jurídica. Repositório e hospedagem não alterados. Auditar licenças, pesquisar marcas no INPI e revisar termos antes de comercializar.
- Limitações: modos ainda simples, pixel art sem figuras completas, gestão sem tabuleiro dedicado, desafios podem repetir; integração de recompensas, painel adulto, persistência real, offline e navegação completa precisam de testes. Servidor externo continua desativado.

## v41 — Identidade das aventuras
Os 14 títulos foram substituídos por nomes temáticos próprios do universo do reino. Mecânicas, índices de modos e chaves de armazenamento mantidos. Nomes criativos propostos, sem pesquisa de disponibilidade de marca.


## v42 — Apresentação acadêmica
Área pública de responsáveis simplificada, sem ofertas comerciais ou contratos preliminares. Aviso autoral e privacidade mantidos. Explicação do trigo revisada. IA externa permanece desativada. Não houve publicação nem registro oficial.
