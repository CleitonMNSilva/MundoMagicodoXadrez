const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const stages=vm.runInNewContext(read('jornada-fases.js')+';JornadaFases');
const all=Array.from({length:64},(_,n)=>'abcdefgh'[n%8]+(1+(n>>3)));
const jump=(a,b)=>Math.abs((a.charCodeAt(0)-b.charCodeAt(0))*(a[1]-b[1]))===2;
assert.equal(stages.length,1000);
const seen=new Set();
for(const [i,s] of stages.entries()){
 assert.equal(s.id,i+1);
 assert(s.answers.length&&s.answers.every(a=>all.includes(a)));
 const key=JSON.stringify([s.title,s.task,s.pieces]);assert(!seen.has(key),s.id);seen.add(key);
 if(i<24)continue;
 const a=s.from,b=s.answers[0];
 if(i>=900){
  const solutions=all.filter(t=>jump(a,t)&&Object.keys(s.pieces).every(z=>jump(t,z)));
  assert.equal(solutions.join(),b);
 }else if(i<600){
  const x=Math.abs(a.charCodeAt(0)-b.charCodeAt(0)),y=Math.abs(a[1]-b[1]);
  assert(a!==b&&({peao:b[1]-a[1]===1&&x<=1,cavalo:jump(a,b),bispo:x===y,torre:x*y===0,rainha:x*y===0||x===y,rei:Math.max(x,y)===1})[s.piece],s.id);
  for(const [sq,p] of Object.entries(s.pieces))if(p==='preta-torre')assert(sq[0]!==b[0]&&sq[1]!==b[1]);
 }else if(i<700){
  const [,from,n,dir]=s.task.match(/em (\w\d).*? (\d) passo.* (direita|esquerda|cima|baixo)/);
  assert.equal(all.indexOf(b),all.indexOf(from)+n*({direita:1,esquerda:-1,cima:8,baixo:-8})[dir]);
 }else if(i<800){
  const v=s.task.replace('?',b).match(/[a-h]\d/g).map(t=>all.indexOf(t));assert.equal(v[2]-v[1],v[1]-v[0]);
 }else{
  const [cash,cost]=s.task.match(/\d+/g);assert.equal(cash-cost,+b[1]);
 }
}
console.log('1000 fases distintas, 976 novos exercícios conferidos');
const ids={};
class Element{
 constructor(){this.dataset={};this.classList={add(){},remove(){}};this.style={setProperty(){}}}
 addEventListener(k,fn){this[k]=fn}
 append(){}setAttribute(){}focus(){}pause(){}querySelector(){return null}
 replaceChildren(...a){this.children=a}
}
const context={matchMedia:()=>({matches:true}),document:{createElement:()=>new Element(),getElementById:k=>ids[k]??=new Element()},window:{matchMedia:()=>({matches:true})},localStorage:{getItem:()=>null,setItem(){}},clearTimeout(){},setTimeout(fn){fn()}};
const school=vm.runInNewContext(read('escolinha-aulas.js')+';'+read('escolinha-guiada.js').replace('if(completed>=aulas.length)finish();else open(completed,\'\',false);',`
open(0);globalThis.test={aulas,choose,practice,open,completed:()=>completed,mode:()=>mode};
`)+';test',context);
const next=()=>ids['school-primary'].click();
for(const [i,lesson] of school.aulas.entries()){
 next();next();
 const [,from,to]=lesson.demo;
 assert.equal(school.practice()[1],from);assert.equal(school.practice()[2][0],to);
 school.choose(from);school.choose(all.find(s=>s!==from&&s!==to));assert.equal(school.mode(),'practice');
 school.choose(to);assert.equal(school.mode(),'repeated');assert.equal(school.completed(),i);
 next();if(lesson.demo[5])next();
 for(const [,a,[b]] of lesson.path){school.choose(a);school.choose(b)}
 assert.equal(school.completed(),i+1);
}
console.log('15 aulas guiadas com repetição, erro e desafio');
Element.prototype.append=function(...nodes){(this.children??=[]).push(...nodes)};
Element.prototype.querySelector=function(){return new Element()};
context.document.querySelectorAll=()=>[];
Element.prototype.classList=undefined;
const create=context.document.createElement;
context.document.createElement=()=>{const el=create();el.classList.toggle=()=>{};return el};
context.document.getElementById=k=>ids[k]??=context.document.createElement();
let pending=new Map(),clock=0;
context.setTimeout=fn=>{const id=++clock;pending.set(id,fn);return id};
context.clearTimeout=id=>pending.delete(id);
const tick=()=>{for(const [id,fn] of Array.from(pending)){pending.delete(id);fn()}};
const game=vm.runInNewContext(read('jornada-fases.js')+';'+read('jornada-magica.js').replace("setAvatar();show('map',false);","setAvatar();show('map',false);globalThis.game={open,answer,total,max,recap,show,active:()=>active.id,view:()=>view,score:()=>xp(data.progress)};")+';game',context);
for(const stage of stages){
 assert.equal(game.max(),stage.id);
 game.open(stage.id+1);game.answer(stage.answers[0]);assert.equal(game.total(),stage.id-1);
 game.open(stage.id);
 game.answer(all.find(t=>t!==stage.from&&!stage.answers.includes(t)));
 assert.equal(game.total(),stage.id-1);
 game.answer(stage.answers[0]);assert.equal(game.score(),stage.id*50);
 assert.equal(ids.episode.hidden,![1,50,0].includes(stage.id%100));
 tick();
 if(stage.id<stages.length){assert.equal(game.active(),stage.id+1);assert.equal(game.view(),'game');}
 else assert.equal(game.view(),'recap');
 game.open(stage.id);game.answer(stage.answers[0]);assert.equal(game.score(),stage.id*50);
 // Navigating away before the clock fires must not pull the child out of the map.
 game.show('map');tick();assert.equal(game.view(),'map');
}
game.recap();console.log('1000 desbloqueios, erros e repetições, 50000 XP');
