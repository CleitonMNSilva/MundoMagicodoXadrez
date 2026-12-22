(() => {
 'use strict';
 const stages=JornadaFases;
 const names=['Peão Valente','Rainha','Rei','Bispo','Cavalo','Torre'];
 const ids=['peao','rainha','rei','bispo','cavalo','torre'];
 const voices=['ElevenLabs_audio_elevenlabs-v4_Olá, pequeno ca_2026-12-03T05_22_23.mp3','voz-rainha.mp3.mp3','voz-rei.mp3.mp3','voz-bispo.mp3.mp3','voz-cavalo.mp3.mp3','voz-torre.mp3.mp3'];
 const realms=['Reino dos Peões','Floresta dos Cavalos','Vale dos Bispos','Fortaleza das Torres','Castelo da Rainha','Reino do Rei','Mundo dos Números','Reino dos Detetives','Vila Dourada','Império dos Campeões'];
 const topics=['Conheça as casas, as peças e como elas se movem.','Saltos e movimentos.','Capturas e diagonais.','Movimentos em linha reta.','Estratégia.','Passos seguros com o rei.','Matemática e matrizes.','Lógica e raciocínio.','Educação financeira.','Ataques duplos com o cavalo.'];
 const key='mmx-jornada-mapa-piloto-v1';
 const $=id=>document.getElementById(id);
 const empty=()=>({avatar:0,progress:[]});
 let data=empty(),active=null,attempts=0,hintUsed=false,finished=false,view='map',storageOK=true,advanceTimer=0;
 function warns(s){$('storage').hidden=false;$('storage').textContent=s;}
 try {
   const raw=localStorage.getItem(key);
   if(raw){
     const value=JSON.parse(raw);
     if(!value || !Array.isArray(value.progress)) throw Error('progresso');
     if(Number.isInteger(value.avatar)&&value.avatar>=0&&value.avatar<names.length)data.avatar=value.avatar;
     for(let i=0;i<Math.min(value.progress.length,stages.length);i++){
       const r=value.progress[i]; if(!r||r.id!==i+1||!Number.isInteger(r.stars)||r.stars<1||r.stars>3||!Number.isFinite(r.at)||r.at<0||r.at>Date.now()+86400000)break;
       data.progress.push({id:r.id,stars:r.stars,at:r.at});
     }
   }
 } catch{warns('Não foi possível ler o progresso salvo. Você pode jogar normalmente.');}
 function save(){
   try{localStorage.setItem(key,JSON.stringify(data));window.MMXPass?.track(localStorage);}catch{storageOK=false;warns('O navegador não conseguiu guardar este progresso. Ele pode sumir ao fechar a página.');}
 }
 const total=()=>data.progress.length;
 const max=()=>Math.min(total()+1,stages.length);
 const xp=rows=>rows.length*50;
 const format=n=>n.toLocaleString('pt-BR');
 function el(tag,text,cls){const a=document.createElement(tag);if(text!==undefined)a.textContent=text;if(cls)a.className=cls;return a;}
 function setAvatar(){
   $('hero-avatar').src='personagem-'+ids[data.avatar]+'.webp';
   $('hero-avatar').alt=names[data.avatar];
   Array.from($('avatar-list').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===data.avatar?'true':'false'));
 }
 names.forEach((name,i)=>{
   const b=el('button');b.type='button';const img=el('img');img.src='personagem-'+ids[i]+'.webp';img.alt='';b.append(img,el('span',name));b.addEventListener('click',()=>{
     data.avatar=i;save();setAvatar();$('avatar-status').textContent=name+' acompanha sua jornada.';
     $('voice').pause();$('voice').src=voices[i];$('voice').hidden=false;if(window.MMXAudio?.allowed('voice')!==false)$('voice').play().catch(()=>{});
   });$('avatar-list').append(b);
 });
 realms.forEach((name,i)=>{const o=el('option',name+' · '+(i*100+1)+'–'+format((i+1)*100));o.value=i;$('realm').append(o);});
 function renderMap(){
   const r=Number($('realm').value)||0;
   $('realm-description').textContent=topics[r];
   $('map-xp').textContent=format(xp(data.progress))+' XP';
   $('continue').textContent=total()===stages.length?'Rever a última fase':total()?'Continuar na fase '+max():'Começar a fase 1';
   const nodes=[];
   for(let n=r*100+1;n<=(r+1)*100;n++){
     const li=el('li');let node;
     if(n>stages.length){node=el('span',n+' · —','future');node.setAttribute('aria-label','Fase '+n+', em preparo');}
     else{
       const done=n<=total(),lock=n>max();
       node=el('button',n+' '+(done?'★':lock?'🔒':'●'),done?'done':lock?'locked':'current');node.type='button';node.disabled=lock;
       node.setAttribute('aria-label','Fase '+n+': '+stages[n-1].title+(done?', concluída':lock?', bloqueada':', próxima'));
       node.addEventListener('click',()=>open(n));
     }
     li.append(node);nodes.push(li);
   }
   $('map').replaceChildren(...nodes);
 }
 function recap(){
   const now=new Date(), mode=$('period').value;let start=0;
   if(mode==='year')start=+new Date(now.getFullYear(),0,1);
   if(mode==='month')start=+new Date(now.getFullYear(),now.getMonth(),1);
   if(mode==='week')start=+new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+6)%7);
   const rows=data.progress.filter(r=>r.at>=start&&r.at<=+now);
   const cards=[];
   const distinctDays=new Set(rows.map(r=>new Date(r.at).toLocaleDateString('pt-BR'))).size;
   const milestones=rows.filter(r=>r.id===24||r.id%100===0),medal=milestones.length;
   for(const [label,n] of [['Fases concluídas',rows.length],['XP conquistado',xp(rows)],['Estrelas',rows.reduce((a,b)=>a+b.stars,0)],['Dias com conquistas',distinctDays],['Medalhas',medal]]){
     const card=el('article');card.append(el('strong',format(n)),el('span',label));cards.push(card);
   }
   $('recap-cards').replaceChildren(...cards);
   $('recap-message').textContent=medal?'🏅 Última medalha do período na fase '+milestones.at(-1).id+'!':rows.length?'O Peão Valente diz: cada regra que você aprendeu abre um caminho novo.':'Nenhuma fase concluída neste período. Seu primeiro passo está no mapa.';
   $('recap-message').classList.toggle('medal',medal);
 }
 function show(next,focus=true){
   clearTimeout(advanceTimer);advanceTimer=0;
   view=next;$('game').hidden=next!=='game';
   for(const item of ['map','avatars','recap'])$('view-'+item).hidden=next!==item;
   if(next!=='avatars')$('voice').pause();
   document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===next?'true':'false'));
   if(next==='map'){$('realm').value=String(Math.floor((max()-1)/100));renderMap();}if(next==='recap')recap();
   if(focus){const heading=$(next==='game'?'game-title':next+'-title');heading.focus({preventScroll:true});window.mmxExperience?.reveal(heading,true);}
 }
 document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.view)));
 $('realm').addEventListener('change',renderMap);$('period').addEventListener('change',recap);
 $('continue').addEventListener('click',()=>open(max()));$('game-back').addEventListener('click',()=>show('map'));
 $('print-recap').addEventListener('click',()=>window.print());
 $('reset').addEventListener('click',()=>{
   if(window.confirm('Apagar apenas as fases, estrelas e personagem desta Jornada neste navegador?')){
     data=empty();save();setAvatar();recap();$('recap-message').textContent='Progresso desta Jornada apagado.';
   }
 });
 const pnames={peao:'peão',cavalo:'cavalo',torre:'torre',bispo:'bispo',rainha:'rainha',rei:'rei'};
 const files='abcdefgh';
 function board(moved=null){
   const tiles=[], extra={...(active.pieces||{})};
   if(active.from)extra[moved||active.from]='branca-'+active.piece;
   for(let rank=8;rank>=1;rank--) for(let f=0;f<8;f++){
     const sq=files[f]+rank, piece=extra[sq], marked=(active.marks||[]).includes(sq);
     const b=el('button',undefined, (f+rank)%2?'dark':'light');b.type='button';b.dataset.square=sq;
     if(!moved&&active.from===sq)b.classList.add('origin');
     if(marked&&!moved)b.classList.add('mark');
     if(moved===sq)b.classList.add('target');
     let desc=sq;
     if(piece){const [side,p]=piece.split('-');const img=el('img');img.src='peca-'+piece+'.svg?v=10';img.alt='';b.append(img);desc+=', '+pnames[p]+' '+(side==='branca'?'das brancas':'das pretas');}
     if(marked&&!moved)desc+=', destino marcado';
     if(!moved&&active.from===sq)desc+=', peça que vai mover';
     b.setAttribute('aria-label',desc);b.append(el('small',sq));b.disabled=finished;b.addEventListener('click',()=>answer(sq));tiles.push(b);
   }
   $('board').replaceChildren(...tiles);
 }
 function open(n){
   if(!Number.isInteger(n)||n<1||n>max()||n>stages.length)return;
   const wasGame=view==='game',ux=window.mmxExperience,anchor=wasGame?ux?.anchor($('board')):null;
   $('episode').hidden=true;active=stages[n-1];attempts=0;hintUsed=false;finished=false;
   $('game-title').textContent='Fase '+n+' · '+active.title;
   $('lesson').textContent=active.lesson;$('task').textContent=active.task;
   $('hint').textContent=active.hint;$('hint').hidden=true;$('hint-button').hidden=false;
   $('game-status').textContent=n<=total()?'Modo treino: esta fase já deu XP.':'';
   $('advance').hidden=true;board();show('game',!wasGame);
   if(wasGame&&ux&&!ux.restore($('board'),anchor))ux.reveal($('task'));
 }
 function hint(){if(finished)return;hintUsed=true;$('hint').hidden=false;}
 $('hint-button').addEventListener('click',hint);
 const stories=[
  ['O mapa perdido','O Peão achou um mapa com 64 casas.','Cada lance revela um trecho da estrada.','O mapa mostrou uma trilha na floresta!'],
  ['A ponte quebrada','Faísca encontrou um riacho na trilha.','Dois passos e uma curva. Que salto!','Do outro lado, uma luz pisca no vale.'],
  ['O espelho do vale','O Bispo viu um raio de luz no espelho.','O brilho seguiu pela diagonal.','A luz revelou o portão da fortaleza.'],
  ['A chave da torre','Uma chave apareceu no corredor.','A Torre seguiu em linha reta até ela.','A porta se abriu para o castelo!'],
  ['A estrela escondida','A Rainha perdeu uma estrela da coroa.','Procurou nas retas e nas diagonais.','Achou! Agora o salão está iluminado.'],
  ['O caminho do rei','O Rei precisa atravessar o salão.','Um passo por vez, sempre em segurança.','Na saída, ele encontrou um livro.'],
  ['O livro de números','O livro guardava um enigma de números.','O Peão contou as casas com cuidado.','A resposta revelou uma pista secreta!'],
  ['As pegadas','De quem são as marcas no chão?','As pegadas desenham um L.','É o Faísca! Ele leva uma carta à vila.'],
  ['A festa da vila','A carta convida todos para uma festa.','A turma juntou moedas para a decoração.','As bandeirinhas já estão prontas!'],
  ['O último salto','Falta acender duas estrelas no céu.','Faísca encontrou um salto que alcança as duas.','O reino inteiro festeja com você!']
 ];
 function episode(n){
  const box=$('episode'),index=Math.floor((n-1)/100),story=stories[index],part=n%100===0?3:n%100<=33?1:2;
  const avatar=el('img');avatar.alt='';avatar.src='personagem-'+ids[[0,4,3,5,1,2,0,4,0,4][index]]+'.webp';
  box.replaceChildren(avatar,el('strong',story[0]),el('p',story[part]));
  box.hidden=false;
 }
 function answer(sq){
   if(finished||view!=='game')return;
   if(sq===active.from){$('game-status').textContent='Agora toque na casa de destino.';return;}
   if(!active.answers.includes(sq)){
     window.mmxExperience?.cue("retry");attempts++;$('game-status').textContent='Ainda não. Veja a pista e tente outra casa.';hint();return;
   }
   const fresh=active.id===total()+1;
   if(fresh){data.progress.push({id:active.id,stars:!hintUsed?3:attempts<=1?2:1,at:Date.now()});save();}
   if(fresh&&[1,50,0].includes(active.id%100))episode(active.id);
   window.mmxExperience?.cue("correct");finished=true;board(active.from?sq:null);
   if(!active.from)$('board').querySelector('[data-square="'+sq+'"]').classList.add('target');
   $('game-status').textContent=(fresh?'Fase concluída! +50 XP.':'Você acertou no treino! O XP não foi contado de novo.')+(fresh&&active.id===24?' Medalha Guardião do Primeiro Caminho!':fresh&&active.id%100===0?' 🏅 Reino concluído!':'');
   const last=active.id===stages.length, id=active.id;
   $('game-status').textContent+=last?' Suas conquistas vão abrir automaticamente.':' A próxima fase começa automaticamente.';
   $('hint-button').hidden=true;$('advance').hidden=false;$('advance').textContent=last?'Ver conquistas agora':'Próxima fase agora';
   // Stories stay visible longer. An explicit navigation cancels the pending advance.
   advanceTimer=setTimeout(()=>{if(view==='game'&&finished&&active.id===id)advance();},!$('episode').hidden?3500:1600);
 }
 function advance(){
   if(view!=='game'||!finished||!active)return;
   clearTimeout(advanceTimer);advanceTimer=0;
   if(active.id<stages.length)open(active.id+1);
   else{$('period').value='all';show('recap');}
 }
 $('advance').addEventListener('click',advance);
 setAvatar();show('map',false);
})();

