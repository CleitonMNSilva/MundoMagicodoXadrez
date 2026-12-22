/* Teste de interações DOM simulado, não substitui navegador real. */
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
class El{
 constructor(tag){this.tagName=tag;this.children=[];this.dataset={};this.attrs={};this.hidden=false;this.textContent='';this.value='';this.open=false;this.classes=new Set();this.style={setProperty(){}};this.classList={add:(x)=>this.classes.add(x),remove:x=>this.classes.delete(x),toggle:(x,v)=>v?this.classes.add(x):this.classes.delete(x)};}
 append(...x){this.children.push(...x)} replaceChildren(...x){this.children=x} querySelector(t){return this.children.find(c=>c.tagName===t)} setAttribute(k,v){this.attrs[k]=v} removeAttribute(k){delete this.attrs[k]} showModal(){this.open=true} close(){this.open=false}
}
const ids=Object.fromEntries([...fs.readFileSync('arena-magica-3d.html','utf8').matchAll(/id="([^"]+)"/g)].map(x=>[x[1],new El('div')]));
ids.opponent.value='0';let pending=new Map(),i=0;
const context={document:{getElementById:id=>ids[id],createElement:t=>new El(t),body:new El('body')},setTimeout:fn=>{pending.set(++i,fn);return i},clearTimeout:id=>pending.delete(id),confirm:()=>true,console,MMXMotor:require('./motor82.js')};
vm.runInNewContext(fs.readFileSync('arena-magica-3d.js','utf8'),context);
const click=s=>ids.board.children.find(x=>x.dataset.square===s).onclick();
const play=(f,t)=>{click(f);click(t)};
assert.equal(ids.board.children.length,64);assert.equal(ids.board.children.filter(x=>!x.children[0].hidden).length,32);
click('e2');assert.equal(ids.board.children.filter(x=>x.classes.has('target')).length,2);click('e5');assert.equal(ids['move-count'].textContent,'0 lances');click('e4');assert.equal(ids['move-count'].textContent,'1 lance');assert.equal(pending.size,1);
let fn=[...pending.values()][0];pending.clear();fn();assert.equal(ids['move-count'].textContent,'2 lances');
ids.classic.onclick();assert.equal(ids['move-count'].textContent,'2 lances');assert.equal(ids.classic.attrs['aria-pressed'],'true');ids.magic.onclick();
ids.undo.onclick();assert.equal(ids['move-count'].textContent,'0 lances');play('e2','e4');ids.new.onclick();assert.equal(pending.size,0);assert.equal(ids['move-count'].textContent,'0 lances');
ids.opponent.value='local';ids.opponent.onchange();for(const [f,t] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']])play(f,t);
assert.equal(ids['reaction-label'].textContent,'Xeque-mate');assert.equal(ids.rival.dataset.event,'mate');assert.equal(ids['rival-status'].textContent,'Fim da partida!');assert.equal(ids['rival-emotion'].textContent,'🏆');assert.equal(ids.turn.textContent,'Partida encerrada');play('a2','a3');assert.equal(ids['move-count'].textContent,'4 lances');ids.undo.onclick();assert.equal(ids['move-count'].textContent,'3 lances');
console.log('Arena: DOM simulado — seleção, movimento inválido, resposta automática, temas, desfazer, reiniciar, xeque-mate aprovados.');

