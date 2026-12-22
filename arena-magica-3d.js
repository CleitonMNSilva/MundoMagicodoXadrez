/* Arena 3D experimental. Motor e personagens já pertencem ao MMX. */
(function(root){
'use strict';
const M=typeof module==='object'?require('./motor82.js'):root.MMXMotor;
const names={p:'Peão',n:'Cavalo',b:'Bispo',r:'Torre',q:'Rainha',k:'Rei'};
const assetNames={p:'peao',n:'cavalo',b:'bispo',r:'torre',q:'rainha',k:'rei'};
const rivals=[['Peão Valente','peao'],['Bispo Sorriso','bispo'],['Cavalo Faísca','cavalo'],['Rei Sábio','rei']];
const value={p:100,n:320,b:330,r:500,q:900,k:0};
const start=()=>({b:'rnbqkbnrpppppppp'.split('').concat(Array(32).fill(''),'PPPPPPPPRNBQKBNR'.split('')),t:'w',c:'KQkq',e:-1,h:0});
const side=t=>t==='w'?'Brancas':'Pretas';
function classify(before,m,after){
 const end=M.status(after),who=side(before.t),op=side(after.t),captured=before.b[m.t]||(m.x==='e'?(before.t==='w'?'p':'P'):'');
 if(end==='mate')return {kind:'mate',symbol:'🏆',label:'Xeque-mate',text:who+' venceram! Cada partida é uma nova lição. Parabéns pelo esforço!'};
 if(end)return {kind:'draw',symbol:'🤝',label:'Empate',text:end==='stale'?'Rei sem jogadas legais, mas sem xeque. É empate por afogamento!':'Partida empatada. Muito bem por chegar até aqui!'};
 if(M.inCheck(after))return {kind:'check',symbol:'!',label:'Xeque',text:who+' deram xeque! '+op+' precisam proteger seu rei.'+(m.promotion?' O peão também foi promovido.':'')+(captured?' Houve captura.':'')};
 if(m.promotion)return {kind:'promotion',symbol:'✨',label:'Promoção',text:'Que transformação! O peão virou '+names[m.promotion.toLowerCase()].toLowerCase()+'.'};
 if(captured)return {kind:'capture',symbol:'✦',label:'Captura',text:who+' capturaram uma peça: '+names[captured.toLowerCase()].toLowerCase()+'. Observe a resposta!'};
 if(m.x==='c')return {kind:'castle',symbol:'♜',label:'Roque',text:'Roque realizado! Rei e torre se moveram para proteger o rei.'};
 if(M.legal(after).some(x=>x.t===m.t || x.x==='e' && x.t+(after.t==='w'?8:-8)===m.t))return {kind:'danger',symbol:'!',label:'Peça ameaçada',text:'A peça que '+who.toLowerCase()+' moveram pode ser capturada. Observe as ameaças!'};
 return {kind:'move',symbol:'✓',label:'Jogada válida',text:who+' moveram '+names[before.b[m.f].toLowerCase()].toLowerCase()+' de '+M.coord(m.f)+' para '+M.coord(m.t)+'. Muito bem, pense na próxima jogada!'};
}
function evalS(s){let score=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const k=p.toLowerCase(),center=3.5-Math.max(Math.abs(i%8-3.5),Math.abs((i>>3)-3.5));score+=(M.isW(p)?1:-1)*(value[k]+(k==='k'?0:center*5));}return (s.t==='w'?1:-1)*score;}
function search(s,d,a,b){const moves=M.legal(s);if(!moves.length)return M.inCheck(s)?-100000-d:0;if(d===0)return evalS(s);let best=-Infinity;for(const m of moves.sort((x,y)=>(value[s.b[y.t]?.toLowerCase()]||0)-(value[s.b[x.t]?.toLowerCase()]||0))){const v=-search(M.make(s,m),d-1,-b,-a);best=Math.max(best,v);a=Math.max(a,v);if(a>=b)break;}return best;}
function choose(s,level,random=Math.random){const moves=M.legal(s);if(!moves.length)return null;if(level===0)return moves[Math.floor(random()*moves.length)];let best=-Infinity,result=moves[0];for(const m of moves){const v=-search(M.make(s,m),level-1,-Infinity,Infinity)+(level===1?random()*15:0);if(v>best){best=v;result=m;}}return result;}
function key(s){return s.b.map(p=>p||'.').join('')+s.t+s.c+(s.e!==-1&&M.legal(s).some(m=>m.x==='e')?s.e:-1);}
function canClaim(s){if(s.h>=100)return true;let count=0;const k=key(s);for(let prev=s;prev;prev=prev.previous)if(key(prev)===k)count++;return count>=3;}
const api={start,classify,choose,canClaim};
if(typeof module==='object'){module.exports=api;return;}
const $=id=>document.getElementById(id),board=$('board'),promo=$('promotion'),cells=[];
let state=start(),selected=null,options=[],last=null,hinted=[],records=[],timer=null,epoch=0,over=false,level='0',sound=false,audioCtx=null,voice=null;
const READY={kind:'ready',symbol:'✦',label:'Pronto para a aventura',text:'Vamos jogar! Toque em uma peça branca para ver suas casas possíveis.'};
// Adicionar somente arquivos aprovados, já gravados na voz original do Peão Valente.
// Nenhuma chamada externa, síntese vocal ou chave de API.
const approvedVoice=Object.freeze({});
const images=root.MMXArenaAssets||{};
const asset=p=>images[p]||p;
const pieceSrc=p=>asset('peca-'+(M.isW(p)?'branca':'preta')+'-'+assetNames[p.toLowerCase()]+'.svg');
function stopVoice(){if(voice){voice.pause();voice=null;}}
function cue(kind){if(!sound)return;stopVoice();if(approvedVoice[kind]){voice=new Audio(asset(approvedVoice[kind]));voice.play().catch(()=>{});}
 if(!audioCtx||audioCtx.state!=='running')return;
 const tones={move:[440],capture:[520,660],check:[330,440],danger:[300,260],promotion:[440,550,660],castle:[350,520],mate:[440,550,660,880],draw:[440,330]}[kind]||[440];
 tones.forEach((hz,i)=>{const t=audioCtx.currentTime+i*.075,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.055,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(audioCtx.destination);o.start(t);o.stop(t+.13);});
}
function react(r,play=true){$('coach').textContent=r.text;$('emotion').textContent=r.symbol;$('reaction-label').textContent=r.label;const card=$('reaction');card.dataset.event=r.kind;card.classList.remove('pulse');void card.offsetWidth;card.classList.add('pulse');if(play)cue(r.kind);}
function rivalReaction(event,mover){
 const r=$('rival'),icon=$('rival-emotion');
 const opponentMoved=mover==='b',local=level==='local';
 const text=local?{'mate':'Fim da partida!','draw':'Partida empatada!','check':'Rei em xeque!','capture':'Uma peça foi capturada.','promotion':'Uma nova peça no tabuleiro!','castle':'Roque realizado!','danger':'Uma peça está ameaçada.'}[event.kind]:
 {'mate':opponentMoved?'Foi uma boa partida! Vamos aprender juntos.':'Parabéns! Você encontrou o xeque-mate!','draw':'Empatamos! Foi uma grande partida.','check':opponentMoved?'Xeque! Procure uma defesa.':'Uau! Preciso proteger meu rei!','capture':opponentMoved?'Consegui capturar uma peça.':'Você capturou uma das minhas peças!','promotion':opponentMoved?'Meu peão se transformou!':'Seu peão chegou até o outro lado!','castle':'O rei está mais protegido!','danger':'Atenção às peças ameaçadas!'}[event.kind];
 if(text)$('rival-status').textContent=text;
 r.dataset.event=event.kind;icon.textContent=event.symbol;
 r.classList.remove('rival-pulse');void r.offsetWidth;r.classList.add('rival-pulse');
}
function render(){
 const k=state.b.indexOf(state.t==='w'?'K':'k'),check=M.inCheck(state);
 const legalTargets=new Map(options.map(m=>[m.t,m]));
 cells.forEach((cell,i)=>{
  const p=state.b[i],m=legalTargets.get(i),img=cell.querySelector('img');
  cell.classList.toggle('selected',i===selected);cell.classList.toggle('target',!!m);cell.classList.toggle('capture',!!m&&(!!p||m.x==='e'));
  cell.classList.toggle('last',last?.includes(i)||false);cell.classList.toggle('check',check&&i===k);cell.classList.toggle('hinted',hinted.includes(i));
  cell.classList.toggle('moving',last?.[1]===i);
  if(img.dataset.p!==p){img.dataset.p=p;if(p){img.src=pieceSrc(p);img.hidden=false;}else{img.removeAttribute('src');img.hidden=true;}}
  cell.setAttribute('aria-label',M.coord(i)+(p?' — '+names[p.toLowerCase()]+(M.isW(p)?' branco':' preto'):' — vazia')+(m?' — destino permitido':''));
  cell.setAttribute('aria-pressed',String(i===selected));cell.setAttribute('aria-disabled',String(over||level!=='local'&&state.t==='b'));
 });
 $('turn').textContent=over?'Partida encerrada':(level==='local'?'Vez das '+side(state.t).toLowerCase():state.t==='w'?'Sua vez · brancas':'Adversário pensando…')+(check&&!over?' · XEQUE':'');
 $('move-count').textContent=records.length+' '+(records.length===1?'lance':'lances');
 $('hint').disabled=over||level!=='local'&&state.t==='b';$('undo').disabled=!records.length;$('claim').hidden=over||level!=='local'&&state.t==='b'||!canClaim(state);
 $('rival-status').textContent=over?'Partida concluída.':level==='local'?'Vez das '+side(state.t).toLowerCase()+'.':state.t==='b'?'Estou pensando…':'Esperando sua jogada.';
 const cap={w:[],b:[]};for(const r of records){const p=r.before.b[r.m.t]||(r.m.x==='e'?(r.before.t==='w'?'p':'P'):'');if(p)cap[r.before.t].push(({p:'♟',n:'♞',b:'♝',r:'♜',q:'♛'})[p.toLowerCase()]);}
 $('white-captures').textContent=cap.w.join(' ')||'—';$('black-captures').textContent=cap.b.join(' ')||'—';
 $('history').replaceChildren();if(!records.length){const li=document.createElement('li');li.className='empty';li.textContent='Sua aventura começa aqui.';$('history').append(li);}
 else for(const r of records.slice(-6).reverse()){const li=document.createElement('li');li.textContent=side(r.before.t)+' · '+M.coord(r.m.f)+' → '+M.coord(r.m.t)+(r.event.kind==='move'?'':' · '+r.event.label);$('history').append(li);}
}
function cancelPending(){epoch++;clearTimeout(timer);timer=null;stopVoice();if(promo.open)promo.close();}
function schedule(){if(over||level==='local'||state.t!=='b')return;const ticket=epoch;timer=setTimeout(()=>{timer=null;if(ticket!==epoch||over||state.t!=='b')return;const m=choose(state,Number(level));if(m)commit(m);},850);}
function commit(m){
 const allowed=M.legal(state).find(x=>x.f===m.f&&x.t===m.t&&x.promotion===m.promotion);if(!allowed||over)return;
 const before=state;state=M.make(before,allowed);const event=classify(before,allowed,state);records.push({before,m:allowed,event});last=[allowed.f,allowed.t];selected=null;options=[];hinted=[];over=!!M.status(state);
 render();const moved=cells[allowed.t];moved.style.setProperty('--dx',((allowed.f%8)-(allowed.t%8))*108+'%');moved.style.setProperty('--dy',((allowed.f>>3)-(allowed.t>>3))*108+'%');moved.classList.remove('moving');void moved.offsetWidth;moved.classList.add('moving');react(event);rivalReaction(event,before.t);schedule();
}
function click(i){
 if(over||level!=='local'&&state.t==='b'||promo.open)return;
 const moves=options.filter(x=>x.t===i);
 if(moves.length){if(moves[0].promotion){$('promo-options').replaceChildren();for(const m of moves){const b=document.createElement('button'),im=document.createElement('img');im.src=pieceSrc(state.t==='w'?m.promotion:m.promotion.toLowerCase());im.alt='';b.append(im,names[m.promotion.toLowerCase()]);b.onclick=()=>{promo.close();commit(m)};$('promo-options').append(b);}promo.showModal();return;}commit(moves[0]);return;}
 const p=state.b[i];if(selected===i){selected=null;options=[];hinted=[];render();return;}
 if(p&&M.isW(p)===(state.t==='w')){selected=i;hinted=[];options=M.legal(state).filter(m=>m.f===i);render();react({kind:'ready',symbol:'✦',label:names[p.toLowerCase()],text:options.length?'Toque em uma casa marcada para mover sua peça.':'Essa peça não pode se mover agora. Experimente outra.'},false);}
 else if(selected!==null)react({kind:'ready',symbol:'✦',label:'Tente novamente',text:'Essa casa não é permitida. Escolha uma casa marcada.'},false);
}
function reset(){cancelPending();state=start();selected=null;options=[];last=null;hinted=[];records=[];over=false;level=$('opponent').value;const r=level==='local'?['Dois jogadores','rei']:rivals[Number(level)];$('rival-name').textContent=r[0];$('rival-image').src=asset('personagem-'+r[1]+'.webp');$('mascot').src=asset('personagem-peao.webp');render();react(READY,false);$('rival').dataset.event='ready';$('rival-emotion').textContent='✦';}
for(let i=0;i<64;i++){const b=document.createElement('button');b.type='button';b.className='sq '+(((i>>3)+(i%8))%2?'dark':'light');b.dataset.square=M.coord(i);const img=document.createElement('img');img.className='piece';img.alt='';img.hidden=true;img.dataset.p='';b.append(img);if(i%8===0){const span=document.createElement('span');span.className='coord';span.textContent=8-(i>>3);b.append(span);}if(i>=56){const span=document.createElement('span');span.className='coord file';span.textContent='abcdefgh'[i%8];b.append(span);}b.onclick=()=>click(i);cells.push(b);board.append(b);}
$('opponent').onchange=()=>{if(records.length&&!confirm('Iniciar outra partida com este adversário?')){$('opponent').value=level;return;}reset();};
$('new').onclick=()=>{if(over||!records.length||confirm('Recomeçar a partida?'))reset();};
$('undo').onclick=()=>{if(!records.length)return;cancelPending();let r=records.pop();state=r.before;if(level!=='local'&&state.t==='b'&&records.length){r=records.pop();state=r.before;}last=records.length?[records.at(-1).m.f,records.at(-1).m.t]:null;selected=null;options=[];hinted=[];over=false;render();react({kind:'ready',symbol:'↶',label:'Jogada desfeita',text:'Agora você pode tentar outra estratégia.'},false);schedule();};
$('hint').onclick=()=>{if(over||level!=='local'&&state.t==='b')return;const m=choose(state,2,()=>0);if(!m)return;selected=m.f;options=M.legal(state).filter(x=>x.f===m.f);hinted=[m.f,m.t];render();react({kind:'ready',symbol:'✦',label:'Dica do Peão',text:'Experimente '+names[state.b[m.f].toLowerCase()].toLowerCase()+' de '+M.coord(m.f)+' para '+M.coord(m.t)+'. É uma opção, não a única!'},false);};
$('claim').onclick=()=>{if(over||!canClaim(state))return;cancelPending();over=true;render();react({kind:'draw',symbol:'🤝',label:'Empate',text:'Empate solicitado por repetição da posição ou regra dos 50 lances.'});};
$('cancel-promo').onclick=()=>promo.close();
function style(mode){document.body.classList.toggle('classic',mode==='classic');$('classic').setAttribute('aria-pressed',String(mode==='classic'));$('magic').setAttribute('aria-pressed',String(mode==='magic'));}
$('magic').onclick=()=>style('magic');$('classic').onclick=()=>style('classic');
$('sound').onclick=async()=>{sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));$('sound').textContent=sound?'♪ Som ligado':'♪ Som desligado';if(!sound){stopVoice();if(audioCtx?.state==='running')audioCtx.suspend().catch(()=>{});return;}try{audioCtx??=new (root.AudioContext||root.webkitAudioContext)();await audioCtx.resume();cue('move');}catch{}};
reset();
})(typeof globalThis!=='undefined'?globalThis:this);

