function wheatWords(n){
const u='zero um dois três quatro cinco seis sete oito nove dez onze doze treze quatorze quinze'.split(' ');u.push('dezesseis','dezessete','dezoito','dezenove');
const d='zero dez vinte trinta quarenta cinquenta sessenta setenta oitenta noventa'.split(' '),h='zero cento duzentos trezentos quatrocentos quinhentos seiscentos setecentos oitocentos novecentos'.split(' ');
function group(x){if(x===100)return 'cem';let a=[];if(x>=100)a.push(h[Math.floor(x/100)]);x%=100;if(x>=20){a.push(d[Math.floor(x/10)]);x%=10;}if(x)a.push(u[x]);return a.join(' e ')}
const scales=['','mil','milhão','bilhão','trilhão','quadrilhão','quintilhão'];let parts=[];let i=0;while(n>0n){let x=Number(n%1000n);if(x){let v=i===1&&x===1?'mil':group(x)+(i?' '+(x===1||i===1?scales[i]:scales[i].replace('ão','ões')):'');parts.unshift({x,v});}n/=1000n;i++;}return parts.length?parts.map((a,j)=>j===0?a.v:(j===parts.length-1&&(a.x<100||a.x%100===0)?' e ':', ')+a.v).join(''):'zero';}
const mmxEncouragement=["Não desista! Cada tentativa ajuda você a aprender.","Você pode superar esse desafio. Observe com calma e tente de novo.","Grandes campeões também erram. Continue aprendendo!","Experimente outra estratégia. Você está desenvolvendo suas habilidades!","Acredite no seu progresso. Um passo de cada vez!","Se precisar, faça uma pausa. Depois volte e tente novamente.","Errar faz parte de aprender. Continue, você pode melhorar!","Supere seus próprios desafios, no seu ritmo.","Sua dedicação importa mais do que acertar de primeira.","Pense com calma. Uma nova tentativa pode trazer uma descoberta."];let mmxLastEncouragement=-1;function mmxIncentivo(){mmxLastEncouragement=(mmxLastEncouragement+1+Math.floor(Math.random()*(mmxEncouragement.length-1)))%mmxEncouragement.length;return mmxEncouragement[mmxLastEncouragement];}

const resumeKey="mmx-resume-v1";let resumeData={};try{resumeData=JSON.parse(localStorage.getItem(resumeKey))||{}}catch(e){}function remember(k,v){resumeData[k]=v;try{localStorage.setItem(resumeKey,JSON.stringify(resumeData));if(k==="school60")window.MMXPass?.track(localStorage)}catch(e){}}function bounded(v,max){return Number.isInteger(v)&&v>=0&&v<=max?v:0}
// Mundo Mágico do Xadrez - lógica da página. Idealizador: Cleiton M N Silva
// Partes: imagens, tabuleiro, historinhas, quiz, jogo contra o computador e ajudante.
const IMG={"peao": "personagem-peao.webp", "rainha": "personagem-rainha.webp", "rei": "personagem-rei.webp", "bispo": "personagem-bispo.webp", "cavalo": "personagem-cavalo.webp", "torre": "personagem-torre.webp"};document.querySelectorAll("img[data-c]").forEach(i=>i.src=IMG[i.dataset.c]);
var SOM=false;

const FALAS={peao:"Oi! Eu sou o Peão Valente! Ando devagarinho, mas chego bem longe!",rainha:"Olá! Eu sou a Rainha Estrela! Eu ando para todo lado!",rei:"Bem-vindos ao meu reino! Eu sou o Rei Sábio!",bispo:"Oi! Eu sou o Bispo Sorriso! Eu deslizo na diagonal!",cavalo:"Eu sou o Cavalo Faísca! Eu pulo em L! Pula, pula!",torre:"Eu sou a Torre Forte! Eu corro reto como um trem!"};
function falar(t,k){} // Narração sintética desativada.
function Board(el,onClick){const sq=[],pc=Array(64).fill(null);el.innerHTML="";
for(let i=0;i<64;i++){const d=document.createElement("div"),r=i>>3,f=i&7;d.className=(r+f)%2?"d":"l";coord(d,r,f);if(onClick){d.tabIndex=0;d.setAttribute("role","button");d.setAttribute("aria-label","Casa "+"abcdefgh"[f]+(8-r));d.onclick=()=>onClick(i);d.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onClick(i)}};}el.appendChild(d);sq.push(d)}
const lay=document.createElement("span");lay.className="pcl";el.appendChild(lay);
const pos=(i,e)=>{e.style.left=(i&7)*12.5+"%";e.style.top=(i>>3)*12.5+"%"};
const NOME_PECA={k:"rei",q:"rainha",r:"torre",b:"bispo",n:"cavalo",p:"peao"};
const ROTULO_PECA={k:"Rei",q:"Rainha",r:"Torre",b:"Bispo",n:"Cavalo",p:"Peão"};
const mk=(i,p)=>{
 const branca=p===p.toUpperCase(),cor=branca?"branca":"preta",nome=NOME_PECA[p.toLowerCase()];
 const e=document.createElement("img");
 e.src=`peca-${cor}-${nome}.svg?v=10`;
 e.alt=`Peça ${branca?"branca":"preta"}: ${ROTULO_PECA[p.toLowerCase()]}`;
 e.className=branca?"pw":"pb";
 e.dataset.p=p;
 pos(i,e);lay.appendChild(e);return e
};
return{set(b){lay.innerHTML="";for(let i=0;i<64;i++)pc[i]=b[i]?mk(i,b[i]):null},
move(f,t){const e=pc[f];if(!e)return;if(pc[t])pc[t].remove();pc[t]=e;pc[f]=null;e.style.zIndex=5;setTimeout(()=>{e.style.zIndex=""},360);pos(t,e)},
remove(i){if(pc[i]){pc[i].remove();pc[i]=null}},
sync(b){for(let i=0;i<64;i++){const p=b[i]||"",e=pc[i];if(!p){if(e){e.remove();pc[i]=null}}else if(!e||e.dataset.p!==p){if(e)e.remove();pc[i]=mk(i,p)}}},
mark(o){sq.forEach(d=>d.classList.remove("sel","mv","cp","last","hint","chk"));if(o.sel!=null)sq[o.sel].classList.add("sel");(o.mv||[]).forEach(m=>{sq[m.t].classList.add("mv");if(m.cap)sq[m.t].classList.add("cp")});[o.last,o.hint].forEach((a,j)=>{if(a)a.forEach(i=>sq[i].classList.add(j?"hint":"last"))});if(o.chk>=0)sq[o.chk].classList.add("chk")}}}
function coord(d,r,f){if(f===0){const b=document.createElement("b");b.className="co n";b.textContent=8-r;d.appendChild(b)}if(r===7){const b=document.createElement("b");b.className="co l";b.textContent="abcdefgh"[f];d.appendChild(b)}}
function slide(el,dx,dy){el.style.transition="none";el.style.transform="translate("+dx+"px,"+dy+"px)";requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.transition="transform .35s ease";el.style.transform="none"}))}


const START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
const S=[
{n:"🐑 Mate do Pastor",m:["e2e4","e7e5","f1c4","b8c6","d1h5","g8f6","h5f7"],
t:["Era uma vez um pastor esperto. Ele quer dar xeque-mate rapidinho!","Primeiro, o peão do rei corre para o centro.","O adversário copia: peão ao centro também.","O bispo aponta para a casa mais fraca do rei: f7.","O adversário move o cavalo, sem perceber o plano.","A rainha sai para ajudar o bispo. Dois contra uma casa!","O outro cavalo ataca a rainha, mas esqueceu de proteger o rei.","XEQUE-MATE! A rainha pega o peão f7 e o rei não tem como fugir. 🎉 Lição: proteja sempre o seu rei!"]},
{n:"🤪 Mate do Louco",m:["f2f3","e7e5","g2g4","d8h4"],
t:["Este é o xeque-mate mais rápido do mundo: só 2 jogadas!","Um peão branco anda… e abre uma janelinha perto do rei.","O preto avança o peão do centro.","Outro peão branco anda, abrindo ainda mais a janela do rei.","A rainha preta voa na diagonal: XEQUE-MATE! 🎉 Lição: não abra o caminho do seu rei."]},
{n:"🇮🇹 Abertura Italiana",m:["e2e4","e7e5","g1f3","b8c6","f1c4","f8c5"],
t:["Vamos abrir o jogo do jeito italiano!","O peão do rei vai ao centro.","O outro lado faz igual.","O cavalo sai para f3 e ataca o peão preto em e5.","O cavalo preto também sai.","O bispo vai para a diagonal e olha de longe.","O outro bispo faz igual. Sem pressa! 🎉 Lição: tire logo cavalos e bispos."]},
{n:"🐴 O Pulo do Cavalo",m:["g1f3","f3e5","e5f7"],
t:["Neste treino, só vamos mover o Cavalo Faísca para observar seus pulos.","Pulo 1: duas casinhas para frente e uma de lado. É o “L”!","Pulo 2: outro “L”! Ele já está no meio do tabuleiro.","Pulo 3: o cavalo pegou um peão! 🎉 Lição: o cavalo pula em “L”."]},
{n:"🚂 A Corrida da Torre",m:["a2a4","a1a3","a3h3","h3h7"],
t:["Neste treino, só as brancas se movem. A Torre Forte quer correr, mas tem um peão na frente.","Primeiro, o peão sai do caminho.","A torre corre para frente, reto como um trenzinho!","Agora ela corre para o lado, bem longe!","Ela corre para cima e pega um peão! 🎉 Lição: a torre anda reto."]},
{n:"🏰 O Roque",m:["e2e4","e7e5","g1f3","b8c6","f1c4","g8f6","e1g1h1f1"],
t:["O Roque é um pulo mágico: o rei e a torre se juntam!","O peão do rei vai ao centro.","O outro lado faz igual.","O cavalo sai para passear.","O cavalo preto também sai.","O bispo sai para a diagonal.","O outro cavalo sai também. Agora o caminho está livre!","O rei vai de e1 a g1 e a torre vai de h1 a f1. As duas peças se movem na mesma jogada: o roque! 🎉"]}
];
S.push(...[{"n":"🇪🇸 O Bispo Aventureiro","m":["e2e4","e7e5","g1f3","b8c6","f1b5"],"t":["Vamos conhecer a abertura espanhola!","Peão ao centro.","As pretas respondem.","O cavalo ataca e5.","O cavalo defende e5.","O bispo pressiona o cavalo defensor."]},{"n":"🏰 Fortaleza da Sicília","m":["e2e4","c7c5","g1f3","d7d6","d2d4","c5d4","f3d4"],"t":["Defesa Siciliana: uma aventura pelo centro!","Brancas ocupam o centro.","Pretas atacam o centro pelo lado.","Cavalo se desenvolve.","Peão reforça o centro.","Brancas abrem caminho.","Pretas capturam.","Cavalo recupera o peão."]},{"n":"🛡 Muralha Francesa","m":["e2e4","e7e6","d2d4","d7d5","e4e5"],"t":["Defesa Francesa!","Peão ao centro.","Pretas preparam d5.","Brancas ocupam mais espaço.","Pretas desafiam o centro.","Brancas avançam e ganham espaço."]},{"n":"🛡 Escudo Caro-Kann","m":["e2e4","c7c6","d2d4","d7d5"],"t":["Defesa Caro-Kann!","Peão ao centro.","Pretas preparam uma defesa sólida.","Brancas ocupam o centro.","Pretas desafiam o peão de e4."]},{"n":"👑 Oferta da Dama","m":["d2d4","d7d5","c2c4"],"t":["Gambito da Dama: oferecemos um peão, não a dama!","Peão da dama ao centro.","Pretas respondem.","Brancas oferecem um peão para disputar o centro."]},{"n":"🏯 Fortaleza de Londres","m":["d2d4","d7d5","g1f3","g8f6","c1f4"],"t":["Sistema London!","Peão ao centro.","Pretas respondem.","Cavalo se desenvolve.","Pretas desenvolvem o cavalo.","Bispo sai antes de fechar a estrutura de peões."]},{"n":"⚔ Batalha Escocesa","m":["e2e4","e7e5","g1f3","b8c6","d2d4"],"t":["Abertura Escocesa!","Peão ao centro.","Pretas respondem.","Cavalo sai.","Cavalo defende.","Brancas desafiam o centro imediatamente."]},{"n":"🐴 Quatro Guardiões","m":["e2e4","e7e5","g1f3","b8c6","b1c3","g8f6"],"t":["Abertura dos Quatro Cavalos!","Peão ao centro.","Pretas respondem.","Primeiro cavalo.","Segundo cavalo.","Terceiro cavalo.","Quatro cavalos prontos para a aventura!"]},{"n":"👑 Estratégia do Rei","m":["g1f3","d7d5","g2g3","g8f6","f1g2"],"t":["Preparação do Ataque Índio do Rei!","Cavalo sai.","Pretas ocupam o centro.","Peão abre caminho ao bispo.","Cavalo preto sai.","Bispo protege a grande diagonal."]}]);
let si=0,st=0,pos={};
const bd=document.getElementById("board"),say=document.getElementById("say");
function load(){pos={};START.split("/").forEach((r,y)=>{let x=0;for(const c of r){if(+c)x+=+c;else pos["abcdefgh"[x++]+(8-y)]=c}})}
function sq(a){return"abcdefgh".indexOf(a[0])+(8-a[1])*8}
const SB=Board(document.getElementById("board"));
function sqi(a){return(8-a[1])*8+"abcdefgh".indexOf(a[0])}
function arr(){const a=Array(64).fill("");for(const k in pos)a[sqi(k)]=pos[k];return a}
function go(n){load();let hl=null;
for(let i=0;i<n;i++){const m=S[si].m[i];hl=[];for(let j=0;j<m.length;j+=4){const f=m.slice(j,j+2),t=m.slice(j+2,j+4);pos[t]=pos[f];delete pos[f];hl.push(sqi(f),sqi(t));}}
const fw=n===st+1;st=n;remember("story",{si,st});
if(fw&&hl){for(let j=0;j<hl.length;j+=2)SB.move(hl[j],hl[j+1]);SB.sync(arr());}else SB.set(arr());
SB.mark({last:hl});say.textContent=S[si].t[n];document.getElementById("story-progress").textContent="Jogada "+n+" de "+S[si].m.length;document.getElementById("next").textContent=n>=S[si].m.length?"↺ Ver de novo":"Próxima jogada ➡";}
let storyTimer=null;
const auto=document.getElementById("story-auto");
const storySection=document.getElementById("historias");
function pauseStory(){if(storyTimer!==null)clearInterval(storyTimer);storyTimer=null;auto.textContent="▶ Assistir";}
function tabs(){const t=document.getElementById("tabs");t.innerHTML="";S.forEach((s,i)=>{const b=document.createElement("button");b.textContent=s.n;b.className=i===si?"on":"";b.setAttribute("aria-pressed",String(i===si));b.onclick=()=>{pauseStory();si=i;tabs();go(0)};t.appendChild(b)})}
document.getElementById("next").onclick=()=>{pauseStory();go(st>=S[si].m.length?0:st+1)};
document.getElementById("prev").onclick=()=>{pauseStory();go(Math.max(st-1,0))};
si=bounded(resumeData.story?.si,S.length-1);tabs();go(S[si].n==="🏰 O Roque"&&resumeData.story?.st===8?7:bounded(resumeData.story?.st,S[si].m.length));
auto.onclick=()=>{
  if(storyTimer!==null){pauseStory();return;}
  if(st>=S[si].m.length)go(0);
  auto.textContent="⏸ Pausar";
  storyTimer=setInterval(()=>{
    if(storySection.hidden||document.hidden||st>=S[si].m.length){pauseStory();return;}
    go(st+1);
    if(st>=S[si].m.length)pauseStory();
  },2200);
};
window.addEventListener("hashchange",()=>{
  let hash;try{hash=decodeURIComponent(location.hash.slice(1));}catch{}
  if(!storySection.contains(document.getElementById(hash||"")))pauseStory();
});
document.addEventListener("visibilitychange",()=>{if(document.hidden)pauseStory();});
window.addEventListener("pagehide",pauseStory);


