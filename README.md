# Mundo Mágico do Xadrez

Jogo educativo infantil para conhecer as peças, ler historinhas, responder ao quiz e jogar xadrez contra o computador. Esta atualização acrescenta instalação como aplicativo web (PWA), uso offline após o primeiro carregamento e ajustes para telas pequenas.

## Créditos

- **Idealização, direção e validação do projeto:** Cleiton M N Silva.
- **Desenvolvimento inicial assistido por IA:** Claude (Anthropic), conforme os créditos da versão recebida.
- **Apoio técnico nesta atualização:** ChatGPT (OpenAI), na revisão de compatibilidade móvel, preparação do PWA, cache offline, documentação e créditos.
- As ferramentas de IA são recursos de apoio; a concepção e as decisões finais do projeto são do idealizador.

## Estrutura

Todos os arquivos deste pacote ficam na raiz do repositório para facilitar o envio pelo site do GitHub.

- `index.html`, `style.css`, `script.js`: jogo e interface.
- `pwa.js`, `manifest.webmanifest`, `sw.js`: instalação e funcionamento offline.
- `icon-*.png`, `apple-touch-icon.png`: ícones para celular.
- `personagem-*.webp`, `fundo-xadrez.webp`: seis personagens e fundo que o código referencia.
- `peca-*.svg`, `cenario-*.svg`: peças e cenários já presentes no projeto.

## Atualizar o GitHub sem reenviar o que já existe

1. Extraia o ZIP desta atualização no computador.
2. Abra o repositório `MundoMagicodoXadrez` na branch `main`.
3. Escolha **Add file → Upload files**.
4. Arraste os arquivos extraídos para a área de envio, sem selecionar uma pasta.
5. O GitHub vai substituir `index.html` e `style.css` e acrescentar os arquivos novos. Não precisa apagar os SVGs já existentes.
6. Faça **Commit changes**.
7. Em **Settings → Pages**, confirme `Deploy from a branch`, `main` e `/(root)`.

Depois da publicação, abra o site com HTTPS. O service worker começa a preparar o cache no primeiro acesso. Na primeira visita é necessário ter internet; depois que o cache terminar, as partes locais podem abrir offline.

## Instalar no celular

A página mantém um botão simples de instalação, sem instruções extras sob o ícone. Quando o navegador oferece instalação, o botão aparece.
- **Android:** Chrome pode oferecer instalação.
- **iPhone/iPad:** Safari permite adicionar à Tela de Início; não usa o prompt padrão do Chrome.

A música tenta iniciar ao abrir. Navegadores podem bloquear autoplay com som; nesses casos, a primeira interação ou o botão de música inicia. A letra fica visível e linhas são destacadas em tempos aproximados.

## Arquivos de publicação em lojas

Veja `PUBLICACAO-MOBILE.md` para a diferença entre instalar pela tela inicial e publicar nas lojas oficiais.

## Observação sobre imagens

A atualização inclui os sete arquivos de imagem que o código publicado referencia pelo nome. A licença/origem individual desses sete arquivos não pôde ser confirmada pelos metadados disponíveis; antes de monetizar ou distribuir comercialmente, confirme que você tem direito de uso. Consulte `LICENCAS-E-IMAGENS.md`.


## Solução de áudio no GitHub Pages

O player da canção “No Reino do Xadrez” fica na seção **Canção** do menu. O áudio `musica-mundo-magico.mp3` precisa permanecer na raiz, ao lado de `index.html`.

A página libera mídia local na política de segurança por meio de `media-src 'self'`. O service worker usa o cache `mundo-magico-xadrez-v2` e inclui o MP3 para permitir reprodução depois que o arquivo for armazenado no primeiro carregamento com internet.

Se o player não aparecer depois do commit, atualize a página com `Ctrl + F5`. Em aparelhos com o aplicativo instalado, feche e abra novamente; se a versão antiga continuar em cache, remova o atalho antigo e instale novamente após o site atualizar.


## Autoplay, letra e fundo musical

A página tenta iniciar o instrumental ao abrir e mantém a reprodução ao navegar. A letra é exibida com destaque em tempos aproximados. Autoplay com som não é garantido; browsers podem exigir interação.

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

### v33 — Peão Valente, tutor de descobertas
Desenvolvimento atual assistido por ChatGPT. Tutor local ampliado com dez tópicos, recompensas compartilhadas, incentivo e orientações de segurança. Créditos históricos preservados como registro da origem. Não é IA generativa; perguntas abertas universais exigem servidor seguro, controles infantis e autorização adequada. Sintaxe verificada; teste no navegador pendente.


### Versão 84 — identidade vocal do Peão Valente

A apresentação e os quinze resumos de xadrez usam gravações da mesma voz original já aprovada no ElevenLabs (voz `2SkYIfyzuRTrp5E5AUcL`, modelo `eleven_v4`). `voz-peao84.js` associa apenas resumos pertinentes às respostas. O tutor nunca usa `speechSynthesis`, nem transmite perguntas para um serviço externo. Uma resposta não gravada permanece em texto. O leitor opcional do aparelho fica identificado separadamente como recurso de acessibilidade, sem representar a voz do personagem. A Arena oferece os resumos gravados quando há regra pertinente. Não se deve colocar uma chave de API de voz no JavaScript público: resposta falada livre exige um serviço protegido, limites de uso e implantação segura. Nenhum crédito adicional é necessário para a versão 84.

### Versão 85 — piloto protegido da resposta falada

O tutor pode reproduzir respostas didáticas completas na voz original do Peão por meio do serviço Worker documentado em `voice-server/`. Só a resposta local elegível é enviada, quando o responsável ativa a voz ao vivo com código. Não há transmissão das perguntas das crianças. Se desativado, offline, sem chave ou sem quota, o jogo continua em texto e resumos gravados; nunca usa outra voz como se fosse a do Peão. A configuração e teste real dependem da chave restrita do responsável.


## v93 — Mundos e gestão

Novo visual Arena nos mundos de lógica, matrizes e finanças, sem substituir as regras existentes. Central de gestão preparada para Supabase, ainda sem coleta ou pagamentos conectados. Consulte [GESTAO-v93.md](GESTAO-v93.md) para ativação e limites.
