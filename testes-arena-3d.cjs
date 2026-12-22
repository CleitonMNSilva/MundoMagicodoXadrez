const assert=require('node:assert/strict');
const M=require('./motor82.js'),A=require('./arena-magica-3d.js');
const find=(s,f,t,p)=>M.legal(s).find(m=>m.f===M.index(f)&&m.t===M.index(t)&&m.promotion===p);
const move=(s,f,t,p)=>{const m=find(s,f,t,p);assert.ok(m,f+' '+t);return M.make(s,m)};
const e=(s,f,t,p)=>{let m=find(s,f,t,p);assert.ok(m);return A.classify(s,m,M.make(s,m)).kind};
let s=A.start();assert.equal(M.legal(s).length,20);assert.equal(find(s,'e2','e5'),undefined);assert.equal(e(s,'e2','e4'),'move');
s=move(s,'e2','e4');s=move(s,'d7','d5');assert.equal(e(s,'e4','d5'),'capture');
s=A.start();for(const [f,t] of [['f2','f3'],['e7','e5'],['g2','g4']])s=move(s,f,t);assert.equal(e(s,'d8','h4'),'mate');assert.equal(M.status(move(s,'d8','h4')),'mate');
s=M.position({e1:'K',e8:'k',a2:'R'});assert.equal(e(s,'a2','e2'),'check');
s=M.position({e1:'K',e8:'k',a7:'P',h7:'p'});assert.equal(M.legal(s).filter(m=>m.f===M.index('a7')).length,4);assert.equal(e(s,'a7','a8','N'),'promotion');
s=M.position({e1:'K',e8:'k',h1:'R'});s.c='K';assert.equal(e(s,'e1','g1'),'castle');assert.equal(move(s,'e1','g1').b[M.index('f1')],'R');
s=A.start();for(const [f,t] of [['e2','e4'],['a7','a6'],['e4','e5'],['d7','d5']])s=move(s,f,t);assert.equal(e(s,'e5','d6'),'capture');assert.equal(move(s,'e5','d6').b[M.index('d5')],'');
s=M.position({e1:'K',e8:'k',a1:'R',a7:'r'});assert.equal(e(s,'a1','a6'),'danger');
s=M.position({f6:'K',h8:'k',g6:'Q'});assert.equal(e(s,'g6','f7'),'draw');
s=M.position({e1:'K',e8:'k',e2:'R',e7:'r'});assert.equal(find(s,'e2','f2'),undefined);
s=A.start();for(let i=0;i<2;i++)for(const [f,t]of[['g1','f3'],['g8','f6'],['f3','g1'],['f6','g8']])s=move(s,f,t);assert.equal(A.canClaim(s),true);
for(let level=0;level<4;level++){const pos=A.start(),m=A.choose(pos,level,()=>.1);assert.ok(M.legal(pos).some(x=>x.f===m.f&&x.t===m.t));}
console.log('Arena: regras, eventos, empate e 4 adversários aprovados.');