function visualQuestion(q,anchor){const id=anchor.id+"-visual";document.getElementById(id)?.remove();if(!q.visual)return q.q;const board=document.createElement("div");board.id=id;board.setAttribute("role","img");const ordinais=["primeira","segunda","terceira","quarta","quinta","sexta","sétima","oitava"];const descrição=q.q.includes("coluna")?"A casa destacada está na "+ordinais["abcdefgh".indexOf(q.visual[0])]+" coluna contando da esquerda para a direita.":q.q.includes("linha")?"A casa destacada está na "+ordinais[Number(q.visual[1])-1]+" linha contando de baixo para cima.":"A casa destacada é "+q.visual+". No tabuleiro, a1 é escura e as cores se alternam.";board.setAttribute("aria-label",descrição);board.style.cssText="display:grid;grid-template-columns:20px repeat(8,1fr);width:min(100%,320px);margin:12px auto;gap:0";for(let r=8;r>=1;r--){const label=document.createElement("span");label.textContent=r;label.style.cssText="align-self:center;text-align:center";board.append(label);for(let x=0;x<8;x++){const cell=document.createElement("div");const hit="abcdefgh"[x]+r===q.visual;cell.style.cssText="aspect-ratio:1;background:"+((x+r)%2?"#769656":"#eeeed2")+";display:grid;place-items:center;"+(hit?"box-shadow:inset 0 0 0 4px #e89b00;":"");if(hit){cell.textContent="●";cell.style.color="#a34c00"}board.append(cell)}}board.append(document.createElement("span"));for(const c of "abcdefgh"){const label=document.createElement("span");label.textContent=c;label.style.textAlign="center";board.append(label)}anchor.after(board);return q.q.includes("coluna")?"Qual é a coluna da casa destacada?":q.q.includes("linha")?"Qual é a linha da casa destacada?":"Qual é a cor da casa destacada?"}
const questionBank=[];
function addQuestion(topic,q,correct,wrong,explain){const o=[String(correct),...wrong.map(String)].filter((v,i,a)=>a.indexOf(v)===i);if(o.length<3)return;const shift=questionBank.length%o.length;const opts=o.slice(shift).concat(o.slice(0,shift));questionBank.push({id:"b"+questionBank.length,topic,q,o:opts,a:opts.indexOf(String(correct)),explain})}
const files="abcdefgh",names=["rei","dama","torre","bispo","cavalo","peão"];
for(let y=1;y<=8;y++)for(let x=0;x<8;x++){const sq=files[x]+y;
addQuestion(1,"Qual é a coluna da casa "+sq+"?",files[x],[files[(x+1)%8],files[(x+3)%8]],"A letra identifica a coluna.");
questionBank[questionBank.length-1].visual=sq;
addQuestion(1,"Qual é a linha da casa "+sq+"?",y,[y%8+1,(y+2)%8+1],"O número identifica a linha.");
questionBank[questionBank.length-1].visual=sq;
addQuestion(1,"Qual é a cor da casa "+sq+"?",(x+y)%2?"Escura":"Clara",[(x+y)%2?"Clara":"Escura","Azul"],"As cores se alternam; a1 é escura.");
questionBank[questionBank.length-1].visual=sq;
if(y>=2&&y<=7)for(const sign of [-1,1]){const yy=y+sign;if(yy<1||yy>8)continue;for(const dx of [-1,1]){if(x+dx<0||x+dx>7)continue;addQuestion(3,"Qual destas casas fica na diagonal à "+(dx<0?"esquerda":"direita")+" da tela, onde um peão "+(sign===1?"branco":"preto")+" em "+sq+" pode capturar uma peça adversária?",files[x+dx]+yy,[sq,files[x]+yy],"O peão captura uma casa na diagonal para frente.")}}
}
const facts=[
[0,"Qual jogo antigo é associado às origens do xadrez?","Chaturanga",["Dominó","Boliche"],"O Chaturanga é um antepassado do xadrez."],
[0,"Em qual região surgiu o Chaturanga?","Índia",["Canadá","Austrália"],"As origens são associadas à Índia."],
[0,"Qual máquina venceu Kasparov em um confronto em 1997?","Deep Blue",["Telescópio","Impressora"],"Deep Blue era um computador de xadrez."],
[4,"O rei está em xeque. O que é obrigatório?","Eliminar o xeque",["Ignorar o ataque","Capturar qualquer peão"],"O rei não pode permanecer em xeque."],
[4,"Sem jogadas legais e sem xeque, qual é o resultado?","Empate por afogamento",["Vitória","Promoção"],"Afogamento é empate."],
[5,"No roque curto das brancas, para onde vai o rei?","g1",["a1","e8"],"O rei vai de e1 para g1."],
[5,"O peão pode ser promovido a cavalo?","Sim",["Não","Só se for preto"],"Dama, torre, bispo e cavalo são opções."],
[6,"Qual é um objetivo da abertura?","Desenvolver peças",["Perder o rei","Mover só a dama"],"Desenvolva peças e proteja o rei."],
[6,"Quais casas formam o centro principal?","d4, e4, d5, e5",["a1, a8, h1, h8","a2, a3, a4, a5"],"O centro ajuda a controlar o tabuleiro."],
[7,"O que é um garfo?","Ataque simultâneo a dois ou mais alvos",["Um empate","Um tipo de roque"],"Garfo cria ameaças simultâneas."],
[7,"O que é uma cravada absoluta?","Uma peça protege o rei e não pode sair da linha do ataque",["Peão promovido","Troca de cor"],"Não se pode expor o próprio rei."],
[8,"Como agir após perder uma partida?","Cumprimentar e aprender",["Insultar","Esconder peças"],"Respeito faz parte do jogo."],
[8,"Quem joga primeiro?","Brancas",["Pretas","Quem capturar primeiro"],"As brancas iniciam a partida."]];
for(const q of facts)addQuestion(...q);
for(let y=2;y<=7;y++)for(let x=0;x<8;x++){const sq=files[x]+y;for(const white of [true,false]){const end=white?8:1;addQuestion(5,"Quantas casas de avanço simples faltam para um peão "+(white?"branco":"preto")+" em "+sq+" chegar à promoção?",Math.abs(end-y),[Math.abs(end-y)+1,Math.abs(end-y)+2],"Conte as casas até a última linha, sem considerar avanço duplo.")}}
const quizStarter=[
{q:"Qual peça pula em forma de “L”?",o:["Torre","Cavalo","Bispo"],a:1},
{q:"Quando o rei está em xeque e nenhuma jogada pode defendê-lo, qual é o resultado?",o:["Empate","Xeque-mate","Recomeça o jogo"],a:1},
{q:"Em qual região surgiu o Chaturanga, jogo antigo ligado às origens do xadrez?",o:["Índia","Brasil","Lua"],a:0},
{q:"Qual peça anda para frente, para trás e para os lados, mas não na diagonal?",o:["Torre","Peão","Bispo"],a:0},
{q:"Quando o peão chega à última fileira, qual destas três opções é válida para a promoção?",o:["Peão","Dama","Rei"],a:1}
];
const oldStarterPrompts=[
"Qual peça pula em forma de “L”?",
"O que acontece quando o rei não tem como escapar?",
"De onde vem o xadrez?",
"Qual peça anda de lado, como escorregador?",
"Quando o peão chega ao outro lado, ele vira…"
];
const quizQuestionById=new Map(questionBank.map(q=>[q.id,q]));
function bankDone(q){if(q?.id){const used=new Set(resumeData.bankUsed||[]);used.add(q.id);remember("bankUsed",[...used])}}
function sorteia(){
  if(!resumeData.quizStarted){remember("quizStarted",true);return quizStarter;}
  const used=new Set(resumeData.bankUsed||[]);
  const answered=new Set([...used].map(id=>quizQuestionById.get(id)?.q).filter(Boolean));
  const chosen=[];
  function pick(pool){
    while(chosen.length<5&&pool.length){
      const q=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
      if(!chosen.some(item=>item.q===q.q))chosen.push(q);
    }
  }
  pick(questionBank.filter(q=>!answered.has(q.q)));
  if(chosen.length<5){remember("bankUsed",[]);pick(questionBank.slice());}
  return chosen;
}
const savedQuiz=resumeData.quiz;
const usableQuiz=resumeData.quizRules===25&&Array.isArray(savedQuiz?.Q)&&savedQuiz.Q.length===5&&savedQuiz.Q.every(q=>typeof q?.q==="string"&&Array.isArray(q.o)&&Number.isInteger(q.a)&&q.a>=0&&q.a<q.o.length);
let Q=usableQuiz?savedQuiz.Q.map((q,i)=>q.id?(quizQuestionById.get(q.id)||q):quizStarter[i]):sorteia();
let qi=usableQuiz&&Number.isInteger(savedQuiz.qi)&&savedQuiz.qi>=-1&&savedQuiz.qi<Q.length?savedQuiz.qi:0,pts=usableQuiz?bounded(savedQuiz.pts,Q.length):0,quizLocked=false;
const qq=document.getElementById("qq"),qo=document.getElementById("qo"),qn=document.getElementById("qn"),qs=document.getElementById("qscore");
function ask(restoreFocus=false){
  remember("quizRules",25);quizLocked=false;qn.hidden=true;remember("quiz",{Q,qi,pts});
  qs.textContent="⭐ ".repeat(pts)||"Responda e ganhe estrelas!";
  if(qi===-1||qi>=Q.length){
    qi=-1;remember("quiz",{Q,qi,pts});document.getElementById("qq-visual")?.remove();
    qq.textContent="🏆 Você fez "+pts+" de "+Q.length+" estrelas!";
    qo.replaceChildren();qn.hidden=false;qn.textContent="Jogar de novo";
  }else{
    const c=Q[qi];qq.textContent=visualQuestion(c,qq);qo.replaceChildren();
    c.o.forEach((t,i)=>{
      const b=document.createElement("button");b.type="button";b.className="opt";b.textContent=t;
      b.onclick=()=>{
        if(quizLocked)return;
        if(i!==c.a){window.mmxPeaoContext?.record("quiz",c.visual?"quiz-coordinate":"quiz-choice");b.classList.add("no");qs.textContent=mmxIncentivo()+" "+("⭐ ".repeat(pts));return;}
        window.mmxPeaoContext?.record("quiz",null);quizLocked=true;b.classList.add("ok");bankDone(c);pts++;
        const final=qi===Q.length-1;
        remember("quiz",{Q,qi:final?-1:qi+1,pts});qs.textContent="Muito bem! "+("⭐ ".repeat(pts));
        celebrateVictory(final?"Quiz concluído!":"Resposta correta!",final?"trophy":"star");
        setTimeout(()=>{
          const keepFocus=qo.contains(document.activeElement);
          qi=final?-1:qi+1;ask(keepFocus);
        },1000);
      };
      qo.appendChild(b);
    });
  }
  if(restoreFocus&&!qq.closest("section").hidden)qq.focus({preventScroll:true});
}
qn.onclick=()=>{if(qi===-1){Q=sorteia();qi=0;pts=0;ask(true)}};ask();

