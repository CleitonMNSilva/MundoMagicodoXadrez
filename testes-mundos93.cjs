const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('aventuras40.js','utf8');
class El{
 constructor(){this.children=[];this.parts={};this.dataset={};this.style={setProperty(){}};this.isConnected=true;this.classList={add(){},remove(){},toggle(){}}}
 set innerHTML(v){this.markup=v;this.children=[];this.parts={}}get innerHTML(){return this.markup}
 append(e){this.children.push(e)}querySelector(k){return this.parts[k]??=new El()}querySelectorAll(k){if(k==='button')return this.children.filter(x=>x.type==='button');return []}
 setAttribute(k,v){this[k]=v}
}
const worlds={};let wins=0;
const ctx={document:{createElement:()=>new El()},window:{MMXAudio:{cue(){}}},setTimeout:f=>f(),localStorage:{getItem:()=>null,setItem(){}},world:(id,names,draw)=>worlds[id]=draw,reward:()=>wins++,learning(){},step:s=>s.steps[s.mode]||0};
vm.runInNewContext(source.slice(source.indexOf('function button('),source.indexOf('const learning='))+source.slice(source.indexOf('const themes='),source.indexOf('const logicNames'))+source.slice(source.indexOf("world('finance-world'"),source.lastIndexOf('})();')),ctx);
const run=(id,state)=>{const r=new El();worlds[id](r,state,()=>{},()=>{});return r};
for(const mode of [0,1,2,3])for(const size of [3,4,8]){
 const s={mode,size,steps:{}};let r=run('matrix-world',s),grid=r.querySelector('.tiles');
 assert.equal(grid.children.filter(b=>b.type==='button').length,size*size);
 const target=(mode*3)%(size*size),buttons=grid.children.filter(b=>b.type==='button');
 buttons[(target+1)%(size*size)].onclick();assert.equal(s.steps[mode],undefined);
 buttons[target].onclick();assert.equal(s.steps[mode],1);buttons[target].onclick();assert.equal(s.steps[mode],1);
}
let s={mode:0,steps:{}};for(let i=0;i<20;i++){let r=run('finance-world',s);r.querySelector('.pots').children[1].children[0].onclick()}
let r=run('finance-world',s);assert.equal(s.pots[1],20);assert.equal(r.querySelector('.pots').children[0].children[0].disabled,true);r.children[0].onclick();assert.equal(s.steps[0],1);r.children[0].onclick();assert.equal(s.steps[0],1);
s.mode=1;r=run('finance-world',s);r.querySelector('.choices').children[0].children[0].onclick();r=run('finance-world',s);r.querySelector('.choices').children[1].children[0].onclick();r=run('finance-world',s);r.children[0].onclick();assert.match(r.querySelector('output').textContent,/14,00/);r.children[0].onclick();assert.equal(s.steps[1],1);
s.mode=2;r=run('finance-world',s);r.querySelector('.choices').children[0].onclick();assert.equal(s.shop.cash,8);assert.equal(s.shop.stock,1);r=run('finance-world',s);r.querySelector('.choices').children[1].onclick();assert.equal(s.shop.cash,11);assert.equal(s.shop.stock,0);
s.mode=3;for(let i=0;i<6;i++){r=run('finance-world',s);r.children[0].onclick()}assert.equal(s.bank.balance,14);assert.equal(s.steps[3],1);r=run('finance-world',s);assert.match(r.querySelector('output').textContent,/Meta alcançada/);
console.log('12 combinações de matrizes, 4 modalidades financeiras, acertos únicos e valores aprovados');
