// Peão Valente • explicações originais. Fontes e critérios em BIBLIOTECA.md.
window.bibliotecaXadrez=(()=>{
 const cards=[];
 function card(pattern,answer,example,next){
  cards.push({match:new RegExp('\\b(?:'+pattern+')\\b'),answer,example,next});
 }
 const lines=`
mate pastor|mate do pastor|pastorzinho|pastor~No mate do pastor, a dama e o bispo se juntam para atacar f7 quando as brancas atacam. A ideia é dar mate bem cedo.~Se a dama branca em h5 e o bispo em c4 miram f7, conte os dois atacantes. Veja se consegue cortar a diagonal ou defender o alvo antes da captura.~O que é xeque?
mate do louco|mate louco~O mate do louco acontece quando as brancas abrem a diagonal do próprio rei logo no começo. A dama preta aproveita esse caminho.~Um exemplo é f3, e5, g4 e dama preta em h4. A diagonal h4, g3, f2, e1 ficou aberta. Por isso é bom cuidar dos peões próximos do rei.~O que é a diagonal?
mate da escadinha|mate escada|mate de escada|mate com duas torre~Duas torres podem se revezar para levar o rei adversário até a borda. Uma corta o caminho de volta e a outra dá xeque.~Imagine uma torre vigiando toda a linha 6. A outra dá xeque na linha 7. Se o rei fugir para a linha 8, mantenha a barreira e veja se consegue dar mate. Cuidado para o rei não pegar uma torre!~O que é afogamento?
mate com (a )?(dama|rainha)|dama e rei contra rei~Use a dama para diminuir o espaço do rei adversário. Quando ele chegar à borda, aproxime seu rei para proteger a dama. Deixe uma saída até poder dar mate.~Com rei branco em f6 e rei preto em h8, uma dama branca em g7 dá mate. Já uma dama branca em f7, com as pretas na vez, deixa o rei sem xeque e sem saída. É empate!~O que é afogamento?
mate do corredor|mate na ultima linha|mate de corredor~Às vezes os próprios peões prendem o rei na última linha. Uma torre ou dama entra nessa linha e dá xeque sem deixar saída.~Rei preto em g8, peões pretos em f7, g7 e h7. Com rei branco em a1 e torre branca em a8, sem outras peças, é mate se as pretas têm a vez.~O que é roque?
(dar|fazer|como dou) xeque(?! mate)~Para dar xeque, faça uma jogada que passe a atacar o rei adversário. Seu próprio rei precisa continuar seguro.~Imagine o rei preto em e8. Se a sua torre chegar a e1 e não houver nada entre eles, ela dá xeque pela coluna e.~O que é xeque-mate?
rei.*(comer|capturar|pegar|tomar).*rei|reis.*(encostar|juntos|perto)~Os reis não podem se tocar, nem na diagonal. Cada rei ataca todas as casas vizinhas e nenhum deles pode entrar em xeque.~Com o rei branco em e4, o rei preto não pode entrar em d5. Os dois ficariam lado a lado na diagonal.~O que é oposição?
proteger (o |meu )?rei|seguranca do rei~No início, tente tirar o rei do centro com o roque. Preserve os peões que fazem uma barreira na frente dele.~Se você fez o roque curto com as brancas, procure os peões de f2, g2 e h2. Antes de mexer neles, veja qual caminho vai se abrir.~O que é roque?
casa atacada|defender (uma |a )?peca|peca protegida|proteger uma peca~Uma peça está defendida quando uma companheira pode capturar de volta se alguém a pegar. Veja de onde viria essa resposta.~Um peão branco em c3 protege um cavalo branco em d4. Se uma peça preta pegar o cavalo, o peão pode recapturar, desde que seu rei fique seguro.~O que é uma troca?
coluna aberta|colunas abertas~Uma coluna aberta não tem peões de nenhuma cor. Ela pode ser uma ótima estrada para a torre.~Procure a coluna d. Se não houver peões ali, veja se uma torre sua consegue entrar nela e atacar algo do outro lado.~Como a torre anda?
peca (mais )?fraca|menos vale|mais fraco~O peão vale menos pontos no início, mas ele pode decidir a partida ao alcançar a última linha.~Um peão branco em b7 a um passo da promoção pode ser mais urgente do que uma torre longe da ação.~O que é promoção?
bispo ou cavalo|cavalo ou bispo|bispo e (o )?cavalo|cavalo e (o )?bispo~Os dois costumam valer três pontos. O cavalo salta bem em posições cheias. O bispo aproveita diagonais abertas.~Se vários peões bloqueiam o centro, procure um salto do cavalo. Se há uma diagonal livre de ponta a ponta, experimente o bispo.~O que é um garfo?
abandonar|desistir|perdi|perder uma partida|perco sempre|sou ruim~Uma derrota pode mostrar o que treinar. Escolha só uma jogada que gostaria de refazer. O que o adversário atacou naquele momento?~Se você perdeu uma peça, volte à posição anterior e procure quem a ameaçava. Encontrar essa ameaça já é um avanço.~Como jogar melhor?
fide~A FIDE é a Federação Internacional de Xadrez. Ela publica as regras usadas em competições de xadrez.~Uma dessas regras explica quando você pode fazer o roque. Quer conhecer essa jogada?~O que é roque?
peca tocada|tocou moveu|toquei na peca~Numa partida presencial com regras de torneio, se você tocar de propósito numa peça sua para jogar, precisa movê-la se houver um lance legal. Aqui no jogo você pode selecionar outra peça antes de confirmar o destino.~Se só quiser arrumar uma peça na mesa, avise antes de tocar nela e faça isso na sua vez.~Quem começa?
rei pode andar para tras|rei pode voltar~Sim, o rei pode voltar uma casa se ela estiver segura. Mas depois que ele se move, mesmo voltando ao início, já não pode fazer roque.~De e2, o rei branco pode voltar a e1 se a casa estiver livre e fora de ataque.~O que é roque?
quantas casas|tabuleiro tem|casas tem~São 64 casas no tabuleiro. Há 8 linhas com 8 casas em cada uma. Metade é clara e metade é escura.~Conte de a1 a h1 para ver a primeira linha. Depois conte de a1 até a8 para ver a primeira coluna.~Como achar uma casa?
como (eu )?(jogo|comeco) a jogar|como jogar$|como comecar$|nunca joguei|quero aprender xadrez~Vamos fazer um lance juntos? Abra Aprender e escolha Primeiros movimentos. Toque em Mostrar movimento e observe o peão.~Na aula, procure e2. Depois que eu mostrar o passo, leve o peão de e2 a e3. Só depois vem um desafio diferente.~Como o peão anda?
como (jogar|mover|andar).*robo|robo do castelo~Leve o robô até a taça. No começo, toque na casa com a seta amarela. Cada toque faz o robô andar uma casa.~Uma pedra bloqueia o caminho? Toque em Dica. Se quiser desfazer só o último passo, use Voltar 1.~Como jogar xadrez?
xeque mate|xequemate|checkmate|mate|ganhar|ganha|vencer|objetivo|como termina|fim da partida|ganho|venco|quem vence|quando acaba~Xeque é um aviso de que o rei está sob ataque. Se nenhuma jogada legal consegue salvá-lo, é xeque-mate. A partida termina ali, com o rei no tabuleiro.~Imagine o rei preto em h8, o rei branco em f6 e a dama branca em g7. A dama dá xeque, cobre as saídas e o rei branco a protege. É mate!~Como sair do xeque?
afogamento|afogado|sem jogadas|sem lance|nao tem como mexer|nao posso mexer nada~É a sua vez, seu rei está seguro e nenhuma peça sua pode jogar? Isso é afogamento. A partida empata.~Com apenas o rei preto em a8, a dama branca em b6 e o rei branco em c6, as pretas não têm saída. A dama não ataca a8. Se for a vez das pretas, é empate.~O que é mate?
xeque duplo|dois xeques~Duas peças atacam seu rei ao mesmo tempo. Você precisa mover o rei para uma casa segura, talvez capturando um dos atacantes.~Bloquear só um dos ataques deixa o outro livre. Procure uma casa que ninguém do outro lado ataque.~O que é ataque descoberto?
xeque|rei em perigo|defender o rei|salvar o rei~Seu rei está sob ataque? Veja se ele pode escapar, se alguém pode capturar o atacante ou se dá para bloquear o caminho. Só vale um lance que deixe o rei seguro.~Uma torre dá xeque de longe pela coluna e. Uma peça sua pode entrar no caminho. Já um cavalo salta, então não dá para bloquear o ataque dele.~O que é xeque duplo?
en passant|en passan|en passant|an passant|de passagem|em passant|passante~O peão do outro lado avançou duas casas e parou ao lado do seu? Às vezes você pode capturá-lo na casa por onde passou. A chance só vale na resposta imediata.~Seu peão branco está em e5. O preto acaba de ir de d7 a d5. Se o rei branco ficar seguro, jogue de e5 para d6 e retire o peão de d5.~Como o peão captura?
roque|rocar|rocando|trocar.*rei.*torre|trocar.*torre.*rei|rei e a torre|rei anda duas~No roque, mova o rei duas casas em direção à torre. Ela passa para o outro lado dele. Os dois precisam estar sem movimentos anteriores e sem peças entre eles.~O rei não pode estar em xeque, atravessar uma casa atacada nem cair em uma. No curto das brancas, rei em g1 e torre em f1. No longo, rei em c1 e torre em d1.~Como proteger o rei?
promocao|promovido|promover|ultima (casa|linha|fileira)|outro lado|fim do tabuleiro|virar? (uma )?(dama|rainha|rei)|duas (damas|rainhas)|chega no final~Ao alcançar a última fileira, o peão ganha uma nova função. Você escolhe dama, torre, bispo ou cavalo da sua cor. Pode ter duas dama!~Um peão branco saiu de a7 e chegou a a8. Se você escolher cavalo, a nova peça já ataca b6 e c7. Às vezes esse salto é a melhor escolha.~Quanto vale cada peça?
repeticao|tres vezes|5 vezes|cinco vezes~Quando a mesma posição aparece três vezes, quem tem a vez pode pedir empate. Na quinta, o empate é automático.~Compare de quem é a vez, onde estão as peças e quais lances são possíveis. Se o rei já se moveu, o direito ao roque pode ter mudado.~O que é empate?
50 (lances|jogadas)|cinquenta lances|75 lances~Após 50 lances de cada lado sem captura nem movimento de peão, já se pode pedir empate. Com 75 de cada lado, é automático, salvo mate no último lance.~Se um peão anda ou uma peça é capturada, a contagem recomeça.~O que é repetição?
empate|empata|so (os )?(dois )?reis|rei contra rei|material insuficiente~Empate significa que ninguém venceu. Pode acontecer por acordo, afogamento, repetição ou quando é impossível dar mate.~Experimente imaginar só os dois reis. Eles não podem ficar lado a lado. Nenhum consegue dar mate sozinho.~O que é afogamento?
garfo|ataque duplo|duplo ataque|bifurcacao~Um garfo acontece quando uma peça ameaça dois ou mais alvos de uma vez. O cavalo faz isso muito bem.~Um cavalo em d5 ataca uma torre em b6 e uma dama em f6. Trace um L até cada uma. Qual delas você salvaria primeiro?~O que é cravada?
cravada|cravado|prego~Imagine uma peça na frente do seu rei, segurando um ataque. Se sair da linha, o rei fica em xeque. Essa peça está cravada e não pode sair dessa linha.~Uma torre preta em e8 mira seu rei em e1. Seu bispo em e2 é a única barreira. Se ele sair na diagonal, a torre atinge o rei.~O que é espeto?
espeto|raio x~No espeto, uma peça valiosa está na frente de outra. Quando a primeira sai do ataque, a de trás fica exposta.~Uma torre branca em a1 dá xeque no rei preto em a5. Atrás dele há uma torre preta em a8. Se o rei sair da coluna, veja o caminho até a torre!~O que é cravada?
ataque descoberto|xeque descoberto~Uma peça sai da frente e abre caminho para o ataque de outra. É um ataque descoberto.~Sua torre em d1 está atrás de um bispo em d3. Ele sai da coluna e a torre passa a mirar uma dama em d7, se o caminho estiver livre.~O que é garfo?
sacrificio|sacrificar~Sacrificar é oferecer material para conseguir algo que pode valer mais, como um ataque de mate.~Antes de oferecer uma peça, imagine que o adversário aceitou. Que lance você faria depois? E se ele recusar?~Quanto vale cada peça?
troca|trocar|recaptur|recapturar|perco pecas|perder pecas|pendurada|indefesa|peca solta~Antes de pegar uma peça, descubra quem protege aquela casa. Se o outro lado puder capturar de volta, veja se a troca ajuda você.~Trocar uma torre por um peão costuma custar muito. Mas, se isso evitar um mate, proteger o rei vem primeiro.~Quanto vale a torre?
oposicao~Na oposição, os reis se encaram com uma casa entre eles. Muitas vezes, quem precisa jogar tem que ceder espaço.~Imagine reis em e4 e e6. Nenhum pode entrar em e5. Um passo para o lado pode abrir caminho para o outro rei.~O que é peão passado?
peao passado~Um peão passado já não tem peões inimigos à frente na sua coluna nem nas duas colunas vizinhas.~Com um peão branco em d5, olhe as colunas c, d e e até a linha 8. Mesmo sem peões pretos ali, confira as outras peças antes de correr.~O que é promoção?
peao dobrados|peao dobrado~Dois peões da mesma cor estão na mesma coluna. Chamamos isso de peões dobrados.~Um peão em c2 e outro em c3 não se defendem entre si. Cada peão protege casas nas diagonais da frente.~O que é peão passado?
final de partida|finais|final do jogo|final de xadrez~Com poucas peças, seu rei pode ajudar os peões a chegar à última linha. Só avance para casas seguras.~Escolha um peão e procure uma casa onde seu rei possa protegê-lo. Veja se o rei adversário consegue chegar antes.~O que é oposição?
siciliana~Na Defesa Siciliana, as brancas jogam e4 e as pretas respondem c5. Os dois peões disputam o centro por caminhos diferentes.~O peão preto em c5 ataca d4. Se o peão branco de d2 avançar duas casas, as pretas podem capturá-lo ali.~O que é o centro?
francesa~Na Defesa Francesa, as brancas começam com e4 e as pretas respondem e6. As pretas costumam preparar d5.~Veja o peão preto em e6. Ele protege d5, onde outro peão preto pode desafiar o peão branco de e4.~Como o peão captura?
italiana~Na Abertura Italiana, os dois lados começam com e4 e e5. Depois vêm cavalo branco em f3, cavalo preto em c6 e bispo branco em c4.~O bispo de c4 olha para f7. No começo, essa casa é defendida apenas pelo rei preto. Tente seguir a diagonal.~Como o bispo anda?
espanhola|ruy lopez~A Abertura Espanhola começa com e4, e5, Cf3, Cc6 e Bb5. O bispo branco aponta para o cavalo em c6.~Esse cavalo ajuda a defender e5. As brancas estão pressionando uma das peças que cuidam do centro.~Como ler os lances?
gambito~Num gambito, você oferece material, geralmente um peão, para ganhar tempo ou espaço no começo da partida.~No Gambito da Dama, as brancas jogam d4, as pretas d5 e as brancas c4. O peão de c4 desafia o de d5.~Como começar uma partida?
centro|meio do tabuleiro~O coração do tabuleiro tem quatro casas. São d4, e4, d5 e e5. Quem controla essa região costuma ter mais caminhos para as peças.~Um cavalo em a1 alcança só duas casas num tabuleiro vazio. Em d4, alcança oito. Onde ele tem mais escolhas?~Como o cavalo anda?
aberturas?|primeir[ao] (jogada|lance)|comecar (uma |a )?partida|desenvolver|desenvolvimento~No começo, dispute o centro, ponha cavalos e bispos em jogo e prepare o roque. Você pode começar levando o peão branco de e2 a e4.~Ao jogar e4, você abre caminho para o bispo de f1 e para a dama de d1. Veja se consegue encontrar as duas diagonais.~O que é roque?
estrategia|taticas?|jogar melhor|melhorar|boa jogada|jogada (e )?boa|pensar antes|como escolher|qual (a )?melhor jogada~Olhe o último lance do adversário. O que ele passou a atacar? Depois escolha uma peça sua e imagine se ela ficará segura no destino.~Antes de soltar seu cavalo, veja se um peão adversário pode capturá-lo. Se puder, procure outra casa ou confira quem o protege.~O que é garfo?
notacao|anotacao|ler (os )?lances|anotar|o que significa cf3|o que e cf3~Na anotação em português, C é cavalo, B é bispo, T é torre, D é dama e R é rei. O peão fica sem letra de peça.~Cf3 indica que um cavalo vai para f3. Em Bxe6, o bispo captura em e6. O sinal + indica xeque e # indica mate.~Como achar uma casa?
arrumar|montar|posicao inicial|organizar|onde ficam as pecas~Coloque uma casa clara no canto direito mais perto de você. Nas pontas vão as torres, depois os cavalos e os bispos. A dama fica na própria cor e o rei ao lado dela.~Nas brancas, a dama vai em d1 e o rei em e1. Os peões ficam na segunda linha. Nas pretas, dama em d8, rei em e8 e peões na sétima.~Quantas peças existem?
quantas pecas|quantos (peoes|cavalos|bispos|reis|torres|tipos)|quais (sao )?as pecas~Cada lado começa com 16 peças. São 8 peões, 2 torres, 2 cavalos, 2 bispos, 1 dama e 1 rei. Juntando os dois lados, são 32.~Olhe só uma fileira de peões. Conte oito. Atrás deles ficam outras oito peças. O outro jogador começa com a mesma quantidade.~Como montar o tabuleiro?
coordenadas?|achar uma casa|encontrar uma casa|colunas?|fileiras?|linhas?|quantas casas tem (o )?tabuleiro|tamanho do tabuleiro~O tabuleiro tem 8 colunas e 8 linhas, formando 64 casas. A letra indica a coluna e o número indica a linha.~Para achar c4, procure a letra c na borda. Siga essa coluna até cruzar a linha 4. É ali!~Como montar o tabuleiro?
diagonal~A diagonal vai de canto em canto das casas. Ao longo dela você pisa sempre na mesma cor.~Saia de c1, passe por d2 e e3 e chegue a f4. É um caminho que um bispo pode fazer se estiver livre.~Como o bispo anda?
horizontal|vertical~Na horizontal, você anda de um lado para o outro na mesma linha. Na vertical, sobe ou desce na mesma coluna.~De a1 até h1 é horizontal. De a1 até a8 é vertical. Os dois caminhos servem para a torre.~Como a torre anda?
quem (joga|comeca|inicia)|porque as brancas|por que as brancas~As brancas fazem o primeiro lance. Depois cada lado joga uma vez. Essa é a regra para começar em igualdade de condições entre partidas.~Se as brancas moveram o peão para e4, agora as pretas escolhem uma jogada. Depois é a vez das brancas de novo.~Como começar uma partida?
historia do xadrez|inventou|origem|surgiu|criou o xadrez|chaturanga|onde nasceu~Não conhecemos um inventor único. Um antepassado do xadrez chamado chaturanga era jogado na Índia. As regras mudaram ao longo das viagens do jogo.~Procure História na área Mundos. Lá você pode acompanhar como o jogo passou por diferentes povos até chegar ao xadrez que jogamos hoje.~Quantas peças existem?
como jogar xadrez|como se joga|o que e (o )?xadrez|nao sei jogar|me ensina (a jogar )?xadrez|sou iniciante~Cada jogador faz um lance de cada vez. As brancas começam. Sua missão é dar xeque-mate, deixando o rei adversário sob ataque e sem saída.~No menu Aprender, escolha Primeiros movimentos. Comece com o peão. Eu mostro um passo e depois você repete a mesma jogada.~Como o peão anda?
captur(ar|a|as)|comer|tomar (uma )?peca~Capturar é pegar uma peça do outro lado. Normalmente, sua peça ocupa a casa dela. Uma peça sua nunca captura outra da mesma cor.~Uma torre branca em a1 pode capturar um bispo preto em a5 se a coluna estiver livre e o rei branco ficar seguro.~Como o peão captura?
relogio|tempo acabou|jogar com tempo~Cada lado tem seu próprio tempo. Durante a sua vez, só o seu relógio anda. Para treinar com calma, escolha jogar sem limite de tempo.~Tente primeiro uma partida sem pressa. Quando estiver confortável, experimente o relógio e observe como ele muda após cada lance.~Como jogar melhor?
`.trim().split('\n');
 for(const row of lines)card(...row.split('~'));
 const pieces={
 peao:['O peão','P',1,'Anda uma casa para a frente se ela estiver livre. No primeiro movimento pode andar duas se as duas estiverem livres.','De e2, um peão branco pode ir a e3 ou a e4. Depois, anda uma casa por vez.','e2','e3','Como o peão captura?'],
 cavalo:['O cavalo','N',3,'Salta em L. Conte duas casas para um lado e uma para o lado que faz a curva. Pode pular outras peças.','De b1, suba duas casas até b3 e vire uma para a direita. Você cai em c3. Só importa onde o cavalo pousa.','b1','c3','O que é um garfo?'],
 torre:['A torre','R',5,'Anda em linha reta, para cima, para baixo ou para os lados. Precisa de caminho livre.','Da casa a1, suba pela coluna a até a4. Se houver uma peça em a3, a torre não consegue passar.','a1','a4','O que é roque?'],
 bispo:['O bispo','B',3,'Anda na diagonal, sem pular peças. Cada bispo passa a partida toda na mesma cor de casa.','De c1, siga por d2 e e3 até f4. Veja que cada passo muda a letra e o número juntos.','c1','f4','O que é cravada?'],
 dama:['A dama','Q',9,'Também se chama rainha. Ela combina os movimentos da torre e do bispo. Anda em linha reta ou na diagonal, sem saltar.','De d4, a dama pode subir até d7 ou seguir na diagonal até g7. Ela escolhe uma direção por lance.','d4','g7','Quanto vale a dama?'],
 rei:['O rei','K',null,'Anda uma casa em qualquer direção, desde que o destino seja seguro. No roque, há um movimento especial.','De e1, o rei pode ir para f2 se a casa estiver livre e nenhum adversário atacar f2.','e1','f2','O que é xeque?']
 };
 const corrections={piao:'peao',peom:'peao',peaozinho:'peao',peoes:'peao',piaozao:'peao',cavalu:'cavalo',cavalozinho:'cavalo',cavalinho:'cavalo',cavalos:'cavalo',cavlo:'cavalo',cavallo:'cavalo',bipo:'bispo',bispu:'bispo',bispos:'bispo',tore:'torre',torres:'torre',rainha:'dama',rainhas:'dama',reinha:'dama',damas:'dama',reis:'rei',cheque:'xeque',xeq:'xeque',xeke:'xeque',xequi:'xeque',xequemate:'xeque mate',xadrex:'xadrez',xadres:'xadrez',xadrezinho:'xadrez',xadrezs:'xadrez',rock:'roque',roq:'roque',roke:'roque',cm:'como',q:'que',pq:'por que',oq:'o que',podeh:'pode',andae:'anda',comi:'come',pra:'para'};
 const clean=text=>text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^peao valente /,'').split(' ').map(w=>Object.hasOwn(corrections,w)?corrections[w]:w).join(' ');
 const value='Uma referência para comparar trocas é contar peão como 1, cavalo e bispo como 3 cada, torre como 5 e dama como 9. O rei não tem preço.';
 let last=null,lastPiece='',exampleShown=false;
 function clear(){last=null;lastPiece='';exampleShown=false}
 function explain(){
  if(!last)return null;
  exampleShown=!exampleShown;
  return {...last,answer:exampleShown?last.example:last.answer,more:exampleShown?'Rever a regra':'Ver exemplo'};
 }
 function query(input){
  const s=clean(input);
  if(!s)return null;
  if(last&&/^(?:eu |ainda )?(?:nao entendi.*|como assim|por que|porque|mais|de novo|fala mais|conte mais|explica melhor|me explica de novo|pode repetir|me (da|mostra) um exemplo|exemplo|mostra|quero ver|mais facil|explica de outro jeito)$/.test(s))return explain();
  const names=s.match(/\b(peao|cavalo|torre|bispo|dama|rei)\b/g)||[];
  let piece=names[0]||(/^(e |mas )?(ele |ela |pode |quanto vale|como (anda|come|captura)|onde (fica|comeca)|volta|pula|anda |captura |come )/.test(s)?lastPiece:'');
  const sq=s.match(/\b[a-h][1-8]\b/g)||[];
  function save(answer,example,next,diagram=null){
   const repeat=last?.answer===answer;
   last={answer,example,next,diagram,piece};lastPiece=piece;exampleShown=false;
   return repeat?explain():last;
  }
  const use=c=>save(c.answer,c.example,c.next);
  if(/\b(voz|ouvir|musica|audio|falar em voz alta|gravar|dica|pista|me ajuda|onde parei|estou em xeque|esta em xeque|de quem|vez de quem|quero ajuda)\b/.test(s))return null;
  if(sq.length===1&&/cor|clara|escura|achar|fica|localiz|coluna|linha/.test(s)&&!piece){
   const [f,r]=sq[0],color=(f.charCodeAt(0)-97+Number(r))%2?'escura':'clara';
   return save('A casa '+sq[0]+' é '+color+'. Siga a coluna '+f+' até a linha '+r+'.','Vire o tabuleiro com as brancas perto de você. As letras vão da esquerda para a direita e os números sobem a partir do 1.','Como montar o tabuleiro?');
  }
  if(sq.length&&!/notacao|significa/.test(s))return null;
  if(/\b(xp|minha jornada|ganh(ar|o) (pontos|estrelas)|mil fases)\b/.test(s))return save('Em Minha Jornada, cada fase nova que você resolve rende 50 XP e abre a próxima. Pode repetir para treinar.','Se você completar duas fases novas, ganha 100 XP. Repetir uma delas mantém os mesmos 100.','Como começo a jogar?');
  if(/\b(mexer|mover|jogar|andar)\b/.test(s)&&/essa|este|essa peca|selecionad|aqui/.test(s))return null;
  if(/rei.*(comer|capturar|pegar|tomar).*rei|reis.*(encostar|juntos|perto)/.test(s))return use(cards.find(c=>c.match.test('reis juntos')));
  if(/(pode|posso|como|porque|por que).*?(comer|come|captur\w*|matar|pegar|tomar) (o )?rei\b|rei (pode ser |e )(capturado|comido|morto)|^(come|comer|capturar) (o )?rei/.test(s))return save('O rei fica no tabuleiro. Quando ele sofre um ataque, é xeque. Se não existe uma defesa legal, a partida acaba em xeque-mate.','Se você atacar o rei e ele puder fugir, o jogo continua. Se nenhuma peça conseguir salvá-lo, você já venceu.','O que é afogamento?');
  if(/mais forte|mais poderosa|mais valiosa|mais importante|vale mais|melhor peca/.test(s))return save('A dama costuma ser a mais poderosa porque alcança muitas casas. O rei é indispensável, pois perder por mate encerra a partida.',value,'Como a dama anda?');
  if(/\b(vale|valem|valor|valores|quantos pontos|pontuacao das pecas)\b/.test(s)){
   if(!piece||names.length>1||/pecas|cada peca/.test(s))return save(value,'Uma torre e dois peões somam 7. Dois bispos somam 6. A posição pode mudar o que é melhor para você.','O que é uma troca?');
   const [name,,v]=pieces[piece];
   return save(v?name+' costuma valer '+v+(v===1?' ponto.':' pontos.')+' É uma pista para decidir trocas. A posição também conta.':'O rei não recebe pontos. Você precisa protegê-lo até o fim.',value,'Como '+name.toLowerCase()+' anda?');
  }
  if(/quantos? (peao|cavalo|bispo|torre|rei|dama)|quantas (dama|torre)/.test(s))return use(cards.find(c=>c.match.test('quantas pecas')));
  if(/(quem|qual peca).*(anda|move|vai).*diagonal/.test(s))return save('O bispo anda só na diagonal. A dama também pode ir na diagonal, e o rei pode dar um passo seguro nessa direção.','O peão usa a diagonal para capturar uma casa à frente. Para avançar sem capturar, vai em linha reta.','Como o bispo anda?');
  if(/(como|onde|qual).*robo/.test(s))return use(cards.find(c=>c.match.test('robo do castelo')));
  const special=cards.find(c=>c.match.test(s)&&!(piece&&c.match.source.includes('quantas casas|tabuleiro tem')));
  if(special&&(!piece||/mate|proteger (o |meu )?rei|seguranca do rei|bispo ou cavalo|cavalo ou bispo|bispo e (o )?cavalo|cavalo e (o )?bispo|rei pode voltar|rei pode andar para tras|xeque|mate|roque|rocar|promoc|ultima|outro lado|virar|vira |duas dama|en pass|de passagem|afog|gambito|peao passado|dobrados|espeto|garfo|cravada|sacrific|abertura|empate|so (os )?(dois )?rei|rei contra rei|quantas pecas|posicao inicial|chaturanga/.test(s)))return use(special);
  if(/quem (pula|salta)|qual peca (pula|salta|anda em l)/.test(s))piece='cavalo';
  if(piece){
   const [name,code,,rule,example,from,to,next]=pieces[piece],pawn=piece==='peao',knight=piece==='cavalo',king=piece==='rei';
   const show={code,from,to};
   if(pawn&&/pret[oa]/.test(s))return save('Com as brancas embaixo, o peão preto avança para os números menores. Captura uma casa na diagonal para a frente.','De e7, o peão preto pode avançar a e6 ou a e5 se as duas casas estiverem livres. Para capturar, procure uma peça branca em d6 ou f6.','O que é promoção?');
   if(/onde (fica|comeca|vai)|posicao (d[oa]|inicial)|casa inicial/.test(s)){
    const places={peao:'a2 até h2 e a7 até h7',torre:'a1 e h1, a8 e h8',cavalo:'b1 e g1, b8 e g8',bispo:'c1 e f1, c8 e f8',dama:'d1 e d8',rei:'e1 e e8'};
    return save(name+' começa nestas casas, primeiro as brancas e depois as pretas. '+places[piece]+'.','A dama começa numa casa da própria cor. O rei começa ao lado dela.','Como montar o tabuleiro?');
   }
   if(pawn&&/tras|volta|recuar/.test(s))return save('O peão não volta, nem para capturar. Ele sempre caminha em direção ao lado adversário.','O peão branco de e4 pode avançar para e5 se a casa estiver livre. Voltar a e3 não vale.',next,show);
   if(/voltar|volta|tras|recuar|retroceder/.test(s))return save(pawn?'O peão só vai para a frente. Nem para capturar ele pode voltar.':'Sim! '+name+' pode voltar se respeitar seu jeito de andar e o próprio rei ficar seguro.',pawn?'Um peão branco em e4 segue para e5. Não pode voltar a e3. Para as pretas, a frente aponta para os números menores.':example,next,show);
   if(/pula|pular|salta|saltar|passar por cima/.test(s))return save(knight?'Pode! O cavalo salta sobre amigas e adversárias. Só não pode pousar numa peça do próprio lado.':'Não. '+name+' não salta sobre peças durante um movimento comum. O cavalo consegue fazer isso.',example,next,show);
   if(pawn&&/duas|dois|2|primeir/.test(s))return save('Só no primeiro movimento desse peão ele pode avançar duas casas. As duas precisam estar vazias. Ele também pode andar só uma.',example,next,show);
   if(/captur|comer|come|comendo|pegar|tomar|mata/.test(s)){
    if(/minha propria|mesma cor|minha peca|do meu lado/.test(s))return save('Uma peça sua não pode capturar uma companheira. Procure uma casa livre ou uma peça adversária ao alcance.',example,next);
    if(pawn)return save('O peão captura uma casa na diagonal para a frente. Se uma peça estiver bem na frente, ele fica bloqueado.','Veja o peão branco em e4. Ele pode capturar o peão preto de d5. Repare como muda de coluna.','O que é en passant?',{code:'P',from:'e4',to:'d5',target:'p'});
    return save(king?'O rei pode capturar uma peça vizinha se a casa ficar segura depois da captura. Ele não pode ficar ao lado do outro rei.':name+' captura do mesmo jeito que se move. '+rule,'No desenho, o peão preto está ao alcance. A peça branca pode ocupar a casa dele se o próprio rei ficar seguro.',next,{...show,target:'p'});
   }
   if(king&&/perto|juntos|encostar|vizinh|lado do outro/.test(s))return save('Os reis não podem ficar lado a lado, nem na diagonal. Cada um atacaria a casa do outro.','Com um rei em e4, o outro não pode ir para e5. A casa e5 está sob ataque.','O que é oposição?');
   if(/diagonal|reto|lado|frente|em l/.test(s)){
    const ok=/diagonal/.test(s)?['bispo','dama','rei'].includes(piece):/em l\b/.test(s)?knight:!knight&&piece!=='bispo'&&!(pawn&&/lado/.test(s));
    return save((ok?'Sim. ':'Não nesse movimento. ')+rule,example,next,show);
   }
   return save(rule,example,next,show);
  }
  if(special)return use(special);
  return null;
 }
 return {query,clear,explain,clean};
})();
