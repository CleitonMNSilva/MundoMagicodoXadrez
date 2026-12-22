(()=>{
'use strict';
const P=window.MMXPass,E=window.MMXMotor,bank=window.MMXDesafios,$=id=>document.getElementById(id);
let store;try{store=localStorage}catch{store={getItem:()=>null,setItem:()=>{throw Error('armazenamento')}}};
const fmt=n=>n.toLocaleString('pt-BR'),el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
const icons={xadrez:'♞',estrategia:'♜',logica:'🧩',matematica:'∑',programacao:'⌘',financas:'◉'};
const links={xadrez:['Praticar no tabuleiro','index.html#escola'],estrategia:['Praticar aberturas','escolinha-guiada.html'],logica:['Reino da lógica','index.html#logica'],matematica:['Laboratório de matrizes','index.html#matrix-lab'],programacao:['Desafio do robô','index.html#logica'],financas:['Vila financeira','index.html#financas']};
let d=P.load(store),active=null,position=null,selected=-1,turn=0,usedHint=false,hadError=false,done=false,timer=0,epoch=0,mateStep=false,shownHint=false,hintCount=0;
const skillItems=k=>bank.filter(x=>x.skill===k),solved=item=>!!d.results[item.id]?.first;
function saved(ok){if(!ok)$('storage').hidden=false;}
function load(){d=P.load(store);return P.snapshot(store,d);}
function drawDashboard(){
 const s=load(),rank=P.rank(d);
 $('school').textContent=fmt(s.school)+'/30';$('journey').textContent=fmt(s.journey)+'/1.000';$('xp').textContent=fmt(s.xp)+' XP conquistado';
 $('challenges').textContent=s.challenges+'/24';$('independent').textContent=s.independent+' desafios concluídos sem pista';
 $('games').textContent=fmt(s.games);$('game-detail').textContent=s.games?d.games.won+' vitórias · '+d.games.drawn+' empates · '+d.games.lost+' derrotas':'Resultados registrados a partir da versão 82';
 $('arena-count').textContent=s.challenges+'/24';
 $('levels').replaceChildren(...P.LEVELS.map((name,i)=>{
  const count=bank.filter(x=>x.level===i+1&&solved(x)).length;
  const li=el('li'),info=el('div'),status=el('span',count+'/6','tag');
  if(i===rank)li.classList.add('current');if(count===6)li.classList.add('done');
  info.append(el('strong',name),el('small',i===rank?(count===6?'Nível concluído':'Seu nível recomendado'):count===6?'Nível concluído':'Disponível para praticar'));
  li.append(el('span',['♙','♞','♜','♛'][i],'level-icon'),info,status);return li;
 }));
 $('skills').replaceChildren(...Object.entries(P.SKILLS).map(([k,name])=>{
  const x=skillItems(k),count=x.filter(solved).length,card=el('article',undefined,'skill');
  const head=el('div',undefined,'skill-title');head.append(el('span',icons[k]),el('strong',name));
  const line=el('div',undefined,'skill-data');line.append(el('span','Desafios únicos'),el('strong',count+'/4'));
  const bar=el('progress');bar.max=4;bar.value=count;bar.setAttribute('aria-label',name+': '+count+' de 4 desafios');
  const evidence={xadrez:s.practice+' aulas práticas · '+s.journeyBySkill.xadrez+' fases de xadrez',estrategia:s.guided+' aulas guiadas · '+s.games+' partidas registradas',logica:s.logic+' atividades · '+s.journeyBySkill.logica+' fases',matematica:s.matrix+' atividades de matrizes · '+s.journeyBySkill.matematica+' fases',programacao:s.coding?'1 caso de programação resolvido':'Explore o robô e as condições em Python',financas:s.finance+' atividades · '+s.journeyBySkill.financas+' fases'}[k];
  const link=el('a',links[k][0]+' →');link.href=links[k][1];
  card.append(head,line,bar,el('small',evidence),link);return card;
 }));
 $('history').replaceChildren(...d.history.slice(-6).reverse().map(r=>{
  const a=el('article');const date=new Date(r.at);
  a.append(el('strong',date.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})),el('span',r.school+' aulas · '+fmt(r.journey)+' fases · '+r.challenges+' desafios únicos · '+fmt(r.worlds)+' atividades · '+fmt(r.games)+' partidas'));
  return a;
 }));
 if(!d.history.length)$('history').append(el('p','Seu primeiro registro aparecerá quando o progresso puder ser guardado.'));
 document.documentElement.dataset.experience=d.mode;
 for(const b of $('styles').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.mode===d.mode));
}
function list(){
 $('challenge-list').replaceChildren(...bank.map(item=>{
  const b=el('button',item.level+' · '+P.SKILLS[item.skill]+(solved(item)?' ✓':''));b.type='button';b.setAttribute('aria-current',String(item.id===active?.id));b.title=item.title;b.onclick=()=>open(item,true);return b;
 }));
}
function recommendation(){
 const level=$('difficulty').value;
 if(level==='auto')return P.suggested(d,bank);
 const arr=bank.filter(x=>x.level===Number(level));return arr.find(x=>!solved(x))||arr[0];
}
function nextItem(){
 if(!active)return recommendation();
 const level=$('difficulty').value;
 const group=level==='auto'?bank:bank.filter(x=>x.level===Number(level));
 const idx=group.indexOf(active);
 const trail=[...group.slice(idx+1),...group.slice(0,idx+1)];return trail.find(x=>!solved(x))||(level==='auto'?P.suggested(d,bank):trail[0])||bank[0];
}
const guideButton=$('peao-guide'), guideAudio=$('peao-guide-audio'), guideStatus=$('peao-guide-status');
let guideClip=null,lastAutoClip=null;
function autoGuide(){if(!guideClip||!guideAudio||!guideButton||!window.MMXAudio?.isUnlocked()||window.MMXAudio.allowed('voice')===false||!guideAudio.paused||guideClip.src===lastAutoClip)return;lastAutoClip=guideClip.src;guideButton.click()}
document.addEventListener('mmx-audio-unlocked',()=>queueMicrotask(autoGuide));
function stopGuide(){if(!guideAudio||!guideButton)return;guideAudio.pause();if(guideAudio.readyState)guideAudio.currentTime=0;guideButton.textContent=guideClip?'🔊 Resumo do Peão: '+guideClip.topic:'🔊 Ouvir resumo do Peão';}
if(guideButton&&guideAudio){
 guideButton.onclick=()=>{if(!guideAudio.paused){stopGuide();return}if(!guideClip||window.MMXAudio?.allowed('voice')===false)return;window.mmxExperience?.stop();guideAudio.src=guideClip.src;guideButton.textContent='⏹ Parar voz do Peão';guideStatus.textContent='Resumo gravado da regra; a orientação específica está escrita acima.';guideAudio.play().catch(()=>{stopGuide();guideStatus.textContent='A gravação original não abriu.'});};
 guideAudio.addEventListener('ended',stopGuide);guideAudio.addEventListener('error',()=>{stopGuide();guideStatus.textContent='A gravação original não abriu.'});
 document.addEventListener('mmx-stop-experience',stopGuide);window.addEventListener('hashchange',stopGuide);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopGuide()});
}
function open(item,focus=false){
 clearTimeout(timer);epoch++;window.mmxExperience?.stop();active=item;stopGuide();guideClip=window.mmxVoiceGuide?.forArena(item.id)||null;if(guideButton){guideButton.hidden=!guideClip;guideButton.textContent=guideClip?'🔊 Resumo do Peão: '+guideClip.topic:'🔊 Ouvir resumo do Peão';guideStatus.textContent='';}position=item.position?E.position(item.position):null;selected=-1;turn=0;usedHint=false;hadError=false;done=false;mateStep=false;shownHint=false;hintCount=0;
 $('challenge-meta').textContent=P.SKILLS[item.skill]+' · Nível '+item.level+(solved(item)?' · Revisão':'');
 $('challenge-title').textContent=item.title;$('challenge-task').textContent=item.prompt;$('challenge-code').hidden=!item.code;$('challenge-code').textContent=item.code||'';
 $('challenge-feedback').textContent='';$('hint').disabled=false;$('next').hidden=true;$('challenge-board').hidden=!position;
 $('challenge-options').hidden=!!position;$('challenge-options').replaceChildren();
 if(position){drawBoard();}else item.options.forEach((option,i)=>{
   const b=el('button',option);b.type='button';b.onclick=()=>choice(i,b);$('challenge-options').append(b);
 });
 list();if(focus)queueMicrotask(autoGuide);if(focus){$('challenge-title').focus({preventScroll:true});window.mmxExperience?.reveal($('challenge-title'));}
}
function success(){
 if(done)return;done=true;$('hint').disabled=true;
 const r=P.attempt(store,active.id,true,usedHint||hadError);
 saved(r.saved);window.mmxExperience?.cue('correct');
 drawDashboard();list();
 const all=P.snapshot(store,d).challenges===bank.length,level=$('difficulty').value,levelComplete=level!=='auto'&&bank.filter(x=>x.level===Number(level)).every(solved);
 $('challenge-feedback').textContent=(r.fresh?'Conquista registrada! ':'Boa revisão! ')+active.explain+(all?' Você completou os 24 desafios da Arena!':levelComplete?' Você concluiu este nível. Escolha outro para continuar.':' Próximo desafio em instantes.');
 $('next').hidden=all||levelComplete;
 if(all||levelComplete)return;
 const e=epoch;timer=setTimeout(()=>{if(e===epoch&&done&&!document.hidden)open(nextItem(),true)},3300);
}
function error(text){hadError=true;const r=P.attempt(store,active.id,false);saved(r.saved);window.mmxExperience?.cue('retry');$('challenge-feedback').textContent=text||'Ainda não. Leia a pergunta, pense em outra opção e tente de novo.';}
function choice(i,b){if(done)return;
 if(i!==active.correct){b.classList.add('wrong');error('Ainda não. '+active.hint);usedHint=true;return;}
 b.classList.add('correct');for(const x of $('challenge-options').children)x.disabled=true;success();
}
const names={K:'rei',Q:'rainha',R:'torre',B:'bispo',N:'cavalo',P:'peao'};
function validGoal(s,m){
 const goal=active.goal;
 if(goal.startsWith('capture:'))return E.coord(m.t)===goal.split(':')[1]&&!!s.b[m.t]&&s.b[m.f]==='B';
 if(goal.startsWith('fork:')){
  const n=E.make(s,m),q=E.index(goal.split(':')[1]),dr=Math.abs((m.t>>3)-(q>>3)),df=Math.abs((m.t%8)-(q%8));
  return s.b[m.f]==='N'&&E.inCheck(n)&&dr*dr+df*df===5;
 }
 if(goal==='mate1'||mateStep)return E.mate(E.make(s,m));
 return E.mateIn2(s,m);
}
function drawBoard(){
 if(!position)return;const board=$('challenge-board'),legal=done?[]:E.legal(position),targets=legal.filter(m=>m.f===selected).map(m=>m.t);
 const goals=shownHint?legal.filter(m=>validGoal(position,m)):[];const hinted=goals.flatMap(m=>hintCount>=3?[m.f,m.t]:[m.f]);
 const nodes=position.b.map((p,i)=>{
  const b=el('button',undefined,((i%8+(i>>3))%2?'dark':'light'));b.type='button';b.dataset.square=E.coord(i);b.disabled=done;
  if(selected===i)b.classList.add('selected');if(targets.includes(i))b.classList.add('legal');if(hinted.includes(i))b.classList.add('hint');
  if(p){const img=el('img');img.alt='';img.src='peca-'+(E.isW(p)?'branca':'preta')+'-'+names[p.toUpperCase()]+'.svg?v=10';b.append(img);}
  b.append(el('span',E.coord(i)));b.setAttribute('aria-label',E.coord(i)+(p?', '+names[p.toUpperCase()]+' '+(E.isW(p)?'branca':'preta'):', vazia'));
  b.setAttribute('aria-pressed',String(selected===i));b.onclick=()=>tap(i);
  return b;
 });board.replaceChildren(...nodes);
}
function tap(i){
 if(done||!position||turn)return;window.mmxExperience?.cue('tap');
 const p=position.b[i];
 if(p&&E.isW(p)){selected=i;drawBoard();$('challenge-feedback').textContent='Escolha a casa de destino.';return;}
 if(selected<0){$('challenge-feedback').textContent='Primeiro toque em uma peça branca.';return;}
 const moves=E.legal(position).filter(m=>m.f===selected&&m.t===i);
 if(!moves.length){error('Esse movimento não é legal. Confira os destinos marcados e proteja o rei.');return;}
 const m=moves.find(m=>m.promotion==='Q')||moves[0];
 if(!validGoal(position,m)){error('É um lance legal, mas ainda não cumpre o objetivo. Observe a posição e tente outra casa.');return;}
 position=E.make(position,m);selected=-1;shownHint=false;hintCount=0;
 if(active.goal==='mate2'&&!mateStep){
  mateStep=true;turn=1;drawBoard();$('challenge-task').textContent='Boa primeira jogada! Veja a resposta preta e encontre o xeque-mate.';
  $('challenge-feedback').textContent='O primeiro lance força mate. Agora as pretas respondem.';
  const e=epoch;
  timer=setTimeout(()=>{if(e!==epoch)return;const replies=E.legal(position);position=E.make(position,replies[0]);turn=0;drawBoard();$('challenge-feedback').textContent='As brancas jogam. Dê o xeque-mate.';window.mmxExperience?.cue('move');},850);
  return;
 }
 success();drawBoard();
}
$('hint').onclick=()=>{
 if(done||turn)return;usedHint=true;hintCount++;
 let advice=mateStep?'Procure uma jogada de dama que dê xeque e não deixe nenhuma fuga.':active.hint;
 if(position&&hintCount>=2){shownHint=true;const m=E.legal(position).find(m=>validGoal(position,m));if(m){const from=E.coord(m.f),to=E.coord(m.t);advice+=' '+(hintCount>=3?'Experimente '+from+' → '+to+'.':'Observe a peça destacada em '+from+'.');}drawBoard();}
 $('challenge-feedback').textContent='Peão Valente: '+advice;
};
$('listen').onclick=()=>{stopGuide();window.mmxExperience?.speech($('challenge-task').textContent+(active.code?' '+active.code:''),{manual:true,onError:()=>{if(guideStatus)guideStatus.textContent='O leitor do aparelho não está disponível. A instrução continua escrita.'}});};
$('next').onclick=()=>open(nextItem(),true);
$('difficulty').onchange=()=>open(recommendation(),false);
for(const b of $('styles').querySelectorAll('button'))b.onclick=()=>{saved(P.setMode(store,b.dataset.mode));drawDashboard();$('style-status').textContent='Visual salvo. Suas conquistas continuam as mesmas.';};
$('download').onclick=()=>{
 const s=load(),r={versao:85,registradoEm:new Date().toISOString(),estilo:d.mode,nivel:P.LEVELS[P.rank(d)],conquistas:s,resultados:d.results,partidas:d.games,historico:d.history};
 const url=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'}));const a=el('a');a.download='passaporte-mundo-magico.json';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
window.addEventListener('storage',()=>{drawDashboard();list();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)drawDashboard();});
saved(P.track(store));drawDashboard();open(recommendation());
})();

