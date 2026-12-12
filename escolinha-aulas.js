'use strict';
const EscolaGuiada = (() => {
 const label=['Peças','Aberturas','Partidas famosas','Raciocínio'];
 const full={},
 mini=(map)=>match(map),
 match=(s)=>Object.fromEntries(s.trim().split(/\s+/).map(x=>[x.slice(0,2),x.slice(2)])),
 lesson=(group,title,why,guide,demo,path,goal,hint,prize,source)=>({group,title,why,guide,demo,path,goal,hint,prize,source});
 // Dados do quadro completo são gerados a partir de partidas reproduzidas e verificadas.
 const pos=Object.assign(full, {"inicio": {"h8": "r", "g8": "n", "f8": "b", "e8": "k", "d8": "q", "c8": "b", "b8": "n", "a8": "r", "h7": "p", "g7": "p", "f7": "p", "e7": "p", "d7": "p", "c7": "p", "b7": "p", "a7": "p", "h2": "P", "g2": "P", "f2": "P", "e2": "P", "d2": "P", "c2": "P", "b2": "P", "a2": "P", "h1": "R", "g1": "N", "f1": "B", "e1": "K", "d1": "Q", "c1": "B", "b1": "N", "a1": "R"}, "italianaDemo": {"h8": "r", "g8": "n", "f8": "b", "e8": "k", "d8": "q", "c8": "b", "b8": "n", "a8": "r", "h7": "p", "g7": "p", "f7": "p", "d7": "p", "c7": "p", "b7": "p", "a7": "p", "e5": "p", "e4": "P", "h2": "P", "g2": "P", "f2": "P", "d2": "P", "c2": "P", "b2": "P", "a2": "P", "h1": "R", "g1": "N", "f1": "B", "e1": "K", "d1": "Q", "c1": "B", "b1": "N", "a1": "R"}, "italianaTreino": {"h8": "r", "g8": "n", "f8": "b", "e8": "k", "d8": "q", "c8": "b", "a8": "r", "h7": "p", "g7": "p", "f7": "p", "d7": "p", "c7": "p", "b7": "p", "a7": "p", "c6": "n", "e5": "p", "e4": "P", "f3": "N", "h2": "P", "g2": "P", "f2": "P", "d2": "P", "c2": "P", "b2": "P", "a2": "P", "h1": "R", "f1": "B", "e1": "K", "d1": "Q", "c1": "B", "b1": "N", "a1": "R"}, "gambitoTreino": {"h8": "r", "g8": "n", "f8": "b", "e8": "k", "d8": "q", "c8": "b", "b8": "n", "a8": "r", "h7": "p", "g7": "p", "f7": "p", "e7": "p", "c7": "p", "b7": "p", "a7": "p", "d5": "p", "d4": "P", "h2": "P", "g2": "P", "f2": "P", "e2": "P", "c2": "P", "b2": "P", "a2": "P", "h1": "R", "g1": "N", "f1": "B", "e1": "K", "d1": "Q", "c1": "B", "b1": "N", "a1": "R"}, "operaDemo": {"h8": "r", "f8": "b", "e8": "k", "h7": "p", "g7": "p", "f7": "p", "d7": "n", "a7": "p", "e6": "q", "g5": "B", "e5": "p", "e4": "P", "b3": "Q", "h2": "P", "g2": "P", "f2": "P", "c2": "P", "b2": "P", "a2": "P", "d1": "R", "c1": "K"}, "operaTreino": {"h8": "r", "f8": "b", "e8": "k", "b8": "n", "h7": "p", "g7": "p", "f7": "p", "a7": "p", "e6": "q", "g5": "B", "e5": "p", "e4": "P", "h2": "P", "g2": "P", "f2": "P", "c2": "P", "b2": "P", "a2": "P", "d1": "R", "c1": "K"}, "sempreDemo": {"g8": "r", "e8": "k", "b8": "r", "h7": "p", "f7": "p", "e7": "n", "c7": "p", "b7": "b", "a7": "p", "f6": "P", "b6": "b", "f5": "B", "f3": "q", "c3": "P", "a3": "B", "h2": "P", "g2": "P", "f2": "P", "a2": "P", "g1": "K", "d1": "R"}, "sempreTreino": {"g8": "r", "f8": "k", "b8": "r", "h7": "p", "f7": "p", "e7": "n", "d7": "B", "c7": "p", "b7": "b", "a7": "p", "f6": "P", "b6": "b", "f3": "q", "c3": "P", "a3": "B", "h2": "P", "g2": "P", "f2": "P", "a2": "P", "g1": "K", "d1": "R"}});
 const hist=[
  ['Partida da Ópera · Paul Morphy, 1858','https://www.chessgames.com/perl/nph-chesspgn?gid=1233404'],
  ['Sempre-Viva · Adolf Anderssen x Jean Dufresne, 1852','https://www.chessgames.com/perl/nph-chesspgn?gid=1018961']
 ];
 return {label,aulas:[
  lesson(0,'Cavalo: salte em L','O cavalo anda duas casas num sentido e uma de lado. É a única peça que pode saltar sobre outras.',
   'De b1 a c3: duas casas para cima, uma para a direita. Os peões não atrapalham.',
   [mini('b1N b2P c2P'),'b1','c3',[['b2','b3','c3']]],
   [[mini('g1N f2P g2P'),'g1',['f3']]],'Leve o cavalo de g1 a f3.','Conte duas casas acima de g1 e uma à esquerda.','O cavalo passou por cima dos peões e fez um L.'),
  lesson(0,'Bispo: siga a diagonal','O bispo anda na diagonal e fica sempre em casas da mesma cor. Ele para antes de uma peça amiga.',
   'De c1 a e3, o bispo passa por d2. Ele sobe uma linha e muda uma coluna a cada casa.',
   [mini('c1B'),'c1','e3',[['d2','e3']]],
   [[mini('f1B e2P'),'f1',['h3']]],'Leve o bispo de f1 a h3 pelo caminho livre.','O peão de e2 bloqueia a esquerda. Experimente g2 e depois h3, mas toque só no destino.','O bispo seguiu a diagonal livre sem saltar o peão.'),
  lesson(0,'Torre: linha ou coluna','A torre vai para os lados, para a frente ou para trás, em linha reta. Não pula peças.',
   'De a1 a a4, a letra a não muda. Só muda o número.',
   [mini('a1R'),'a1','a4',[['a2','a3','a4']]],
   [[mini('b3R d3P b6p f3r'),'b3',['b6']]],'Capture a peça preta que a torre consegue alcançar.','Olhe para cima, na coluna b. O peão branco em d3 bloqueia o caminho para a direita.','A torre capturou o peão que estava no caminho livre.'),
  lesson(0,'Rei: um passo seguro','O rei só anda uma casa de cada vez, em qualquer direção. Ele nunca pode entrar em uma casa atacada.',
   'De e2, o rei dá um passo seguro para f2. Já e3 está na mira da torre preta em e7.',
   [mini('e2K e7r a8k'),'e2','f2',[['e3']]],
   [[mini('d2K d7r a8k'),'d2',['c2','c3','c1','e2','e3','e1']]],'Tire o rei branco da coluna ameaçada. Dê um passo seguro.','A torre preta controla a coluna d. Dê um passo para a coluna c ou e.','O rei saiu da coluna que a torre ameaça.'),
  lesson(0,'Rainha: reta ou diagonal','A rainha combina os caminhos da torre e do bispo. Ela anda em linha reta ou na diagonal, mas não salta.',
   'De d4 a g7, a rainha passa por e5 e f6. Se encontrasse uma peça amiga, teria de parar antes.',
   [mini('d4Q g7r'),'d4','g7',[['e5','f6','g7']]],
   [[mini('d4Q e5B g7r h4p'),'d4',['h4']]],'Capture a peça preta que a rainha consegue alcançar.','O bispo branco em e5 fecha a diagonal. Procure o caminho reto na linha 4.','A rainha usou a linha reta porque a diagonal estava bloqueada.'),
  lesson(0,'Peão: anda reto, captura na diagonal','O peão branco anda para o lado dos números maiores. Na primeira jogada pode avançar duas casas livres; na captura, anda só uma casa na diagonal.',
   'O peão de e2 pode passar por e3 e parar em e4 se as duas casas estiverem livres.',
   [mini('e2P'),'e2','e4',[['e3','e4']]],
   [[mini('b2P'),'b2',['b4'],'Avance o peão de b2 duas casas.'],[mini('e4P e5p f5p'),'e4',['f5'],'Agora capture com o peão de e4.']], 'Pratique o avanço e a captura.','Na saída, duas casas livres. Para capturar, procure a peça preta na diagonal da frente, não na casa em frente.','O peão não captura como anda: você usou os dois movimentos.'),
  lesson(0,'Peão: promoção','Ao chegar à última fileira, o peão é trocado por uma rainha, torre, bispo ou cavalo da mesma cor. Ele não vira rei.',
   'O peão branco de a7 chega a a8. Neste exemplo escolhemos a rainha.',
   [mini('a7P c3K h8k'),'a7','a8',[],'Q'],
   [[mini('g7P a3K d8k'),'g7',['g8'],null,'Q']],'Leve o peão a g8. Nesta aula, ele será promovido a rainha.','A última fileira das brancas é a 8. Siga em frente se a casa estiver livre.','O peão chegou à última fileira e ganhou uma promoção.'),
  lesson(1,'Abertura Italiana: desenvolva as peças','A abertura é o começo da partida. Abra caminho para as peças e dispute o centro antes de sair atacando.',
   'Depois que os dois peões do centro avançam, o cavalo branco vai de g1 a f3. Ele entra no jogo e ameaça o peão de e5.',
   [pos.italianaDemo,'g1','f3',[]],
   [[pos.italianaTreino,'f1',['c4']]],'Agora desenvolva o bispo branco em c4 para olhar a casa f7.','O bispo sai de f1 e passa por e2 e d3. O peão de e2 já saiu do caminho.','Cavalo e bispo entraram no jogo. Este é o começo da Abertura Italiana.'),
  lesson(1,'Gambito da Dama: dispute o centro','Nem toda abertura começa com o peão de e2. Aqui, as brancas avançam o peão da dama e depois desafiam o centro com outro peão.',
   'As brancas jogam d2–d4 para ocupar o centro. Quando as pretas respondem d7–d5, os dois peões ficam de frente.',
   [pos.inicio,'d2','d4',[['d3','d4']]],
   [[pos.gambitoTreino,'c2',['c4']]],'Avance o peão de c2 a c4 para atacar o peão preto de d5.','As duas casas à frente do peão em c2 estão livres. De c4 ele ataca d5 na diagonal.','Você jogou a ideia do Gambito da Dama: questionar o peão do centro.'),
  lesson(2,'Partida da Ópera: abra caminho para a torre','Na posição de Morphy, uma jogada de rainha atrai o cavalo preto. O importante é ver o que a torre poderá fazer depois.',
   'Veja a rainha ir de b3 a b8 com xeque. Na partida, o cavalo preto de d7 capturou a rainha em b8.',
   [pos.operaDemo,'b3','b8',[['b4','b5','b6','b7','b8']],null,['d7','b8']],
   [[pos.operaTreino,'d1',['d8']]],'Reproduza o xeque-mate de Morphy: leve a torre a d8.','A coluna d ficou livre. A torre sobe até d8, e o bispo de g5 a protege.','Xeque-mate! Você usou duas peças juntas: a torre atacou e o bispo protegeu.',hist[0]),
  lesson(2,'Sempre-Viva: uma peça prepara a última jogada','Anderssen e Dufresne jogaram esta partida em 1852. Na reta final, cada xeque mudou a posição do rei preto.',
   'O bispo em f5 dá xeque em d7. O rei preto sai de e8 e vai para f8. O outro bispo branco pode entrar em ação.',
   [pos.sempreDemo,'f5','d7',[],null,['e8','f8']],
   [[pos.sempreTreino,'a3',['e7']]],'Reproduza o xeque-mate: use o bispo branco de a3 para capturar em e7.','Siga a diagonal b4, c5, d6, e7. A torre de d1 protege o outro bispo, que corta fugas.','Xeque-mate! As peças trabalharam juntas, mesmo sem a rainha.',hist[1]),
  lesson(3,'Raciocínio: encontre dois alvos','Antes de jogar, pergunte: o que minha peça vai ameaçar após chegar ao destino? Um garfo ataca dois alvos ao mesmo tempo.',
   'Ao saltar de c3 para d5, o cavalo ameaça o rei de e7 e a rainha de c7. O rei precisa sair do xeque.',
   [mini('c3N e7k c7q h1K'),'c3','d5',[['c7','e7']]],
   [[mini('f3N h7k f7q a1K'),'f3',['g5']]],'Nesta posição, coloque o cavalo em g5 e encontre os dois alvos.','Imagine os dois saltos seguintes: de g5 para h7 e de g5 para f7.','Você previu dois ataques antes de mover. Esse hábito vale para toda partida.'),
  lesson(3,'Raciocínio: veja a ameaça antes de atacar','Quando uma peça está ameaçada, não saia capturando sem olhar. Veja quem está atacando e compare dois destinos.',
   'A torre preta de c8 mira o bispo branco em c4. Mover o bispo para b5 tira a peça da coluna ameaçada.',
   [mini('c8r c4B h1K g8k'),'c4','b5',[['c7','c6','c5','c4']]],
   [[mini('f8r f4B h1K g8k'),'f4',['e3','d2','c1','e5','d6','c7','g3','h2','g5','h6']]],'Encontre uma casa segura para o bispo de f4.','Não fique na coluna f, e não termine ao lado do rei preto. Compare duas diagonais antes de tocar.','Você leu a ameaça e escolheu uma saída em vez de jogar por impulso.')
 ]};
})();