let answerCurrentBoard=()=>null;
(function(){
const $=id=>document.getElementById(id),fab=$("pf"),box=$("pb"),log=$("pl"),inp=$("pi"),chips=$("pc");
let topic="",challenge=null;
const normalize=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").trim();
const lessons=[
["cavalo",/\b(cavalo|cavalos|faisca)\b/,"O Cavalo Faísca é nosso saltador! Ele anda duas casas numa direção e uma de lado, formando um L. Pode pular outras peças.","O cavalo pode pular peças?",["Sim","Não"],0],
["torre",/\b(torre|torres)\b/,"A Torre Forte corre em linhas retas: para frente, para trás ou para os lados. Ela não pula peças.","A torre anda na diagonal?",["Sim","Não"],1],
["bispo",/\b(bispo|bispos)\b/,"O Bispo Sorriso desliza pelas diagonais! Ele permanece sempre em casas da mesma cor.","O bispo muda a cor da casa?",["Sim","Não"],1],
["rainha",/\b(rainha|dama)\b/,"A Rainha Estrela anda quantas casas livres quiser, em linha reta ou diagonal. Mas não pode pular peças.","A dama pode andar na diagonal?",["Sim","Não"],0],
["rei",/\b(rei)\b/,"O Rei Sábio anda uma casa em qualquer direção, desde que ela seja segura. Protegê-lo é a missão de todos!","O rei pode entrar em xeque?",["Sim","Não"],1],
["peao",/\b(peao|peoes)\b/,"O Peão Valente anda uma casa para frente. No primeiro movimento pode andar duas, se livres. Captura uma casa na diagonal para frente.","O peão captura reto ou na diagonal?",["Reto","Diagonal"],1],
["mate",/\b(mate|xeque mate|checkmate)\b/,"Xeque-mate acontece quando o rei está ameaçado e nenhuma jogada legal pode salvá-lo. A partida termina!","No xeque-mate existe defesa legal?",["Sim","Não"],1],
["xeque",/\b(xeque|check)\b/,"Xeque é um alerta: o rei está ameaçado! Você precisa fugir, bloquear o ataque ou capturar a peça atacante, quando isso for possível.","Pode ignorar um xeque?",["Sim","Não"],1],
["roque",/\b(roque)\b/,"O roque protege o rei: ele anda duas casas em direção à torre, e a torre passa para o outro lado. Ambos devem estar sem movimentos anteriores, o caminho livre e o rei não pode estar, passar ou terminar em xeque.","Pode fazer roque estando em xeque?",["Sim","Não"],1],
["promocao",/\b(promocao|promover|vira|transforma)\b/,"Quando um peão chega à última fileira, ele vira dama, torre, bispo ou cavalo. Escolha a nova peça ao chegar lá.","O peão pode virar rei?",["Sim","Não"],1],
["abertura",/\b(abertura|comeco|comecar|inicio|italiana|siciliana|estrategia)\b/,"Comece disputando o centro, desenvolva cavalos e bispos e proteja seu rei. Não precisa correr para atacar!","Qual região é importante na abertura?",["Centro","Só os cantos"],0],
["captura",/\b(captura|capturar|comer|come|capturas)\b/,"Capturar é ocupar a casa de uma peça adversária, seguindo o movimento da sua peça. O rei nunca é capturado.","Podemos capturar uma peça da nossa equipe?",["Sim","Não"],1],
["tabuleiro",/\b(tabuleiro|casas|colunas|fileiras)\b/,"O tabuleiro tem 8 linhas e 8 colunas, com 64 casas. As letras vão de a até h e os números de 1 até 8.","Quantas casas existem?",["32","64"],1],
["historia",/\b(historia|origem|inventou|chaturanga)\b/,"Um antepassado do xadrez surgiu na Índia antiga, chamado Chaturanga. O jogo viajou por muitos reinos até chegar ao xadrez moderno.","Onde surgiu o Chaturanga?",["Índia","Brasil"],0],
["empate",/\b(empate|afogamento|afogado)\b/,"Se o jogador da vez não tem jogada legal e seu rei não está em xeque, é empate por afogamento. Existem outras formas de empate.","Afogamento é vitória?",["Sim","Não"],1],
["vez",/\b(vez|brancas|pretas|primeiro|quem comeca)\b/,"As brancas fazem a primeira jogada. Depois, cada lado joga uma vez.","Quem começa?",["Brancas","Pretas"],0]];
lessons.push(["matrizes",/\b(matriz|matrizes|matematica)\b/,"Uma matriz organiza elementos em linhas e colunas. Uma matriz com 3 linhas e 4 colunas tem 12 elementos.","Quantos elementos tem uma matriz 2 por 3?",["5","6","8"],1],
["trigo",/\b(trigo|quintilhao|quintilhoes|bilhao|trilhao)\b/,"Na lenda do trigo, cada casa recebe o dobro da anterior. O total das 64 casas é 18.446.744.073.709.551.615 grãos. É uma lenda, não um fato histórico comprovado.","Qual é o dobro de 8?",["10","16","18"],1],
["financas",/\b(dinheiro|financas|troco|economizar|cofrinho|reais)\b/,"Planejar gastos e guardar parte do dinheiro ajuda a alcançar objetivos. Compare preços e converse com um adulto antes de comprar.","Se tenho 10 reais e gasto 3, quanto sobra?",["7 reais","3 reais","13 reais"],0],
["logica",/\b(logica|sequencia|padrao|raciocinio)\b/,"Raciocínio lógico é organizar informações para encontrar uma solução. Observe padrões e experimente estratégias.","Complete: 2, 4, 6, 8...",["9","10","12"],1],
["ciencias",/\b(ciencia|plantas|fotossintese)\b/,"As plantas usam energia da luz para produzir açúcares a partir de água e gás carbônico. Esse processo é chamado fotossíntese.","Qual fonte de energia ajuda nesse processo?",["Luz","Pedras","Areia"],0],
["geografia",/\b(geografia|continente|continentes|planeta|terra)\b/,"A Terra é nosso planeta. Possui oceanos e grandes extensões de terra chamadas continentes.","Qual é nosso planeta?",["Marte","Terra","Júpiter"],1],
["programacao",/\b(programacao|algoritmo|computador)\b/,"Um algoritmo é uma sequência de passos para realizar uma tarefa, como uma receita. Programar é escrever instruções para um computador.","Uma receita é um exemplo de sequência de passos?",["Sim","Não"],0],
["portugues",/\b(portugues|leitura|alfabeto|vogais)\b/,"Ler ajuda a descobrir histórias e ideias. As vogais do alfabeto português são A, E, I, O e U.","Qual destas letras é uma vogal?",["B","E","T"],1],
["seguranca",/\b(internet|privacidade|desconhecido)\b/,"Na internet, proteja seus dados pessoais e peça ajuda a um adulto de confiança se algo parecer estranho. Não compartilhe senhas.","Devemos compartilhar senhas com desconhecidos?",["Sim","Não"],1],
["perseveranca",/\b(desistir|superar|perseveranca|aprender)\b/,"Aprender exige prática. Experimente outra estratégia, faça pausas quando precisar e valorize seu progresso.","Quando uma atividade é difícil, o que ajuda?",["Praticar com calma","Insultar alguém"],0]);
const recordedVoice=$("audio-peao"), backgroundMusic=$("audio-tema");
let restoreMusic=false,voiceRun=0;
const greeting="Oi! Sou o Peão Valente. O que você quer descobrir? Escreva uma pergunta ou escolha uma aqui embaixo.";
const listen=$("tutor-listen"),notice=$("tutor-status");
let lastReply="",lastGuide=null,playingVoice=false,watchdog,pendingVoice=null,exactURL=null,exactPlaying=false;
const pilot=window.mmxVoicePilot;
const canPilot=()=>!!pilot?.enabled()&&pilot.eligible(lastReply);
function voiceState(){
  listen.hidden=!lastGuide&&!canPilot();
  listen.textContent=pendingVoice?"⏹ Cancelar voz":playingVoice?"⏹ Parar voz do Peão":canPilot()?"🔊 Ouvir resposta completa":"🔊 Ouvir resumo: "+(lastGuide?.topic||"");
  notice.textContent=pendingVoice?"Preparando a resposta com a voz original…":exactPlaying?"Resposta completa com a voz original.":lastReply?(canPilot()?"Voz ao vivo do Peão ativada pelo responsável.":lastGuide?"Resumo gravado na voz original. A resposta completa está na conversa.":"Esta resposta ainda está disponível apenas em texto."):"";
}
function fallbackVoice(){if(lastGuide){playRecorded(lastGuide.src,false);notice.textContent="Voz ao vivo indisponível. O Peão vai falar o resumo gravado.";}else{voiceState();notice.textContent="Voz ao vivo indisponível. A resposta está na conversa.";}}
function readAnswer(text,manual=false){
  stop();lastReply=text;lastGuide=window.mmxVoiceGuide?.forReply(text)||null;voiceState();
  if(!manual)return;
  if(canPilot()){
    const run=voiceRun, controller=new AbortController();pendingVoice=controller;voiceState();
    const timeout=setTimeout(()=>controller.abort(),25000);
    pilot.speak(text,controller.signal).then(blob=>{if(run!==voiceRun)return;pendingVoice=null;playRecorded(URL.createObjectURL(blob),false,true);}).catch(err=>{if(run!==voiceRun)return;pendingVoice=null;if(err.message==='codigo'){pilot.disable();syncPilot('Código incorreto. Confira com o responsável.');}fallbackVoice();if(err.message==='limite')notice.textContent="Limite do piloto atingido. Use os resumos gravados ou leia a resposta.";}).finally(()=>clearTimeout(timeout));return;
  }
  if(lastGuide)playRecorded(lastGuide.src,false);
}
function stop(){
  voiceRun++;clearTimeout(watchdog);playingVoice=false;exactPlaying=false;
  if(pendingVoice){pendingVoice.abort();pendingVoice=null;}
  if(recordedVoice&&!recordedVoice.paused){recordedVoice.pause();recordedVoice.currentTime=0;}
  if(exactURL){URL.revokeObjectURL(exactURL);exactURL=null;}
  box.classList.remove("speaking");
  $("tutor-apresentacao").textContent="🔊 Voz do Peão · apresentação";
  if(restoreMusic&&backgroundMusic){restoreMusic=false;backgroundMusic.play().catch(()=>{});}
  voiceState();
}
function playRecorded(src,intro=false,exact=false){
  if(!recordedVoice||!src){if(exact&&src)URL.revokeObjectURL(src);return;}
  document.dispatchEvent(new Event("mmx-stop-experience"));
  document.dispatchEvent(new Event("mmx-stop-character"));
  stop();const run=voiceRun;
  if(exact){exactURL=src;exactPlaying=true;}
  restoreMusic=!!backgroundMusic&&!backgroundMusic.paused;if(restoreMusic)backgroundMusic.pause();
  playingVoice=true;box.classList.add("speaking");
  if(intro){$("tutor-apresentacao").textContent="⏹ Parar apresentação";listen.hidden=!lastGuide&&!canPilot();}
  else voiceState();
  recordedVoice.src=src;recordedVoice.currentTime=0;
  const failed=()=>{if(run===voiceRun){stop();notice.textContent=exact?"Toque em ouvir resposta para tentar novamente. O texto está disponível.":"A gravação não abriu. Você ainda pode ler a resposta."}};
  watchdog=setTimeout(failed,65000);
  recordedVoice.play().catch(failed);
}
function syncPilot(message){const b=$("tutor-pilot-toggle"),s=$("tutor-pilot-status"),input=$("tutor-pilot-code");if(!b||!s||!input)return;b.textContent=pilot?.enabled()?"Desativar voz ao vivo":"Ativar piloto";input.hidden=!!pilot?.enabled();s.textContent=message||(pilot?.enabled()?"Piloto ativado nesta sessão. Apenas respostas didáticas são enviadas.":"Piloto protegido por código; as gravações continuam disponíveis.");voiceState();}
if($("tutor-pilot-toggle"))$("tutor-pilot-toggle").onclick=()=>{const input=$("tutor-pilot-code");stop();if(pilot?.enabled()){pilot.disable();syncPilot();return;}if(!pilot?.enable(input.value)){syncPilot("Digite o código de responsável do piloto.");return;}input.value="";syncPilot();};
listen.onclick=()=>playingVoice||pendingVoice?stop():lastReply&&readAnswer(lastReply,true);
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
function playIntro(){if(box.hidden)return;playRecorded(window.mmxVoiceGuide?.intro,true);}
if(recordedVoice){recordedVoice.addEventListener("ended",stop);recordedVoice.addEventListener("error",()=>{if(playingVoice){stop();notice.textContent="Não consegui abrir o áudio original."}});}
document.addEventListener("mmx-stop-tutor",stop);
document.addEventListener("mmx-peao-intro",playIntro);
function add(t,w){const d=document.createElement("div");d.className="m "+w;d.textContent=t;log.appendChild(d);while(log.children.length>24)log.firstChild.remove();log.scrollTop=log.scrollHeight;return d;}
function buttons(items){chips.replaceChildren();chips.hidden=!items.length;items.forEach(([label,fn])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=fn;chips.appendChild(b);});}
function menu(){buttons([]);}
function reply(t){
  add(t,"b");
  if(t!==greeting)readAnswer(t,true);
  const avatar=box.querySelector(".tutor-head img");
  if(!box.classList.contains("speaking")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    avatar?.animate?.([{transform:"translateY(0)"},{transform:"translateY(-4px) rotate(-5deg)"},{transform:"translateY(0)"}],{duration:380,easing:"ease-out"});
}
function quiz(l){challenge=l;reply(l[3]);buttons(l[4].map((a,i)=>[a,()=>answer(i)]))}
function answer(i){if(!challenge)return;const l=challenge;add(l[4][i],"u");if(i===l[5]){challenge=null;add("Muito bem, campeão! ⭐ Você ganhou uma estrela nesta conversa!","b");if(typeof celebrateVictory==="function")celebrateVictory("Desafio do Peão Valente!","star");const next=lessons.indexOf(l)+1;if(next<lessons.length){topic=lessons[next][0];challenge=lessons[next];reply("Muito bem, campeão! Você ganhou uma estrela! Próximo desafio: "+challenge[3]);buttons(challenge[4].map((a,i)=>[a,()=>answer(i)]))}else{reply("Muito bem, campeão! Você ganhou uma estrela!");menu()}}else{reply(mmxIncentivo()+" "+l[2]+" Vamos tentar novamente: "+l[3]);buttons(l[4].map((a,j)=>[a,()=>answer(j)]))}}
const book=window.bibliotecaXadrez;
function suggestions(){
 buttons(["Como jogar xadrez?","Como o cavalo anda?","O que é mate?"].map(label=>[label,()=>ask(label)]));
}
function mini({code,from,to,target}){
 const boardEl=document.createElement('div');boardEl.className='bd tutor-board';
 const label=({P:'peão',B:'bispo',N:'cavalo',K:'rei',R:'torre',Q:'dama'})[code];
 const action=add('Vamos experimentar? Toque no '+label+' em '+from+' e depois em '+to+'.','b');
 const idx=s=>(8-Number(s[1]))*8+'abcdefgh'.indexOf(s[0]);
 const a=idx(from),b=idx(to),position=Array(64).fill('');
 position[a]=code;if(target)position[b]=target;
 let selected=false,done=false;
 const demo=Board(boardEl,i=>{
  if(done)return;
  if(i===a){selected=true;demo.mark({sel:a,mv:[{t:b,cap:!!target}]});action.textContent='Agora toque em '+to+'.';readAnswer(action.textContent);return;}
  if(!selected){action.textContent='Primeiro, toque no '+label+' em '+from+'.';readAnswer(action.textContent);return;}
  if(i!==b){action.textContent='Vamos repetir o exemplo. Procure a casa marcada em '+to+'.';readAnswer(action.textContent);return;}
  done=true;demo.move(a,b);demo.mark({last:[a,b]});
  action.textContent='Conseguiu! '+from+' → '+to+'. '+(target?'Você fez uma captura!':'Você repetiu o movimento!');
  readAnswer(action.textContent);boardEl.children[a].setAttribute('aria-label',from+', vazia');
  boardEl.children[b].setAttribute('aria-label',to+', '+label);
 });
 demo.set(position);demo.mark({hint:[a]});
 boardEl.children[a].setAttribute('aria-label',from+', '+label+' branco');
 boardEl.children[b].setAttribute('aria-label',to+', destino do exemplo');
 log.appendChild(boardEl);readAnswer(action.textContent);
}
function teach(entry){
 topic=entry.piece==='dama'?'rainha':entry.piece||'';
 reply(entry.answer);
 const actions=[[entry.more||'Ver exemplo',()=>{const more=book.explain();if(more)teach(more)}]];
 if(entry.diagram)actions.push(['Praticar',()=>{mini(entry.diagram);log.scrollTop=log.scrollHeight}]);
 actions.push([entry.next,()=>ask(entry.next)]);
 buttons(actions);log.scrollTop=log.scrollHeight;
}
function ask(raw){const q=normalize(raw);if(!q){inp.value="";return;}
const sensitive=/\b(sexo|sexual|sexuais|sexualidade|pornografia|porno|nudes|pelad[oa]|genitais)\b/.test(q);
const unsafeTouch=/\b(tocou no meu corpo|mexeu no meu corpo|pediu (uma )?foto (pelad[oa]|sem roupa)|me obrigou a tirar a roupa)\b/.test(q);
if(unsafeTouch){book?.clear();inp.value="";topic="";challenge=null;menu();reply("Se alguém fez algo com seu corpo ou pediu uma foto que te deixou desconfortável, conte agora a um adulto de confiança. Você não precisa guardar esse segredo.");return;}
if(/\b(suicidio|me matar|me cortar|abuso|violencia|machucar)\b/.test(q)||/\b(ameaca|perigo)\b/.test(q)&&!/\b(peca|pecas|tabuleiro|xadrez|jogada|rei|cavalo|bispo|torre|dama|peao|partida)\b/.test(q)){inp.value="";reply("Se você ou alguém estiver em perigo, procure agora um adulto de confiança. Se houver perigo imediato, peça ajuda ao serviço de emergência da sua região. Você merece cuidado e segurança.");topic="";challenge=null;menu();return}
if(sensitive){book?.clear();inp.value="";topic="";challenge=null;menu();reply("É normal ter perguntas sobre o corpo e sobre sexo. Eu sou seu guia de xadrez. Um adulto de confiança pode conversar com você e explicar de um jeito que você entenda.");return;}
inp.value="";if(/@|https?:|www\.|(?:\d[\s().+-]*){7,}/i.test(raw)||/\b(whatsapp|zap|instagram|escola onde estudo|minha escola|me chamo|minha rua|cep|telefone|endereco|senha|cpf|meu nome|moro|email)\b/.test(q)||/\d{5,}/.test(q)){reply("Não precisamos de informações pessoais para brincar. Vamos aprender sem compartilhar dados pessoais!");menu();return}if(/\b(medo|machucar|triste|perigo|ameaca|abuso)\b/.test(q)){reply("Se algo está deixando você triste ou com medo, conte a um adulto de confiança. Você pode pedir ajuda.");menu();return}if(challenge){const k=challenge[4].findIndex(a=>normalize(a)===q);if(k>=0){answer(k);return}}add(raw,"u");challenge=null;menu();
if(/^((quero|manda|me de) (um )?)?(desafio|quiz)$/.test(q)){quiz(lessons.find(x=>x[0]===topic)||lessons[0]);return;}
if(lastReply&&/^(?:(?:eu )?quero |pode )?(ouvir|escutar|ler|leia|repita|repetir)( (a |essa |esta |sua )?(resposta|explicacao|dica|de novo))?$/.test(q)){readAnswer(lastReply,true);return}
// Perguntas sobre uma posição real têm prioridade sobre o glossário.
const schoolAnswer=window.mmxSchoolHelp?.(q);if(schoolAnswer){book?.clear();reply(schoolAnswer);return;}
const positionAnswer=answerCurrentBoard(q,true);if(positionAnswer){book?.clear();reply(positionAnswer);return;}
const entry=book?.query(q);
if(entry){teach(entry);return;}
book?.clear();
const sectionHelp=window.mmxPeaoContext?.answer(q,answerCurrentBoard);if(sectionHelp){reply(sectionHelp);return;}
const contextual=answerCurrentBoard(q);if(contextual){reply(contextual);return;}let l=lessons.find(x=>x[0]==="promocao"&&x[1].test(q))||lessons.find(x=>x[0]==="roque"&&x[1].test(q))||lessons.find(x=>x[0]==="mate"&&x[1].test(q))||lessons.find(x=>x[1].test(q));if(l&&["historia","abertura","vez","rei","rainha"].includes(l[0])&&!/\b(xadrez|tabuleiro|xadrezistas|chaturanga|xadrezista|jogo|partida|peca|anda|andar|captura|mover|casas|xeque|brancas|pretas|dama)\b/.test(q)&&!/^(?:o |a )?(historia|abertura|rei|rainha|vez|quem comeca|como comecar|italiana|siciliana)$/.test(q))l=null;
if(!l&&/^(?:nao entendi|me explica de novo|explica de novo|explique de novo|pode repetir|conte mais|mais|de novo)$/.test(q))l=lessons.find(x=>x[0]===topic);
if(l){topic=l[0];reply(l[2]);}
else if(/^(oi|ola|bom dia|boa tarde|boa noite|obrigad[oa])(?: peao valente)?$/.test(q))reply("Oi! Posso explicar uma regra do xadrez ou ajudar com uma dica para a partida.");
else {topic="";reply("Ainda não entendi. Você quer saber uma regra ou tirar uma dúvida da partida? Se quiser, me diga de qual casa a peça sai e para onde quer ir.");suggestions();}
}
function close(){stop();box.hidden=true;fab.setAttribute("aria-expanded","false");fab.focus({preventScroll:true});}
function sizeTutor(){const v=window.visualViewport;if(v){box.style.setProperty("--tutor-visible-height",v.height+"px");box.style.setProperty("--tutor-visible-top",Math.max(0,v.offsetTop)+"px");}}
window.visualViewport?.addEventListener("resize",sizeTutor);
window.visualViewport?.addEventListener("scroll",sizeTutor);
fab.onclick=()=>{if(!box.hidden){close();return;}sizeTutor();const ctx=window.mmxPeaoContext?.active();$("tutor-context").textContent=ctx?"Ajudando em: "+ctx.name:"Guia do jogo";box.hidden=false;fab.setAttribute("aria-expanded","true");if(!log.children.length){reply(greeting);suggestions();}$("tutor-close").focus({preventScroll:true});};
$("tutor-close").onclick=close;
$("tutor-ajudar").onclick=()=>ask("Me ajuda?");
$("tutor-apresentacao").onclick=()=>recordedVoice&&!recordedVoice.paused?stop():playIntro();
$("tutor-form").onsubmit=e=>{e.preventDefault();ask(inp.value);};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!box.hidden){e.preventDefault();close();}});
window.addEventListener("hashchange",()=>{if(!box.hidden)close();book?.clear();challenge=null;suggestions();});

})();

