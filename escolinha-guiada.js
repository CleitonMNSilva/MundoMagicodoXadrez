(() => {
'use strict';
const {label,aulas}=EscolaGuiada;
const $=id=>document.getElementById('school-'+id);
const key='mmx-escola-guiada-2026-12-v1';
const names={P:'peão',N:'cavalo',B:'bispo',R:'torre',Q:'rainha',K:'rei'};
const assets={P:'peao',N:'cavalo',B:'bispo',R:'torre',Q:'rainha',K:'rei'};
const cols='abcdefgh';
const coords=Array.from({length:64},(_,i)=>cols[i%8]+(8-Math.floor(i/8)));
let completed=0, lesson=0, mode='explain', demoStep=0, part=0, picked=false, timer=0, done=false;
try{const v=JSON.parse(localStorage.getItem(key)||'0');if(Number.isInteger(v)&&v>=0&&v<=aulas.length)completed=v;}catch{warn('O progresso anterior não pôde ser lido.');}
const curr=()=>aulas[lesson];
const practice=()=>curr().path[part];
const name=piece=>names[piece?.toUpperCase()]||'peça';
function warn(text){$('warning').hidden=false;$('warning').textContent=text;}
function save(){try{localStorage.setItem(key,JSON.stringify(completed));}catch{warn('Este navegador não conseguiu salvar. Você pode continuar nesta página.');}}
function move(pos,from,to,prom){const p={...pos};p[to]=prom||p[from];delete p[from];return p;}
function showBoard(pos,{from,to,trail=[],interactive=false,focus,highlight=false}={}){
 const nodes=coords.map((sq,i)=>{
  const b=document.createElement('button');b.type='button';b.dataset.square=sq;
  b.className=((i%8+Math.floor(i/8))%2?'dark':'light');
  if(trail.includes(sq))b.classList.add('trail');
  if(from===sq&&highlight)b.classList.add('origin');if(to===sq)b.classList.add('target');
  const value=pos[sq], side=value&&value===value.toUpperCase()?'branca':'preta';
  let spoken=sq;
  if(value){
   const img=document.createElement('img');img.src='peca-'+side+'-'+assets[value.toUpperCase()]+'.svg';img.alt='';
   spoken+=', '+name(value)+(value.toUpperCase()==='Q'||value.toUpperCase()==='R'?(side==='branca'?' branca':' preta'):(side==='branca'?' branco':' preto'));
   b.append(img);
  }
  if(from===sq&&picked&&interactive)b.setAttribute('aria-pressed','true');
  b.setAttribute('aria-label',spoken);b.disabled=!interactive;b.tabIndex=interactive&&sq===(focus||from)?0:-1;
  const txt=document.createElement('small');txt.textContent=sq;txt.setAttribute('aria-hidden','true');b.append(txt);
  if(interactive)b.addEventListener('click',()=>choose(sq));
  return b;
 });
 $('board').replaceChildren(...nodes);
 if(focus)$('board').querySelector('[data-square="'+focus+'"]')?.focus({preventScroll:true});
}
$('board').addEventListener('keydown',e=>{
 const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[e.key];if(!delta||mode!=='practice')return;
 const i=coords.indexOf(e.target.dataset.square),j=i+delta;
 if(i<0||j<0||j>63||(Math.abs(delta)===1&&Math.floor(i/8)!==Math.floor(j/8)))return;
 e.preventDefault();e.target.tabIndex=-1;const dest=$('board').children[j];dest.tabIndex=0;dest.focus();
});
function outline(){
 $('list').replaceChildren(...aulas.map((a,i)=>{
  const li=document.createElement('li');
  if(i<=completed){const b=document.createElement('button');b.type='button';b.textContent=a.title+(i<completed?' ✓':'');if(i===lesson&&!done)b.setAttribute('aria-current','step');b.addEventListener('click',()=>open(i));li.append(b);}
  else li.textContent=a.title+' · a seguir';
  return li;
 }));
 $('progress').textContent=completed+' de '+aulas.length+' aulas';
}
function status(t){$('status').textContent=t;}
function instructor(title,t){$('step').textContent=title;$('text').textContent=t;}
function primary(t,hide=false){$('primary').textContent=t;$('primary').hidden=hide;}
function open(i,feedback='',focus=true){
 if(i<0||i>completed||i>=aulas.length)return;
 clearTimeout(timer);lesson=i;part=0;picked=false;demoStep=0;mode='explain';done=false;
 const a=curr();
 $('chapter').textContent=label[a.group]+' · Aula '+(i+1);
 $('title').textContent=a.title;$('intro').textContent=a.why;
 instructor('1. Entenda a regra','Observe a posição. O Peão Valente vai mostrar a jogada.');
 const [pos,from]=a.demo;showBoard(pos,{from,highlight:true});
 $('board').hidden=false;$('help').hidden=true;
 $('voice').pause();$('voice').hidden=i!==5;
 $('source').hidden=!a.source;$('source').replaceChildren();
 if(a.source){const l=document.createElement('a');l.textContent='Registro: '+a.source[0];l.href=a.source[1];l.target='_blank';l.rel='noopener';$('source').append(l);}
 status(feedback);primary('Ver a jogada');outline();
 if(focus)$('title').focus();
}
function demonstrate(){
 const a=curr(),[pos,from,to,paths,prom,reply]=a.demo;
 let next=move(pos,from,to,prom);mode='demo';demoStep=1;
 instructor('2. Veja como se joga',a.guide);
 showBoard(next,{from,to,trail:paths.flat(),highlight:true});
 status(reply?'Observe a resposta das pretas.':'Agora faça a jogada em outra posição.');
 primary(reply?'Ver a resposta das pretas':'Minha vez');$('primary').focus();
}
function reply(){
 const [pos,from,to,,prom,replyMove]=curr().demo;
 const next=move(move(pos,from,to,prom),...replyMove);
 demoStep=2;showBoard(next,{from:replyMove[0],to:replyMove[1],highlight:true});
 status('Agora é a sua vez de encontrar a jogada seguinte.');
 primary('Minha vez');$('primary').focus();
}
function tryNow(focus=true,feedback=''){
 mode='practice';picked=false;
 const [pos,from,,goal]=practice();
 instructor('3. Faça a jogada',goal||curr().goal);
 status(feedback||'Toque na peça branca e depois no destino.');
 showBoard(pos,{from,interactive:true,focus:focus?from:undefined});
 primary('Rever a demonstração');$('help').hidden=false;
}
function choose(sq){
 if(mode!=='practice')return;
 const a=curr(),[pos,from,allowed,,prom]=practice();
 if(!picked){
  if(sq!==from){status('Nesta jogada, procure '+({R:'a torre',Q:'a rainha'}[pos[from]]||'o '+name(pos[from]))+' em '+from+'. Toque nessa peça primeiro.');return;}
  picked=true;status('Peça escolhida. Agora toque no destino.');
  showBoard(pos,{from,interactive:true,highlight:true,focus:from});return;
 }
 if(sq===from){picked=false;status('Seleção desfeita. Toque na peça para começar.');showBoard(pos,{from,interactive:true,focus:from});return;}
 if(!allowed.includes(sq)){
  status((pos[sq]&&pos[sq]===pos[sq].toUpperCase()?'Ali tem uma peça branca. ':'Essa não é a jogada pedida. ')+a.hint+' Tente outro destino.');return;
 }
 mode='moving';primary('',true);$('help').hidden=true;showBoard(move(pos,from,sq,prom),{from,to:sq,highlight:true});
 if(part+1<a.path.length){
  status('Isso! Agora pratique a captura.');
  timer=setTimeout(()=>{part++;tryNow(true,'Avanço certo. Agora pratique a captura.');},950);
  return;
 }
 if(lesson===completed){completed++;save();outline();}
 status('Acertou! '+a.prize);
 timer=setTimeout(()=>{
  if(lesson+1<aulas.length)open(lesson+1,'Acertou na aula anterior. '+a.prize);
  else finish();
 },1100);
}
function finish(){
 clearTimeout(timer);done=true;mode='finished';$('chapter').textContent='Trilha concluída';
 $('title').textContent='Você completou a primeira trilha!';
 $('intro').textContent='Você aprendeu a mover as peças, abriu partidas, estudou dois jogos clássicos e praticou como pensar antes de jogar.';
 instructor('Leve isso para a sua partida','Antes de tocar numa peça, procure uma ameaça, escolha duas jogadas possíveis e compare.');
 $('board').hidden=true;$('voice').hidden=true;$('help').hidden=true;$('source').hidden=true;
 status('Use a trilha de aulas abaixo para revisar.');primary('Rever a primeira aula');outline();$('title').focus();
}
$('primary').addEventListener('click',()=>{
 if(mode==='practice'){picked=false;$('help').hidden=true;demonstrate();}
 else if(mode==='explain')demonstrate();
 else if(mode==='demo'&&demoStep===1&&curr().demo[5])reply();
 else if(mode==='demo')tryNow();
 else if(mode==='finished')open(0);
});
$('help').addEventListener('click',()=>{if(mode==='practice')status(curr().hint);});
if(completed>=aulas.length)finish();else open(completed,'',false);
})();
