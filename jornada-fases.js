'use strict';
const JornadaFases = (() => {
 const p=(id,title,lesson,task,answers,hint,x={})=>Object.freeze({id,title,lesson,task,answers:answers.split(' '),hint,...x});
 const levels=[
 p(1,'A porta do castelo','As letras mostram as colunas. Os números mostram as linhas. A primeira casa tem letra a e número 1.','Toque em a1.','a1','Procure o cantinho inferior esquerdo.'),
 p(2,'Até o outro canto','Na primeira linha ficam a1, b1, c1 e assim por diante.','Toque em h1.','h1','Fique na linha de baixo e siga até a última coluna.'),
 p(3,'O centro do tabuleiro','Para encontrar uma casa, siga a coluna primeiro. As quatro casas do centro são d4, e4, d5 e e5.','Toque em d4.','d4','A letra d é a quarta coluna a partir da esquerda.'),
 p(4,'A torre do mapa','As torres brancas começam nos cantos de baixo. Neste desenho, a casa de cima do mesmo lado fica sete linhas acima da base.','Toque na casa a8.','a8','Fique na primeira coluna e suba até o topo.'),
 p(5,'Um passo de Peão','O peão branco anda uma casa para cima quando a casa está livre.','Leve o peão branco de e3 para uma casa à frente.','e4','Ele continua na coluna e.',{from:'e3',piece:'peao'}),
 p(6,'A primeira arrancada','No primeiro movimento o peão pode andar duas casas, se ambas estiverem livres.','Faça o peão branco andar duas casas a partir de b2.','b4','Passe por b3 e pare em b4.',{from:'b2',piece:'peao'}),
 p(7,'Captura na diagonal','O peão anda reto, mas captura uma peça adversária que esteja uma casa à frente na diagonal.','Capture a peça preta.','c5','Suba uma casa e vá uma coluna para a esquerda.',{from:'d4',piece:'peao',pieces:{c5:'preta-peao'}}),
 p(8,'Caminho bloqueado','Um peão não captura de frente. Se há uma peça ali, ele não pode andar reto.','A casa da frente está bloqueada. Toque na captura válida.','f5','Procure a peça preta na diagonal à direita.',{from:'e4',piece:'peao',pieces:{e5:'preta-peao',f5:'preta-peao'}}),
 p(9,'A torre em linha reta','A torre anda na mesma coluna ou na mesma linha, sem pular peças.','Leve a torre a uma das casas marcadas. Só uma está na mesma linha.','g2','O número da casa não precisa mudar para andar de lado.',{from:'c2',piece:'torre',marks:['f4','g2']}),
 p(10,'O bloqueio da torre','A torre para ao encontrar uma peça amiga. Pode capturar a primeira peça adversária que encontrar.','Qual peça preta a torre alcança?','b6','O peão branco em d3 impede o caminho até a torre em f3.',{from:'b3',piece:'torre',pieces:{b6:'preta-peao',d3:'branca-peao',f3:'preta-torre'}}),
 p(11,'Torre em ação','Na mesma coluna, a torre também pode descer. Veja primeiro se o caminho está livre.','Capture a peça preta que está abaixo da sua torre.','g2','Fique na coluna g e desça quatro linhas.',{from:'g6',piece:'torre',pieces:{g2:'preta-cavalo',c6:'preta-peao'}}),
 p(12,'A trilha do bispo','O bispo só anda na diagonal: a cada casa, muda uma coluna e uma linha.','Mova o bispo de c1 até a casa marcada que fica na diagonal.','e3','De c1, ele passa por d2 antes de chegar.',{from:'c1',piece:'bispo',marks:['e3','f3']}),
 p(13,'Bispo de uma cor só','Um bispo nunca muda a cor da casa em que está. Mas estar na mesma cor não basta: precisa estar na mesma diagonal.','Qual das duas peças pretas está na diagonal do bispo?','g7','Acompanhe e5, f6 e g7.',{from:'d4',piece:'bispo',pieces:{g7:'preta-peao',g5:'preta-peao'}}),
 p(14,'O bispo não pula','Se uma peça sua ocupa a diagonal, o bispo não passa por ela.','Capture a peça preta que o bispo consegue alcançar.','b6','O peão branco em e5 bloqueia a diagonal que vai para f6.',{from:'d4',piece:'bispo',pieces:{b6:'preta-torre',e5:'branca-peao',f6:'preta-peao'}}),
 p(15,'O salto do cavalo','O cavalo anda em L: duas casas em um sentido e uma de lado. Ele pode saltar por cima de outras peças.','Qual marca está a um salto de b1?','c3','Suba duas linhas e avance uma coluna à direita.',{from:'b1',piece:'cavalo',pieces:{b2:'branca-peao',c2:'branca-peao'},marks:['c3','d3']}),
 p(16,'Cavalo no centro','O L do cavalo também funciona na horizontal: duas colunas e uma linha.','Capture a peça que está a duas colunas e uma linha da sua.','f5','De d4, duas colunas à direita dão f. Uma linha acima dá 5.',{from:'d4',piece:'cavalo',pieces:{f5:'preta-peao',f6:'preta-torre'}}),
 p(17,'O salto de volta','O cavalo pode saltar para baixo e para a esquerda. Conte o L a partir de onde ele está.','Pegue a peça a duas colunas à esquerda e uma linha abaixo.','d5','De f6, procure a coluna d na linha 5.',{from:'f6',piece:'cavalo',pieces:{d5:'preta-torre',e5:'preta-peao'}}),
 p(18,'Os caminhos da rainha','A rainha pode andar como a torre ou como o bispo, sem saltar.','Qual peça a rainha pode capturar na diagonal?','g7','A diagonal passa por e5 e f6.',{from:'d4',piece:'rainha',pieces:{g7:'preta-torre',d7:'preta-peao'}}),
 p(19,'Escolha o caminho livre','A rainha tem muitos caminhos, mas deve parar antes de uma peça amiga.','Capture a peça preta que tem um caminho livre.','h4','Tem uma peça branca em e5. Olhe o caminho reto na linha 4.',{from:'d4',piece:'rainha',pieces:{g7:'preta-torre',e5:'branca-bispo',h4:'preta-peao'}}),
 p(20,'O passo curto do rei','O rei anda uma casa em qualquer direção, se o destino for seguro.','Escolha a casa marcada que fica só um passo à frente.','e3','Mude só um número: de 2 para 3.',{from:'e2',piece:'rei',marks:['e3','e4']}),
 p(21,'O rei não entra em xeque','Uma torre preta ameaça toda a coluna em que está, se não houver bloqueio.','Fuja da coluna ameaçada com um passo seguro.','f2','A torre preta está na coluna e. Escolha a marca da coluna f.',{from:'e2',piece:'rei',marks:['e3','f2'],pieces:{e7:'preta-torre',a8:'preta-rei'}}),
 p(22,'A rainha ameaçada','Preste atenção no que a peça adversária ameaça. Mudar de coluna pode tirar uma peça do caminho da torre.','Leve a rainha a uma das marcas e saia da coluna da torre.','c3','A torre preta está na coluna d. A casa c3 é uma diagonal livre da rainha.',{from:'d4',piece:'rainha',marks:['d3','c3'],pieces:{d7:'preta-torre'}}),
 p(23,'Cavalo na missão','A torre ameaça linhas retas, mas o cavalo pode fugir em L e ainda capturar.','Capture a peça que o cavalo consegue alcançar.','g6','De e5, conte duas colunas para a direita e uma linha para cima.',{from:'e5',piece:'cavalo',pieces:{g6:'preta-bispo',e8:'preta-torre'}}),
 p(24,'Medalha do primeiro caminho','Diante de escolhas diferentes, olhe primeiro as peças no caminho e depois escolha o destino.','Qual peça a torre consegue capturar?','f7','A peça branca em e4 bloqueia a linha 4 para a esquerda. A coluna f está livre.',{from:'f4',piece:'torre',pieces:{f7:'preta-bispo',c4:'preta-cavalo',e4:'branca-peao'}})
 ];
 const files='abcdefgh', squares=Array.from({length:64},(_,i)=>files[i%8]+(1+(i>>3)));
 const x=s=>files.indexOf(s[0]), y=s=>Number(s[1]);
 const delta=(a,b)=>[Math.abs(x(a)-x(b)),Math.abs(y(a)-y(b))];
 const line=(a,b)=>x(a)===x(b)||y(a)===y(b);
 const diagonal=(a,b)=>Math.abs(x(a)-x(b))===Math.abs(y(a)-y(b));
 const jump=(a,b)=>delta(a,b).reduce((i,j)=>i*j)===2;
 const pairs=fn=>squares.flatMap(a=>squares.filter(b=>a!==b&&fn(a,b)).map(b=>[a,b]));
 const moves=[
  ['peao','Peão','Avance uma casa na mesma coluna ou capture uma casa na diagonal para a frente.',pairs((a,b)=>y(a)>1&&y(a)<7&&y(b)===y(a)+1&&Math.abs(x(a)-x(b))<=1)],
  ['cavalo','Cavalo','Conte duas casas em uma direção e uma para o lado. O cavalo pode saltar.',pairs(jump)],
  ['bispo','Bispo','Siga uma diagonal sem mudar a cor da casa.',pairs(diagonal)],
  ['torre','Torre','Siga a mesma coluna ou a mesma linha, sem saltar.',pairs(line)],
  ['rainha','Dama','Combine os caminhos da torre e do bispo. Escolha uma reta ou uma diagonal.',pairs((a,b)=>line(a,b)||diagonal(a,b))],
  ['rei','Rei','Dê só um passo. Não entre em uma casa atacada.',pairs((a,b)=>Math.max(...delta(a,b))===1)]
 ];
 function stage(title,lesson,task,to,hint,extra){levels.push(p(levels.length+1,title,lesson,task,to,hint,extra))}
 for(const [piece,title,rule,pool] of moves){
  const size=piece==='peao'?76:100;
  for(let i=0;i<size;i++){
   const [from,to]=pool[Math.floor(((i*37)%size)*pool.length/size)];
   const capture=piece==='peao'?x(from)!==x(to):i%3!==0;
   const dx=x(to)-x(from),dy=y(to)-y(from);
   const steps=[dx&&Math.abs(dx)+' para a '+(dx>0?'direita':'esquerda'),dy&&Math.abs(dy)+' para '+(dy>0?'cima':'baixo')].filter(Boolean).join(' e ');
   const pieces={};
   if(capture){
     pieces[to]='preta-cavalo';
     const decoy=squares[(squares.indexOf(from)+32)%64];
     if(piece==='cavalo')pieces[decoy]='preta-bispo';
     if(piece==='rei'){
       const danger=squares.find(s=>s!==from&&s!==to&&Math.max(...delta(s,from))===1&&!line(s,to));
       const rook=squares.find(s=>s!==danger&&line(danger,s)&&!line(s,to)&&!line(s,from)&&Math.max(...delta(s,from))>1);
       if(rook)pieces[rook]='preta-torre';
     }
   }
   stage(title+' em '+from,rule,capture?'Capture o cavalo preto com a peça branca.':'Parta de '+from+' e conte '+steps+'. Toque no destino.',to,'Saindo de '+from+', conte '+steps+'. A casa é '+to+'.',{piece,from,pieces});
  }
 }
 for(let i=0;i<100;i++){
   const a=squares[i%64], horizontal=i%2===0;
   const step=1+Math.floor(i/64)+Math.floor(i/16)%3;
   const axis=horizontal?x(a):y(a)-1,sign=axis+step<8?1:-1;
   const dir=horizontal?(sign>0?'direita':'esquerda'):(sign>0?'cima':'baixo');
   const dest=files[x(a)+(horizontal?sign*step:0)]+(y(a)+(horizontal?0:sign*step));
   stage('Mapa de coordenadas','A letra indica a coluna e o número indica a linha.','Comece em '+a+'. Conte '+step+' passo(s) para '+dir+'. Onde você chega?',dest,horizontal?'Mude somente a letra.':'Mude somente o número.');
 }
 for(let i=0;i<100;i++){
   const col=files[i%8],d=i>=96?2:1,a=1+Math.floor(i%48/8);
   const reverse=i>=48,start=reverse?a+2*d:a,inc=reverse?-d:d;
   const pattern=[start,start+inc,start+2*inc].map(v=>col+v);
   const missing=i>=96?0:1;
   const answer=pattern[missing];pattern[missing]='?';
   stage('A casa perdida','Os saltos têm o mesmo tamanho e a mesma direção.','Complete a sequência '+pattern.join(' → ')+'.',answer,'A coluna é '+col+'. A cada salto, '+(inc>0?'some ':'subtraia ')+d+'.');
 }
 for(let i=0;i<100;i++){
   const col=files[i%8],save=1+Math.floor(i/8)%8,spent=1+Math.floor(i/8);
   stage('Cofrinho '+col,'Cada linha vale uma moeda. Use a coluna do seu cofrinho.',
    'Você tinha '+(spent+save)+' moedas e gastou '+spent+'. Na coluna '+col+', toque na linha que mostra quanto sobrou.',col+save,'Subtraia o gasto do valor inicial.');
 }
 // Only one knight destination may attack both targets.
 outer:for(const [from,to] of pairs(jump).sort((a,b)=>((x(a[0])*19+y(a[0])*37)%67)-((x(b[0])*19+y(b[0])*37)%67))){
   const targets=squares.filter(s=>s!==from&&jump(to,s));
   const options=squares.filter(s=>jump(from,s));
   for(const a of targets){
     const b=targets.find(b=>b!==a&&options.filter(s=>jump(s,a)&&jump(s,b)).length===1);
     if(!b)continue;
     stage('Garfo de cavalo','Um garfo ameaça dois alvos ao mesmo tempo.','De '+from+', para onde o cavalo deve saltar para atacar a torre em '+a+' e a dama em '+b+'?',to,'Imagine um L saindo de cada alvo. Procure o ponto em comum ao alcance do cavalo.',{from,piece:'cavalo',pieces:{[a]:'preta-torre',[b]:'preta-rainha'}});
     if(levels.length===1000)break outer;
     break;
   }
 }
 return Object.freeze(levels);
})();