(function(){
const NM=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],KM=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],DM=[[-1,-1],[-1,1],[1,-1],[1,1]],RM=[[-1,0],[1,0],[0,-1],[0,1]];
const isW=p=>p<"a";
function att(b,sq,byW){const r=sq>>3,f=sq&7,pr=byW?r+1:r-1;
if(pr>=0&&pr<8)for(const df of[-1,1]){const nf=f+df;if(nf>=0&&nf<8&&b[pr*8+nf]===(byW?"P":"p"))return true}
for(const[dr,df]of NM){const nr=r+dr,nf=f+df;if(nr>=0&&nr<8&&nf>=0&&nf<8&&b[nr*8+nf]===(byW?"N":"n"))return true}
for(const[dr,df]of KM){const nr=r+dr,nf=f+df;if(nr>=0&&nr<8&&nf>=0&&nf<8&&b[nr*8+nf]===(byW?"K":"k"))return true}
for(const[dr,df]of DM){let nr=r+dr,nf=f+df;while(nr>=0&&nr<8&&nf>=0&&nf<8){const p=b[nr*8+nf];if(p){if(p===(byW?"B":"b")||p===(byW?"Q":"q"))return true;break}nr+=dr;nf+=df}}
for(const[dr,df]of RM){let nr=r+dr,nf=f+df;while(nr>=0&&nr<8&&nf>=0&&nf<8){const p=b[nr*8+nf];if(p){if(p===(byW?"R":"r")||p===(byW?"Q":"q"))return true;break}nr+=dr;nf+=df}}
return false}
function pseudo(s){const b=s.b,w=s.t==="w",m=[],add=(f,t,x)=>{
 if(b[t]?.toLowerCase()==="k")return;
 if(b[f].toLowerCase()==="p"&&(t<8||t>=56)){
   for(const promotion of "QRBN")m.push({f,t,x,promotion});
 }else m.push({f,t,x});
};
for(let i=0;i<64;i++){const p=b[i];if(!p||isW(p)!==w)continue;const r=i>>3,f=i&7,q=p.toLowerCase();
if(q==="p"){const d=w?-1:1,r1=r+d;if(r1>=0&&r1<8){if(!b[r1*8+f]){add(i,r1*8+f);if(r===(w?6:1)&&!b[(r+2*d)*8+f])add(i,(r+2*d)*8+f,"d")}
for(const df of[-1,1]){const nf=f+df;if(nf<0||nf>7)continue;const t=r1*8+nf,x=b[t];if(x&&isW(x)!==w)add(i,t);else if(!x&&t===s.e&&b[t+(w?8:-8)]===(w?"p":"P"))add(i,t,"e")}}}
else if(q==="n"||q==="k"){for(const[dr,df]of q==="n"?NM:KM){const nr=r+dr,nf=f+df;if(nr<0||nr>7||nf<0||nf>7)continue;const t=nr*8+nf,x=b[t];if(!x||isW(x)!==w)add(i,t)}
if(q==="k"&&i===(w?60:4)){const o=!w,z=w?56:0,c=s.c;
if(c.includes(w?"K":"k")&&!b[z+5]&&!b[z+6]&&b[z+7]===(w?"R":"r")&&!att(b,z+4,o)&&!att(b,z+5,o)&&!att(b,z+6,o))add(i,z+6,"c");
if(c.includes(w?"Q":"q")&&!b[z+1]&&!b[z+2]&&!b[z+3]&&b[z]===(w?"R":"r")&&!att(b,z+4,o)&&!att(b,z+3,o)&&!att(b,z+2,o))add(i,z+2,"c")}}
else{for(const[dr,df]of q==="b"?DM:q==="r"?RM:DM.concat(RM)){let nr=r+dr,nf=f+df;while(nr>=0&&nr<8&&nf>=0&&nf<8){const t=nr*8+nf,x=b[t];if(!x)add(i,t);else{if(isW(x)!==w)add(i,t);break}nr+=dr;nf+=df}}}}
return m}
function make(s,m){const b=s.b.slice(),p=b[m.f],w=isW(p),q=p.toLowerCase();let c=s.c,e=-1,h=s.h+1;
if(b[m.t]||q==="p")h=0;
if(m.x==="e")b[m.t+(w?8:-8)]="";
b[m.t]=p;b[m.f]="";
if(q==="p"&&((m.t>>3)===0||(m.t>>3)===7))b[m.t]=w?m.promotion:m.promotion.toLowerCase();
if(m.x==="d")e=(m.f+m.t)>>1;
if(m.x==="c"){const z=w?56:0;if(m.t===z+6){b[z+5]=b[z+7];b[z+7]=""}else{b[z+3]=b[z];b[z]=""}}
if(q==="k")c=c.replace(w?/[KQ]/g:/[kq]/g,"");
for(const[sq,ch]of[[56,"Q"],[63,"K"],[0,"q"],[7,"k"]])if(m.f===sq||m.t===sq)c=c.replace(ch,"");
return{b,t:s.t==="w"?"b":"w",c,e,h,previous:h?s:null}}
function inCheck(s){return att(s.b,s.b.indexOf(s.t==="w"?"K":"k"),s.t!=="w")}
function legal(s){const w=s.t==="w",k=w?"K":"k";return pseudo(s).filter(m=>{const n=make(s,m);return!att(n.b,n.b.indexOf(k),!w)})}
function keyOf(s){
 const ep=s.e!==-1&&legal(s).some(m=>m.x==="e")?s.e:-1;
 return s.b.map(p=>p||".").join("")+s.t+s.c+ep;
}
function repeats(s){
 const key=keyOf(s);let count=1;
 for(let prev=s.previous;prev;prev=prev.previous)if(keyOf(prev)===key)count++;
 return count;
}
function status(s){const ms=legal(s);if(!ms.length)return inCheck(s)?"mate":"stale";if(s.h>=150||repeats(s)>=5)return"draw";
const o=s.b.filter(p=>p&&p.toLowerCase()!=="k");if(o.every(p=>p.toLowerCase()==="b")&&new Set(s.b.flatMap((p,i)=>p&&p.toLowerCase()==="b"?[(i+(i>>3))%2]:[])).size<=1)return"draw";if(!o.length||(o.length===1&&/[nb]/i.test(o[0])))return"draw";return null}
const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
function evalS(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const q=p.toLowerCase(),w=isW(p),r=i>>3,f=i&7;let x=VAL[q];const cen=3.5-Math.max(Math.abs(r-3.5),Math.abs(f-3.5));
if(q==="n"||q==="b")x+=cen*6;if(q==="p")x+=cen*3+(w?6-r:r-1)*5;if(q==="k"){x+=(w?r-7:0-r)*0}
v+=w?x:-x}return v}
function order(s,ms){return ms.map(m=>({m,v:(s.b[m.t]?VAL[s.b[m.t].toLowerCase()]*10-VAL[s.b[m.f].toLowerCase()]:0)})).sort((a,b)=>b.v-a.v).map(o=>o.m)}
function search(s,d,a,b){const ms=legal(s);if(!ms.length)return inCheck(s)?-99000-d:0;if(d===0)return(s.t==="w"?1:-1)*evalS(s);
let best=-Infinity;for(const m of order(s,ms)){const v=-search(make(s,m),d-1,-b,-a);if(v>best)best=v;if(best>a)a=best;if(a>=b)break}return best}
function choose(s,lv){const ms=legal(s);if(!ms.length)return null;if(lv===0)return ms[Math.floor(Math.random()*ms.length)];
const dep=[0,1,2,4][lv],noise=[0,25,8,2][lv];let bv=-Infinity,bm=ms[0],al=-Infinity;
for(const m of order(s,ms)){const v=-search(make(s,m),dep-1,-Infinity,dep>=3?-al:Infinity)+Math.random()*noise;if(v>bv){bv=v;bm=m}if(dep>=3&&v>al)al=v}return bm}
function initial(){return{b:"rnbqkbnrpppppppp".split("").concat(Array(32).fill(""),"PPPPPPPPRNBQKBNR".split("")),t:"w",c:"KQkq",e:-1,h:0}}


const $=id=>document.getElementById(id);
const OPP=[
{k:"peao",n:"Peão Valente",l:"Bem fácil",hi:"Oi! Eu sou o Peão Valente. Vamos jogar? Eu jogo bem devagarinho!",win:"Eu ganhei! Mas você jogou muito bem. Vamos de novo?",lose:"Você ganhou! Que jogada incrível! 🎉"},
{k:"bispo",n:"Bispo Sorriso",l:"Fácil",hi:"Oi! Eu sou o Bispo Sorriso. Vamos jogar juntos?",win:"Ganhei desta vez! Foi um jogo bem legal. Tente de novo!",lose:"Você ganhou! Parabéns, campeão! 🎉"},
{k:"cavalo",n:"Cavalo Faísca",l:"Médio",hi:"Opa! Sou o Cavalo Faísca. Prepare-se para pular!",win:"Eu ganhei, mas foi difícil! Quer a revanche?",lose:"Você me venceu! Que pulo bonito! 🎉"},
{k:"rainha",n:"Rainha Estrela",l:"Difícil",hi:"Olá! Sou a Rainha Estrela. Vamos fazer uma bela partida!",win:"Eu ganhei, mas você é muito corajoso! Vamos de novo?",lose:"Você ganhou da Rainha Estrela! Incrível! 🎉"}];
let local=false;let st,hist,oi=0,sel=null,mv=[],last=null,lastTrace=null,playerTrace=null,hint=null,over=false,think=false,run=false,lastT=0,clk={w:0,b:0},tm=0,gid=0;
const B=Board($("pg"),click);
function fmt(x){x=Math.max(0,Math.ceil(x));return String(Math.floor(x/60)).padStart(2,"0")+":"+String(x%60).padStart(2,"0")}
function clocks(){$("clkW").style.visibility=$("clkB").style.visibility=tm?"visible":"hidden";$("clkW").textContent=(local?"⚪ Brancas  ":"⚪ Você  ")+fmt(clk.w);$("clkB").textContent="⚫ "+(local?"Pretas":OPP[oi].n)+"  "+fmt(clk.b)}
function say(t){$("psay").textContent=t}
const promotion=$("promotion"),claim=$("claim");
claim.onclick=()=>{if(!over&&!think&&(st.h>=100||repeats(st)>=3))finish("draw")};
function marks(){
 for(let i=0;i<64;i++){
   const p=st.b[i],label=p?(isW(p)?"Brancas, ":"Pretas, ")+({p:"peão",b:"bispo",r:"torre",q:"dama",k:"rei",n:"cavalo"})[p.toLowerCase()]:"vazia";
   $("pg").children[i].setAttribute("aria-label",coordName(i)+", "+label+(sel===i?", selecionada":mv.some(m=>m.t===i)?", destino permitido":""));
 }
 claim.hidden=over||(!local&&st.t==="b")||(st.h<100&&repeats(st)<3);
 $("turn-label").textContent=st.t==="w"?"⚪ Vez das brancas":"⚫ Vez das pretas";const init=initial().b;const missing=[..."PPPPPPPPRNBQKBNRpppppppprnbqkbnr"].filter((p,i,a)=>a.slice(0,i+1).filter(x=>x===p).length>st.b.filter(x=>x===p).length);$("captures").textContent="Peças fora do tabuleiro: "+(missing.map(p=>({P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔",p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚"})[p]).join(" ")||"nenhuma");B.mark({sel,mv:mv.map(m=>({t:m.t,cap:!!st.b[m.t]||m.x==="e"})),last,hint,chk:inCheck(st)?st.b.indexOf(st.t==="w"?"K":"k"):-1})}
