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
 $('resgate').onclick=()=>show('resgate','O Quarto Bagunçado do Peãozinho','E o seu brinquedo? Onde ele mora?','Ler as histórias',()=>location.hash='livros');
 $('cinema-open').onclick=()=>show('boas-vindas','Bem-vindo ao reino!','O Peão Valente apresenta o mundo do xadrez.','Quero aprender',()=>location.hash='escola');
 $('cinema-story').onclick=()=>show('viagem-xadrez','Uma viagem no tempo','Da Índia até o seu tabuleiro. História em cinco cenas com texto.','Ler a história',()=>$('historia').scrollIntoView());
 const names=['peao','rainha','rei','bispo','cavalo','torre'];
 $('faixa').addEventListener('change',()=>{
  const picker=$('faixa');
  $('cinema-song').textContent='🎬 Ver clipe • '+picker.options[Number(picker.value)||1].textContent.split(' · ')[0];
 });
 $('cinema-song').onclick=()=>{
  const picker=$('faixa'),i=Number(picker.value)||1;
  show('clipe-'+names[i-1],picker.options[i].textContent,'Clipe instrumental','Voltar às músicas');
 };
 window.filmeAula=(index,lesson,practice)=>show('aula-'+(index+1),lesson.name,lesson.demo.text,'Repetir no tabuleiro',practice);
})();
