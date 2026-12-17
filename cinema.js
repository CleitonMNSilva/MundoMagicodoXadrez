(()=>{
 const $=id=>document.getElementById(id);
 const modal=$('cinema'),film=$('cinema-video'),music=$('audio-tema'),action=$('cinema-action'),note=$('cinema-note');
 let resume=false,go=null;
 function show(file,title,description,label,callback){
  document.dispatchEvent(new Event('mmx-stop-character'));
  document.dispatchEvent(new Event('mmx-stop-tutor'));
  resume=!music.paused;
  music.pause();
  $('cinema-title').textContent=title;
  note.textContent=description;
  action.textContent=label;
  go=callback;
  film.src=file+'.mp4';
  film.setAttribute('aria-label',title);
  modal.showModal();
  film.play().catch(()=>{if(modal.open&&!film.error)note.textContent='Toque em ▶ para assistir. '+description});
 }
 film.onerror=()=>{if(modal.open)note.textContent='O vídeo não carregou. Confira a conexão ou continue jogando.'};
 function finish(){
  film.pause();film.removeAttribute('src');film.load();
  if(resume)music.play().catch(()=>{});
  resume=false;go=null;
 }
 function close(){if(modal.open){modal.close();finish()}}
 modal.oncancel=e=>{e.preventDefault();close()};
 $('cinema-close').onclick=close;
 action.onclick=()=>{const fn=go;close();fn?.()};
 window.addEventListener('hashchange',close);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&modal.open)film.pause()});
 $('cinema-story').onclick=()=>show('viagem-xadrez','Uma viagem no tempo','Da Índia até o seu tabuleiro. História em cinco cenas com texto.','Ler a história',()=>$('historia').scrollIntoView());
 window.filmeAula=(index,lesson,practice)=>show('aula-'+(index+1),lesson.name,lesson.demo.text,'Repetir no tabuleiro',practice);
})();
