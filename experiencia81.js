/* Experiência multissensorial: sem cadastro, sem envio de dados, sem rolagem durante jogadas. */
(()=>{
 'use strict';
 const doc=document, $=id=>doc.getElementById(id);
 const read=()=>{try{return JSON.parse(localStorage.getItem('mmx-resume-v1')||'{}')}catch{return {}}};
 const prefs=()=>{try{return JSON.parse(localStorage.getItem('mmx-senses-v1')||'{}')}catch{return {}}};
 let enabled=prefs().narration!==false, activated=false, audio, utterance, sequence=0, restoreMusic=false, activeText='', lastCue=0, timer=0;
 const engine=window.speechSynthesis, controls=[];
 const effects=()=>read().effects!==false;
 const isVisible=el=>!!el&&!el.closest('[hidden]')&&el.getClientRects().length>0;
 const topBar=()=>{const nav=doc.querySelector('body > nav, body > header.top');return nav&&['sticky','fixed'].includes(getComputedStyle(nav).position)?nav.getBoundingClientRect().height:0};
 const bottomBar=()=>{const footer=doc.querySelector(".mmx-footer");return footer&&getComputedStyle(footer).position==="fixed"?footer.getBoundingClientRect().height:0;};
 // Só chama em uma mudança explícita de etapa. Toques comuns não rolam a página.
 function reveal(el,force=false){
  if(!isVisible(el))return;
  const rect=el.getBoundingClientRect(), top=topBar()+10, bottom=(window.visualViewport?.height||innerHeight)-bottomBar()-12;
  if(!force && rect.top>=top-2 && rect.bottom<=bottom+2)return;
  if(!force && rect.top>=top-2 && rect.top<bottom-80 && rect.height>bottom-top)return;
  window.scrollTo({top:Math.max(0,window.scrollY+rect.top-top),behavior:'instant'});
 }
 function anchor(el){
  if(!isVisible(el))return null;
  const top=el.getBoundingClientRect().top;
  return top>=topBar()&&top+el.getBoundingClientRect().height<=(window.visualViewport?.height||innerHeight)-bottomBar()?top:null;
 }
 function restore(el,position){
  if(position===null||position===undefined||!isVisible(el))return false;
  const delta=el.getBoundingClientRect().top-position;
  if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
  return true;
 }
 function stop(){
  const was=!!utterance; sequence++;
  if(utterance){utterance=null;try{engine.cancel()}catch{}}
  if(restoreMusic){restoreMusic=false;$('audio-tema')?.play().catch(()=>{});}
  if(was)updateControls();
 }
 function clean(text){return text.replace(/[\u{1F300}-\u{1FAFF}\uFE0F]/gu,' ').replace(/→/g,' para ').replace(/\b([a-h])([1-8])\b/gi,'$1 $2').replace(/\s+/g,' ').trim();}
 function speech(text,{manual=false,onEnd,onError,video=false}={}){
  if(!manual&&(!enabled||!activated))return false;
  if(!text||(!video&&$('cinema')?.open))return false;
  if(!manual&&['escola-audio-regra','audio-peao'].some(id=>$(id)&&!$(id).paused))return false;
  // Apenas narra conteúdo didático do jogo, nunca perguntas digitadas/pessoais.
  const value=clean(text);if(!value)return false;
  if(!engine||!window.SpeechSynthesisUtterance){onError?.();return false}
  stop();
  if(!video){doc.dispatchEvent(new Event('mmx-stop-character'));doc.dispatchEvent(new Event('mmx-stop-tutor'));}
  const run=++sequence, u=new SpeechSynthesisUtterance(value);
  u.lang='pt-BR';u.rate=.94;u.pitch=1.05;
  const voices=engine.getVoices().filter(v=>/^pt[-_]BR$/i.test(v.lang));
  const voice=voices.find(v=>v.localService)||voices[0];if(voice)u.voice=voice;
  let ended=false,watchdog;
  function finish(error){if(ended||run!==sequence)return;ended=true;clearTimeout(watchdog);utterance=null;
   if(restoreMusic){restoreMusic=false;$('audio-tema')?.play().catch(()=>{});}
   updateControls();if(error)onError?.();else onEnd?.();
  }
  u.onstart=()=>{clearTimeout(watchdog);watchdog=setTimeout(()=>{if(run!==sequence)return;try{engine.cancel()}catch{}finish(true)},Math.max(18000,value.length*110));};
  u.onend=()=>finish(false);u.onerror=()=>finish(true);
  utterance=u;activeText=value;
  const music=$('audio-tema');
  restoreMusic=!video&&!!music&&!music.paused;if(restoreMusic)music.pause();
  updateControls();
  watchdog=setTimeout(()=>{if(run!==sequence)return;try{engine.cancel()}catch{}finish(true)},4500);
  try{if(engine.paused)engine.resume();engine.speak(u);return true}catch{finish(true);return false}
 }
 function save(){try{localStorage.setItem('mmx-senses-v1',JSON.stringify({narration:enabled}))}catch{}}
 function updateControls(){for(const b of controls){const text=enabled&&activated?'⏸ Pausar leitura acessível':'🔊 Leitura acessível';if(b.textContent!==text)b.textContent=text;b.setAttribute('aria-pressed',String(enabled&&activated));}}
 function initAudio(){
  if(!effects())return;
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audio??=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});}catch{}
 }
 function cue(type='tap'){
  if(!effects()||$('cinema')?.open)return;
  const now=performance.now();if(type==='tap'&&now-lastCue<90)return;lastCue=now;
  initAudio();if(!audio||audio.state!=='running')return;
  const notes=type==='correct'?[523,659,784]:type==='retry'?[330,294]:type==='move'?[440,587]:[620];
  try{const t=audio.currentTime+.01;notes.forEach((frequency,i)=>{const o=audio.createOscillator(),g=audio.createGain(),start=t+i*.085;
   o.type='sine';o.frequency.value=frequency;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(type==='tap'?.035:.065,start+.012);g.gain.exponentialRampToValueAtTime(.0001,start+.12);
   o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+.13);});
   if(type==='correct'&&typeof navigator.vibrate==='function')navigator.vibrate(22);
  }catch{}
 }
 function activate(){activated=true;enabled=true;updateControls();initAudio();}
 const targets=[
  ['#escolinha-pratica','#escola-instrucao'],['#jogar','#coach-text'],['#quiz','#qq'],['#aventura','#missao-texto'],
  ['#matrix-lab','#matrix-world .scene h3,#matrix-world .scene p'],['#logica','#logic-world .scene h3,#logic-world .scene p'],
  ['#financas','#finance-world .scene h3,#finance-world .scene p'],
  ['#historias','#say'],['#historia','#wheat-story,#wheat-question'],
  ['#pecas','.card p'],
  ['#game','#game-title,#lesson,#task'],['.school-lesson','#school-step,#school-text']
 ];
 function instruction(root,selectors){
  return [...root.querySelectorAll(selectors)].filter(isVisible).map(x=>x.textContent.trim()).filter(Boolean).join('. ').slice(0,600);
 }
 function addControls(){
  for(const [sel,selectors] of targets){
   const root=doc.querySelector(sel);if(!root)continue;
   const b=doc.createElement('button');b.type='button';b.className='mmx-narration';b.textContent='🔊 Leitura acessível';b.setAttribute('aria-pressed','false');b.title='Acessibilidade: leitor do próprio aparelho, não é a voz do Peão Valente';
   const host=sel==='#escolinha-pratica'?$('escola-instrucao'):root.querySelector('h2,h3')||root.firstElementChild;if(!host)continue;
   host.insertAdjacentElement('afterend',b);controls.push(b);
   b.onclick=()=>{
    if(enabled&&activated){enabled=false;stop();save();updateControls();return;}
    enabled=true;activate();save();speech(instruction(root,selectors),{manual:true,onError:()=>{b.title='Voz em português não disponível neste aparelho.'}});
   };
   // Som opcional nas mudanças de exercício; não lê o relógio nem cada toque.
   if(['#jogar'].includes(sel))continue;
   const observer=new MutationObserver(()=>{
    if(!enabled||!activated||!isVisible(root)||$('cinema')?.open)return;
    clearTimeout(timer);timer=setTimeout(()=>{
     if(!isVisible(root))return;
     const text=instruction(root,selectors);if(text&&clean(text)!==activeText)speech(text);
    },180);
   });
   // Attach to stable root because some worlds redraw their scene.
   observer.observe(root,{subtree:true,childList:true,characterData:true,attributes:false});
  }
  updateControls();
 }
 // Rolagem nativa, sem preventDefault em pointerdown/move. Ignore apenas clique residual de um deslize.
 let gesture=null,suppressed=null;
 const playSurface=t=>t?.closest?.('.bd,.board,.robot-grid,.tiles');
 doc.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse')return;
   suppressed=null;
   const surface=playSurface(e.target);
   gesture=surface?{id:e.pointerId,x:e.clientX,y:e.clientY,surface,drag:false}:null;
 },{capture:true,passive:true});
 doc.addEventListener('pointermove',e=>{
   if(gesture?.id===e.pointerId&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>12)gesture.drag=true;
 },{capture:true,passive:true});
 function endGesture(e,cancel=false){
   if(gesture?.id!==e.pointerId)return;
   if(cancel||gesture.drag)suppressed={surface:gesture.surface,at:performance.now()};
   gesture=null;
 }
 doc.addEventListener('pointerup',e=>endGesture(e),{capture:true,passive:true});
 doc.addEventListener('pointercancel',e=>endGesture(e,true),{capture:true,passive:true});
 doc.addEventListener('click',e=>{
   if(e.detail!==0&&suppressed&&performance.now()-suppressed.at<550&&playSurface(e.target)===suppressed.surface){
     e.preventDefault();e.stopImmediatePropagation();suppressed=null;
   }
 },true);
 // Tocar uma peça é uma interação, a tela continua no mesmo lugar.
 doc.addEventListener('pointerdown',e=>{
   if(e.target.closest?.('.bd,.board,.robot-grid,.tiles,.choices,.opt,#qo,.mmx-narration,#escola-ouvir-regra'))initAudio();
 },{passive:true});
 doc.addEventListener('click',e=>{
  if(e.target.closest?.('.bd [role=button],.board button:not([disabled]),.robot-grid button,.tiles button,.choices button,.opt,#qo button,.robot-arrows button'))cue();
 });
 window.addEventListener('hashchange',()=>{clearTimeout(timer);stop();activeText='';activated=false;updateControls();});
 doc.addEventListener('visibilitychange',()=>{if(doc.hidden){clearTimeout(timer);stop();}});
 doc.addEventListener('mmx-stop-experience',stop);
 doc.addEventListener('mmx-stop-tutor',()=>{/* tutor stop alone is not a new speech request */});
 window.mmxExperience={reveal,anchor,restore,cue,speech,stop,activate,enabled:()=>enabled&&activated};
 if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',addControls,{once:true});else addControls();
})();
