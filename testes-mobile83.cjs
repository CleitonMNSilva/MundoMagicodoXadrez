'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
for(const f of ['passaporte82.css','jornada-magica.css','style.css']){
 const s=read(f);
 assert.match(s,/grid-template-columns:repeat\(8,minmax\(0,1fr\)\)/,f);
 assert.match(s,/grid-template-rows:repeat\(8,minmax\(0,1fr\)\)/,f);
 // None is reserved only for the desktop draggable mascot, not the boards.
 assert(!/(?:\.board|\.bd|\.tiles|\.robot-grid)[^{]*\{[^}]*touch-action:none/.test(s),f+' blocks scrolling');
}
assert.match(read('passaporte82.css'),/\.board button img\{position:absolute;[^}]*object-fit:contain/);
assert.match(read('style.css'),/#escola-resposta\{min-height:2em;max-height:none;overflow:visible/);
assert.match(read('index.html'),/id="escola-voltar"/);
assert.match(read('script.js'),/link\.closest\("body > nav"\).*scrollTo/);
const listeners={};let now=50;
const win={addEventListener(){},scrollTo(){},scrollBy(){}};
const doc={readyState:'loading',getElementById:()=>null,querySelector:()=>null,addEventListener:(type,fn,opt)=>{(listeners[type]??=[]).push({fn,opt});}};
vm.runInNewContext(read('experiencia81.js'),{document:doc,window:win,performance:{now:()=>now},localStorage:{getItem:()=>null},navigator:{},clearTimeout(){},setTimeout(){},getComputedStyle:()=>({position:'static'}),innerHeight:800,Math,JSON});
const board={},target={closest:()=>board};
const fire=(type,props={})=>{
 const evt={target,pointerType:'touch',pointerId:1,clientX:30,clientY:100,detail:1,preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...props};
 for(const {fn} of listeners[type]||[]){fn(evt);if(evt.stopped)break}
 return evt;
};
fire('pointerdown');fire('pointerup');assert(!fire('click').prevented,'tap must play');
fire('pointerdown');fire('pointermove',{clientY:180});fire('pointercancel');assert(fire('click').prevented,'swipe must not accidentally play');
fire('pointerdown');fire('pointerup');assert(!fire('click').prevented,'next tap must work');
fire('pointerdown');fire('pointermove',{clientY:160});fire('pointercancel');assert(!fire('click',{detail:0}).prevented,'keyboard not blocked');
assert(!fire('pointerdown').prevented,'native pan should not be blocked');
console.log('Mobile: 8×8 equal tracks, native pan, gesture guard, keyboard and return controls verified.');
