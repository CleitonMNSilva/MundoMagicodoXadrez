const ORIGIN='https://cleitonmnsilva.github.io';
const VOICE='2SkYIfyzuRTrp5E5AUcL', MODEL='eleven_v4', LIMIT=1000, MAX_TEXT=450;
const enc=new TextEncoder(), dec=new TextDecoder();
const b64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
const un64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
const common={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Permissions-Policy':'camera=(), microphone=(), geolocation=()'};
const cors={'Access-Control-Allow-Origin':ORIGIN,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-Peao-Code','Vary':'Origin'};
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{...common,...cors,'Content-Type':'application/json; charset=utf-8'}});
function page(message,form=false,status=200){return new Response(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Peão Valente · Piloto de voz</title><style>body{font:1rem/1.5 system-ui;background:#eaf1e7;color:#173c35;margin:0;padding:24px}main{max-width:520px;margin:30px auto;padding:24px;background:white;border-radius:18px}label,input,button{display:block;width:100%;box-sizing:border-box;font:inherit;margin:8px 0}input,button{padding:12px;border:1px solid #587b66;border-radius:10px}button{background:#235f3d;color:white;font-weight:bold}small{display:block}a{color:#235f3d}</style><main><h1>Peão Valente · Voz original</h1><p>${message}</p>${form?`<p>Somente o responsável pelo projeto deve configurar a chave. Crie uma chave própria no ElevenLabs limitada a Text to Speech, com quota de 1.000 créditos e validade de 24 horas. Não cole a chave em uma conversa ou no GitHub.</p><form method="post" action="/configurar" autocomplete="off"><label>Código de configuração<input type="password" name="setup" required maxlength="150" autocomplete="off"></label><label>Chave restrita do ElevenLabs<input type="password" name="api" required maxlength="250" autocomplete="off"></label><button type="submit">Ativar piloto protegido</button></form><small>A chave é criptografada no servidor e nunca retornada ao jogo. Nenhum áudio é gerado ao configurar.</small>`:''}<p><a href="https://cleitonmnsilva.github.io/MundoMagicodoXadrez/">Voltar ao jogo</a></p></main></html>`,{status,headers:{...common,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'"}})}
async function equal(a,b){if(typeof a!=='string'||typeof b!=='string'||!a||!b)return false;const x=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(a))),y=new Uint8Array(await crypto.subtle.digest('SHA-256',enc.encode(b)));let v=0;for(let i=0;i<x.length;i++)v|=x[i]^y[i];return v===0;}
async function key(env){return crypto.subtle.importKey('raw',un64(env.PEAO_WRAP_KEY),{name:'AES-GCM'},false,['encrypt','decrypt']);}
async function saveKey(env,api){const iv=crypto.getRandomValues(new Uint8Array(12)),encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(env),enc.encode(api));return env.DB.prepare('INSERT OR IGNORE INTO pilot_credentials (id,iv,ciphertext) VALUES (1,?,?)').bind(b64(iv),b64(encrypted)).run();}
async function getKey(env){if(env.ELEVENLABS_API_KEY)return env.ELEVENLABS_API_KEY;const row=await env.DB.prepare('SELECT iv,ciphertext FROM pilot_credentials WHERE id=1').first();return row?dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(row.iv)},await key(env),un64(row.ciphertext))):null;}
async function bounded(req,max=3000){const r=req.body?.getReader();if(!r)throw Error('body');const parts=[];let n=0;while(true){const {value,done}=await r.read();if(done)break;n+=value.byteLength;if(n>max){await r.cancel();throw Error('large');}parts.push(value);}const out=new Uint8Array(n);let off=0;for(const p of parts){out.set(p,off);off+=p.length;}return dec.decode(out);}
function safeText(value){if(typeof value!=='string')return null;const t=value.replace(/[\u{1F300}-\u{1FAFF}\uFE0F]/gu,' ').replace(/→/g,' para ').replace(/\s+/g,' ').trim();if(!t||[...t].length>MAX_TEXT||/[<>@]|https?:|www\.|\b\d{5,}\b|(?:\d[\s().+-]*){7,}/i.test(t))return null;const normal=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();if(/\b(sexo|sexual|pornografia|suicidio|abuso|me matar|me cortar|telefone|cpf|senha|endereco|e-mail|email|dados pessoais|adulto de confianca)\b/.test(normal))return null;return t;}
export default {async fetch(req,env){
 const u=new URL(req.url),path=u.pathname;
 if(path==='/api/voz'&&req.method==='OPTIONS'){return req.headers.get('Origin')===ORIGIN?new Response(null,{status:204,headers:{...common,...cors}}):new Response(null,{status:403,headers:common});}
 if(path==='/api/voz'){
  if(req.method!=='POST'||req.headers.get('Origin')!==ORIGIN)return json({error:'acesso'},403);
  if(!env.PEAO_PILOT_CODE||!env.DB||!env.PEAO_WRAP_KEY)return json({error:'inativo'},503);
  if(!await equal(req.headers.get('X-Peao-Code'),env.PEAO_PILOT_CODE))return json({error:'codigo'},403);
  let body;try{body=JSON.parse(await bounded(req));}catch{return json({error:'requisicao'},400);}
  const text=safeText(body?.text);if(!text)return json({error:'texto'},400);
  let api;try{api=await getKey(env);}catch{return json({error:'inativo'},503);}if(!api)return json({error:'configuracao'},503);
  const count=[...text].length;let quota;
  try{quota=await env.DB.prepare('INSERT INTO pilot_quota (id,chars) VALUES (1,?) ON CONFLICT(id) DO UPDATE SET chars=chars+excluded.chars WHERE chars+excluded.chars<=? RETURNING chars').bind(count,LIMIT).first();}catch{return json({error:'inativo'},503);}
  if(!quota)return json({error:'limite'},429);
  // A reserva é definitiva mesmo quando o provedor falha; não repetir uma cobrança incerta.
  try{const result=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`,{method:'POST',headers:{'xi-api-key':api,'Content-Type':'application/json'},body:JSON.stringify({text,model_id:MODEL}),signal:AbortSignal.timeout(20000)});
   if(!result.ok||!result.headers.get('content-type')?.startsWith('audio/'))return json({error:result.status===401?'chave':result.status===429?'limite':'provedor'},502);
   return new Response(result.body,{headers:{...common,...cors,'Content-Type':'audio/mpeg','X-Peao-Remaining':String(LIMIT-quota.chars),'Access-Control-Expose-Headers':'X-Peao-Remaining'}});
  }catch{return json({error:'provedor'},502);}
 }
 if(path==='/configurar'&&req.method==='POST'){
  if(req.headers.get('Origin')!==u.origin||!env.PEAO_SETUP_CODE||!env.PEAO_WRAP_KEY||!env.DB)return page('Configuração indisponível.',false,403);
  let form;try{form=new URLSearchParams(await bounded(req));}catch{return page('Solicitação inválida.',false,400);}
  if(!await equal(form.get('setup'),env.PEAO_SETUP_CODE))return page('Código de configuração incorreto.',true,403);
  const api=form.get('api')?.trim();if(!api||api.length<20||api.length>250||!/^[A-Za-z0-9_-]+$/.test(api))return page('Confira a chave fornecida pelo ElevenLabs.',true,400);
  try{const r=await saveKey(env,api);return page(r.meta?.changes===1?'Chave configurada com segurança. Volte ao jogo e use seu código de responsável. O primeiro áudio será o teste da integração.':'O piloto já foi configurado. A chave não foi alterada.',false,r.meta?.changes===1?200:409);}catch{return page('Não foi possível salvar a chave. Nenhum crédito foi usado.',false,503);}
 }
 if((path==='/'||path==='/configurar')&&req.method==='GET'){
  if(!env.DB||!env.PEAO_SETUP_CODE||!env.PEAO_WRAP_KEY)return page('O serviço está sendo preparado.');
  try{if(env.ELEVENLABS_API_KEY||await env.DB.prepare('SELECT id FROM pilot_credentials WHERE id=1').first())return page('Piloto configurado. Somente quem tem o código de responsável pode gerar voz no jogo.');}catch{return page('Serviço temporariamente indisponível.',false,503);}
  return page('Ativação única pelo responsável do projeto.',true);
 }
 return new Response('Não encontrado',{status:404,headers:common});
}};
