// O Quarto Bagunçado do Peãozinho • montagem por tempo de áudio
(()=>{
const el=id=>document.getElementById(id),modal=el('serie'),canvas=el('palco'),c=canvas.getContext('2d'),audio=el('voz-serie'),music=el('audio-tema');
const cast=['peao','cavalo','rei','rainha','torre','bispo'].map(name=>{const im=new Image();im.src='personagem-'+name+'.webp';return im});
const labels=['Peãozinho','Cavalinho Pula-Pula','Rei Calmo','Rainha Corajosa'];
const falas=[[6, 10.99, 0, "Ai, ai! Onde foi parar tudo? Achei um pé de meia. E o outro?"], [14, 17.18, 0, "Meu carrinho sumiu! E o meu livro de aventuras também!"], [22, 27.84, 0, "Já sei! Se eu empurrar tudo pra debaixo da cama... Pronto, arrumado!"], [31, 34.79, 0, "Ih! O carrinho escapou! Volta aqui!"], [37, 41.35, 1, "Lá vou eu! Dois pra frente, um pro lado e... Opa!"], [43, 46.08, 1, "Ué! Isso aqui parece um tabuleiro de cabeça pra baixo!"], [49, 53.95, 1, "Eu posso saltar as peças no tabuleiro. Mas aqui, quase caí no chão!"], [56, 58.39, 0, "Mas por onde eu começo? É tanta coisa!"], [61, 65.15, 2, "Arrumar é como jogar xadrez. Um passo de cada vez."], [68, 72.21, 2, "Primeiro os livros, depois os bichinhos, depois as roupas."], [74, 79.57, 2, "Olhe o tabuleiro. O peão pode dar um passo em frente se a casa estiver livre."], [83, 86.49, 3, "Vamos fazer virar brincadeira! Quem encontra os livros?"], [88, 94.71, 3, "A Torre trouxe a caixa! Bispos, sigam pela diagonal. Cada coisa no seu cantinho!"], [97, 100.63, 3, "Agora as roupas no cesto. Vamos cantar juntos?"], [132, 136.39, 0, "Achei a meia! E o meu livro favorito! Estava embaixo do ursinho!"], [138, 141.57, 3, "Que quarto lindo! Já dá pra brincar sem tropeçar."], [142, 144.36, 0, "Arrumar não é chato, é só ir passo a passo!"], [146, 148.97, 2, "No tabuleiro da vida, cada passo conta!"]];
const tau=2*Math.PI,{sin,cos,abs}=Math;
let t=0,who=-1,raf=0,resume=false;
const clamp=x=>Math.min(1,Math.max(0,x)),step=(start,dur=1)=>{let v=clamp((t-start)/dur);return v*v*(3-2*v)},lerp=(a,b,u)=>a+(b-a)*u;
function group(x,y,s,r,fn){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);fn();c.restore()}
function rect(x,y,w,h,fill,r=0){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function oval(x,y,w,h,fill){c.fillStyle=fill;c.beginPath();c.ellipse(x,y,w,h,0,0,tau);c.fill()}
function line(x,y,X,Y,color,w=3){c.strokeStyle=color;c.lineCap='round';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function grad(y,end,a,b){let g=c.createLinearGradient(0,y,0,end);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function text(str,x,y,size,color='#fff',width=740){c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px "Trebuchet MS",sans-serif';c.fillText(str,x,y,width)}
function star(x,y,r){group(x,y,r,t*.5,()=>{c.beginPath();for(let i=0;i<8;i++){const a=i*tau/8,b=i%2?.23:1;c.lineTo(b*cos(a),b*sin(a))}c.fillStyle='#fff695';c.fill()})}
function room(){
 rect(0,0,800,550,grad(0,380,'#67bec2','#bde8d5'));
 for(let j=0;j<800;j+=34)rect(j,0,15,380,'#fff1');
 rect(0,330,800,60,'#317d89');rect(0,329,800,9,'#fff2c9');rect(0,377,800,190,grad(380,545,'#df9255','#ffd699'));
 for(let n=0;n<7;n++)line(0,378+n*32,800,378+n*32,'#b9703f77',2);
 for(let i=-5;i<=5;i++)line(400+i*110,378,400+i*170,550,'#b9703f66',2);
 oval(409,469,326,74,'#b97142');oval(409,463,326,74,'#fdf0b4');oval(409,463,313,66,'#409eac');oval(409,463,282,55,'#77cfc1');
 rect(254,26,288,243,'#39748e',65);rect(250,17,288,240,'#ffe5a9',65);
 c.save();rect(264,33,260,208,grad(34,240,'#5eb2f4','#fff5cf'),52);c.clip();
 oval(459,90,32,32,'#ffdb63');
 for(let i=0;i<4;i++){let x=(i*127+t*6)%490+168;oval(x,120+i%2*30,46,12,'#fff');oval(x-5,112+i%2*30,21,19,'white')}
 oval(280,240,173,75,'#84c879');oval(480,248,161,61,'#55af72');
 for(let x of [320,363,406]){let y=x===363?107:145;rect(x,y,43,110,'#ffe8ac');text('▲',x+21,y-9,60,'#cf5367');rect(x+15,y+26,13,22,'#7c5375',7)}
 c.restore();rect(386,24,12,220,'#ffe7ab');rect(245,236,298,18,'#fff1bd',6);
 for(let i=0;i<11;i++){let x=19+i*76,y=16+29*sin(i*.3);line(x,y,x+76,16+29*sin((i+1)*.3),'#5c5475');text('▼',x+32,y+12,26,['#ffcb54','#f56e72','#6d76c2'][i%3])}
 // Estante
 rect(604,77,172,315,'#994b3e',17);rect(593,67,172,317,'#e78b47',15);
 for(let j=0;j<3;j++){rect(606,83+j*97,145,82,'#934238',6);rect(607,92+j*97,144,73,'#ad5946',5);rect(600,165+j*97,159,7,'#ffbe65',4)}
 for(let j=0;j<6;j++){let h=42+(j*7)%27;rect(612+j*15,165-h,14,h,['#d94f65','#ffcb55','#4faba9','#5983bf'][j%4],3);rect(613+j*15,157,11,3,'#ffe9b2')}
 text('★',714,222,52,'#ffdb55');
 // Cama com cabeceira, cobertor e travesseiro
 rect(8,174,130,219,'#994839',48);rect(17,178,106,155,'#ef9153',45);text('♟',66,225,64,'#ffda76');
 rect(18,344,240,57,'#623e48',8);rect(10,278,226,62,'#fffbda',28);
 group(78,276,1,-.18,()=>{rect(-52,-26,105,46,'#ffeac0',20);rect(-50,-30,101,42,'#fffdf1',18)});
 rect(105,273,151,85,grad(273,359,'#798af1','#494eab'),18);
 for(let j=0;j<4;j++)text('★',122+34*j,300+j%2*25,22,'#fff9a6');
 rect(6,340,266,22,'#b85a37',9);rect(3,337,267,10,'#ffad5c',6);
 for(let x of [9,245])rect(x,333,23,83,'#a34d32',8);
}
function prop(kind,x,y,s=1,r=0){
 group(x,y,s,r,()=>{
 if(kind==='car'){
 rect(-49,-32,101,27,'#be263a',10);rect(-30,-51,56,30,'#ee3943',12);rect(-22,-46,40,17,'#9ceaff',6);rect(-44,-29,88,12,'#ff5451',5);oval(42,-22,6,6,'#ffe864');
 for(let a of [-29,29]){oval(a,-9,13,13,'#252e46');oval(a,-9,7,7,'#dbe4dc');line(a,-9,a+5*cos(t*12),-9+5*sin(t*12),'#697b91',3)}
 }else if(kind==='book'||kind==='blue'){
 rect(-44,-23,90,27,'#223755',5);rect(-41,-18,82,16,'#fff3c8',3);rect(-45,-35,90,19,kind==='book'?'#d94563':'#336bc7',4);text('★',0,-26,19,'#ffd767')
 }else if(kind==='bear'){
 for(let a of [-1,1]){oval(a*28,-67,13,14,'#945031');oval(a*27,-66,8,9,'#ffd097');oval(a*26,-28,12,18,'#a75423')}
 oval(0,-26,26,29,'#b96c38');oval(0,-24,17,19,'#ffd097');oval(0,-52,37,31,'#cc8039');oval(0,-43,19,13,'#ffe1ac');
 for(let a of [-1,1]){oval(a*15,-56,4,6,'#2b2338');oval(a*21,-6,15,10,'#974a29')}
 oval(0,-47,7,5,'#543142');text('♥',0,-22,22,'#d33453')
 }else if(kind==='sock'){
 rect(-13,-65,30,61,'#f6f6ee',9);rect(-14,-18,53,22,'#fffdf3',10);rect(-16,-65,36,13,'#f3695e',5);rect(-13,-45,30,7,'#f3695e');oval(32,-7,10,11,'#ef635e')
 }else if(kind==='box'){
 rect(-82,-72,164,75,'#974127',10);rect(-77,-63,154,58,'#e88332',9);rect(-87,-76,174,17,'#ffbc4d',6);text('★',0,-32,44,'#ffec93')
 }else if(kind==='basket'){
 rect(-50,-78,100,80,'#388692',17);rect(-55,-84,110,19,'#6fe1d3',9);for(let j=0;j<4;j++)rect(-36+j*21,-53,12,34,'#205d76',6)
 }else{oval(0,-24,25,25,'#ef5966');oval(0,-24,12,25,'#ffe394');oval(-8,-39,5,4,'white')}
 })
}
function actor(i,x,y,h,flip=false,jump=0,tilt=0){
 const im=cast[i];if(!im.naturalHeight)return;
 const speaking=i===who,w=h*im.naturalWidth/im.naturalHeight;
 oval(x,y,h*.29,12,'#53224839');
 group(x,y-jump,1,tilt+.016*sin(3*t+i),()=>{
 if(flip)c.scale(-1,1);
 c.drawImage(im,-w/2,-h,w,h);
 if(speaking){
  const m=[[.72,.35],[.66,.35],[.55,.353],[.56,.373]][i];
  if(i!==1)group((m[0]-.5)*w,(m[1]-1)*h,h/210,i===0?.22:-.08,()=>{
   const q=1.4+4*abs(sin(21*t)*cos(7*t));
   if(i!==2)oval(0,0,12,6.5,'#ffb477');
   oval(0,0,10,q,'#69212a');if(q>3)oval(0,-1,8,1.3,'#fff7dd')
  });
  for(let j=-1;j<=1;j++){const a=j*.5-.25;line(w*.39,-h*.74+j*9,w*.39+cos(a)*15,-h*.74+j*9+sin(a)*16,'#fff3a3',4)}
 }
 })
}
function fly(kind,x,y,X,Y,start,dur,arc=95,s=1){
 const u=step(start,dur);
 prop(kind,lerp(x,X,u),lerp(y,Y,u)-sin(u*Math.PI)*arc,s, sin(tau*u)*.38)
}
function caption(s,person){
 rect(0,547,800,155,'#102544');
 text(person,400,573,23,'#ffdb77');
 let words=s.split(' '),rows=[''];c.font='bold 30px sans-serif';
 for(const word of words){
  if(c.measureText(rows.at(-1)+word).width>712)rows.push('');
  rows[rows.length-1]+=word+' ';
 }
 rows.forEach((l,i)=>text(l,400,rows.length===1?627:611+i*35,30));
}
function board(){
 rect(56,46,688,455,'#142b49',28);
 const u=step(76.6,1.6);
 for(let j=0;j<8;j++)for(let k=0;k<8;k++)rect(98+k*48,80+j*48,48,48,(j+k)%2?'#439687':'#ffe6ba');
 rect(290,368,48,48,'#ffd04e');rect(290,320,48,48,'#a5ed7e');
 text('♟',314,392-48*u,46,'#202949');text('e2 → e3',606,147,33,'#ffde71');
 text('Um passo',606,207,29);text('à frente',606,242,29);actor(2,610,464,198,true)
}
function frame(time){
 t=time;
 const cue=falas.find(a=>t>=a[0]&&t<a[1]);
 who=cue?cue[2]:-1;
 c.save();c.beginPath();c.rect(0,0,800,548);c.clip();
 const zoom=t<6?1.12-.12*step(0,6):t<21?1+.18*step(6,4):t<36?1+.20*step(23,6):t<49?1.04:t<60?1.08:t<73?1.14:t<82?1:t<88?1.13:t>=138?1.12:1;
 c.translate((1-zoom)*(t<36?246:420),(1-zoom)*360);c.scale(zoom,zoom);
 room();
 const clean=step(126,5),under=step(23,4)*(1-step(41,1.2)),dance=t>=102&&t<132,beat=abs(sin((t-102)*Math.PI*106/60));
 const boxX=lerp(900,647,step(87,3));
 if(t>94)prop('basket',98,510);
 if(t<125)fly('sock',339,505,98,470,122,3,120,.7);
 if(t>=125)prop('basket',98,510);
 if(t<107)fly('blue',lerp(627,90,under),lerp(460,392,under),666,257,103,4,100,.84);else prop('blue',666,257,.84);
 if(t<130)prop('book',lerp(489,148,under),lerp(515,394,under),.77);
 if(t<130)prop('sock',lerp(515,143,under),lerp(493,394,under),.73,.5);
 if(t<129)fly('bear',lerp(490,155,under),lerp(516,394,under),645,456,125,4,171,1.12);
 if(t>87&&t<116)actor(4,boxX+21,431,207,false,4*abs(sin(t*4)));
 if(t>=87)prop('box',boxX,496,.86);
 if(t<115)fly('ball',lerp(274,107,under),lerp(437,395,under),659,449,112,3,159,.7);
 if(t<113){
 const x=t<29?lerp(363,170,under):lerp(169,617,step(29,3.7));
 fly('car',x,t<29?lerp(466,394,under):lerp(394,526,step(29,3.7)),636,452,109,4,167,.77);
 }
 if(t>=130)fly('book',489,515,646,354,134,3.5,134,.78);
 if(t>=130&&t<133.5)fly('sock',515,490,358,332,131.5,2,82,.80);
 const px=t<22?lerp(195,416,step(5,9)):t<36?455-164*step(22,4)+114*step(29,4):t<60?224:t<83?232: t<132?225:lerp(275,343,step(132,5));
 if(t>=36&&t<60){
  const u=step(36,5),v=step(41,1.3);
  actor(1,lerp(888,539,u),470,280,true,119*abs(sin(u*2*Math.PI)),.62*sin(v*Math.PI));
  if(t>41&&t<43)text('PLOF!',551,130,54,'#fff499');
 }
 if(t>=60&&t<83||t>144)actor(2,613,466,314,true,3*abs(sin(4*t)));
 if(t>=82&&t<144)actor(3,t<87?544:t>=130?595:421,433,272,true,dance?beat*21:2);
 if(t>=91&&t<102){
  const u=step(91,3);
  actor(5,lerp(10,314,u),lerp(297,485,u),163,false,abs(sin(6*t))*9);
  actor(5,lerp(808,538,u),lerp(500,335,u),146,true,abs(sin(6*t))*9);
 }
 if(dance&&t>116)actor(1,582,428,209,true,beat*36);
 actor(0,px,458,t<5.6?221:t<22?282:240,t>=22&&t<29,dance?beat*26:t<15?7*abs(sin(t*3)):0,t>22&&t<28?-.18:0);
 if(t>=133.5&&t<137)fly('sock',px+71,335,98,468,135,2,82,.8);
 if(t>29&&t<31.7)text('PLIM!',238,213,51,'#fff89c');
 if(t>=73.5&&t<81.6)board();
 if(dance||clean)for(let i=0;i<19;i++)star(32+i*113%741,64+i*183%415,3+8*abs(sin(t*3+i)));
 if(t<5.6){
  rect(56,49,688,174,'#122747f2',28);text('MUNDO MÁGICO DO XADREZ   •   01',400,86,23,'#ffda74');text('O Quarto Bagunçado',400,135,47);text('do Peãozinho',400,187,45,'#ffd576');
 }
 c.restore();
 const lyrics=['Um passo, outro passo, vou arrumar,','cada coisa no lugar, no seu lugar!','Livro na estante, brinquedo na caixa,','quarto arrumado, que alegria, que graça!'];
 if(cue)caption(cue[3],labels[who]);
 else if(dance)caption(lyrics[Math.floor((t-102)/3.75)%4],'♫  Cante com a turma');
 else{
 const scenes=[[0,'O dia começa no castelo…'],[11,'Onde será que está a outra meia?'],[17,'Será que cabe tudo debaixo da cama?'],[27,'Opa! Tem algo se mexendo ali…'],[34,'Quem vem pulando?'],[41,'Plof!'],[46,'Que confusão!'],[54,'E agora?'],[59,'O Rei Calmo teve uma ideia.'],[65,'Uma coisa de cada vez.'],[72,'Vamos ver no tabuleiro?'],[79,'Agora é a vez da turma!'],[86,'Lá vem a Torre!'],[94,'Cada coisa no seu cantinho.'],[100,'Um, dois, três…'],[132,'Tudo no lugar!'],[144,'Cada passo conta!']];
 caption(scenes.filter(a=>a[0]<=t).at(-1)[1],'O Quarto Bagunçado do Peãozinho')
 }
}
function loop(){cancelAnimationFrame(raf);frame(audio.currentTime);if(!audio.paused)raf=requestAnimationFrame(loop)}
audio.onplay=audio.onpause=audio.onseeked=audio.onended=loop;
el('abrir-serie').onclick=()=>{
 document.dispatchEvent(new Event('mmx-stop-character'));document.dispatchEvent(new Event('mmx-stop-tutor'));
 resume=!music.paused;music.pause();modal.showModal();loop();
 audio.play().catch(()=>{el('serie-status').textContent='Toque em ▶ para ouvir. Se não carregar, verifique a internet.'})
};
modal.onclose=()=>{audio.pause();cancelAnimationFrame(raf);if(resume)music.play().catch(()=>{});resume=false};
el('sair-serie').onclick=()=>modal.close();
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()});
window.addEventListener('hashchange',()=>{if(modal.open)modal.close()});
})();
