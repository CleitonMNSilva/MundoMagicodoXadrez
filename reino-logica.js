(() => {
 'use strict';
 const $=id=>document.getElementById('rc-'+id);
 const root=$('case');
 if(!root)return;
 const tests=[
   {id:'wind',name:'O vento',seal:false,bell:true,opened:false,clue:'O vento tocou o sino. Ninguém tinha o selo. Mesmo assim, a porta abriu.'},
   {id:'knight',name:'Cavalinho',seal:true,bell:false,opened:false,clue:'Cavalinho mostrou o selo, mas não tocou o sino. Mesmo assim, a porta abriu.'},
   {id:'rook',name:'A Torre',seal:true,bell:true,opened:true,clue:'A Torre mostrou o selo e tocou o sino. A porta abriu.'},
   {id:'quiet',name:'Pátio vazio',seal:false,bell:false,opened:false}
 ];
 const read=new Set();
 let demo=0, practice='', operator='or', mode='blocks', running=false, run=0;
 const evalRule=(op,seal,bell)=>op==='and'?seal&&bell:seal||bell;
 const visible=(id,show)=>{$(id).hidden=!show;};
 const text=(id,value)=>{$(id).textContent=value;};
 const focus=id=>$(id).focus({preventScroll:true});
 function caption(title,subtitle){
   const a=document.createElement('strong'),b=document.createElement('span');a.textContent=title;b.textContent=subtitle;
   $('caption').replaceChildren(a,b);
 }
 function stage(open,bell){
   $('scene').dataset.door=open?'open':'closed';
   delete $('scene').dataset.bell;
   if(bell){void $('scene').offsetWidth;$('scene').dataset.bell='ring';}
 }
 function showTest(t,opened){
   stage(opened,t.bell);
   caption(t.name+': porta '+(opened?'aberta':'fechada')+'.',
     (t.seal?'Com selo':'Sem selo')+' · '+(t.bell?'Sino tocou':'Sino não tocou'));
 }
 function press(group,key,val){
   for(const b of $(group).querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset[key]===val));
 }
 function setOp(v){
   operator=v;
   press('op-buttons','op',v);
   if($('operator').value!==v)$('operator').value=v;
   text('current-block',v==='and'?'E':v==='or'?'OU':'?');
 }
 function setMode(v){
   mode=v;
   for(const m of ['blocks','python']){
     $(m+'-mode').setAttribute('aria-pressed',String(m===v));visible(m,m===v);
   }
 }
 function enableUI(yes){
   for(const b of root.querySelectorAll('#rc-op-buttons button, #rc-blocks-mode, #rc-python-mode, #rc-operator, #rc-test, #rc-hint'))b.disabled=!yes;
 }
 function tip(message){
   text('feedback',message);
   text('peao',message);
 }
 function clearResults(){
   visible('solved',false);$('results').replaceChildren();text('feedback','');
 }
 function sleep(ms){return new Promise(resolve=>setTimeout(resolve,ms))}
 const duration=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?90:425;
 async function execute(){
   if(running)return;
   const op=operator.trim();
   if(op!=='and'&&op!=='or'){tip('O Python espera and ou or nessa parte. Experimente uma dessas duas palavras.');focus('operator');return;}
   setOp(op);clearResults();
   running=true;const n=++run;enableUI(false);
   text('feedback','O robô está testando as quatro situações…');
   let passed=0;
   for(const t of tests){
     if(n!==run)return;
     const opened=evalRule(op,t.seal,t.bell),ok=opened===t.opened;
     showTest(t,opened);passed+=Number(ok);
     const item=document.createElement('li');
     item.dataset.pass=String(ok);
     const a=document.createElement('strong');a.textContent=t.name+': ';
     item.append(a, (ok?'Certo. ':'Precisa de ajuste. ')+(opened?'Abriu. ':'Ficou fechada. ')+(!ok?'Devia '+(t.opened?'abrir.':'ficar fechada.'):''));
     $('results').append(item);
     await sleep(duration());
   }
   if(n!==run)return;
   running=false;enableUI(true);
   if(passed===tests.length){
     try{localStorage.setItem('mmx-programacao-caso-v1','true');window.MMXPass?.track(localStorage)}catch{}
     tip('4 de 4 corretas. A porta só abriu quando os dois sinais aconteceram juntos!');
     visible('solved',true);focus('solved-title');
   }else{
     tip(passed+' de 4 corretas. Compare as cenas do vento e do Cavalinho. Nelas, faltava um dos sinais.');
     const item=$('results').querySelector('[data-pass=false]');
     if(item){item.tabIndex=-1;item.focus({preventScroll:true});}
   }
 }
 $('clues').addEventListener('click',e=>{
   const b=e.target.closest('[data-clue]');if(!b)return;
   const t=tests.find(x=>x.id===b.dataset.clue);if(!t)return;
   read.add(t.id);b.setAttribute('aria-pressed','true');showTest(t,true);
   text('evidence',t.clue);text('progress',read.size+' de 3 abertas');
   visible('open-lesson',read.size===3);
 });
 $('open-lesson').addEventListener('click',()=>{
   visible('investigate',false);visible('lesson',true);focus('lesson-title');window.mmxExperience?.reveal($('lesson-title'));
   text('peao','Vamos treinar com a minha lanterna. Pense no que precisa acontecer para ela acender.');
   stage(false,false);
 });
 $('demo-next').addEventListener('click',()=>{
   demo++;
   if(demo===1){
     text('example','Tem pilha, mas ninguém apertou o botão. A lanterna ficou apagada.');
     text('demo-next','Ver com os dois sinais');
   }else if(demo===2){
     $('lantern').classList.add('rc-on');text('example','Tem pilha e o botão foi apertado. Acendeu! A palavra E exige os dois sinais.');
     text('demo-next','Repetir o exemplo');
   }else{
     visible('demo-next',false);visible('repeat',true);$('lantern').classList.remove('rc-on');
     text('example','De volta ao começo: escolhemos uma regra para a mesma lanterna.');
     $('repeat-options').querySelector('button').focus({preventScroll:true});
   }
 });
 $('repeat-options').addEventListener('click',e=>{
   const b=e.target.closest('[data-practice]');if(!b)return;
   practice=b.dataset.practice;press('repeat-options','practice',practice);
   text('lesson-feedback','');visible('open-code',false);$('lantern').classList.remove('rc-on');
 });
 $('check-practice').addEventListener('click',()=>{
   if(!practice){text('lesson-feedback','Escolha E ou OU antes de testar.');return;}
   const invalid=evalRule(practice,true,false);
   $('lantern').classList.add('rc-on');
   if(invalid){
     text('lesson-feedback','Com OU, a lanterna acendeu só com a pilha. O botão ainda não foi apertado. Escolha outra regra.');
   }else{
     text('lesson-feedback','Com E, a pilha sozinha não acendeu a luz. Quando apertamos o botão também, acendeu. Você repetiu o exemplo!');
     visible('open-code',true);
   }
 });
 $('open-code').addEventListener('click',()=>{
   if(practice!=='and')return;
   visible('lesson',false);visible('program',true);focus('program-title');window.mmxExperience?.reveal($('program-title'));
   text('peao','A mesma ideia pode resolver o mistério da torre. Use as pistas para consertar a ordem.');
   caption('A ordem do robô','Compare as pistas e conserte a regra.');
 });
 for(const m of ['blocks','python'])$(m+'-mode').addEventListener('click',()=>setMode(m));
 $('op-buttons').addEventListener('click',e=>{const b=e.target.closest('[data-op]');if(b){setOp(b.dataset.op);clearResults();}});
 $('operator').addEventListener('input',e=>{setOp(e.currentTarget.value);clearResults();});
 $('test').addEventListener('click',execute);
 $('hint').addEventListener('click',()=>tip('Quando o vento tocou o sino, ninguém tinha o selo. A regra aceita um sinal só ou precisa dos dois?'));
 $('solved').addEventListener('click',e=>{if(e.target.closest('[data-finish-scene]')){showTest(tests[2],true);window.mmxExperience?.reveal($('scene'));}});
 window.addEventListener('hashchange',()=>{
   if(location.hash==='#logica')return;
   if(running){++run;running=false;enableUI(true);clearResults();stage(false,false);}
   document.body.classList.remove('rc-case-in-view');
 });
 if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
   document.body.classList.toggle('rc-case-in-view',entries.some(e=>e.isIntersecting)&&location.hash==='#logica');
 },{threshold:0}).observe(root);
 setMode(mode);
})();
