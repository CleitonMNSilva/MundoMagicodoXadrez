const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const path=require('node:path'), source=process.env.MMX_AUDIO_PATH||path.resolve(__dirname,'../../audio91.js');const src=fs.readFileSync(source,'utf8'),api=require(source);
assert.equal(api.playlist.length,2);
assert.deepEqual(api.playlist.map(x=>x.src),['New%20music%20node.mp3','musica-mundo-magico.mp3']);
const twentyOne=Array.from({length:21},(_,i)=>({id:i}));
let n=0, seen=[];
for(let j=0;j<21;j++){seen.push(n);n=api.nextIndex(n,twentyOne)}
assert.equal(new Set(seen).size,21);assert.equal(n,0);
assert.deepEqual(api.resolveSession({index:1,lastAt:1000,position:14},0,2000),{index:1,lastAt:2000,position:14,counted:false});
assert.deepEqual(api.resolveSession({index:1,lastAt:1000,position:14},0,301000),{index:0,lastAt:301000,position:0,counted:false});
assert.deepEqual(api.resolveSession(null,1,100),{index:1,lastAt:100,position:0,counted:false});
class Store{constructor(){this.data={}}getItem(k){return this.data[k]??null}setItem(k,v){this.data[k]=String(v)}}
class El extends EventTarget{
 constructor(tag,doc){super();this.tagName=tag.toUpperCase();this.doc=doc;this.children=[];this.attrs={};this.paused=true;this.ended=false;this.muted=false;this.currentTime=0;this.duration=70;this.value='';this.checked=false;this.textContent='';this._src='';}
 set id(v){this._id=v;this.doc.ids[v]=this}get id(){return this._id}
 set src(v){this._src=v}get src(){return this._src}
 getAttribute(k){return k==='src'?this._src:this.attrs[k]}
 setAttribute(k,v){this.attrs[k]=v}
 append(...a){this.children.push(...a)}
 appendChild(a){this.children.push(a);return a}
 replaceChildren(...a){this.children=a}
 after(a){this.doc.body.append(a)}
 prepend(a){this.children.unshift(a)}
 set innerHTML(v){const sum=new El('summary',this.doc);sum.id='mmx-audio-state';const box=new El('div',this.doc);this.children=[sum,box]}
 querySelector(tag){return this.children.find(c=>c.tagName===tag.toUpperCase())}
 play(){this.paused=false;this.ended=false;this.dispatchEvent(new Event('play'));return Promise.resolve()}
 pause(){if(!this.paused){this.paused=true;this.dispatchEvent(new Event('pause'))}}
 load(){this.currentTime=0;this.paused=true;this.ended=false;this.dispatchEvent(new Event('loadedmetadata'))}
}
class Doc extends EventTarget{
 constructor(){super();this.ids={};this.hidden=false;this.readyState='complete';this.body=new El('body',this);this.nav=new El('nav',this);this.audio=new El('audio',this);this.audio.id='audio-tema';this.body.append(this.nav,this.audio)}
 createElement(tag){return new El(tag,this)}
 createTextNode(s){return {textContent:s}}
 getElementById(k){return this.ids[k]||null}
 querySelector(tag){return this.nav}
 querySelectorAll(tag){return [this.audio]}
}
class CustomEvent extends Event{constructor(name,init={}){super(name);this.detail=init.detail}}
let fakeNow=1000;
class FakeDate extends Date{static now(){return fakeNow}}
function boot(local,session){
 const d=new Doc(),w=new EventTarget();w.document=d;w.window=w;
 const context={document:d,localStorage:local,sessionStorage:session,Date:FakeDate,Event,CustomEvent,performance:{now:()=>1000},queueMicrotask,console};Object.assign(context,{globalThis:w});vm.runInNewContext(src,context);
 return {d,w,a:d.audio,mm:w.MMXAudio};
}
(async()=>{
 const local=new Store(),s1=new Store();let x=boot(local,s1);await Promise.resolve();assert.equal(x.mm.currentMusic(),0);assert.equal(local.getItem('mmx-music-next-v97'),'1');
 x.a.currentTime=13;fakeNow+=1000;x.w.dispatchEvent(new Event('pagehide'));let y=boot(local,s1);await Promise.resolve();assert.equal(y.mm.currentMusic(),0);assert.equal(y.a.currentTime,13);
 const s2=new Store();let z=boot(local,s2);await Promise.resolve();assert.equal(z.mm.currentMusic(),1);assert.equal(local.getItem('mmx-music-next-v97'),'0');
 z.mm.nextMusic();await Promise.resolve();assert.equal(z.mm.currentMusic(),0);
 z.mm.selectMusic(1);await Promise.resolve();assert.equal(z.mm.currentMusic(),1);
 z.mm.set('music',false);assert(z.a.paused);z.mm.nextMusic();assert(z.a.paused);assert.equal(z.mm.currentMusic(),0);
 z.mm.set('music',true);await Promise.resolve();assert(!z.a.paused);
 z.a.dispatchEvent(new Event('ended'));await Promise.resolve();assert.equal(z.mm.currentMusic(),1);
 fakeNow+=1000;z.d.hidden=true;z.d.dispatchEvent(new Event('visibilitychange'));assert(z.a.paused);fakeNow+=api.sessionTimeout+50;z.d.hidden=false;z.d.dispatchEvent(new Event('visibilitychange'));await Promise.resolve();assert.equal(z.mm.currentMusic(),0);
 console.log('PASS: 21 posições/ciclo; duas faixas reais, nova sessão, troca manual, retomada posição, mudo, fim de faixa, retomada PWA após 5 min');
})().catch(e=>{console.error(e);process.exit(1)});