function apply(m,old){const w=isW(old.b[m.f]);B.move(m.f,m.t);if(m.x==="e")B.remove(m.t+(w?8:-8));if(m.x==="c"){const z=w?56:0;if(m.t===z+6)B.move(z+7,z+5);else B.move(z,z+3)}B.sync(st.b)}
const guide=$("coach-enabled"),coach=$("coach-text");
guide.checked=resumeData.coach!==false;
const pieceNames={p:"Peão",n:"Cavalo",b:"Bispo",r:"Torre",q:"Dama",k:"Rei"};
const rules={p:"Avança reto para frente, uma casa ou duas no primeiro movimento se livres. Captura na diagonal.",n:"Salta em L, duas casas numa direção e uma de lado.",b:"Anda pelas diagonais, sem saltar peças.",r:"Anda em linha reta, sem saltar peças.",q:"Anda em linhas retas e diagonais, sem saltar peças.",k:"Anda uma casa em qualquer direção segura. Também pode fazer roque quando permitido."};
const coordName=i=>"abcdefgh"[i&7]+(8-(i>>3));
function recommendation(s){const moves=legal(s);let best=null,value=-Infinity;for(const m of order(s,moves)){const n=make(s,m);const v=-search(n,1,-Infinity,Infinity)+(m.x==="c"?25:0);if(v>value){value=v;best=m}}return best}
const namesCoach={p:"peão",n:"cavalo",b:"bispo",r:"torre",q:"dama",k:"rei"};
function lesson(s,m){const n=make(s,m),p=s.b[m.f].toLowerCase(),white=s.t==="w",replies=legal(n),capture=s.b[m.t]||(m.x==="e"?"p":""),danger=replies.filter(x=>x.t===m.t),center=[27,28,35,36],newCenter=center.filter(i=>att(n.b,i,white)&&!att(s.b,i,white));let why="";
if(!replies.length&&inCheck(n))return "É xeque-mate! O rei adversário não tem saída.";
if(m.x==="c")why="O roque ajuda a proteger o rei e aproxima a torre do centro.";
else if(inCheck(s))why="Assim seu rei sai do xeque e fica seguro nesta jogada.";
else if(capture)why="Você captura "+({p:"um peão",n:"um cavalo",b:"um bispo",r:"uma torre",q:"uma dama",k:"um rei"}[capture.toLowerCase()])+" e retira uma peça adversária.";
else if(p==="p"&&newCenter.length)why="Você passa a controlar "+newCenter.map(coordName).join(" e ")+". Isso dificulta a entrada das peças adversárias no centro.";
else if(p==="p"&&center.includes(m.t))why="Seu peão ocupa o centro, de onde pode controlar casas diagonais.";
else if(p==="n"||p==="b"){const before=legal(s).filter(x=>x.f===m.f).length,after=legal({...n,t:s.t,e:-1}).filter(x=>x.f===m.t).length;why=after>before?"Sua peça ganha mais opções de movimento: "+after+" em vez de "+before+".":"Você muda a posição da peça para preparar novas jogadas."}
else why="Observe como a posição muda e quais casas ficam disponíveis.";
if(danger.length){const x=danger[0];why+=" Cuidado: o "+namesCoach[n.b[x.f].toLowerCase()]+" de "+coordName(x.f)+" pode capturar sua peça."}
else if(inCheck(n))why+=" Você dá xeque: o adversário precisa defender o rei.";
else if(oi>=2&&replies.length){let best=replies[0],score=-Infinity;for(const x of replies){const v=-search(make(n,x),0,-Infinity,Infinity);if(v>score){score=v;best=x}}why+=" Uma resposta possível é "+coordName(best.f)+" para "+coordName(best.t)+"."}
return why}
function explain(m){const p=st.b[m.f].toLowerCase();return "Experimente mover "+({p:"o peão",n:"o cavalo",b:"o bispo",r:"a torre",q:"a dama",k:"o rei"}[p])+" de "+coordName(m.f)+" para "+coordName(m.t)+". "+lesson(st,m)}
answerCurrentBoard=function(q,priority=false){
  const squares=[...q.matchAll(/\b([a-h])\s*([1-8])\b/g)].map(m=>(8-Number(m[2]))*8+"abcdefgh".indexOf(m[1]));
  const move=/\b(mexer|movo|mover|movimentar|anda|andar|jogar|jogada|ir|levar|capturar|comer|bloquead[ao]|pres[ao]|lance)\b/.test(q);
  const turn=/\b(vez de quem|quem joga|quem tem a vez|minha vez|de quem e a vez)\b/.test(q);
  const check=/\b(?:estou|esta|estamos|rei ta|estou mesmo) em xeque\b/.test(q)||/\b(?:meu rei|rei) (?:esta|ta) em xeque\b/.test(q);
  const tip=/\b(dica|pista|sugestao|me ajuda a jogar|melhor (jogada|lance|movimento)|o que (eu )?(devo|posso) jogar|qual (peca|jogada) (eu )?(devo|posso) (mover|jogar)|como (eu )?ganho (essa|esta|a) partida)\b/.test(q);
  const threat=/\b(quem (me |esta )?ameaca|qual (peca|jogada) (me )?ameaca|pecas? (estao |esta )?(em perigo|ameacad[ao]s?|atacad[ao]s?)|o que (o )?adversario ameaca|o que (esta|ta) (sob ataque|em perigo)|quem pode (me )?capturar|quais pecas (posso|consigo) capturar)\b/.test(q);
  const lastMove=/\b(minha ultima jogada|meu ultimo lance|ultima jogada|ultimo movimento|por que (eu )?perdi (a |uma )?peca)\b/.test(q);
  const assessment=/\b(boa jogada|jogada (e )?boa|bom lance|lance (e )?bom|vale a pena|segura|melhor)\b/.test(q);
  const refers=/\b(essa|esta|esse|este|aqui|nesta|selecionad[ao])\b/.test(q);
  if(tip&&/\b(matematica|logica|dinheiro|financas|ciencia|escola|prova)\b/.test(q)&&!/\b(jogo|partida|tabuleiro|xadrez)\b/.test(q))return null;
  const namedPiece=/\b(peao|cavalo|bispo|torre|dama|rainha|rei|peca)\b/.test(q);
  const boardSquare=squares.length&&(move||squares.length>=2&&/\b(para|ate|pra)\b/.test(q)||/\b(peca|casa|tabuleiro)\b/.test(q)||/^[a-h][1-8]$/.test(q));
  if(!(tip||turn||check||threat||lastMove||boardSquare||move&&refers&&namedPiece))return null;
  // Dicas de uma aula continuam com o tutor daquela aula, não com a partida.
  if(priority&&!boardSquare&&!turn&&!check&&!threat&&!lastMove&&!(/melhor (jogada|lance|movimento)|devo jogar|posso jogar/.test(q))&&!(move&&refers&&namedPiece))return null;
  const playSection=$("jogar"), routed=document.getElementById(location.hash.slice(1));
  const view=$("pg").getBoundingClientRect?.(),boardVisible=!!view&&view.width>0&&view.top<innerHeight/2&&view.bottom>100;
  if(playSection.hidden||!st||!(routed&&(routed===playSection||playSection.contains?.(routed)))&&sel===null&&!boardVisible)return priority?null:"Abra a seção Jogar para eu olhar a posição da sua partida.";
  if(lastMove){
    const own=/minha ultima|meu ultimo/.test(q), trace=own&&!local?playerTrace:lastTrace;
    if(!trace)return "Ainda não houve uma jogada para analisar. Faça uma e me pergunte de novo!";
    const {before,m}=trace;
    return (own&&!local?"Na sua última jogada, ":"Na última jogada, ")+coordName(m.f)+" → "+coordName(m.t)+". "+lesson(before,m);
  }
  if(over)return "Esta partida já terminou. Comece outra para eu olhar as jogadas com você.";
  const side=st.t==="w"?"brancas":"pretas";
  if(turn)return "Agora é a vez das "+side+".";
  if(check)return inCheck(st)?"Sim, o rei das "+side+" está em xeque. A próxima jogada precisa tirar o rei do ataque.":"Não. O rei das "+side+" não está em xeque nesta posição.";
  if(threat){
    const w=st.t==="w",wantCapture=/quais pecas (posso|consigo) capturar/.test(q);
    const enemy=legal({...st,t:w?"b":"w",e:-1}),own=legal(st);
    const options=(wantCapture?own:enemy).filter(m=>st.b[m.t]&&isW(st.b[m.t])===(wantCapture?!w:w));
    const unique=[...new Map(options.map(m=>[m.t,m])).values()];
    if(!unique.length)return wantCapture?"Agora você não tem uma captura legal. Desenvolva uma peça e observe as ameaças.":"Não encontrei uma captura direta contra suas peças nesta posição. Continue atento à próxima jogada.";
    hint=unique.slice(0,3).map(m=>m.t);marks();
    return (wantCapture?"Você pode capturar: ":"Cuidado com: ")+unique.slice(0,3).map(m=>namesCoach[st.b[m.t].toLowerCase()]+" em "+coordName(m.t)+" ("+namesCoach[st.b[m.f].toLowerCase()]+" de "+coordName(m.f)+")").join("; ")+". Feche a conversa para conferir as casas destacadas. Antes de mover, mantenha seu rei seguro.";
  }
  if(tip){
    if(think||!local&&st.t!=="w")return "Espere a jogada do adversário terminar. Aí eu posso te dar uma pista.";
    const m=recommendation(st);if(!m)return "Nesta posição não há jogadas permitidas.";
    hint=[m.f];marks();
    if(/melhor (jogada|lance|movimento)|devo jogar|posso jogar/.test(q))return "Uma boa opção que encontrei: "+explain(m)+" É uma sugestão, não uma garantia de ser a melhor jogada possível.";
    return "Olhe a peça "+namesCoach[st.b[m.f].toLowerCase()]+" em "+coordName(m.f)+". "+(inCheck(st)?"Veja como essa peça pode ajudar a tirar o rei do xeque.":"Toque nela e observe as casas marcadas. Qual delas ajuda a melhorar a sua posição?")+" Feche a conversa para ver o destaque.";
  }
  const destinationOnly=move&&squares.length===1&&/\b(?:para|ate|pra)\s+[a-h]\s*[1-8]\b/.test(q);
  if(destinationOnly&&sel===null)return "Qual peça você quer mover? Toque nela ou diga a casa de onde ela sai.";
  const from=destinationOnly?sel:(squares[0]??sel);
  const to=squares.length>=2?squares[1]:(from===sel&&squares[0]!==sel?squares[0]:undefined);
  if(from==null)return "Toque na peça e volte para perguntar, ou escreva a casa dela. Por exemplo: ‘Posso mover o peão de e2 para e4?’";
  const p=st.b[from],name=coordName(from);
  if(!p)return "A casa "+name+" está vazia.";
  const label=pieceNames[p.toLowerCase()],color=isW(p)?"brancas":"pretas";
  if(!move&&!refers&&to==null)return "Em "+name+" está a peça "+label.toLowerCase()+" das "+color+".";
  if(color!==side)return "A peça em "+name+" é das "+color+", mas agora é a vez das "+side+".";
  const allowed=legal(st).filter(m=>m.f===from);
  if(to==null&&!allowed.length)return label+" em "+name+" não tem jogada permitida agora. "+(inCheck(st)?"Seu lado está em xeque. Primeiro, proteja o rei.":rules[p.toLowerCase()]);
  if(to==null){
 const options=[...new Set(allowed.map(m=>coordName(m.t)))];
 return label+" em "+name+" pode ir para "+options.slice(0,6).join(", ")+(options.length>6?" e outras casas marcadas ao selecionar a peça":"")+". "+rules[p.toLowerCase()];
}
  if(to===from)return "Essa é a casa onde a peça já está. Escolha uma casa diferente.";
  const target=coordName(to);
  const chosen=allowed.find(m=>m.t===to);
  if(chosen){hint=[from,to];marks();return "Sim, "+name+" → "+target+" é um movimento permitido. "+lesson(st,chosen)+(assessment?" Compare essa opção com outras antes de decidir.":"");}
  if(st.b[to]&&isW(st.b[to])===isW(p))return "A casa "+target+" está ocupada por uma peça do mesmo lado.";
  if(pseudo(st).some(m=>m.f===from&&m.t===to))return "Esse movimento deixaria o seu rei em xeque. Escolha uma jogada que o mantenha protegido.";
  return "Nesta posição, "+label.toLowerCase()+" não pode ir de "+name+" para "+target+". "+rules[p.toLowerCase()];
};
let feedback="";
function coaching(){if(!guide.checked){coach.textContent="Quer ajuda? Toque em Dica.";return}if(over){coach.textContent="Boa partida! Vamos jogar de novo?";return}if(think||(!local&&st.t!=="w")){coach.textContent=feedback||"Agora é a vez do adversário!";return}const m=legal(st).length>0;hint=null;marks();coach.textContent=(feedback?feedback+" ":"")+(inCheck(st)?"Seu rei está em xeque. Proteja-o nesta jogada.":m?"Precisa de ajuda? Peça uma pista ao Peão Valente.":"Fim da partida.");feedback=""}
const shortRules={p:"Anda para frente e captura na diagonal.",n:"Salta em forma de L.",b:"Anda pelas diagonais.",r:"Anda em linha reta.",q:"Anda em linha reta ou diagonal.",k:"Anda uma casa por vez."};
function click(i){if(over||think||(!local&&st.t!=="w"))return;
const report=code=>window.mmxPeaoContext?.record("jogar",code);
const m=mv.find(x=>x.t===i);if(sel!==null&&m){report(null);
 if(m.promotion){
   promotion.replaceChildren($("promo-title"));
   for(const option of mv.filter(x=>x.t===i)){
     const button=document.createElement("button");button.className="btn";
     button.textContent={Q:"Dama",R:"Torre",B:"Bispo",N:"Cavalo"}[option.promotion];
     button.onclick=()=>{promotion.close();if(!over)go(option)};
     promotion.append(button);
   }
   promotion.showModal();return;
 }
 go(m);return}
const p=st.b[i];
if(sel!==null&&(!p||isW(p)!==(st.t==="w"))){
  const from=st.b[sel],file=sel%8===i%8,forward=st.t==="w"?i<sel:i>sel;
  let code="piece-move";
  if(pseudo(st).some(x=>x.f===sel&&x.t===i))code="king-in-check";
  else if(from?.toLowerCase()==="p"){
    if(file&&p&&forward)code="capture-straight";
    else if(!forward)code="walk-backwards";
    else if(file&&st.b[sel+(st.t==="w"?-8:8)])code="walk-blocked";
    else if(file)code="walk-distance";
    else if(!p)code="walk-diagonal";
    else code="capture-angle";
  }
  report(code);
}if(p&&isW(p)===(st.t==="w")){if(i!==sel)report(null);sel=i;mv=legal(st).filter(x=>x.f===i);if(guide.checked)coach.textContent=mv.length?pieceNames[p.toLowerCase()]+": "+shortRules[p.toLowerCase()]+" Escolha um ponto.":"Essa peça está bloqueada. Escolha outra."}else{if(guide.checked&&sel!==null){coach.textContent="Tente uma casa com ponto!";return}sel=null;mv=[];if(guide.checked)coaching()}marks()}
function go(m){window.mmxExperience?.cue("move");const old=st;const next=make(old,m);const threats=legal(next).filter(x=>x.t===m.t);feedback=threats.length?'Atenção: sua peça pode ser capturada. Observe as ameaças.':old.b[m.t]||m.x==='e'?'Você conseguiu uma captura! Observe a resposta.':'';hist.push(old);playerTrace=lastTrace={before:old,m};st=make(old,m);last=[m.f,m.t];sel=null;mv=[];hint=null;if(tm&&!run){run=true;lastT=Date.now()}apply(m,old);marks();after();coaching()}
function after(){const r=status(st);if(r){finish(r);return}
if(local){say((st.t==="w"?"Vez das brancas":"Vez das pretas")+(inCheck(st)?" — Xeque!":""));return}if(st.t==="b"){const g=gid;think=true;say(["Hmm… estou pensando 🤔","Boa jogada! Agora é a minha vez…","Deixa eu pensar…"][Math.floor(Math.random()*3)]);setTimeout(()=>{if(g!==gid)return;const m=choose(st,oi);think=false;if(over||!m)return;const old=st;lastTrace={before:old,m};st=make(old,m);last=[m.f,m.t];apply(m,old);marks();const r2=status(st);if(r2)finish(r2);else {say(inCheck(st)?"Xeque! Proteja o seu rei! 👑":"Sua vez!");coaching(inCheck(st)?"Seu rei está em xeque!":"Agora é sua vez!")}},450)}}
function finish(r,w){if(r==="time"&&!st.b.some(p=>p&&isW(p)!==(w==="w")&&p.toLowerCase()!=="k"))r="draw";if(over)return;promotion.close();claim.hidden=true;over=true;run=false;think=false;let t;
if(!local){try{const loser=r==="mate"?st.t:r==="time"?w:null;window.MMXPass?.game(localStorage,loser==="b"?"won":loser==="w"?"lost":"drawn")}catch{}}
if(r==="mate")t=st.t==="b"?OPP[oi].lose:OPP[oi].win;else if(r==="time")t=w==="w"?"O seu tempo acabou! Mas você jogou bem. Vamos de novo?":"O meu tempo acabou! Você ganhou! 🎉";else t="Empatamos! Foi um jogo bem legal.";
if(local)t=r==="mate"?(st.t==="w"?"Pretas venceram!":"Brancas venceram!"):r==="time"?(w==="w"?"Pretas venceram pelo tempo!":"Brancas venceram pelo tempo!"):"Empate!";$("ptxt").textContent=t;$("pimg").src=IMG[OPP[oi].k];$("pend").hidden=false;say(t);if(r==="mate"||r==="time"){const loser=r==="mate"?st.t:w;if(local||loser==="b")celebrateVictory(local?(loser==="w"?"Vitória das pretas":"Vitória das brancas"):"Você venceu o computador!",r==="mate"?"mate":"trophy");else celebrateVictory("Cada partida ensina algo novo!","effort")}else celebrateVictory("Boa partida!","effort");coaching()}
function start(){promotion.close();window.mmxPeaoContext?.record("jogar",null);feedback='';gid++;st=initial();hist=[];sel=null;mv=[];last=null;lastTrace=null;playerTrace=null;hint=null;over=false;think=false;run=false;tm=+$("ptime").value;clk={w:tm,b:tm};$("pend").hidden=true;
B.set(st.b);marks();clocks();say(local?"Vez das brancas — dois jogadores":OPP[oi].hi);$("pav").src=IMG[OPP[oi].k];$("pav").alt=OPP[oi].n;document.querySelectorAll(".ob").forEach((b,i)=>b.classList.toggle("on",!local&&i===oi));coaching("Vamos aprender jogando!")}
OPP.forEach((o,i)=>{const b=document.createElement("button");b.className="ob";b.innerHTML="<img alt=''><b></b><small></small>";b.querySelector("img").src=IMG[o.k];b.querySelector("b").textContent=o.n;b.querySelector("small").textContent=o.l;b.onclick=()=>{local=false;oi=i;start()};$("opp").appendChild(b)});
$("dois").onclick=()=>{local=true;start()};$("pnew").onclick=()=>start();$("pagain").onclick=()=>start();$("ptime").onchange=()=>start();
guide.onchange=()=>{remember("coach",guide.checked);hint=null;marks();coaching()};
$("phint").onclick=()=>{if(over||think||(!local&&st.t!=="w"))return;const m=recommendation(st);if(!m)return;hint=[m.f,m.t];sel=null;mv=[];marks();coach.textContent=explain(m)};
$("pundo").onclick=()=>{if(over||think||!hist.length)return;feedback='';st=hist.pop();if(!local&&st.t==="b"&&hist.length)st=hist.pop();sel=null;mv=[];last=null;lastTrace=null;playerTrace=null;hint=null;B.set(st.b);marks();say("Pode jogar de novo! 😊");coaching()};
document.addEventListener("visibilitychange",()=>{lastT=Date.now()});
setInterval(()=>{if(document.hidden||!tm||!run||over)return;const n=Date.now(),c=st.t;clk[c]-=(n-lastT)/1000;lastT=n;clocks();if(clk[c]<=0){clk[c]=0;clocks();finish("time",c)}},250);
$("board-theme").onchange=e=>document.documentElement.dataset.board=e.target.value;start();
 document.addEventListener("visibilitychange",()=>{if(!document.hidden){lastT=Date.now()}});
})();



