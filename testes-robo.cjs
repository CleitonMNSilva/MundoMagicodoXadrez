const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('aventuras40.js','utf8');
class Element{
 constructor(){this.children=[];this.parts={};this.isConnected=true;this.classList={add(){},remove(){},toggle(){}}}
 append(el){this.children.push(el)}
 querySelector(key){return this.parts[key]??=new Element()}
 closest(){return null}
 setAttribute(){}
}
for(const mode of [0,4])for(let k=0;k<3;k++){
 const r=new Element(),s={mode,steps:{[mode]:k},commands:{[mode]:['→','→','→','→','↑']}};
 let wins=0;
 const context={r,s,button:null,window:{},document:{createElement:()=>new Element()},setTimeout:f=>f(),p(){},render(){},reward(){wins++}};
 vm.runInNewContext(source.slice(source.indexOf('function button('),source.indexOf('function step('))+ 'function draw(){const k='+k+';'+source.slice(source.indexOf('const goal=[3,7,11]'),source.indexOf('return}\nlet q,opts'))+'} draw()',context);
 const list=key=>r.querySelector(key).children;
 const arrow=i=>list('.robot-arrows')[i].onclick();
 const tool=i=>list('.robot-tools')[i].onclick();
 assert.equal(s.commands[mode].length,3);arrow(1);
 assert.match(r.querySelector('output').textContent,/acaba/);
 tool(0);assert.equal(s.commands[mode].length,2);
 tool(2);assert.equal(s.commands[mode].length,0);
 arrow(0);arrow(1);assert.match(r.querySelector('output').textContent,/pedra/);
 assert.equal(s.commands[mode].length,1);tool(2);
 list('.robot-grid')[13].onclick();arrow(1);arrow(1);
 if(mode===4)tool(3);
 assert.equal(wins,0);
 for(let i=0;i<3-k;i++)arrow(0);
 if(mode===4)tool(3);
 assert.equal(wins,1);assert.equal(s.steps[mode],k+1);
}
console.log('Robô: 6 cenários aprovados');
