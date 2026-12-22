/* Audio local, padrao ligado; preferencia independente por aparelho. Sem cobranca ou rede de voz. */
(function(root){
'use strict';
const defaults={music:true,moves:true,rewards:true,voice:true},key='mmx-audio-v91';
function normalize(raw){const out={...defaults};for(const k of Object.keys(out))if(typeof raw?.[k]==='boolean')out[k]=raw[k];return out}
function category(kind){return ['correct','mate','promotion','victory','reward','draw'].includes(kind)?'rewards':'moves'}
if(typeof module==='object'){module.exports={defaults,normalize,category};return}
const doc=root.document;let prefs;
try{prefs=normalize(JSON.parse(localStorage.getItem(key)||'{}'))}catch{prefs=normalize({})}
let music=null,context=null,unlocked=false,pending=false,controls={},lastCue=0;const voices=new Set(),mutedVideos=new WeakSet();
const allowed=k=>prefs[k]!==false;
function save(){try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}}
function busy(){return [...voices].some(a=>!a.paused&&!a.ended&&!a.muted)}
function refresh(){for(const [k,c] of Object.entries(controls))c.checked=allowed(k);const s=doc.getElementById('mmx-audio-state');if(s)s.textContent=Object.values(prefs).every(Boolean)?'Som ligado':Object.values(prefs).some(Boolean)?'Som personalizado':'Som desligado';const old=doc.getElementById('musica-hero');if(old){old.textContent=allowed('music')?'🎵 Música ligada':'🎵 Música desligada';old.setAttribute('aria-pressed',String(allowed('music')))}}
function tryMusic(){if(!music||!allowed('music')||busy()||doc.hidden||!music.paused||pending)return;pending=true;try{Promise.resolve(music.play()).catch(()=>{}).finally(()=>{pending=false;if(!allowed('music')||busy()||doc.hidden)music.pause()})}catch{pending=false}}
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
function init(){music=doc.getElementById('audio-tema');if(!music){music=doc.createElement('audio');music.id='audio-tema';music.src='New%20music%20node.mp3';music.loop=true;music.preload='metadata';doc.body.append(music)}music.volume=.14;music.addEventListener('play',()=>{if(!allowed('music')||busy()||doc.hidden)music.pause()});
 for(const a of doc.querySelectorAll('audio,video'))registerVoice(a);
 const panel=doc.createElement('details');panel.className='mmx-audio-settings';panel.innerHTML='<summary id="mmx-audio-state">Som ligado</summary><div class="mmx-audio-options"></div>';const box=panel.querySelector('div');
 for(const [k,label] of Object.entries({music:'Música de fundo',moves:'Sons dos movimentos',rewards:'Sons das premiações',voice:'Vozes e narrações'})){const l=doc.createElement('label'),c=doc.createElement('input');c.type='checkbox';c.checked=allowed(k);c.addEventListener('change',()=>set(k,c.checked));l.append(c,doc.createTextNode(label));box.append(l);controls[k]=c}
 const mount=doc.getElementById('mmx-audio-mount');if(mount)mount.replaceChildren(panel);else {const nav=doc.querySelector('body > nav, body > header');if(nav)nav.after(panel);else doc.body.prepend(panel)}
 refresh();tryMusic();
}
doc.addEventListener('play',e=>{const a=e.target;if(a?.tagName==='AUDIO'||a?.tagName==='VIDEO'){if(a.id==='audio-tema'){if(!allowed('music')||busy())a.pause()}else registerVoice(a)}},true);
for(const event of ['click','keydown','pointerup'])doc.addEventListener(event,e=>{if(!e.isTrusted)return; if(!unlocked)unlock();else tryMusic()},true);
doc.addEventListener('click',e=>{if(e.target.closest?.('.bd button,.board button,.robot-grid button,.tiles button,.choices button,.opt,#qo button,.robot-arrows button,.mmx-square,#escola-exemplo,#escola-repetir,#challenge-options button'))cue('tap')});
doc.addEventListener('visibilitychange',()=>{if(doc.hidden)music?.pause();else if(unlocked)tryMusic()});
root.addEventListener('storage',e=>{if(e.key===key){try{const next=normalize(JSON.parse(e.newValue||'{}'));for(const k of Object.keys(next))if(prefs[k]!==next[k])set(k,next[k])}catch{}}});
root.MMXAudio={allowed,set,cue,registerVoice,unlock,isUnlocked:()=>unlocked};
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof globalThis!=='undefined'?globalThis:this);