// Controle musical único, no cabeçalho.
(function(){const a=document.getElementById("audio-tema"),b=document.getElementById("musica-hero");if(!a||!b)return;a.volume=.35;function update(){b.textContent=a.paused?"🎵 Ligar música":"🎵 Pausar música";b.setAttribute("aria-pressed",String(!a.paused))}b.onclick=async()=>{if(a.paused){try{await a.play()}catch(e){b.textContent="🎵 Tentar novamente"}}else a.pause()};a.addEventListener("play",update);a.addEventListener("pause",update);update()})();
// Jornada educativa 2.0 — armazenamento exclusivamente local.
(function(){
const $=id=>document.getElementById(id);if(!$("niveis"))return;
const lessons=[
["História","O xadrez tem antepassados na Índia antiga.","Onde surgiu o Chaturanga?",["Índia","Lua","Brasil"],0],
["Tabuleiro","O tabuleiro tem oito linhas e oito colunas.","Quantas casas existem?",["32","64","100"],1],
["Peças","O cavalo salta em L e pode pular outras peças.","Quem pula em L?",["Torre","Bispo","Cavalo"],2],
["Captura","O peão anda para frente e captura uma casa na diagonal.","Como o peão captura?",["Diagonal","Para trás","Reto"],0],
["Xeque e mate","Xeque é uma ameaça ao rei. Mate é xeque sem defesa legal.","Quando acaba a partida por mate?",["Quando há xeque sem defesa","Quando uma torre cai","Quando começa"],0],
["Regras especiais","No roque, o rei anda duas casas em direção à torre, se as condições permitirem. Na promoção o peão pode virar dama, torre, bispo ou cavalo.","Qual peça pode ser promovida?",["Rei","Peão","Torre"],1],
["Aberturas","Controle o centro, desenvolva peças e proteja o rei.","Qual região é importante no início?",["Centro","Só cantos","Fora do tabuleiro"],0],
["Táticas","Um garfo é um ataque simultâneo a duas ou mais peças.","Qual peça é famosa por garfos?",["Cavalo","Nenhuma","Só rei"],0],
["Partidas","As brancas começam e os jogadores alternam turnos. Respeite o adversário.","Quem começa?",["Pretas","Brancas","Quem gritar"],1]];
const missions=[["Floresta dos Peões","P","e2","e4","Avance duas casas no primeiro movimento."],["Castelo das Torres","R","d4","d7","Ande três casas para cima."],["Montanhas dos Bispos","B","d4","g7","Ande três casas na diagonal para cima e à direita."],["Vale dos Cavalos","N","d4","f5","Pule duas casas à direita e uma para cima."],["Palácio da Rainha","Q","d4","h4","Ande quatro casas à direita."],["Reino do Rei","K","d4","e5","Ande uma casa na diagonal para cima e à direita."]];
let progress={a:[],m:[],days:[]};try{const p=JSON.parse(localStorage.getItem("mmx-jornada-v1"));if(p&&Array.isArray(p.a)&&Array.isArray(p.m)&&Array.isArray(p.days))progress=p}catch(e){}
function save(){try{localStorage.setItem("mmx-jornada-v1",JSON.stringify(progress))}catch(e){}render()}
function render(){ $("lesson-progress").value=progress.a.length; $("progresso").textContent="Continue descobrindo o mundo do xadrez!";$("medalhas").textContent=[...progress.a.map(i=>"⭐ "+lessons[i][0]),...progress.m.map(i=>"🏅 "+missions[i][0]),...progress.days.map(d=>"📅 "+d)].join(" · ")||"Complete sua primeira missão!";$("relatorio").textContent=progress.a.length+" aulas e "+progress.m.length+" missões concluídas neste aparelho."; $("certificado").hidden=!(progress.a.length===9&&progress.m.length===6);$("adult-a").textContent=progress.a.length+"/9";$("adult-m").textContent=progress.m.length+"/6";$("adult-d").textContent=progress.days.length;$("adult-ap").value=progress.a.length;$("adult-mp").value=progress.m.length;$("adult-total").value=progress.a.length+progress.m.length;$("adult-cert-status").textContent=$("certificado").hidden?"Faltam "+(9-progress.a.length)+" aulas e "+(6-progress.m.length)+" missões para desbloquear.":"Parabéns! Certificado disponível para impressão.";document.dispatchEvent(new Event("mmx-progress"));}
function button(parent,label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=fn;parent.appendChild(b);return b}
let lesson=0,mission=0,daily=false,solved=false;
let lessonEpoch=0;
function initialLesson(){const i=bounded(resumeData.lesson,lessons.length-1);return progress.a.includes(i)&&progress.a.length<lessons.length?lessons.findIndex((_,k)=>!progress.a.includes(k)):i}
const phaseNames=["Portão dos Aprendizes","Floresta dos Peões","Castelo das Torres","Montanhas dos Bispos","Vale dos Cavalos","Palácio da Dama","Reino do Rei","Escola de Estratégia","Torneio Real","Mestre do Reino"];
const academyQuestions=[];const seenAcademy=new Set();
function academyAdd(topic,q,o,correct,explain){if(seenAcademy.has(q)||new Set(o.map(String)).size!==3)return;seenAcademy.add(q);const shift=academyQuestions.length%3;const opts=o.map(String).slice(shift).concat(o.map(String).slice(0,shift));academyQuestions.push({topic,q,o:opts,a:opts.indexOf(String(correct)),explain})}
lessons.forEach((l,i)=>academyAdd(i,l[2],l[3],l[3][l[4]],l[1]));
for(const q of questionBank){if(q.topic===2||q.q.includes("Em qual região surgiu"))continue;academyAdd(q.topic,q.q,q.o,q.o[q.a],q.explain);if(q.visual&&academyQuestions[academyQuestions.length-1].q===q.q)academyQuestions[academyQuestions.length-1].visual=q.visual}
const variedFacts = [
[0,"Em qual país surgiu a tradição do Chaturanga?","Índia","Japão","México"],
[0,"Qual organização internacional de xadrez foi fundada em 1924?","FIDE","FIFA","ONU"],
[0,"Quem foi o primeiro campeão mundial oficial de xadrez?","Wilhelm Steinitz","Garry Kasparov","Magnus Carlsen"],
[0,"Quem foi a primeira campeã mundial feminina de xadrez?","Vera Menchik","Marie Curie","Ada Lovelace"],
[4,"É permitido mover o rei para uma casa atacada?","Não","Sim","Apenas no roque"],
[4,"Uma peça pode bloquear um xeque dado por um cavalo?","Não","Sim","Só se for peão"],
[4,"Em xeque duplo, qual peça precisa se mover?","Rei","Torre","Bispo"],
[5,"O rei já se moveu e voltou à casa inicial. Pode rocar?","Não","Sim","Só no lado da dama"],
[5,"Pode rocar enquanto o rei está em xeque?","Não","Sim","Só com as pretas"],
[5,"Qual peça não pode ser escolhida na promoção?","Rei","Bispo","Torre"],
[6,"Por que desenvolver os cavalos na abertura?","Para aumentar sua atividade","Para perder turnos","Para impedir o próprio roque"],
[6,"Qual lance das brancas inicia a abertura italiana após 1.e4 e5 2.Cf3 Cc6?","3.Bc4","3.Bb5","3.d4"],
[6,"Qual resposta preta a 1.e4 caracteriza a defesa siciliana?","1...c5","1...e5","1...e6"],
[6,"Qual resposta preta a 1.e4 caracteriza a defesa francesa?","1...e6","1...c5","1...c6"],
[7,"O que caracteriza um ataque descoberto?","Uma peça sai e revela o ataque de outra","O rei troca de cor","O peão volta uma casa"],
[7,"O que é uma peça indefesa?","Uma peça sem proteção de outra peça amiga","Uma peça promovida","Uma peça fora do jogo"],
[7,"Antes de capturar, o que vale conferir?","Se o adversário pode recapturar","A cor da mesa","O nome do torneio"],
[8,"Se os jogadores concordam com um empate, qual é o resultado?","Empate","Vitória das brancas","Vitória das pretas"],
[8,"Qual atitude ajuda a melhorar depois de uma derrota?","Analisar os próprios lances","Culpar o tabuleiro","Desistir de aprender"],
[8,"Uma partida pode terminar por abandono?","Sim","Não","Somente após promoção"]
];
for(const [t,q,a,b,c] of variedFacts)academyAdd(t,q,[a,b,c],a,"Resposta: "+a+".");
const coords=Array.from({length:64},(_,i)=>"abcdefgh"[i%8]+(1+Math.floor(i/8)));
// Balanced practice: sample every piece, without repeated prompts.
const candidates=[];
for(const piece of ["torre","bispo","cavalo","rei","dama"]){const pool=[];for(let from=0;from<64;from++){
 const valid=t=>{const x=Math.abs(t%8-from%8),y=Math.abs((t>>3)-(from>>3));return t!==from&&(piece==="torre"?x===0||y===0:piece==="bispo"?x===y:piece==="cavalo"?x*y===2:piece==="rei"?Math.max(x,y)===1:x===0||y===0||x===y)};
 const yes=coords.map((_,i)=>i).filter(valid),no=coords.map((_,i)=>i).filter(t=>t!==from&&!valid(t));
 for(let k=0;k<yes.length;k++){const t=yes[k],w=no[(from+k)%no.length],z=no[(from+k+1)%no.length];pool.push([2,`Em tabuleiro vazio, ignorando xeque, qual destino é permitido para ${piece} em ${coords[from]}?`,[coords[t],coords[w],coords[z]],coords[t],`O destino é ${coords[t]}.`]);}
 }candidates.push(pool);}
// One question per origin and piece; then distinct yes/no destinations.
for(let k=0;k<2000&&academyQuestions.length<1000;k++)for(const pool of candidates){if(academyQuestions.length>=1000)break;const item=pool[k];if(!item)continue;academyAdd(...item);}
for(let d=1;d<64&&academyQuestions.length<1000;d++)for(let from=0;from<64&&academyQuestions.length<1000;from++)for(const piece of ["torre","bispo","cavalo","rei","dama"]){if(academyQuestions.length>=1000)break;const t=(from+d)%64,x=Math.abs(t%8-from%8),y=Math.abs((t>>3)-(from>>3));const ok=piece==="torre"?x===0||y===0:piece==="bispo"?x===y:piece==="cavalo"?x*y===2:piece==="rei"?Math.max(x,y)===1:x===0||y===0||x===y;academyAdd(2,`Em tabuleiro vazio, ignorando xeque, ${piece} em ${coords[from]} alcança ${coords[t]} em um lance?`,["Sim","Não","Só com uma peça no caminho"],ok?"Sim":"Não","Compare as duas casas com a regra da peça.");}
const academyPools=Array.from({length:9},(_,t)=>academyQuestions.filter(q=>q.topic===t));
// Deterministic weighted interleaving: distribute each topic across the whole journey.
const academy=[];const usedCounts=Array(9).fill(0);
while(academy.length<academyQuestions.length){
 const last=academy.at(-1)?.topic;const choices=academyPools.map((pool,t)=>({t,left:pool.length-usedCounts[t],due:(academy.length+1)*pool.length/academyQuestions.length-usedCounts[t]})).filter(x=>x.left>0);
 choices.sort((a,b)=>b.due-a.due||a.t-b.t);
 const pick=(academy.at(-2)?.topic===last?choices.find(x=>x.t!==last):null)||choices[0];
 academy.push(academyPools[pick.t][usedCounts[pick.t]++]);
}
// Archive previous position because the sequence has changed.
if(resumeData.academyRevision!==39){remember("academyPosPrevious39",resumeData.academyPos||0);remember("academyPos",0);remember("academyRevision",39)}
let academyPos=Number.isInteger(resumeData.academyPos)?Math.min(academy.length,Math.max(0,resumeData.academyPos)):0;
const journey=document.createElement("div");journey.style.cssText="padding:16px;border-radius:16px;background:#e8f5ed;margin:12px 0";$("niveis").before(journey);
function showLesson(i){++lessonEpoch;let locked=false;const p=academyPos,phase=Math.min(9,Math.floor(p/100));journey.replaceChildren();const title=document.createElement("strong");title.textContent="Sua aventura — "+phaseNames[phase];journey.append(title);const note=document.createElement("p");note.textContent="Cada descoberta deixa você mais forte. Continue explorando!";journey.append(note);$("aula-opcoes").replaceChildren();$("aula-retorno").textContent="";if(p>=academy.length){document.getElementById("aula-pergunta-visual")?.remove();$("aula-titulo").textContent="🏆 Mestre do Reino Mágico";$("aula-texto").textContent="Jornada concluída!";$("aula-pergunta").textContent="Parabéns por conquistar sua jornada!";return}const q=academy[p];lesson=q.topic;$("lesson-guide").src=IMG[["rei","torre","cavalo","peao","rei","rainha","bispo","cavalo","rainha"][lesson]];Array.from($("niveis").children).forEach((b,j)=>{b.classList.toggle("on",lesson===j);b.disabled=true});$("aula-titulo").textContent="Desafio surpresa";$("aula-texto").textContent="Observe, pense e escolha sua resposta."; $("aula-pergunta").textContent=visualQuestion(q,$("aula-pergunta"));q.o.forEach((o,j)=>{button($("aula-opcoes"),o,()=>{if(locked)return;if(j!==q.a){$("aula-retorno").textContent=mmxIncentivo();return}locked=true;const before=progress.a.length+progress.m.length,fresh=!progress.a.includes(q.topic);if(fresh)progress.a.push(q.topic);academyPos++;remember("academyPos",academyPos);showLesson(0);if(fresh)save();celebrateVictory((academyPos===1000?"Mestre do Reino!":academyPos%100===0?"Nova fase desbloqueada!":"Resposta correta!")+" — "+q.explain,academyPos%100===0?"trophy":"star")}).className="opt"})}

$("niveis").hidden=true;





showLesson(0);render();
const day=()=>new Date().toLocaleDateString("sv-SE");
let missionEpoch=0;
const board=Board($("treino-board"),i=>{if(solved)return;const m=missions[mission];if(i===sqi(m[3])){solved=true;const a=Array(64).fill("");a[i]=m[1];board.move(sqi(m[2]),i);board.sync(a);board.mark({last:[sqi(m[2]),i]});$("treino-retorno").textContent="Muito bem! Medalha conquistada!";const before=progress.a.length+progress.m.length;const fresh=!progress.m.includes(mission), freshDay=daily&&!progress.days.includes(day());if(fresh)progress.m.push(mission);if(freshDay)progress.days.push(day());save();if(fresh||freshDay){rewardProgress(before,fresh?m[0]:"Desafio diário",fresh?"medal":"daily");if(fresh&&freshDay)celebrateVictory("Desafio diário","daily")}else $("treino-retorno").textContent="Muito bem! Missão concluída novamente!";if(!daily){const epoch=missionEpoch,next=mission+1<missions.length?mission+1:missions.findIndex((_,k)=>!progress.m.includes(k));if(next>=0){remember("mission",{i:next,d:false,date:day()});setTimeout(()=>{if(epoch===missionEpoch)showMission(next)},1000)}else $("treino-retorno").textContent="Parabéns! Todas as missões concluídas!"}}else $("treino-retorno").textContent=mmxIncentivo()+" Escolha outra casa."});
function showMission(i,d=false){missionEpoch++;mission=i;solved=false;remember("mission",{i,d,date:day()});$("mission-guide").src=IMG[["peao","torre","bispo","cavalo","rainha","rei"][i]];Array.from($("missoes").children).forEach((b,j)=>b.classList.toggle("on",i===j));daily=d;solved=daily&&progress.days.includes(day());const m=missions[i];$("missao-titulo").textContent=(d?"Desafio diário: ":"")+m[0];$("missao-texto").textContent=m[4];$("treino-retorno").textContent=solved?"Você já concluiu o desafio de hoje. Amanhã tem outro!":"";const a=Array(64).fill("");a[sqi(m[solved?3:2])]=m[1];board.set(a);board.mark(solved?{last:[sqi(m[2]),sqi(m[3])]}:{sel:sqi(m[2])})}
missions.forEach((m,i)=>button($("missoes"),m[0],()=>showMission(i)));
$("treino-dica").onclick=()=>board.mark({hint:[sqi(missions[mission][3])]});
$("diario").onclick=()=>showMission(Math.floor(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/86400000)%missions.length,true);
$("limpar-progresso").onclick=()=>{
  if(!confirm("Reiniciar as aulas práticas, os exercícios antigos, as seis missões e o desafio diário neste aparelho? As medalhas dessa jornada e o certificado desbloqueado serão removidos. O quiz e as outras atividades não mudam."))return;
  progress={a:[],m:[],days:[]};
  academyPos=0;
  remember("academyPos",0);
  remember("school60",null);
  document.dispatchEvent(new Event("mmx-reset-school"));
  remember("lesson",0);
  showLesson(0);
  showMission(0);
  save();
  $("limpar-progresso-retorno").textContent="A Escolinha, as missões e o desafio diário já podem ser feitos novamente.";
};
$("imprimir").onclick=()=>window.print();showLesson(initialLesson());showMission(bounded(resumeData.mission?.i,missions.length-1),!!resumeData.mission?.d&&resumeData.mission?.date===day());render();
})();

