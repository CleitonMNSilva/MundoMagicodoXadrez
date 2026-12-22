/* v88 – diálogos gravados do Reino Bagunçado. Sem síntese do sistema, sem envio de texto. */
(()=>{
'use strict';
const root=document.getElementById('reino'), audio=document.getElementById('reino-audio');
if(!root||!audio)return;
const playAll=document.getElementById('reino-play-all'), stopButton=document.getElementById('reino-stop'), status=document.getElementById('reino-voice-status'), music=document.getElementById('audio-tema');
const tracks=[
 {name:'Rei Sábio',label:'o Rei',src:'reino-rei.mp3?v=88'},
 {name:'Rainha Estrela',label:'a Rainha',src:'reino-rainha.mp3?v=88'},
 {name:'Peão Valente',label:'o Peão',src:'reino-peao.mp3?v=88'}
];
const cards=[...root.querySelectorAll('.q')], buttons=[...root.querySelectorAll('.reino-voice')];
let autoStarted=false,active=-1, whole=false, run=0, ownEvent=false, wasMusic=false,state='idle';
function say(message){status.textContent=message}
function refresh(){
 playAll.textContent=whole&&state==='playing'?'⏸ Pausar história':whole&&state==='paused'?'▶ Continuar história':'▶ Ouvir a história';
 playAll.setAttribute('aria-pressed',String(whole&&state==='playing'));
 stopButton.hidden=active<0;
 buttons.forEach((b,i)=>{const chosen=active===i;b.textContent=chosen&&state==='playing'?'⏸ Pausar':chosen&&state==='paused'?'▶ Continuar':'▶ Ouvir '+tracks[i].label;b.setAttribute('aria-pressed',String(chosen&&state==='playing'));cards[i].classList.toggle('reino-speaking',chosen&&state==='playing')});
}
function restoreMusic(){if(wasMusic){wasMusic=false;music?.play().catch(()=>{})}}
function stop(message='Com as vozes do Rei, da Rainha e do Peão Valente.'){run++;state='idle';active=-1;whole=false;audio.pause();try{audio.currentTime=0}catch{}restoreMusic();refresh();say(message)}
function claimSound(){ownEvent=true;for(const type of ['mmx-stop-experience','mmx-stop-character','mmx-stop-tutor'])document.dispatchEvent(new Event(type));ownEvent=false;wasMusic=!!music&&!music.paused;if(wasMusic)music.pause()}
function failure(expected){if(expected!==run)return;state='paused';restoreMusic();refresh();say('Não foi possível tocar agora. Toque em continuar para tentar novamente. O diálogo está escrito na tela.')}
function play(i,continuous,{advance=false,resume=false}={}){
 if(!tracks[i]||root.hidden||window.MMXAudio?.allowed('voice')===false)return;
 if(!advance){if(!resume){stop();claimSound()}else if(!wasMusic)claimSound()}
 const expected=++run;
 active=i;whole=continuous;state='playing';
 if(!resume)audio.src=tracks[i].src;
 refresh();say('Ouvindo '+tracks[i].name+' · '+(i+1)+' de 3');
 if(advance){const r=cards[i].getBoundingClientRect();if(r.top<80||r.bottom>innerHeight-70)cards[i].scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 audio.play().catch(()=>failure(expected));
}
function pause(){run++;audio.pause();state='paused';refresh();restoreMusic();say('Narração pausada.')}
playAll.addEventListener('click',()=>{if(whole&&state==='playing')pause();else if(whole&&state==='paused'&&active>=0)play(active,true,{resume:true});else play(0,true)});
stopButton.addEventListener('click',()=>stop('Narração encerrada. Você pode ouvir novamente.'));
document.getElementById('reino-help')?.addEventListener('click',()=>{if(active>=0)stop();document.getElementById('pf')?.click()});
buttons.forEach((b,i)=>b.addEventListener('click',()=>{if(active===i&&state==='playing')pause();else if(active===i&&state==='paused')play(i,whole,{resume:true});else play(i,false)}));
audio.addEventListener('ended',()=>{if(state!=='playing')return;if(whole&&active<tracks.length-1)play(active+1,true,{advance:true});else stop(whole?'História concluída! Continue explorando o reino.':'Fala concluída. Ouça outro personagem!')});
audio.addEventListener('error',()=>{if(active>=0&&state==='playing')failure(run)});
for(const type of ['mmx-stop-experience','mmx-stop-character','mmx-stop-tutor'])document.addEventListener(type,()=>{if(!ownEvent&&active>=0)stop()});
function autoStory(){if(location.hash!=='#reino'||root.hidden||autoStarted||!window.MMXAudio?.isUnlocked()||window.MMXAudio.allowed('voice')===false||active>=0)return;autoStarted=true;play(0,true)}
window.addEventListener('hashchange',()=>{if(location.hash!=='#reino'){autoStarted=false;if(active>=0)stop()}else queueMicrotask(autoStory)});
document.addEventListener('mmx-audio-unlocked',()=>queueMicrotask(autoStory));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause()});
refresh();
})();

