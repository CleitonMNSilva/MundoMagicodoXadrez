/* Passaporte de aprendizagem. Dados locais, sem nome, idade, cadastro ou transmissão. */
(function(root){
'use strict';
const KEY='mmx-passaporte-v1', MODES=['infantil','juvenil','profissional'];
const SKILLS={xadrez:'Xadrez',estrategia:'Estratégia',logica:'Lógica',matematica:'Matemática',programacao:'Programação',financas:'Educação financeira'};
const LEVELS=['Pequeno Explorador','Jovem Estrategista','Guardião do Reino','Mestre do Reino'];
const LIMIT=1000000, integer=(n,max=LIMIT)=>Number.isInteger(n)&&n>=0?Math.min(n,max):0;
const validDate=n=>typeof n==='number'&&Number.isFinite(n)&&n>0&&n<=Date.now()+86400000;
const read=(s,k,d=null)=>{try{return JSON.parse(s.getItem(k))??d}catch{return d}};
const month=date=>new Date(date).getFullYear()+'-'+String(new Date(date).getMonth()+1).padStart(2,'0');
const empty=()=>({schema:1,mode:'infantil',results:{},games:{won:0,drawn:0,lost:0},history:[],createdAt:Date.now()});
const mode=v=>MODES.includes(v)?v:'infantil';
const keyValid=k=>/^[xelmpf][1-4]$/.test(k)&&!k.includes(' ');
function load(s){
 const raw=read(s,KEY);const d=empty();if(raw?.schema!==1)return d;
 d.mode=mode(raw.mode);if(validDate(raw.createdAt))d.createdAt=raw.createdAt;
 for(const [id,r] of Object.entries(raw.results||{}))if(keyValid(id)&&r&&typeof r==='object')d.results[id]={tries:integer(r.tries),fail:integer(r.fail),first:validDate(r.first)?r.first:null,independent:r.independent===true,firstIndependent:r.firstIndependent===true};
 for(const k of Object.keys(d.games))d.games[k]=integer(raw.games?.[k]);
 if(Array.isArray(raw.history))d.history=raw.history.filter(r=>r&&/^\d{4}-\d{2}$/.test(r.month)&&validDate(r.at)).slice(-600).map(r=>({month:r.month,at:r.at,school:integer(r.school,30),journey:integer(r.journey,1000),challenges:integer(r.challenges,24),worlds:integer(r.worlds),games:integer(r.games)}));
 return d;
}
function validJourney(s){
 const raw=read(s,'mmx-jornada-mapa-piloto-v1')?.progress, rows=[];
 if(!Array.isArray(raw))return rows;
 for(let i=0;i<Math.min(raw.length,1000);i++){const r=raw[i];if(r?.id!==i+1||!Number.isInteger(r.stars)||r.stars<1||r.stars>3)break;rows.push(r);}
 return rows;
}
function steps(s,world){const obj=read(s,'mmx40-'+world)?.steps;return Array.isArray(obj)||obj&&typeof obj==='object'?Object.values(obj).reduce((a,b)=>a+integer(b),0):0;}
function snapshot(s,d=load(s)){
 const resume=read(s,'mmx-resume-v1',{}),practice=Array.isArray(resume?.school60?.progress)?resume.school60.progress.slice(0,15).filter(r=>r?.done===true&&r.step===3).length:0;
 const guided=integer(read(s,'mmx-escola-guiada-2026-12-v1',0),15),rows=validJourney(s),journey=rows.length;
 const matrix=steps(s,'matrix-world'),logic=steps(s,'logic-world'),finance=steps(s,'finance-world');
 const coding=read(s,'mmx-programacao-caso-v1',false)===true?1:0;
 const solved=Object.values(d.results).filter(r=>r.first).length, independent=Object.values(d.results).filter(r=>r.first&&r.independent).length;
 const games=d.games.won+d.games.drawn+d.games.lost;
 return {practice,guided,school:practice+guided,journey,xp:journey*50,stars:rows.reduce((n,r)=>n+r.stars,0),matrix,logic,finance,coding,worlds:matrix+logic+finance+coding,challenges:solved,independent,games,dates:[...new Set(rows.filter(r=>validDate(r.at)).map(r=>month(r.at)))],journeyBySkill:{xadrez:rows.filter(r=>r.id<=600||r.id>900).length,matematica:rows.filter(r=>r.id>600&&r.id<=700).length,logica:rows.filter(r=>r.id>700&&r.id<=800).length,financas:rows.filter(r=>r.id>800&&r.id<=900).length}};
}
function rank(d){
 const complete=level=>Object.keys(SKILLS).length===['x','e','l','m','p','f'].filter(p=>d.results[p+level]?.first).length;
 if([1,2,3,4].every(complete))return 3;
 if([1,2,3].every(complete))return 2;
 if(complete(1))return 1;
 return 0;
}
function suggested(d,bank){
 const r=rank(d)+1;const levels=[r,...[1,2,3,4].filter(i=>i!==r)];
 for(const l of levels){const pending=bank.filter(x=>x.level===l&&!d.results[x.id]?.first);if(pending.length){
 // Comece pelo próximo desafio ainda não resolvido; após dificuldades, sugira revisão.
 const retry=pending.find(x=>(d.results[x.id]?.fail||0)>=2);
 if(retry&&l>1){const prev=bank.find(x=>x.skill===retry.skill&&x.level===l-1);if(prev&&!d.results[prev.id]?.independent)return prev;}
 return pending[0];
 }}
 return bank.find(x=>!d.results[x.id]?.independent)||bank[bank.length-1];
}
function save(s,d,track=true){
 if(track){const x=snapshot(s,d),at=Date.now(),stamp=month(at),record={month:stamp,at,school:x.school,journey:x.journey,challenges:x.challenges,worlds:x.worlds,games:x.games};
 const i=d.history.findIndex(r=>r.month===stamp);if(i>=0)d.history[i]=record;else d.history.push(record);
 d.history.sort((a,b)=>a.month.localeCompare(b.month));d.history=d.history.slice(-600);}
 try{s.setItem(KEY,JSON.stringify(d));return true}catch{return false}
}
function attempt(s,id,success,hinted=false){
 const d=load(s);if(!keyValid(id))return {d,fresh:false,saved:false};
 const r=d.results[id]||{tries:0,fail:0,first:null,independent:false,firstIndependent:false};r.tries++;
 if(!success)r.fail++;
 const fresh=success&&!r.first;if(fresh){r.first=Date.now();r.firstIndependent=!hinted&&r.tries===1;}
 if(success&&!hinted)r.independent=true;
 d.results[id]=r;return {d,fresh,saved:save(s,d)};
}
function track(s){const d=load(s);return save(s,d);}
function game(s,result){const d=load(s);if(!Object.hasOwn(d.games,result))return false;d.games[result]=integer(d.games[result]+1);return save(s,d);}
function setMode(s,value){const d=load(s);d.mode=mode(value);return save(s,d);}
const api={KEY,MODES,SKILLS,LEVELS,load,snapshot,rank,suggested,attempt,track,game,setMode,month};
if(typeof module==='object')module.exports=api;else {root.MMXPass=api;try{document.documentElement.dataset.experience=load(localStorage).mode;}catch{}}
})(typeof globalThis!=='undefined'?globalThis:this);
