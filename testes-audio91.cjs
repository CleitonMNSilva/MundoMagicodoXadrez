const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {defaults,normalize,category}=require('./audio91.js');
assert.deepEqual(normalize(null),defaults);assert.deepEqual(normalize({music:false,voice:false}),{music:false,moves:true,rewards:true,voice:false});
assert.equal(category('move'),'moves');assert.equal(category('capture'),'moves');assert.equal(category('mate'),'rewards');assert.equal(category('correct'),'rewards');
const listeners={},saved={};let plays=0,notes=0,blocked=true;
class Element{
 constructor(t){this.tagName=t.toUpperCase();this.paused=true;this.ended=false;this.children=[];this.events={};}
 addEventListener(k,f){(this.events[k]??=[]).push(f)} fire(k){for(const f of this.events[k]||[])f({target:this})}
 append(...x){this.children.push(...x)} prepend(...x){this.append(...x)} after(){} replaceChildren(...x){this.children=x} querySelector(){return new Element('div')} setAttribute(){} 
 play(){plays++;if(blocked)return Promise.reject(Error('autoplay'));this.paused=false;this.fire('play');return Promise.resolve()} pause(){this.paused=true;this.fire('pause')}
}
const ids={'audio-tema':new Element('audio')};ids['audio-tema'].id='audio-tema';const document={hidden:false,readyState:'complete',body:new Element('body'),getElementById:k=>ids[k],createElement:t=>new Element(t),createTextNode:s=>s,querySelectorAll:()=>[],querySelector:()=>null,addEventListener:(k,f)=>{(listeners[k]??=[]).push(f)},dispatchEvent:e=>{for(const f of listeners[e.type]||[])f(e)}};
class AC{constructor(){this.state='running';this.currentTime=0;this.destination={}}resume(){this.state='running';return Promise.resolve()}createOscillator(){return{frequency:{},connect(){return this},start(){notes++},stop(){}}}createGain(){return{gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){return this}}}}
class E{constructor(type,x){this.type=type;Object.assign(this,x)}}
const root={document,localStorage:{getItem:k=>saved[k],setItem:(k,v)=>saved[k]=v},AudioContext:AC,performance:{now:()=>Date.now()},addEventListener(){},Event:E,CustomEvent:E,queueMicrotask};
vm.runInNewContext(fs.readFileSync('audio91.js','utf8'),root);
(async()=>{await new Promise(r=>setImmediate(r));const A=root.MMXAudio;assert(A.allowed('music'));assert(A.allowed('moves'));assert(A.allowed('rewards'));assert(A.allowed('voice'));assert.equal(plays,1);blocked=false;document.dispatchEvent({type:'click',isTrusted:true,target:new Element('button')});await new Promise(r=>setImmediate(r));assert(!ids['audio-tema'].paused);A.cue('move');assert(notes>0);const n=notes;A.set('moves',false);A.cue('move');assert.equal(notes,n);A.cue('mate');assert(notes>n);A.set('rewards',false);const m=notes;A.cue('mate');assert.equal(notes,m);A.set('music',false);assert(ids['audio-tema'].paused);A.set('voice',false);assert.deepEqual(JSON.parse(saved['mmx-audio-v91']),{music:false,moves:false,rewards:false,voice:false});
console.log('Audio: 4 padrões ligados; desbloqueio no primeiro toque; opções independentes e persistência aprovados.');
})().catch(e=>{console.error(e);process.exitCode=1})
