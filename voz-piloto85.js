/* Pilot: Only generated educational replies leave this device, never the child's question.
 * Adult code stays in session memory; ElevenLabs key stays on the server. */
(function(root){
'use strict';
const endpoint='https://mundo-magico-voz-peao-piloto.placidsparrow512.chatgpt.site/api/voz';
let code='',remaining=null;const memo=new Map();
function eligible(value){if(typeof value!=='string')return false;const t=value.replace(/[\u{1F300}-\u{1FAFF}\uFE0F]/gu,' ').replace(/→/g,' para ').replace(/\s+/g,' ').trim();if(!t||[...t].length>450||/[<>@]|https?:|www\.|\b\d{5,}\b|(?:\d[\s().+-]*){7,}/i.test(t))return false;return !/\b(sexo|sexual|pornografia|suicidio|abuso|me matar|me cortar|telefone|cpf|senha|endereco|e-mail|email|dados pessoais|adulto de confianca)\b/.test(t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase());}
function enable(value){value=String(value||'').trim();if(value.length<12||value.length>100||!/^[A-Za-z0-9_-]+$/.test(value))return false;code=value;remaining=null;memo.clear();return true;}
function disable(){code='';remaining=null;memo.clear();}
async function speak(text,signal){
 if(!code||!eligible(text))throw Error('indisponivel');if(memo.has(text))return memo.get(text);
 const r=await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',cache:'no-store',headers:{'Content-Type':'application/json','X-Peao-Code':code},body:JSON.stringify({text}),signal});
 if(!r.ok){let error='provedor';try{error=(await r.json()).error||error}catch{}throw Error(error);}
 if(!r.headers.get('Content-Type')?.startsWith('audio/'))throw Error('audio');
 const file=await r.blob();if(!file.size||file.size>1500000)throw Error('audio');
 const left=r.headers.get('X-Peao-Remaining');if(left!==null&&/^\d+$/.test(left))remaining=Number(left);
 if(memo.size>=10)memo.delete(memo.keys().next().value);memo.set(text,file);return file;
}
root.mmxVoicePilot=Object.freeze({enable,disable,speak,eligible,enabled:()=>!!code,remaining:()=>remaining});
})(typeof window!=='undefined'?window:globalThis);
