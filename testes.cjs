const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),src=read('script.js'),cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a))),assert=require('assert');
eval(cut("const NM=","const OPP=")+`
function perft(s,d){if(!d)return 1;return legal(s).reduce((n,m)=>n+perft(make(s,m),d-1),0)}
function fen(f){let [b,t,c,e]=f.split(' ');return {b:[...b.replaceAll('/','')].flatMap(p=>+p?Array(+p).fill(""):[p]),t,c,e:-1,h:0}}
for(let [state,d,expected] of [[initial(),4,197281],[fen("r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq"),3,97862],[fen("8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w -"),4,43238],[fen("r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq"),3,9467]]){
let n=perft(state,d);assert.equal(n,expected);console.log("perft",n)}
let s=initial();function play(m){let ix=x=>"abcdefgh".indexOf(x[0])+8*(8-x[1]);let move=legal(s).find(a=>a.f===ix(m)&&a.t===ix(m.slice(2)));assert(move,m);s=make(s,move)}
"f2f3 e7e5 g2g4 d8h4".split(" ").forEach(play);assert.equal(status(s),"mate");
s=initial();for(let j=1;j<=4;j++){"g1f3 g8f6 f3g1 f6g8".split(" ").forEach(play);assert.equal(repeats(s),j+1);assert.equal(status(s),j===4?"draw":null)}
s=initial();"e2e4 a7a6 e4e5 d7d5 e5d6".split(" ").forEach(play);assert(!s.b[27]);
assert.equal(status(fen("k7/8/1QK5/8/8/8/8/8 b -")),"stale")
assert.equal(status(fen("k7/1Q6/2K5/8/8/8/8/8 b -")),"mate")
assert.equal(status({...initial(),h:150}),"draw")
console.log("rules ok")
`)
eval(cut("const questionBank=","function bankDone")+cut('const lessons=[\n["História"', 'let progress=')+cut("const academyQuestions=", "// Archive")+`
for(const list of [academy,questionBank,quizStarter]){
 console.log(list.length,new Set(list.map(q=>q.q)).size)
 assert.equal(list.length,new Set(list.map(q=>q.q)).size);
 for(const {q,o,a,visual} of list){
 assert(o[a]&&new Set(o).size===3,q)
 if(visual)assert.equal(o[a],q.includes("linha")?visual[1]:q.includes("coluna")?visual[0]:(visual.charCodeAt(0)-97+Number(visual[1]))%2?"Escura":"Clara")
 let sq=q.match(/[a-h][1-8]/g)
 if(q.includes("avanço simples"))assert.equal(o[a],Math.abs((q.includes("branco")?8:1)-sq[0][1]))
 if(q.includes("da tela, onde"))assert.equal(o[a],String.fromCharCode(sq[0].charCodeAt(0)+(q.includes("esquerda")?-1:1))+(+sq[0][1]+(q.includes("branco")?1:-1)))
 if(!q.includes("tabuleiro vazio"))continue
 function ok(t){let x=Math.abs(t.charCodeAt(0)-sq[0].charCodeAt(0)),y=Math.abs(t[1]-sq[0][1]);return q.includes("cavalo")?x*x+y*y===5:q.includes("rei em")?x<=1&&y<=1:q.includes("bispo")?x===y:q.includes("torre")?!x||!y:x===y||!x||!y}
 if(sq.length===2)assert.equal(o[a],ok(sq[1])?"Sim":"Não",q);else assert.deepEqual(o.filter(ok),[o[a]],q)
 }
}
assert.equal(academy.length,1000)
`)
const ids={},window={addEventListener(){}},location={hash:'#escola'},resumeData={},remember=(k,v)=>resumeData[k]=v;
class El{
 get firstChild(){return this.children[0]}
 paused=true
 constructor(tag){this.tag=tag;this.style={};this.dataset={};this.children=[];this.classList={add(){},remove(){}};this.textContent=""}
 set innerHTML(v){this.children=[]}
 appendChild(e){e.parentElement=this;this.children.push(e);if(e.id)ids[e.id]=e}
 querySelectorAll(tag){return this.children.flatMap(e=>e.tag===tag?[e]:e.querySelectorAll(tag))}
 remove(){const a=this.parentElement.children;a.splice(a.indexOf(this),1)}
 setAttribute(k,v){this[k]=v}
 addEventListener(){}focus(){}scrollIntoView(){}click(){this.onclick()}closest(){return null}
}
let medals=0,pendingCelebration;function celebrateVictory(name,type,next){medals++;pendingCelebration=next}
const document={getElementById:id=>ids[id],createElement:tag=>new El(tag),addEventListener(){},querySelector:sel=>ids[sel.slice(1)]};
for(const [,id] of read("index.html").matchAll(/id="([^"]+)"/g)){ids[id]=new El();ids[id].id=id}
ids['escola-aula-0'].parentElement=new El();
const phaseTimers=new Map();let phaseTimerId=0;
const originalSetTimeout=global.setTimeout,originalClearTimeout=global.clearTimeout;
global.setTimeout=(fn,ms)=>{const id=++phaseTimerId;phaseTimers.set(id,{fn:()=>{phaseTimers.delete(id);fn()},ms});return id};
global.clearTimeout=id=>phaseTimers.delete(id);
eval(cut("function Board(","function slide")+read('escolinha60.js')+read("peao61.js"))
console.log((()=>{
  const el=id=>document.getElementById("escola-"+id), click=id=>el(id).click(), board=el("board");
  const tap=s=>board.children[(8-s[1])*8+"abcdefgh".indexOf(s[0])].click();
  const expect=(x,msg)=>{if(!x)throw Error(msg+el("resposta").textContent)};
  const demo="e2e3 e4d5 a1a5 c1f4 b1c3 d1h5 e1f1 d2d4 a3a6 b1c3 b7b8 e1g1 e5d6 a1b1 g5g7".split(" ");
  const solo="c4c5 f4e5 d4g4 d4b6 d4f5 d4d7 d4e5 b2b4 c4f4 g1f3 g7g8 e1c1 c5d6 h1g1 b4b7".split(" ");
  for(let i=0;i<15;i++){
    expect(el("aula-"+i)["aria-pressed"]==="true","auto next "+i);
    click("exemplo");
    const hint=window.mmxPeaoContext.answer("dica",()=>null);expect(!!hint,"hint");const view=()=>Array.from(board.querySelectorAll("img"),p=>[p.dataset.p,p.style.top,p.style.left].join()).sort().join();
    const shown=view(); click("seguir");
    if(i===3){assert.match(window.mmxSchoolHelp("posso mover de c1 para f4"),/cumpre o objetivo/);assert.match(window.mmxSchoolHelp("posso mover de c1 para c4"),/não cumpre o objetivo/);assert.match(window.mmxSchoolHelp("que peca movo nesta aula"),/c1/);}
    window.filmeAula=(n,l,play)=>{assert.equal(n,i);assert.equal(l.demo.from+l.demo.dest,demo[i]);play()};ids["cinema-lesson"].click();
    for(const m of [demo[i],solo[i]]){
     tap(m.slice(0,2));tap("h6");expect(el("seguir").hidden,"wrong "+i);
     tap(m.slice(2));expect(el("seguir").hidden,"automatic "+i);
     if(m===demo[i]){
       expect(view()===shown,"demo "+i);
       const tick=[...phaseTimers.values()].find(t=>t.ms===900);assert(tick);tick.fn();
     }else{
       expect(medals===i+1,"medal ");
       expect(resumeData.school60.progress[i].done,"saved "+i);
       expect(resumeData.school60.current===Math.min(i+1,14),"saved next "+i);
       const go=pendingCelebration;pendingCelebration=null;assert(go);go();
     }
    }
  }
  return el("total").textContent
  })())
