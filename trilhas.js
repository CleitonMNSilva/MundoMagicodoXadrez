// Pequenas composições originais. Cada grau dura uma colcheia, "-" prolonga a nota.
(()=>{
const tunes=[
 ['Peão Valente','Passinho de coragem',106,0,'14561651','1-223-5- 6-543--- 2-234-6- 5-321--- 3-535-8- 6-543-2- 235-432- 1-------'],
 ['Rainha Estrela','Céu de estrelas',92,5,'16425141','358-75 638-65 468-64 257-54 357-98 853-21 468-76 5-3-1-'],
 ['Rei Sábio','Valsa do castelo',82,2,'15642511','5-3-1- 2-7--- 6-3-2- 1-4--- 2-46-- 7-54-- 3-2-3- 1-----'],
 ['Bispo Sorriso','Dança na diagonal',112,7,'14251651','123-5-3- 456-8-6- 234-6-4- 5-43.2-- 135-8-75 6-53.3-- 754-2-32 1-------'],
 ['Cavalo Faísca','Salto em L',124,3,'15146451','1.5.3-23 7.5.2-45 3.8.5-32 4-6-8--- 6.3.6-78 6.4.8-64 2.7.5-32 1-3-1---'],
 ['Torre Forte','Marcha das torres',100,-2,'11445151','1-1-3-5- 8---5--- 4-4-6-8- 6---4--- 5-2-5-7- 8-5-3--- 2-45.432 1-------']
];
function render(id){
 const [,,tempo,key,harmony,score]=tunes[id],bars=score.split(' '),rate=22050,unit=30/tempo,width=bars[0].length;
 const size=Math.round(rate*unit*width*bars.length),mix=new Float32Array(size);
 const degree=n=>60+key+[0,2,4,5,7,9,11][(n-1)%7]+12*Math.floor((n-1)/7);
 function note(start,len,midi,vol,kind){
  const w=2*Math.PI*440*2**((midi-69)/12)/rate,offset=Math.round(start*unit*rate),count=Math.round(len*unit*rate);
  const overtone=[.32,.12,.08,.23,.42,.17][id];
  for(let i=0;i<count&&offset+i<size;i++){
   const x=i*w,t=i/rate,env=Math.min(1,t*110,(count-i)/1100)*Math.exp(-t*(kind===1?4:kind===2?2:1.6));
   mix[offset+i]+=vol*env*(Math.sin(x)+(kind===0?overtone*Math.sin(2*x)+.11*Math.sin(3*x):kind===1?.28*Math.sin(3*x):.1*Math.sin(2*x)));
  }
 }
 bars.forEach((bar,k)=>{
  const root=+harmony[k],base=k*width;
  for(let j=0;j<width;j++){
   const pos=base+j;
   if(+bar[j]){
    let len=1;while(bar[j+len]==='-')len++;
    note(pos,len*.96,degree(+bar[j]),.37,0);
   }
   if(j===0||j===4&&width===8)note(pos,1.85,degree(root)+(j?7:0)-24,.26,2);
   if(id===2||id===5){
    if(j%2===0&&j)for(const n of [0,2,4])note(pos,1.6,degree(root+n)-12,.083,1);
   }else note(pos,1.45,degree(root+[0,4,2,4,0,2,4,2][j])-12,.13,1);
  }
 });
 const wav=new ArrayBuffer(44+2*size),v=new DataView(wav),str=(p,s)=>[...s].forEach((c,i)=>v.setUint8(p+i,c.charCodeAt(0)));
 str(0,'RIFF');str(8,'WAVEfmt ');str(36,'data');
 for(const [p,x] of [[4,36+size*2],[16,16],[24,rate],[28,rate*2],[40,size*2]])v.setUint32(p,x,true);
 for(const [p,x] of [[20,1],[22,1],[32,2],[34,16]])v.setUint16(p,x,true);
 for(let i=0;i<size;i++)v.setInt16(44+2*i,Math.round(32000*Math.tanh(mix[i])*Math.min(1,(size-i)/1400)),true);
 return wav;
}
if(typeof document==='undefined'){module.exports={tunes,render};return}
const audio=document.getElementById('audio-tema'),picker=document.getElementById('faixa'),play=document.getElementById('tocar-faixa'),original=audio.src;
let selected=0,url;
for(const [i,[piece,name]] of tunes.entries())picker.add(new Option(piece+' · '+name,i+1));
function refresh(){play.textContent=audio.paused?'▶ Tocar':'Ⅱ Pausar'}
function start(){
 document.dispatchEvent(new Event('mmx-stop-character'));
 document.dispatchEvent(new Event('mmx-stop-tutor'));
 if(selected!==+picker.value){
  audio.pause();
  if(url)URL.revokeObjectURL(url);
  selected=+picker.value;
  url=selected?URL.createObjectURL(new Blob([render(selected-1)],{type:'audio/wav'})):null;
  audio.src=url||original;
 }
 audio.play().catch(e=>{if(e.name!=='AbortError')play.textContent='Tentar de novo'});
}
picker.onchange=start;
play.onclick=()=>audio.paused?start():audio.pause();
audio.addEventListener('play',refresh);
audio.addEventListener('pause',refresh);
})();