/* Celebração de conquistas v12 */

/* v15: 50 composições visuais, sem dependências externas */
const victoryMotifs=["🏅","🥇","🎖️","🏵️","🥈","🏆","👑","💎","🏰","🛡️","⭐","🌟","✨","☀️","🌈","🎁","🎉","🎊","🎈","🪄","♟️","♞","♜","♛","♚","🚀","🦄","🐉","🦁","🦋","🎓","📚","📜","🧠","🔑","🍀","🌻","🌺","🌙","☄️","🎯","⚡","🔥","🧩","🗝️","💫","🎀","🔔","🪙","🧸"];
let victoryDeck=Array.isArray(resumeData.artDeck)?resumeData.artDeck.slice():[],lastVictory=Number.isInteger(resumeData.lastVictory)?resumeData.lastVictory:-1;
function victoryArt(type){
 if(type==="effort")return {symbol:"💪",side:"🌱",hue:145};
 if(!victoryDeck.length){victoryDeck=Array.from({length:50},(_,i)=>i);for(let i=49;i>0;i--){const j=Math.floor(Math.random()*(i+1));[victoryDeck[i],victoryDeck[j]]=[victoryDeck[j],victoryDeck[i]]}if(victoryDeck[49]===lastVictory)[victoryDeck[49],victoryDeck[0]]=[victoryDeck[0],victoryDeck[49]]}
 const i=victoryDeck.pop();lastVictory=i;remember("lastVictory",i);remember("artDeck",victoryDeck);return {symbol:victoryMotifs[i],side:({star:"⭐",lesson:"📚",medal:"🏅",daily:"🎁",trophy:"🏆",mate:"♚",level:"👑",school:"🏰",certificate:"🎓"})[type]||"✨",hue:i*137.508%360};
}
const victoryPhrases=["Parabéns, campeão!","Você brilhou!","Que conquista incrível!","O reino está em festa!","Muito bem, estrategista!","Você está evoluindo!","Que jogada fantástica!","Continue brilhando!","Uma aventura vencida!","Viva sua conquista!"];
function nextSoundVariant(){let deck=Array.isArray(resumeData.soundDeck)?resumeData.soundDeck.slice():[];if(!deck.length){deck=Array.from({length:50},(_,i)=>i);for(let i=49;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}if(deck[49]===resumeData.lastSound)[deck[49],deck[0]]=[deck[0],deck[49]]}const v=deck.pop();remember("soundDeck",deck);remember("lastSound",v);return v}
let victoryAudio=null;
function unlockVictoryAudio(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!victoryAudio||victoryAudio.state==="closed")victoryAudio=new AC();if(victoryAudio.state==="suspended")victoryAudio.resume().catch(()=>{});}catch(e){}}
document.addEventListener("pointerdown",unlockVictoryAudio,{capture:true,passive:true});document.addEventListener("keydown",unlockVictoryAudio,true);
function victorySound(type,volume=.65){
 if(type==="effort"||document.getElementById("victory-sound")?.getAttribute("aria-pressed")==="false")return;
 unlockVictoryAudio();const ac=victoryAudio;if(!ac)return;
 const play=()=>{try{
 const start=ac.currentTime+.025,master=ac.createGain(),limiter=ac.createDynamicsCompressor();master.gain.value=volume;master.connect(limiter);limiter.connect(ac.destination);
 const variant=nextSoundVariant();const bursts=1+variant%3;
 for(let k=0;k<bursts;k++){const t=start+k*(.38+(variant%5)*.055),len=.45,buf=ac.createBuffer(1,Math.floor(ac.sampleRate*len),ac.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.exp(-i/(ac.sampleRate*.095));const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain();src.buffer=buf;filter.type="lowpass";filter.frequency.setValueAtTime((1300+variant*47),t);filter.frequency.exponentialRampToValueAtTime(350,t+.4);g.gain.value=.32;src.connect(filter);filter.connect(g);g.connect(master);src.start(t);const o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime((85+variant*3),t);o.frequency.exponentialRampToValueAtTime(48,t+.24);og.gain.setValueAtTime(.13,t);og.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(og);og.connect(master);o.start(t);o.stop(t+.31)}
 const root=440*Math.pow(2,(variant%12)/12);const patterns=[[0,4,7],[0,7,12],[0,3,7,12],[0,5,9,12],[0,4,7,11,12]];const notes=patterns[Math.floor(variant/10)].map(n=>root*Math.pow(2,n/12));notes.forEach((hz,i)=>{const t=start+.16+i*.14,o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=hz;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.085,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(g);g.connect(master);o.start(t);o.stop(t+.3)});setTimeout(()=>{master.disconnect();limiter.disconnect()},2300);
 }catch(e){}};if(ac.state==="running")play();else ac.resume().then(play).catch(()=>{});
}
(function(){const music=document.getElementById("musica-hero");if(!music)return;const btn=document.createElement("button");btn.type="button";btn.id="victory-sound";btn.className=music.className;let enabled=resumeData.effects!==false;function render(){btn.textContent=enabled?"🎆 Efeitos ligados":"🔇 Efeitos desligados";btn.setAttribute("aria-pressed",String(enabled))}btn.onclick=()=>{enabled=!enabled;remember("effects",enabled);render();if(enabled)victorySound("star")};render();music.insertAdjacentElement("afterend",btn)})();

function showVictory(name,type,done){
 const art=victoryArt(type);
 const overlay=document.createElement("div");overlay.id="victory-overlay";overlay.className="victory-overlay";overlay.setAttribute("role","status");
 const canvas=document.createElement("canvas");canvas.setAttribute("aria-hidden","true");overlay.append(canvas);
 const panel=document.createElement("div");panel.className="victory-panel";
 const medal=document.createElement("div");medal.className="victory-medal";medal.textContent=art.symbol;medal.style.setProperty("--award-hue",art.hue);const side=document.createElement("span");side.className="victory-side";side.textContent=art.side;medal.append(side);medal.setAttribute("aria-hidden","true");
 const title=document.createElement("strong");title.textContent=type==="effort"?"Continue aprendendo!":victoryPhrases[Math.floor(Math.random()*victoryPhrases.length)];
 const label=document.createElement("p");label.textContent=name;
 const close=document.createElement("button");close.className="btn";close.textContent="Continuar";
 if(type!=="effort"&&type!=="star"){
  const guest=document.createElement("img");guest.alt="";guest.className="celebrant";
  guest.src="personagem-"+["peao","rainha","rei","bispo","cavalo","torre"][name.length%6]+".webp";
  panel.append(guest);
 }
 panel.append(medal,title,label,close);overlay.append(panel);document.body.append(overlay);
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let frame=0,timer=0,finished=false,ctx=canvas.getContext("2d");
 function finish(){if(finished)return;finished=true;cancelAnimationFrame(frame);clearTimeout(timer);document.removeEventListener("keydown",key);window.removeEventListener("hashchange",finish);document.removeEventListener("visibilitychange",hidden);overlay.remove();done()}
 function key(e){if(e.key==="Escape")finish()}
 function hidden(){if(document.hidden)finish()}
 overlay.addEventListener("animationend",e=>{if(e.target===overlay)finish()});overlay.addEventListener("click",e=>{if(e.target===overlay)finish()});window.addEventListener("hashchange",finish);document.addEventListener("visibilitychange",hidden);
 close.onclick=finish;document.addEventListener("keydown",key);timer=setTimeout(finish,type==="star"||type==="effort"?1500:4600);
 if(!reduced&&ctx&&type!=="effort"){
 const w=canvas.width=Math.min(innerWidth,1600),h=canvas.height=Math.min(innerHeight,1200);
 const colors=["#ffd34e","#ff64ad","#43d8ff","#9b7cff","#70e39a","#ff9955"];
 const particles=[];let start=performance.now(),burst=0;
 function fire(x,y){for(let i=0;i<45;i++){const a=i*Math.PI*2/45,s=1.5+Math.random()*4;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,c:colors[i%6],spark:true})}}
 for(let i=0;i<110;i++)particles.push({x:Math.random()*w,y:-Math.random()*h*.6,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,life:1,c:colors[i%6],spark:false});
 function draw(now){if(finished)return;const t=now-start;ctx.clearRect(0,0,w,h);if(burst<(type==="star"?1:type==="lesson"?3:5)&&t>burst*520){fire(w*(burst%2?.78:.22),h*(.18+Math.random()*.48));burst++}
 for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=p.spark?.025:.012;if(p.spark)p.life-=.014;else if(t>3200)p.life-=.025;if(p.life<=0)continue;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.c;if(p.spark){ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,Math.PI*2);ctx.fill()}else{ctx.save();ctx.translate(p.x,p.y);ctx.rotate(t*.003+p.x);ctx.fillRect(-4,-6,8,12);ctx.restore()}}ctx.globalAlpha=1;if(t<4400)frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw);
 }
 const audio=document.getElementById("audio-tema");
 if(type!=="effort")victorySound(type);
}

