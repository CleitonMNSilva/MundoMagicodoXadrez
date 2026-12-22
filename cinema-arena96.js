/* Cinema local: uma cena educativa opcional, sem alterar o motor ou a partida. */
(function(){
'use strict';
const $=id=>document.getElementById(id),open=$('arena-cinema-open'),close=$('arena-cinema-close'),panel=$('arena-cinema-panel'),video=$('arena-cinema-video'),status=$('arena-cinema-status'),intro=$('arena-cinema-intro');
if(!open||!close||!panel||!video||!status||!intro)return;
function audio(){video.muted=window.MMXAudio?.allowed('music')===false||window.MMXAudio?.allowed('voice')===false;}
function stop(){video.pause();panel.hidden=true;open.setAttribute('aria-expanded','false');open.focus();}
open.addEventListener('click',()=>{if(!panel.hidden){stop();return;}panel.hidden=false;open.setAttribute('aria-expanded','true');status.textContent='';audio();if(video.ended)video.currentTime=0;video.play().catch(()=>{status.textContent='Toque no botão de reprodução do vídeo.';});});
close.addEventListener('click',stop);
video.addEventListener('error',()=>{status.textContent='Não foi possível carregar a cena. Tente novamente com internet.';});
video.addEventListener('ended',()=>{status.textContent='Muito bem! Agora continue sua partida.';});
document.addEventListener('mmx-audio-change',e=>{if(['music','voice'].includes(e.detail?.key))audio();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
document.addEventListener('mmx-arena-queen-promotion',()=>{intro.textContent='Seu peão virou dama! Reviva a magia nesta cena.';open.closest('.arena-cinema')?.classList.add('promotion-ready');});
})();