global.setTimeout=originalSetTimeout;global.clearTimeout=originalClearTimeout;
El.prototype.querySelector=function(){return new El()}
El.prototype.append=El.prototype.appendChild
El.prototype.close=function(){this.open=false}
El.prototype.showModal=function(){this.open=true}
El.prototype.replaceChildren=function(...a){this.children=a}
document.querySelectorAll=()=>[]
window.matchMedia=()=>({matches:true})
ids.pb.classList.contains=()=>false
const setInterval=()=>{}
let played="";class Audio{constructor(src){this.src=src}play(){played=this.src;return Promise.resolve()}pause(){}}
document.dispatchEvent=()=>{}
eval(read("biblioteca.js"))
eval(read("voz-peao84.js"))
const peaoAudio=ids["audio-peao"]; const originalClips=[];peaoAudio.play=function(){this.paused=false;originalClips.push(this.src);return Promise.resolve()};peaoAudio.pause=function(){this.paused=true};
eval(cut("function Board(","function slide")+cut("const IMG=", "var SOM")+cut("let answerCurrentBoard=", " document.addEventListener(\"visibilitychange\",()=>{if(!document.hidden){lastT")+ "})();")
ids.dois.click()
const tap=s=>ids.pg.children[(8-s[1])*8+"abcdefgh".indexOf(s[0])].click()
const doMove=m=>{tap(m);tap(m.slice(2))}
"f2f3 e7e5 g2g4 d8h4".split(" ").forEach(doMove)
assert.match(ids.ptxt.textContent,/Pretas venceram/)
ids.dois.click()
"a2a4 h7h5 a4a5 h5h4 a5a6 h4h3 a6b7 h3g2 b7a8".split(" ").forEach(doMove)
assert(ids.promotion.open);assert.equal(ids.promotion.children.length,5);ids.promotion.children[4].click()
assert.match(ids.pg.children[0]["aria-label"],/cavalo/)
for(let q of ["teste@example.org","(00) 99999-9999","me chamo Ana","minha senha"])
{ids.pi.value=q;ids['tutor-form'].onsubmit({preventDefault(){}});assert.match(ids.pl.children.at(-1).textContent,/dados pessoais/)}
console.log("mate promotion privacy ok")
function perguntar(q){ids.pi.value=q;ids['tutor-form'].onsubmit({preventDefault(){}});return ids.pl.children.at(-1).textContent}
assert.match(perguntar("Como o cavalo anda?"),/em L/)
ids.pc.children.find(b=>b.textContent==="Praticar").click()
const miniTab=ids.pl.children.at(-1),instrucao=ids.pl.children.at(-2)
miniTab.children[57].click()
assert.match(instrucao.textContent,/c3/)
miniTab.children[41].click()
assert.match(instrucao.textContent,/repetir/)
miniTab.children[42].click()
assert.match(instrucao.textContent,/Conseguiu/)
assert.match(perguntar("e ele pode voltar?"),/Sim/)
console.log('Prática e conversa ok')
let said=[],cancelled=0
window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
window.speechSynthesis={getVoices:()=>[{localService:true,lang:"pt-BR",name:"Voz feminina do Android"}],cancel(){cancelled++},speak(u){said.push(u);u.onstart()}}
const bishop=perguntar("Quero saber como anda o bispo")
assert.match(bishop,/diagonal/)
assert.equal(said.length,0)
assert.equal(originalClips.at(-1),"narracao-aula-4.mp3?v=81")
assert.match(ids["tutor-status"].textContent,/Resumo gravado/)
ids["tutor-listen"].click();assert(peaoAudio.paused)
ids["tutor-listen"].click();assert.equal(originalClips.at(-1),"narracao-aula-4.mp3?v=81")
perguntar("Como o peão anda?")
assert.equal(originalClips.at(-1),"narracao-aula-1.mp3?v=81")
const number=originalClips.length;
perguntar("me chamo Ana")
assert.equal(originalClips.length,number);assert(ids["tutor-listen"].hidden)
assert.match(ids["tutor-status"].textContent,/apenas em texto/)
assert.equal(said.length,0);assert.equal(cancelled,0)
ids.pb.hidden=false;ids["tutor-apresentacao"].click();assert.equal(originalClips.at(-1),window.mmxVoiceGuide.intro)
ids["tutor-close"].click();assert(peaoAudio.paused);assert.equal(ids.pb.hidden,true)
assert.equal(window.mmxVoiceGuide.forArena('x1').number,4);assert.equal(window.mmxVoiceGuide.forArena('x2').number,5);assert.equal(window.mmxVoiceGuide.forArena('p1'),null)
assert.equal(window.mmxVoiceGuide.forReply('Você pode mover o bispo de c1 para f4.'),null)
console.log("Voz original: resumo gravado, privacidade, parada e bloqueio total de voz feminina do Android no tutor aprovados")
// Professor contextual: perguntas abertas e jogadas conferidas no tabuleiro real.
location.hash='#jogar';
ids.dois.click();
assert.match(perguntar("Posso mover o peão de e2 para e4?"),/permitido/);
assert.match(perguntar("Posso mover a torre de a1 para a3?"),/não pode/);
assert.match(perguntar("Quem tem a vez?"),/brancas/);
assert.match(perguntar("Qual é a melhor jogada?"),/Uma boa opção/);
doMove("e2e4");doMove("d7d5");
assert.match(perguntar("Quais peças posso capturar?"),/d5/);
assert.match(perguntar("Minha última jogada"),/d7.*d5/);
assert.match(perguntar("A jogada de e4 para d5 é boa?"),/captura/);
assert.match(perguntar("Quais peças estão ameaçadas?"),/e4/);
console.log("Professor contextual: 8 perguntas da posição real aprovadas");
