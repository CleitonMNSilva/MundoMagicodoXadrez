(()=>{
 'use strict';
 const $=id=>document.getElementById(id);
 const modal=$('cinema'),film=$('cinema-video'),music=$('audio-tema'),action=$('cinema-action'),note=$('cinema-note'),sound=$('cinema-sound');
 let resume=false,go=null,savedY=0,previousFocus=null,description='';
 let muted=false;try{muted=localStorage.getItem('mmx-cinema-muted')==='1'}catch{}
 function syncSound(){sound.textContent=film.muted?'🔇 Som desligado — ligar':'🔊 Som ligado';sound.setAttribute('aria-pressed',String(!film.muted));}
 function show(file,title,detail,label,callback){
  document.dispatchEvent(new Event('mmx-stop-experience'));
  document.dispatchEvent(new Event('mmx-stop-character'));
  document.dispatchEvent(new Event('mmx-stop-tutor'));
  savedY=window.scrollY;previousFocus=document.activeElement;
  resume=!!music&&!music.paused;music?.pause();
  $('cinema-title').textContent=title;
  description=detail;note.textContent=detail;
  action.textContent=label;go=callback;
  film.src=file+'.mp4?v=81';film.muted=muted;film.setAttribute('aria-label',title);syncSound();
  modal.showModal();
  film.play().catch(()=>{if(modal.open&&!film.error)note.textContent='Toque em ▶ para assistir e ouvir. '+detail});
 }
 sound.onclick=()=>{film.muted=!film.muted;muted=film.muted;try{localStorage.setItem('mmx-cinema-muted',muted?'1':'0')}catch{}syncSound();if(!film.muted&&film.paused)film.play().catch(()=>{});};
 film.addEventListener('volumechange',syncSound);
 film.addEventListener('ended',()=>{if(modal.open)note.textContent='Muito bem! Agora é sua vez. '+description;});
 film.onerror=()=>{if(modal.open)note.textContent='O vídeo não carregou. Confira a conexão ou continue jogando.'};
 function finish(){
  film.pause();film.removeAttribute('src');film.load();
  if(resume)music?.play().catch(()=>{});
  resume=false;go=null;
  previousFocus?.focus?.({preventScroll:true});
  window.scrollTo({top:savedY,behavior:'instant'});previousFocus=null;
 }
 function close(){if(modal.open){modal.close();finish()}}
 modal.oncancel=e=>{e.preventDefault();close()};
 $('cinema-close').onclick=close;
 action.onclick=()=>{const fn=go;close();fn?.()};
 window.addEventListener('hashchange',close);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&modal.open)film.pause()});
 $('cinema-story').onclick=()=>show('viagem-xadrez','Uma viagem no tempo','Acompanhe as cinco cenas da história do xadrez com narração e música.','Ler a história',()=>window.mmxExperience?.reveal($('historia')));
 window.filmeAula=(index,lesson,practice)=>show('aula-'+(index+1),lesson.name,lesson.demo.text,'Repetir no tabuleiro',practice);
})();
