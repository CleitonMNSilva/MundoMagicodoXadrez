'use strict';
const assert=require('assert/strict'),fs=require('fs'),P=require('./passaporte82-core'),E=require('./motor82'),B=require('./desafios82');
const map=new Map(),s={getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,String(v))};
const put=(k,v)=>s.setItem(k,JSON.stringify(v));
const before=Date.now()-10000;
put('mmx-resume-v1',{school60:{progress:Array.from({length:15},(_,i)=>({step:i<3?3:0,done:i<3}))}});
put('mmx-escola-guiada-2026-12-v1',4);
put('mmx-jornada-mapa-piloto-v1',{avatar:0,progress:Array.from({length:29},(_,i)=>({id:i+1,stars:3,at:before}))});
put('mmx40-matrix-world',{steps:{0:5,1:3}});put('mmx40-logic-world',{steps:{0:3}});put('mmx40-finance-world',{steps:{1:2}});
const original=[...map];let snap=P.snapshot(s);assert.equal(snap.school,7);assert.equal(snap.journey,29);assert.equal(snap.xp,1450);assert.equal(snap.worlds,13);assert.equal(snap.challenges,0);
assert(P.track(s));assert.equal(P.load(s).history.length,1);assert.equal(P.load(s).mode,'infantil');
assert(P.setMode(s,'profissional'));assert.equal(P.load(s).mode,'profissional');assert.equal(P.snapshot(s).journey,29);
for(const [key,value] of original)assert.equal(s.getItem(key),value,'progresso antigo intacto');
assert.equal(P.rank(P.load(s)),0);
assert.equal(new Set(B.map(x=>x.id)).size,24);
for(const skill of Object.keys(P.SKILLS))assert.equal(B.filter(x=>x.skill===skill).length,4);
for(let i=1;i<=4;i++)assert.equal(B.filter(x=>x.level===i).length,6);
assert.equal(P.suggested(P.load(s),B).id,'x1');
assert.equal(P.attempt(s,'x1',false).fresh,false);assert.equal(P.snapshot(s).challenges,0);
assert.equal(P.attempt(s,'x1',true,true).fresh,true);assert.equal(P.snapshot(s).challenges,1);assert.equal(P.snapshot(s).independent,0);
assert.equal(P.attempt(s,'x1',true).fresh,false);assert.equal(P.snapshot(s).challenges,1);assert.equal(P.snapshot(s).independent,1);
for(const x of B.filter(x=>x.level===1&&x.id!=='x1'))assert(P.attempt(s,x.id,true).fresh);
assert.equal(P.rank(P.load(s)),1);assert.equal(P.suggested(P.load(s),B).level,2);
for(const x of B.filter(x=>x.level>1))assert(P.attempt(s,x.id,true).fresh);
assert.equal(P.rank(P.load(s)),3);assert.equal(P.snapshot(s).challenges,24);
assert(P.game(s,'won'));assert(P.game(s,'drawn'));assert(P.game(s,'lost'));assert.equal(P.snapshot(s).games,3);assert.equal(P.load(s).history.length,1);assert.equal(P.load(s).history[0].challenges,24);
assert.equal(P.attempt(s,'private-text',true).saved,false);
const broken={getItem(){throw Error('unavailable')},setItem(){throw Error('unavailable')}};
assert.equal(P.snapshot(broken).journey,0);assert.equal(P.track(broken),false);
for(const x of B.filter(x=>x.options)){assert(x.options[x.correct]);assert.equal(new Set(x.options).size,3);}
for(const p of B.filter(p=>p.position)){
 const a=E.position(p.position);assert(!E.inCheck(a));assert(!E.inCheck({...a,t:'b'}));
 const valid=E.legal(a).filter(m=>{
  if(p.id==='x1')return E.coord(m.t)==='g7'&&a.b[m.f]==='B';
  if(p.id==='x2'){const n=E.make(a,m);const q=E.index('e4');return a.b[m.f]==='N'&&E.inCheck(n)&&((m.t>>3)-(q>>3))**2+((m.t%8)-(q%8))**2===5}
  return p.id==='x3'?E.mate(E.make(a,m)):E.mateIn2(a,m);
 });
 assert.equal(valid.length,1,p.id);console.log(p.id,E.coord(valid[0].f)+E.coord(valid[0].t));
 if(p.id==='x4'){
  const pos=E.make(a,valid[0]),replies=E.legal(pos);assert(replies.length>0);
  for(const r of replies){const next=E.make(pos,r);assert(E.legal(next).some(m=>E.mate(E.make(next,m))));}
 }
}
// Guarantee the same rule functions as the existing tested chess engine.
const script=fs.readFileSync('script.js','utf8'),motor=fs.readFileSync('motor82.js','utf8');
const core=script.slice(script.indexOf('const NM='),script.indexOf('const VAL='));
assert(motor.includes(core));
console.log('Passaporte: 24 atividades, etapas, histórico, privacidade, progresso antigo e quatro posições legais aprovadas.');