const victoryQueue=[];let victoryBusy=false;
function celebrateVictory(name,type="medal",onComplete){if(type!=="effort"&&resumeData.effects!==false&&typeof navigator!=="undefined"&&typeof navigator.vibrate==="function")navigator.vibrate(22);victoryQueue.push([name,type,onComplete]);nextVictory()}
function nextVictory(){if(victoryBusy||!victoryQueue.length)return;victoryBusy=true;const [name,type,onComplete]=victoryQueue.shift();showVictory(name,type,()=>{victoryBusy=false;try{onComplete?.()}finally{nextVictory()}})}
function rewardProgress(before,name,type){
 celebrateVictory(name,type);
 let p={};try{p=JSON.parse(localStorage.getItem("mmx-jornada-v1")||"{}")}catch(e){}
 const a=p.a?.length||0,m=p.m?.length||0,total=a+m;
 const ranks=[[3,"Pequeno Estrategista"],[6,"Guardião do Tabuleiro"],[9,"Cavaleiro do Xadrez"],[12,"Campeão do Reino"],[15,"Mestre do Reino Mágico"]];
 for(const [n,label] of ranks)if(before<n&&total>=n)celebrateVictory(label,"level");
 if(type==="lesson"&&a===9)celebrateVictory("Escolinha concluída!","school");
 if(before<15&&a===9&&m===6)celebrateVictory("Certificado desbloqueado!","certificate");
}

/* v16 — laboratório da lenda do trigo */
(function initWheatLab(){
 const root=document.getElementById("wheat-lab");if(!root)return;
 const el=id=>document.getElementById("wheat-"+id),fmt=n=>n.toLocaleString(el("language").value);
 let pos=bounded(resumeData.wheatPosition,64)||1,qi=bounded(resumeData.wheatQuiz,3),answered=false;
 const cells=Array.from({length:64},(_,i)=>{const b=document.createElement("button");b.type="button";b.textContent=i+1;b.setAttribute("aria-label","Casa "+(i+1));b.className=((Math.floor(i/8)+i%8)%2?"dark":"light");b.onclick=()=>render(i+1);el("board").append(b);return b});
 function render(n){pos=Math.max(1,Math.min(64,n));remember("wheatPosition",pos);const count=2n**BigInt(pos-1);cells.forEach((b,i)=>{b.classList.toggle("chosen",i===pos-1);b.classList.toggle("visited",i<pos-1);b.setAttribute("aria-pressed",String(i===pos-1))});el("position").textContent="Casa "+pos+" de 64";el("count").textContent=fmt(count);el("total").textContent=fmt(count*2n-1n);el("words").textContent=internationalWords(count,el("language").value);el("total-words").textContent=internationalWords(count*2n-1n,el("language").value);el("grains").textContent="🌾".repeat(Number(count>16n?16n:count))+(count>16n?" + muito mais!":"");el("story").textContent=pos===1?"O sábio pediu apenas um grão. Parece pouco, não é?":pos===64?"Uau! O rei descobriu que a recompensa era gigantesca!":pos<6?"Agora temos o dobro da casa anterior!": "A cada casa, a quantidade dobra. Veja como cresce!";el("prev").disabled=pos===1;el("next").disabled=pos===64}
 el("speak").onclick=()=>{if(!window.speechSynthesis)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance("Nesta casa: "+el("words").textContent+". Total acumulado: "+el("total-words").textContent);u.lang=el("language").value;u.text=el("words").textContent+". "+el("total-words").textContent;window.speechSynthesis.speak(u)};el("prev").onclick=()=>render(pos-1);el("next").onclick=()=>render(pos+1);el("end").onclick=()=>render(64);el("reset").onclick=()=>render(1);
 const questions=[["Quantos grãos existem na quinta casa?",["8","16","32"],1,"1, 2, 4, 8, 16!"],["Se uma casa tem 8 grãos, quantos terá a próxima?",["9","12","16"],2,"Dobrar é somar 8 + 8."],["Onde surgiu o Chaturanga?",["Índia","Brasil","Itália"],0,"O Chaturanga surgiu na Índia."],["Qual peça ganhou movimentos mais poderosos no fim do século XV?",["Peão","Dama","Cavalo"],1,"A dama ganhou grande alcance. O bispo também mudou."]];
 function quiz(){answered=false;const q=questions[qi];el("question").textContent=(qi+1)+"/"+questions.length+" — "+q[0];el("options").replaceChildren();el("feedback").textContent="";el("quiz-next").hidden=true;q[1].forEach((v,i)=>{const b=document.createElement("button");b.className="btn";b.textContent=v;b.onclick=()=>{if(answered)return;if(i!==q[2]){el("feedback").textContent=mmxIncentivo();return}answered=true;el("feedback").textContent="Muito bem! "+q[3];const final=qi===questions.length-1;remember("wheatQuiz",final?0:qi+1);if(final){el("quiz-next").hidden=false;el("quiz-next").textContent="Jogar novamente"}else setTimeout(()=>{qi++;quiz()},1000);if(typeof celebrateVictory==="function")celebrateVictory(qi===questions.length-1?"Desafio do trigo concluído!":"Resposta correta!",qi===questions.length-1?"trophy":"star")};el("options").append(b)})}
 el("quiz-next").onclick=()=>{qi=(qi+1)%questions.length;quiz()};el("language").value=["pt-BR","en-US","es-ES"].includes(resumeData.wheatLanguage)?resumeData.wheatLanguage:"pt-BR";el("language").onchange=()=>{remember("wheatLanguage",el("language").value);render(pos)};render(pos);quiz();
})();

(function adultDashboard(){
 const get=id=>document.getElementById("adult-"+id);if(!get("skills"))return;
 const read=()=>{try{return JSON.parse(localStorage.getItem("mmx-jornada-v1"))||{}}catch(e){return {}}};
 const render=()=>{const p=read(),a=Array.isArray(p.a)?p.a.length:0,m=Array.isArray(p.m)?p.m.length:0;get("skills").replaceChildren();for(const [name,value,max] of [["Aulas",a,9],["Missões",m,6]]){const row=document.createElement("div");row.className="adult-skill";const label=document.createElement("strong");label.textContent=name+" · "+value+"/"+max;const bar=document.createElement("progress");bar.max=max;bar.value=value;bar.setAttribute("aria-label",name);row.append(label,bar);get("skills").append(row)}get("recommend").textContent=a<9?"Próximo passo: continuar as aulas e revisar os movimentos.":m<6?"Próximo passo: praticar as missões restantes.":"Jornada concluída! Experimente partidas em dupla e revise as estratégias."};
 document.addEventListener("mmx-progress",render);render();
 const plans={family:[["5 min · Descobrir","historia"],["5 min · Praticar","aventura"],["5 min · Jogar e conversar","jogar"]],school:[["10 min · Explicar movimentos","pecas"],["10 min · Exercícios guiados","escola"],["10 min · Partidas em dupla e reflexão","jogar"]]};
 let mode="family",state={family:[],school:[]};try{const x=JSON.parse(localStorage.getItem("mmx-adult-plan-v1"));if(x&&Array.isArray(x.family)&&Array.isArray(x.school))state=x}catch(e){}
 function save(){try{localStorage.setItem("mmx-adult-plan-v1",JSON.stringify(state))}catch(e){}}
 function plan(){get("family").setAttribute("aria-pressed",String(mode==="family"));get("school").setAttribute("aria-pressed",String(mode==="school"));get("plan").replaceChildren();plans[mode].forEach(([title,target],i)=>{const row=document.createElement("div");row.className="adult-task";const label=document.createElement("label"),c=document.createElement("input");c.type="checkbox";c.checked=state[mode].includes(i);c.onchange=()=>{state[mode]=state[mode].filter(n=>n!==i);if(c.checked)state[mode].push(i);save();get("plan-progress").value=state[mode].length};label.append(c,document.createTextNode(title));const link=document.createElement("a");link.href="#"+target;link.textContent="Abrir atividade →";row.append(label,link);get("plan").append(row)});get("plan-progress").value=state[mode].length}
 get("family").onclick=()=>{mode="family";plan()};get("school").onclick=()=>{mode="school";plan()};get("plan-reset").onclick=()=>{state[mode]=[];save();plan()};plan();
 get("report").onclick=()=>{const p=read();const lines=["Mundo Mágico do Xadrez — Relatório local","Data: "+new Date().toLocaleDateString("pt-BR"),"Temas explorados: "+(p.a?.length||0)+"/9","Missões concluídas: "+(p.m?.length||0)+"/6","Dias de desafio: "+(p.days?.length||0),"Dados deste navegador; não representam uma avaliação formal."];const url=URL.createObjectURL(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="relatorio-xadrez.txt";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
})();

(function movablePawn(){
const fab=document.getElementById("pf"),box=document.getElementById("pb");if(!fab||!box)return;
// The v86 navigation docks the original button; saved drag coordinates must never overlap its controls.
if(document.getElementById("personalizar-reino"))return;
let drag=null,moved=false;const clamp=(n,max)=>Math.max(8,Math.min(n,Math.max(8,max-8)));
function place(x,y){x=clamp(x,innerWidth-fab.offsetWidth);y=clamp(y,innerHeight-fab.offsetHeight);Object.assign(fab.style,{left:x+"px",top:y+"px",right:"auto",bottom:"auto"});}
fab.title="Toque para conversar";fab.setAttribute("aria-label","Peão Valente: toque para conversar");
if(resumeData.pawn)place(resumeData.pawn.x,resumeData.pawn.y);
fab.addEventListener("pointerdown",e=>{if(e.button!==0||e.pointerType==="touch")return;const r=fab.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,l:r.left,t:r.top};moved=false;fab.setPointerCapture(e.pointerId)});
fab.addEventListener("pointermove",e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>7)moved=true;if(moved){fab.classList.add("pawn-moving");place(drag.l+dx,drag.t+dy)}});
function end(){if(!drag)return;drag=null;fab.classList.remove("pawn-moving");if(moved){const r=fab.getBoundingClientRect();remember("pawn",{x:r.left,y:r.top})}}
fab.addEventListener("pointerup",end);fab.addEventListener("pointercancel",()=>{end();moved=false});fab.addEventListener("click",e=>{if(moved){e.preventDefault();e.stopImmediatePropagation();moved=false;return}requestAnimationFrame(()=>{if(fab.style.left){const r=fab.getBoundingClientRect();place(r.left,r.top)}})},true);
window.addEventListener("resize",()=>{if(fab.style.left){const r=fab.getBoundingClientRect();place(r.left,r.top)}});
})();



/* v47: ambientes independentes, sem desmontar atividades */
(function(){
const sections=Array.from(document.querySelectorAll("body > section[id]"));
const hero=document.querySelector("body > header.hero");
const nav=document.querySelector("body > nav");
const ids=new Set(sections.map(s=>s.id));
let lastRoute=null;
if("scrollRestoration" in history)history.scrollRestoration="manual";
function route(event){
  const current=location.hash||"#inicio";
  if(lastRoute===current)return;
  lastRoute=current;
  let hash=current.slice(1);try{hash=decodeURIComponent(hash)}catch(_){hash="";}
  const target=document.getElementById(hash),parent=target?.closest("section");
  const page=ids.has(hash)?hash:parent&&ids.has(parent.id)?parent.id:"inicio",home=page==="inicio";
  sections.forEach(s=>{s.hidden=home?!["jogar","mundos"].includes(s.id):s.id!==page;});
  hero.hidden=!home;
  nav.querySelectorAll("a").forEach(a=>{if(a.hash==="#"+page)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  document.body.classList.add("route-ready");
  const top=!home&&target&&target!==parent&&parent ? Math.max(0, target.getBoundingClientRect().top+window.scrollY-nav.offsetHeight-8) : 0;
  const restore=event?.type==="popstate"?event.state?.mmxScroll:undefined;
  window.scrollTo({top:Number.isFinite(restore)?restore:top,behavior:"instant"});
}
document.addEventListener("click",event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const link=event.target.closest?.('a[href^="#"]');
  if(!link||link.target||link.hasAttribute("download")||!link.hash)return;
  const id=link.hash.slice(1),target=document.getElementById(id);
  if(id!=="inicio"&&!target?.closest("section"))return;
  event.preventDefault();
  if((location.hash||"#inicio")===link.hash){
    if(link.closest("body > nav")||id==="inicio")window.scrollTo({top:0,behavior:"instant"});
    else if(target)window.mmxExperience?.reveal(target,true);
    return;
  }
  const oldURL=location.href;
  history.replaceState({...history.state,mmxScroll:window.scrollY},"");
  history.pushState(null,"",link.hash);
  window.dispatchEvent(new HashChangeEvent("hashchange",{oldURL,newURL:location.href}));
  const heading=target?.matches("h2,h3")?target:(target||hero).querySelector("h1,h2,h3");
  if(heading&&!heading.hasAttribute("tabindex"))heading.tabIndex=-1;
  heading?.focus({preventScroll:true});
});
window.addEventListener("popstate",route);window.addEventListener("hashchange",route);route();
})();

/* v57: música aprovada contínua entre sessões */
(function(){
const a=document.getElementById("audio-tema"),b=document.getElementById("musica-hero"),nav=document.querySelector("body > nav"),voice=document.getElementById("audio-peao");
if(!a||!b||!nav)return;
nav.append(b);b.classList.add("route-music");
if(voice){voice.addEventListener("play",()=>{b.disabled=true;});for(const event of ["pause","ended","error"])voice.addEventListener(event,()=>{b.disabled=false;});}

})();

/* v49: apresentações gravadas dos personagens */
(function(){
const music=document.getElementById("audio-tema"),tutor=document.getElementById("audio-peao"),control=document.getElementById("musica-hero");
const names=["rei","rainha","bispo","cavalo","torre"];const audio=new Audio();audio.preload="none";let resume=false,token=0;
function stop(){token++;audio.pause();audio.currentTime=0;if(resume&&music){resume=false;music.play().catch(()=>{});}if(control)control.disabled=false;}
document.addEventListener("mmx-stop-character",stop);window.addEventListener("hashchange",stop);audio.addEventListener("ended",stop);audio.addEventListener("error",stop);
function play(name){document.dispatchEvent(new Event("mmx-stop-experience"));if(!audio.paused&&audio.src.endsWith("voz-"+name+".mp3.mp3")){stop();return}if(name==="peao"&&tutor&&!tutor.paused){document.dispatchEvent(new Event("mmx-stop-tutor"));return}stop();document.dispatchEvent(new Event("mmx-stop-tutor"));if(name==="peao"){if(document.getElementById("pb").hidden)document.getElementById("pf").click();document.dispatchEvent(new Event("mmx-peao-intro"));return;}const run=token;resume=!!music&&!music.paused;if(resume)music.pause();if(control)control.disabled=true;audio.src="voz-"+name+".mp3.mp3";audio.play().catch(()=>{if(run===token)stop()});}
document.querySelectorAll(".hero .chars figure,#pecas .card").forEach(el=>{const img=el.querySelector("img[data-c]");if(!img)return;const name=img.dataset.c;if(!names.includes(name)&&name!=="peao")return;el.tabIndex=0;el.setAttribute("role","button");el.setAttribute("aria-label","Ouvir "+img.alt);el.style.cursor="pointer";el.addEventListener("click",()=>play(name));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();play(name)}});});
})();

