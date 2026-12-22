(()=>{'use strict';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const reward=(msg)=>{window.mmxExperience?.cue("correct");if(typeof celebrateVictory==='function')celebrateVictory(msg,'star')},enc=()=>typeof mmxIncentivo==='function'?mmxIncentivo():'Tente novamente!';
function world(id,names,draw){
 const root=document.getElementById(id),key='mmx40-'+id;if(!root)return;
 let state=load(key,{mode:0,steps:{}});if(!state||typeof state!=='object')state={mode:0,steps:{}};
 if(!names[state.mode])state.mode=0;
 if(!state.steps||typeof state.steps!=='object')state.steps={};
 for(const k of Object.keys(state.steps))if(!Number.isSafeInteger(state.steps[k])||state.steps[k]<0)delete state.steps[k];
 let lastSteps=JSON.stringify(state.steps);
 const persist=()=>{save(key,state);const next=JSON.stringify(state.steps);if(next!==lastSteps){lastSteps=next;try{window.MMXPass?.track(localStorage)}catch{}}};
 const guidance={
  'matrix-world':'Observe a linha (de cima para baixo) e a coluna (da esquerda para a direita). Toque onde elas se encontram.',
  'logic-world':'Escolha uma aventura. Experimente as setas, observe o caminho e corrija seu plano.',
  'finance-world':'Tudo aqui é uma simulação. Você pode tentar, desfazer e aprender sem gastar dinheiro real.'
 };
 function render(){
  root.innerHTML='<nav aria-label="Escolha sua aventura"></nav><aside class="world-guide"><img src="personagem-peao.webp" alt=""><div><strong>Peão Valente</strong><span></span></div></aside><div class="scene"></div>';
  const nav=root.firstChild,scene=root.lastChild;
  root.querySelector('.world-guide span').textContent=guidance[id];
  names.forEach((name,i)=>{const b=button(nav,name,()=>{if(state.mode!==i){state.mode=i;persist();render();root.querySelector('nav button[aria-pressed=true]')?.focus({preventScroll:true})}});b.setAttribute('aria-pressed',String(i===state.mode))});
  draw(scene,state,persist,render);
 }render()
}
function button(root,label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;root.append(b);return b}
function say(root,text){root.querySelector('output').textContent=text}
const learning=(scope,code)=>window.mmxPeaoContext?.record(scope,code);
function step(s){return s.steps[s.mode]||0}function advance(s,persist,render,msg){s.steps[s.mode]=step(s)+1;persist();reward(msg);render()}
const themes=[['🚢 Frota das Torres','🌊','⛵','#a5e2ff'],['🎨 Mosaico Encantado','⬜','🟪','#e8d9ff'],['💎 Cristais da Coroa','🌴','💎','#bde9a1'],['🔎 Rastros do Cavaleiro','🔍','🐾','#ffe0aa']];
world('matrix-world',themes.map(x=>x[0]),(r,s,p,render)=>{
 const [name,empty,found,color]=themes[s.mode],n=[3,4,8].includes(s.size)?s.size:3,k=step(s);
 const target=(k*7+Math.floor(k/(n*n))+s.mode*3)%(n*n),row=Math.floor(target/n)+1,col=target%n+1;
 r.innerHTML=`<h3>${name}</h3><p>Encontre a casa indicada. ${k} descobertas neste mundo.</p>
 <div class="matrix-tools"><label>Tabuleiro <select aria-label="Tamanho do tabuleiro"><option value="3">3 × 3</option><option value="4">4 × 4</option><option value="8">8 × 8</option></select></label><button type="button" class="matrix-hint" aria-pressed="false">💡 Mostrar caminho</button></div>
 <div class="matrix-target" aria-label="Coordenada da missão"><span>Linha ${row}</span><span>Coluna ${col}</span></div><div class="tiles" role="group" aria-label="Mapa de linhas e colunas"></div><output aria-live="polite">Toque na casa em que a linha e a coluna se cruzam.</output>`;
 const select=r.querySelector('select');select.value=n;select.onchange=()=>{s.size=Number(select.value);p();render()};
 const grid=r.querySelector('.tiles'),hint=r.querySelector('.matrix-hint');
 grid.style.gridTemplateColumns=`repeat(${n+1},minmax(0,1fr))`;
 grid.style.setProperty('--tile',color);
 let locked=false,showHint=false;
 hint.onclick=()=>{showHint=!showHint;hint.setAttribute('aria-pressed',String(showHint));hint.textContent=showHint?'Ocultar caminho':'💡 Mostrar caminho';grid.querySelectorAll('button').forEach(b=>{b.classList.toggle('row-hint',showHint&&Number(b.dataset.row)===row);b.classList.toggle('col-hint',showHint&&Number(b.dataset.col)===col)});say(r,showHint?'Verde marca a linha; dourado marca a coluna. Procure o cruzamento.':'Agora tente localizar sem a dica.')};
 for(let y=0;y<=n;y++)for(let x=0;x<=n;x++){
  if(!y||!x){const a=document.createElement('span');a.textContent=y||x||'↘';grid.append(a);continue}
  const idx=(y-1)*n+x-1;
  const painted=s.mode===1&&Array.from({length:Math.min(k,n*n)},(_,j)=>(j*7+Math.floor(j/(n*n))+3)%(n*n)).includes(idx);
  const b=button(grid,painted?found:empty,()=>{
    if(locked)return;grid.querySelectorAll('.miss').forEach(a=>a.classList.remove('miss'));
    if(idx!==target){learning('matrix',y===row?'matrix-column':'matrix-row');b.classList.add('miss');window.MMXAudio?.cue('retry');say(r,y!==row?`Você tocou na linha ${y}. Procure a linha ${row}.`:`Linha certa! Agora procure a coluna ${col}.`);return}
    locked=true;learning('matrix',null);b.textContent=found;b.classList.add('found');grid.querySelectorAll('button').forEach(x=>x.disabled=true);hint.disabled=select.disabled=true;
    say(r,`Encontrou! Linha ${row}, coluna ${col}. Próxima missão em instantes.`);s.steps[s.mode]=k+1;p();reward('Missão encontrada!');
    setTimeout(()=>{if(r.isConnected)render()},1000)
  });b.dataset.row=y;b.dataset.col=x;b.setAttribute('aria-label',`Linha ${y}, coluna ${x}`)
 }
});
const logicNames=['🤖 Robô do Castelo','🔎 Segredos da Torre','🌈 Códigos do Bispo','🧠 Enigma da Dama','🧩 Caminhos do Rei','📖 Portais do Destino'];
world('logic-world',logicNames,(r,s,p,render)=>{const k=step(s);if(s.mode===0||s.mode===4){const goal=[3,7,11][k%3],blocks=[5,6,9];
const planning=s.mode===4;
const arrows=[['↑',-4,'Subir'],['→',1,'Direita'],['↓',4,'Descer'],['←',-1,'Esquerda']];
function barrier(pos,d){
 const t=pos+d;
 if(t<0||t>15||Math.abs(d)===1&&(pos>>2)!==(t>>2))return 'Aqui acaba o mapa.';
 return blocks.includes(t)?'Uma pedra bloqueia esse passo.':'';
}
function hintFrom(pos){
 const queue=[[pos,null]],seen=new Set([pos]);
 for(const [at,first] of queue){
  if(at===goal)return first;
  for(const a of arrows){
   const next=at+a[1];
   if(!barrier(at,a[1])&&!seen.has(next)){seen.add(next);queue.push([next,first||a]);}
  }
 }
}
const mode=s.mode;
learning("logica",null);
s.commands??={};
let path=[12],moves=[],locked=false;
for(const symbol of s.commands[mode]||[]){
 const a=arrows.find(v=>v[0]===symbol),pos=path.at(-1);
 if(!a||barrier(pos,a[1])||pos===goal)break;
 path.push(pos+a[1]);moves.push(symbol);
}
r.classList.add('robot-game');
r.innerHTML='<h3></h3><p class="robot-task"></p><output aria-live="polite"></output><div class="robot-grid" role="group" aria-label="Mapa do robô"></div><div class="robot-arrows"></div><div class="robot-tools"></div><p class="robot-history"></p>';
if(!planning&&path.at(-1)===goal){moves.pop();path.pop()}
const find=sel=>r.querySelector(sel),grid=find('.robot-grid'),controls=find('.robot-arrows'),tools=find('.robot-tools');
find('h3').textContent=(planning?'Planeje o caminho':'Leve o robô até a taça')+' · '+(k+1);
find('.robot-task').textContent=planning?'Monte a rota com as setas. A pegada mostra onde o robô vai parar.':'Toque na casa amarela ou na seta amarela.';
const cells=Array.from({length:16},(_,i)=>{
 const cell=button(grid,'',()=>{
  if(locked)return;
  const pos=path.at(-1),a=arrows.find(v=>pos+v[1]===i&&!barrier(pos,v[1]));
  if(a)walk(a);else guide(blocks.includes(i)?'É uma pedra. ':i===pos?'Você está aqui. ':'Uma casa por vez. ');
 });
 return cell;
});
const buttons=arrows.map(a=>{
 const b=button(controls,a[0],()=>walk(a));b.setAttribute('aria-label',a[2]);
 const label=document.createElement('small');label.textContent=a[2];b.append(label);return b;
});
let guided=k===0;
const undo=button(tools,'↶ Voltar 1',()=>{if(!locked&&moves.length){path.pop();moves.pop();refresh('Passo desfeito. ')}});
const clue=button(tools,'💡 Dica',()=>{guided=true;refresh('')});
const reset=button(tools,'Recomeçar',()=>{if(!locked){path=[12];moves=[];refresh('')}});
const run=planning?button(tools,'▶ Executar',execute):null;
function paint(index=path.length-1,preview=planning&&!locked){
 const pos=path[index];
 cells.forEach((cell,i)=>{
  const rock=blocks.includes(i),here=i===pos,robot=preview?i===12:here;
  cell.className=rock?'rock':here?'here':i===goal?'cup':path.slice(0,index).includes(i)?'trail':'grass';
  cell.textContent=here&&i===goal?(preview?'🏆':'🥳'):robot?'🤖':here?'👣':rock?'🪨':i===goal?'🏆':cell.className==='trail'?'•':'';
  cell.setAttribute('aria-label','Linha '+(1+(i>>2))+', coluna '+(1+i%4)+', '+(robot?'robô':rock?'pedra':i===goal?'taça':here?'pegada':'caminho'));
 });
 buttons.forEach((b,i)=>{b.classList.remove('suggest');b.disabled=locked||planning&&pos===goal;b.classList.toggle('blocked',!!barrier(pos,arrows[i][1]))});
 undo.disabled=reset.disabled=locked||!moves.length;clue.disabled=locked;
 if(run){run.disabled=locked||!moves.length;run.classList.remove('suggest')}
 find('.robot-history').textContent=moves.length?'Passos ('+moves.length+') '+moves.slice(-8).join(' '):'';
}
function guide(prefix){
 if(locked)return;
 const pos=path.at(-1),a=hintFrom(pos);
 if(!a){if(run)run.classList.add('suggest');say(r,'A rota chega à taça! Toque em Executar.');return}
 buttons[arrows.indexOf(a)].classList.add('suggest');
 const target=cells[pos+a[1]];
 target.classList.add('suggest');
 if(pos+a[1]!==goal&&!(planning&&pos+a[1]===12))target.textContent=a[0];
 else if(pos+a[1]===goal)target.textContent='🏆';
 target.setAttribute('aria-label','Próximo passo. '+a[2]);
 say(r,prefix+(pos+a[1]===goal?'Toque na taça!':('Toque em '+a[0]+' '+a[2]+'.')));
}
function refresh(prefix){
 if(!planning)find('.robot-task').textContent=guided||!moves.length?'🤖 Siga a seta amarela até a taça 🏆':'Ande uma casa por vez. Evite as pedras.';
 s.commands[mode]=moves.slice();p();paint();
 if(path.at(-1)===goal&&!planning){win();return}
 if(guided||prefix||!moves.length||path.at(-1)===goal)guide(prefix);
 else say(r,prefix+(planning?'Adicione outra seta ou toque em Executar.':'Qual é o próximo passo?'));
}
function walk(a){
 if(locked)return;
 const pos=path.at(-1),error=barrier(pos,a[1]);
 if(pos===goal){guide('');return}
 if(error){guide(error+' ');return}
 moves.push(a[0]);path.push(pos+a[1]);window.MMXAudio?.cue('move');refresh('');
}
function win(){
 locked=true;paint();say(r,'Você chegou à taça! 🏆');
 delete s.commands[mode];s.steps[mode]=k+1;p();reward('Caminho descoberto!');
 setTimeout(()=>{if(r.isConnected)render()},1500);
}
function execute(){
 if(locked||!moves.length)return;
 locked=true;let i=0;
 function tick(){
  if(!r.isConnected)return;
  if(r.closest('section[hidden]')){locked=false;refresh('');return}
  paint(i,false);say(r,'Passo '+i+' de '+moves.length);
  if(i<moves.length){i++;setTimeout(tick,420);return}
  if(path.at(-1)===goal)win();
  else{locked=false;paint();guide('Falta um pouco. ')}
 }
 tick();
}
refresh('');
return}
let q,opts,correct;if(s.mode===2){const a=k%7+1,d=k%4+2;q=`Qual número completa a sequência: ${a}, ${a+d}, ${a+2*d}, ?`;opts=[a+3*d,a+3*d+1,a+2*d];correct=0}else if(s.mode===1){const names=['Lia','Beto','Ana'];const who=k%3;q=`O baú foi aberto por ${names[who]} ou ${names[(who+1)%3]}. ${names[(who+1)%3]} estava na biblioteca. Quem abriu o baú?`;opts=names;correct=who}else if(s.mode===3){const colors=['azul','verde','vermelho'];const c=k%3;q=`O escudo não é ${colors[(c+1)%3]} nem ${colors[(c+2)%3]}. Qual é sua cor?`;opts=colors;correct=c}else{const rain=k%2===0;q=`Se chover, vamos ao castelo. Senão, vamos ao jardim. Hoje ${rain?'chove':'não chove'}. Para onde vamos?`;opts=['Castelo','Jardim','Mar'];correct=rain?0:1}const art={1:'torre',2:'bispo',3:'rainha',5:'rei'}[s.mode];
 const preview=s.mode===2?'<div class="logic-pattern" aria-label="Sequência numérica">'+q.match(/\d+/g).slice(0,3).map(x=>'<span>'+x+'</span>').join('')+'<span>?</span></div>':'';
 r.innerHTML=`<h3>${logicNames[s.mode]}</h3><div class="logic-puzzle"><img src="personagem-${art}.webp" alt=""><div><p>${q}</p>${preview}</div></div><div class="choices"></div><output aria-live="polite">Observe as pistas e escolha uma resposta.</output>`;for(let j=0;j<opts.length;j++){const i=(j+k)%opts.length;button(r.querySelector('.choices'),String(opts[i]),()=>{if(i===correct){learning('logica',null);advance(s,p,render,'Mistério resolvido!');}else {if(s.mode===2||s.mode===5)learning('logica',s.mode===2?'logic-sequence':'logic-condition');say(r,enc());}})}});
world('finance-world',['🫙 Cofres da Coroa','🛒 Feira dos Peões','🏪 Oficina de Moedas','🏦 Cofrinho dos Sonhos'],(r,s,p,render)=>{
 const money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
 const nonnegative=v=>Number.isSafeInteger(v)&&v>=0;
 if(!Array.isArray(s.pots)||s.pots.length!==3||!s.pots.every(nonnegative)||s.pots.reduce((a,b)=>a+b,0)>20)s.pots=[0,0,0];
 if(!Array.isArray(s.cart)||s.cart.length!==3||!s.cart.every(nonnegative)||s.cart.reduce((a,b,i)=>a+b*[2,4,8][i],0)>20)s.cart=[0,0,0];
 if(!s.shop||!nonnegative(s.shop.cash)||!nonnegative(s.shop.stock))s.shop={cash:10,stock:0};
 if(!s.bank||!nonnegative(s.bank.balance)||!nonnegative(s.bank.week))s.bank={balance:0,week:0};
 const refresh=()=>{p();render()},next=(msg)=>{s.steps[s.mode]=step(s)+1;p();reward(msg)},output='<output role="status" aria-live="polite"></output>';
 const stats=items=>'<div class="finance-summary">'+items.map(([name,value])=>`<div class="finance-stat"><span>${name}</span><strong>${value}</strong></div>`).join('')+'</div>';
 const bar=values=>'<div class="finance-track" aria-hidden="true">'+values.map(value=>`<span style="width:${Math.min(100,Math.max(0,value))}%"></span>`).join('')+'</div>';
 const main=(label,fn)=>{const b=button(r,label,fn);b.classList.add('finance-primary');return b};
 const mode=s.mode;
 if(mode===0){
  const left=20-s.pots.reduce((a,b)=>a+b,0);
  r.innerHTML=`<h3>Cofres da Coroa</h3><p>Você recebeu R$ 20. Distribua as moedas entre gastar, guardar e ajudar.</p>${stats([['Carteira',money(left)],['Guardado',money(s.pots[1])],['Distribuído',money(20-left)]])}${bar(s.pots.map(v=>v*5))}<div class="pots"></div>${output}`;
  ['🛍️ Gastar','🏦 Guardar','🤝 Ajudar'].forEach((name,i)=>{const a=document.createElement('div');a.innerHTML=`<b>${name}</b><div class="jar"><span style="height:${s.pots[i]*5}%"></span><b>${money(s.pots[i])}</b></div>`;r.querySelector('.pots').append(a);
   const plus=button(a,'+ 1',()=>{if(left>0){s.pots[i]++;refresh()}}),minus=button(a,'− 1',()=>{if(s.pots[i]>0){s.pots[i]--;refresh()}});
   plus.setAttribute('aria-label','Adicionar um real em '+name);minus.setAttribute('aria-label','Retirar um real de '+name);plus.disabled=left===0;minus.disabled=s.pots[i]===0});
  main('Concluir planejamento',()=>{if(left){say(r,'Ainda restam '+money(left)+' na carteira. Distribua tudo antes de concluir.');return}if(!s.pots[1]){say(r,'Experimente guardar pelo menos uma moeda para um objetivo futuro.');return}if(!s.potDone){s.potDone=true;next('Dinheiro organizado!')}say(r,'Você planejou todos os R$ 20 e reservou '+money(s.pots[1])+' para depois.');p()});
  button(r,'Nova distribuição',()=>{s.pots=[0,0,0];s.potDone=false;refresh()});
  return
 }
 if(mode===1){
  const prices=[2,4,8],names=['Maçã','Pão','Livro'],icons=['🍎','🍞','📚'],total=s.cart.reduce((a,b,i)=>a+b*prices[i],0);
  r.innerHTML=`<h3>Feira dos Peões</h3><p>Missão: compre 1 maçã e 1 pão e mantenha pelo menos R$ 10.</p>${stats([['Orçamento',money(20)],['Carrinho',money(total)],['Disponível',money(20-total)]])}${bar([total*5])}<div class="choices"></div>${output}`;
  names.forEach((name,i)=>{const card=document.createElement('div');card.className='finance-product';card.innerHTML=`<span class="product-icon" aria-hidden="true">${icons[i]}</span><strong>${name}</strong><small>${money(prices[i])} · ${s.cart[i]} no carrinho</small>`;r.querySelector('.choices').append(card);
    const plus=button(card,'+ 1',()=>{if(total+prices[i]<=20){learning('financas',null);s.cart[i]++;refresh()}else{learning('financas','market-budget');say(r,'Não cabe no orçamento!')}}),minus=button(card,'− 1',()=>{if(s.cart[i]){learning('financas',null);s.cart[i]--;refresh()}});
    plus.setAttribute('aria-label','Adicionar '+name);minus.setAttribute('aria-label','Retirar '+name);plus.disabled=total+prices[i]>20;minus.disabled=!s.cart[i]});
  main('Passar no caixa',()=>{if(s.cart[0]!==1||s.cart[1]!==1){learning('financas','market-quantity');say(r,'A lista pede exatamente 1 maçã e 1 pão. Ajuste o carrinho.');return}if(total>10){learning('financas','market-budget');say(r,'Precisam sobrar pelo menos R$ 10. Retire o que não está na lista.');return}learning('financas',null);if(!s.cartDone){s.cartDone=true;next('Guardião do orçamento!')}say(r,'Compra planejada! Sobram '+money(20-total)+'.')});
  button(r,'Nova compra',()=>{s.cart=[0,0,0];s.cartDone=false;refresh()});return
 }
 if(mode===2){
  const a=s.shop,profit=a.cash+a.stock*2-10;
  r.innerHTML=`<h3>Minha pequena loja</h3><p>Compre cada produto por R$ 2 e venda por R$ 3. Cada venda gera R$ 1 de lucro bruto, sem outras despesas nesta simulação.</p><div class="finance-visual" aria-hidden="true">🏪 📦</div>${stats([['Caixa',money(a.cash)],['Estoque',a.stock+' un.'],['Lucro bruto',money(profit)]])}<div class="choices"></div>${output}`;
  button(r.querySelector('.choices'),'📦 Comprar por R$ 2',()=>{if(a.cash>=2){a.cash-=2;a.stock++;refresh()}}).disabled=a.cash<2;
  button(r.querySelector('.choices'),'🪙 Vender por R$ 3',()=>{if(a.stock){a.stock--;a.cash+=3;next('Venda realizada!');refresh()}}).disabled=!a.stock;
  button(r,'Nova loja',()=>{s.shop={cash:10,stock:0};refresh()});return
 }
 const a=s.bank;
 r.innerHTML=`<h3>Meu objetivo: R$ 12,00</h3><p>Guarde R$ 2 a cada semana. A cada três semanas ganha R$ 1 de bônus fictício. Não é rendimento real.</p><div class="finance-visual" aria-hidden="true">🏦 🪙</div>${stats([['Semana',a.week],['Cofrinho',money(a.balance)],['Faltam',money(Math.max(0,12-a.balance))]])}${bar([a.balance/12*100])}${output}`;
 main('Simular próxima semana',()=>{const before=a.balance;a.week++;a.balance+=2;if(a.week%3===0)a.balance++;if(before<12&&a.balance>=12)next('Objetivo alcançado!');refresh()});
 button(r,'Novo objetivo',()=>{s.bank={balance:0,week:0};refresh()});
 if(a.balance>=12)say(r,'Meta alcançada! Você guardou dinheiro aos poucos.');
});
})();
