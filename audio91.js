/* Trilha rotativa local: mantém a música ao navegar, avança a cada nova sessão. */
(function(root){
'use strict';
const defaults={music:true,moves:true,rewards:true,voice:true},key='mmx-audio-v91';
const playlist=Object.freeze([
 {id:'tema',title:'Tema do Mundo Mágico',src:'New%20music%20node.mp3'},
 {id:'reino',title:'No Reino do Xadrez',src:'musica-mundo-magico.mp3'}
].map(Object.freeze));
// Adicionar aqui somente faixas de música efetivamente publicadas. Meta: 21 faixas distintas.
const targetTracks=21,sessionTimeout=5*60*1000,nextKey='mmx-music-next-v97',sessionKey='mmx-music-session-v97';
function normalize(raw){const out={...defaults};for(const k of Object.keys(out))if(typeof raw?.[k]==='boolean')out[k]=raw[k];return out}
function category(kind){return ['correct','mate','promotion','victory','reward','draw'].includes(kind)?'rewards':'moves'}
function validIndex(i,tracks=playlist){return Number.isInteger(i)&&i>=0&&i<tracks.length;}
function nextIndex(i,tracks=playlist){return validIndex(i,tracks)?(i+1)%tracks.length:0;}
function resolveSession(raw,next,now=Date.now(),tracks=playlist){
 if(raw&&validIndex(raw.index,tracks)&&Number.isFinite(raw.lastAt)&&now>=raw.lastAt&&now-raw.lastAt<sessionTimeout){
  return {index:raw.index,lastAt:now,position:Number.isFinite(raw.position)&&raw.position>=0?raw.position:0,counted:raw.counted===true};
 }
 return {index:validIndex(next,tracks)?next:0,lastAt:now,position:0,counted:false};
}
if(typeof module==='object'){module.exports={defaults,normalize,category,playlist,targetTracks,validIndex,nextIndex,resolveSession,sessionTimeout};return}
const doc=root.document;let prefs;
try{prefs=normalize(JSON.parse(localStorage.getItem(key)||'{}'))}catch{prefs=normalize({})}
let music=null,context=null,unlocked=false,pending=false,controls={},lastCue=0;const voices=new Set(),mutedVideos=new WeakSet();
let session=null,hiddenAt=0,musicSelect=null,musicStatus=null,musicError=false,musicRun=0,seekPosition=0;
function readNext(){try{const s=localStorage.getItem(nextKey);return s===null?0:Number(s)}catch{return 0}}
function readSession(){try{return JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{return null}}
function writeSession(position=music?.currentTime){if(!session)return;session.lastAt=Date.now();if(Number.isFinite(position)&&position>=0)session.position=position;try{sessionStorage.setItem(sessionKey,JSON.stringify(session))}catch{}}
function rememberPlayed(){if(!session||!music||!allowed('music')||busy()||doc.hidden)return;if(!session.counted){try{localStorage.setItem(nextKey,String(nextIndex(session.index)))}catch{}session.counted=true;}writeSession();}
function refreshPlaylist(){if(!session)return;doc.dispatchEvent(new CustomEvent("mmx-music-track"));if(musicSelect)musicSelect.value=String(session.index);if(musicStatus){musicStatus.textContent=musicError?'Faixa indisponível. Escolha outra música.':`Faixa ${session.index+1} de ${playlist.length} · ${playlist[session.index].title}`;}}
function selectTrack(index,{position=0,play=true,force=false,counted=false}={}){if(!validIndex(index)||!music)return false;
 if(!force&&session?.index===index&&music.getAttribute('src')===playlist[index].src){if(play)tryMusic();return true}
 musicRun++;pending=false;music.pause();musicError=false;session={index,lastAt:Date.now(),position,counted};seekPosition=position;music.src=playlist[index].src;music.loop=false;music.load();writeSession(position);refreshPlaylist();if(play)tryMusic();return true;
}
function shiftTrack(delta){if(!session)return;const i=(session.index+delta+playlist.length)%playlist.length;selectTrack(i,{force:playlist.length===1});}
const allowed=k=>prefs[k]!==false;
function save(){try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}}
function busy(){return [...voices].some(a=>!a.paused&&!a.ended&&!a.muted)}
function refresh(){for(const [k,c] of Object.entries(controls))c.checked=allowed(k);const s=doc.getElementById('mmx-audio-state');if(s)s.textContent=Object.values(prefs).every(Boolean)?'Som ligado':Object.values(prefs).some(Boolean)?'Som personalizado':'Som desligado';const old=doc.getElementById('musica-hero');if(old){old.textContent=allowed('music')?'🎵 Música ligada':'🎵 Música desligada';old.setAttribute('aria-pressed',String(allowed('music')))}}
function tryMusic(){if(!music||musicError||!allowed('music')||busy()||doc.hidden||!music.paused||pending)return;pending=true;const run=musicRun;try{Promise.resolve(music.play()).catch(()=>{}).finally(()=>{if(run!==musicRun)return;pending=false;if(!allowed('music')||busy()||doc.hidden)music.pause()})}catch{if(run===musicRun)pending=false}}
function registerVoice(a){if(!a||a===music||voices.has(a))return;voices.add(a);const onPlay=()=>{if(!allowed('voice')){if(a.tagName==='VIDEO'){if(!a.muted){a.muted=true;mutedVideos.add(a)}}else a.pause();return}music?.pause()};a.addEventListener('play',onPlay);for(const e of ['pause','ended','error'])a.addEventListener(e,()=>{if(unlocked)queueMicrotask(tryMusic)});if(!a.paused)onPlay()}
function set(k,on){if(!Object.prototype.hasOwnProperty.call(defaults,k))return; prefs[k]=!!on;save();refresh();
 if(k==='music'){if(on)tryMusic();else music?.pause()}
 if(k==='voice'){for(const a of voices){if(!on){if(a.tagName==='VIDEO'){if(!a.muted){a.muted=true;mutedVideos.add(a)}}else a.pause()}else if(mutedVideos.has(a)){a.muted=false;mutedVideos.delete(a)}}if(!on){for(const e of ['mmx-stop-experience','mmx-stop-tutor','mmx-stop-character'])doc.dispatchEvent(new Event(e));tryMusic()}}
 doc.dispatchEvent(new CustomEvent('mmx-audio-change',{detail:{key:k,enabled:!!on}}));}
function getContext(){try{const AC=root.AudioContext||root.webkitAudioContext;if(!AC)return null;context??=new AC();return context}catch{return null}}
function unlock(){unlocked=true;const c=getContext();if(c&&c.state==='suspended')c.resume().catch(()=>{});tryMusic();doc.dispatchEvent(new Event('mmx-audio-unlocked'))}
const tones={tap:[620],move:[440,587],capture:[520,660],check:[330,440],danger:[300,260],retry:[330,294],castle:[350,520],correct:[523,659,784],promotion:[440,550,660],mate:[440,550,660,880],victory:[523,659,784,1047],reward:[523,659,784],draw:[440,330]};
function cue(kind='tap'){const cat=category(kind);if(!allowed(cat)||doc.hidden)return;const now=performance.now();if(kind==='tap'&&now-lastCue<90)return;lastCue=now;const c=getContext();if(!c)return;
 const play=()=>{if(!allowed(cat)||c.state!=='running'||doc.hidden)return;try{(tones[kind]||tones.move).forEach((hz,i)=>{const t=c.currentTime+.01+i*.085,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(kind==='tap'?.025:.055,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.13)})}catch{}};
 if(c.state==='running')play();else c.resume().then(play).catch(()=>{})}
function init(){music=doc.getElementById('audio-tema');if(!music){music=doc.createElement('audio');music.id='audio-tema';doc.body.append(music)}music.volume=.14;music.preload='metadata';music.loop=false;
 const starting=resolveSession(readSession(),readNext());session=starting;
 music.addEventListener('play',()=>{if(!allowed('music')||busy()||doc.hidden)music.pause();else rememberPlayed()});
 music.addEventListener('loadedmetadata',()=>{if(seekPosition>0&&Number.isFinite(music.duration)&&seekPosition<music.duration){try{music.currentTime=seekPosition}catch{}}seekPosition=0;});
 music.addEventListener('ended',()=>shiftTrack(1));
 music.addEventListener('error',()=>{musicError=true;refreshPlaylist()});
 selectTrack(starting.index,{position:starting.position,play:false,force:true,counted:starting.counted});
 for(const a of doc.querySelectorAll('audio,video'))registerVoice(a);
 const panel=doc.createElement('details');panel.className='mmx-audio-settings';panel.innerHTML='<summary id="mmx-audio-state">Som ligado</summary><div class="mmx-audio-options"></div>';const box=panel.querySelector('div');
 for(const [k,label] of Object.entries({music:'Música de fundo',moves:'Sons dos movimentos',rewards:'Sons das premiações',voice:'Vozes e narrações'})){const l=doc.createElement('label'),c=doc.createElement('input');c.type='checkbox';c.checked=allowed(k);c.addEventListener('change',()=>set(k,c.checked));l.append(c,doc.createTextNode(label));box.append(l);controls[k]=c}
 const player=doc.createElement('div');player.className='mmx-playlist';
 const title=doc.createElement('strong');title.textContent='Trilha do reino';
 musicStatus=doc.createElement('p');musicStatus.className='mmx-playlist-status';musicStatus.setAttribute('role','status');
 const row=doc.createElement('div');row.className='mmx-playlist-row';
 const prev=doc.createElement('button');prev.type='button';prev.textContent='◀';prev.setAttribute('aria-label','Música anterior');prev.title='Música anterior';prev.addEventListener('click',()=>shiftTrack(-1));
 musicSelect=doc.createElement('select');musicSelect.setAttribute('aria-label','Escolher música');
 playlist.forEach((track,i)=>{const o=doc.createElement('option');o.value=String(i);o.textContent=(i+1)+'. '+track.title;musicSelect.append(o)});
 musicSelect.addEventListener('change',()=>selectTrack(Number(musicSelect.value)));
 const next=doc.createElement('button');next.type='button';next.textContent='▶';next.setAttribute('aria-label','Próxima música');next.title='Próxima música';next.addEventListener('click',()=>shiftTrack(1));
 prev.disabled=next.disabled=playlist.length<2;row.append(prev,musicSelect,next);player.append(title,musicStatus,row);panel.append(player);refreshPlaylist();
 const mount=doc.getElementById('mmx-audio-mount');if(mount)mount.replaceChildren(panel);else {const nav=doc.querySelector('body > nav, body > header');if(nav)nav.after(panel);else doc.body.prepend(panel)}
 refresh();tryMusic();
}
doc.addEventListener('play',e=>{const a=e.target;if(a?.tagName==='AUDIO'||a?.tagName==='VIDEO'){if(a.id==='audio-tema'){if(!allowed('music')||busy())a.pause()}else registerVoice(a)}},true);
for(const event of ['click','keydown','pointerup'])doc.addEventListener(event,e=>{if(!e.isTrusted)return; if(!unlocked)unlock();else tryMusic()},true);
doc.addEventListener('click',e=>{if(e.target.closest?.('.bd button,.board button,.robot-grid button,.tiles button,.choices button,.opt,#qo button,.robot-arrows button,.mmx-square,#escola-exemplo,#escola-repetir,#challenge-options button'))cue('tap')});
doc.addEventListener('visibilitychange',()=>{if(doc.hidden){hiddenAt=Date.now();writeSession();music?.pause();}else{if(hiddenAt&&Date.now()-hiddenAt>=sessionTimeout){hiddenAt=0;selectTrack(resolveSession(null,readNext()).index,{force:true});}else{hiddenAt=0;writeSession();tryMusic();}}});
root.addEventListener('pagehide',()=>{writeSession()});
root.addEventListener('storage',e=>{if(e.key===key){try{const next=normalize(JSON.parse(e.newValue||'{}'));for(const k of Object.keys(next))if(prefs[k]!==next[k])set(k,next[k])}catch{}}});
root.MMXAudio={allowed,set,cue,registerVoice,unlock,isUnlocked:()=>unlocked,playlist:()=>playlist.map(t=>({...t})),selectMusic:i=>selectTrack(i),nextMusic:()=>shiftTrack(1),previousMusic:()=>shiftTrack(-1),currentMusic:()=>session?.index??0};
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof globalThis!=='undefined'?globalThis:this);

