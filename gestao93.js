(() => {
'use strict';
const cfg=window.MMXGestaoConfig||{}, enabled=cfg.analyticsEnabled===true;
const ready=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url||'')&&typeof cfg.publishableKey==='string'&&cfg.publishableKey.length>20&&!cfg.publishableKey.startsWith('sb_secret_');
const labels={inicio:'Início',jogar:'Jogo tradicional',arena:'Arena 3D',escola:'Escolinha',jornada:'Jornada Mágica',quiz:'Quiz',aventura:'Aventura',matrizes:'Matrizes',logica:'Lógica e Python',financas:'Vila Financeira',historias:'Historinhas',adultos:'Pais e professores',passaporte:'Passaporte',outros:'Outras áreas'};
const permissions='mmx-metrics-permission-v1',tokenKey='mmx-metrics-tab-v1';
function get(){try{return localStorage.getItem(permissions)==='allow'}catch{return false}}
function set(on){try{localStorage.setItem(permissions,on?'allow':'deny');return true}catch{return false}}
function session(){try{let s=JSON.parse(sessionStorage.getItem(tokenKey)||'null');if(!s||Date.now()-s.at>30*60000||!s.id){s={id:crypto.randomUUID(),at:Date.now()}}s.at=Date.now();sessionStorage.setItem(tokenKey,JSON.stringify(s));return s.id}catch{return null}}
function section(){const page=location.pathname.split('/').pop();if(page==='arena-magica-3d.html')return'arena';if(page==='jornada-magica.html')return'jornada';if(page==='escolinha-guiada.html')return'escola';if(page==='passaporte.html')return'passaporte';const h=location.hash.slice(1)||'inicio';if(h==='matrix-lab')return'matrizes';return Object.hasOwn(labels,h)?h:'outros'}
async function call(event,scope=section(),rating=0,topic='nenhum',force=false){
 if(!ready||!enabled||(!force&&!get()))return false;
 const id=session();if(!id)return false;
 try{const res=await fetch(cfg.url+'/rest/v1/rpc/mmx_metric_event',{method:'POST',headers:{apikey:cfg.publishableKey,'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({p_token:id,p_event:event,p_section:scope,p_rating:rating,p_topic:topic}),keepalive:true});return res.ok&&(await res.json())===true}catch{return false}
}
let lastScope='',timer=0;
function observe(){if(!get()||!enabled||!ready||document.hidden)return;const s=section();if(s!==lastScope){lastScope=s;void call('view',s)}else void call('heartbeat',s)}
function reset(){clearInterval(timer);lastScope='';if(get()&&enabled&&ready){observe();timer=setInterval(observe,60000)}}
addEventListener('hashchange',observe);
document.addEventListener('visibilitychange',observe);
addEventListener('storage',e=>{if(e.key===permissions){reset();refresh()}});
addEventListener('appinstalled',()=>{if(get())void call('install')});
const host=document.getElementById('gestao-opinioes');
function refresh(){
 if(!host)return;
 const status=host.querySelector('#gestao-status'),toggle=host.querySelector('#gestao-toggle'),survey=host.querySelector('#gestao-survey');
 status.textContent=!ready||!enabled?'Estatísticas online ainda não ativadas. Use o resumo de teste abaixo para compartilhar sua opinião manualmente.':get()?'Contribuição estatística ativada neste aparelho.':'Contribuição estatística desativada.';
 toggle.disabled=!ready||!enabled;toggle.textContent=get()?'Desativar participação':'Ativar participação';
 survey.hidden=!ready||!enabled||!get();
}
if(host){
 host.innerHTML='<h3>Ajude a melhorar nosso jogo</h3><p>Para adultos e responsáveis: participar é opcional. O jogo continua gratuito sem enviar estatísticas. Se ativar, enviaremos apenas acessos por área, sessão temporária, instalações detectadas e escolhas de avaliação. Não enviamos nome, idade, perguntas, avatar ou partidas. O provedor pode processar dados técnicos de conexão.</p><p id="gestao-status" role="status"></p><label><input id="gestao-confirm" type="checkbox"> Sou adulto ou responsável e desejo contribuir com as estatísticas.</label><div class="gestao-row"><button type="button" class="btn" id="gestao-toggle">Ativar participação</button><a class="btn s" href="central-gestao.html">Central de gestão (proprietário)</a></div><div id="gestao-survey" hidden><h4>Como você avalia o jogo?</h4><label>Área <select id="gestao-section"></select></label><label>Nota <select id="gestao-rating"><option value="5">5 · Amei 😍</option><option value="4">4 · Gostei 😊</option><option value="3">3 · Regular 😐</option><option value="2">2 · Difícil 🙁</option><option value="1">1 · Precisa melhorar 😢</option></select></label><label>O que podemos melhorar? <select id="gestao-topic"><option value="nenhum">Nada por enquanto</option><option value="design">Visual</option><option value="som">Som e voz</option><option value="didatica">Explicações</option><option value="navegacao">Navegação</option><option value="desempenho">Travamentos e velocidade</option><option value="dificuldade">Dificuldade</option></select></label><button type="button" id="gestao-send" class="btn">Enviar opinião</button></div><p id="gestao-feedback" role="status"></p>';
 const select=host.querySelector('#gestao-section');for(const [id,label] of Object.entries(labels)){const option=document.createElement('option');option.value=id;option.textContent=label;select.append(option)}
 const message=host.querySelector('#gestao-feedback');
 host.querySelector('#gestao-toggle').onclick=()=>{
  if(get()){void call('stop','outros',0,'nenhum',true);set(false);try{sessionStorage.removeItem(tokenKey)}catch{};message.textContent='Participação desativada. Resumos já agregados não identificam este aparelho.'}
  else if(!host.querySelector('#gestao-confirm').checked){message.textContent='Confirme primeiro que você é adulto ou responsável.';return}
  else if(!set(true)){message.textContent='Não foi possível guardar sua preferência.';return}
  else message.textContent='Obrigado por ajudar! Você pode desativar quando quiser.';
  refresh();reset();
 };
 host.querySelector('#gestao-send').onclick=async e=>{
  if(!get())return;
  const b=e.currentTarget;b.disabled=true;message.textContent='Enviando…';
  const ok=await call('feedback',select.value,Number(host.querySelector('#gestao-rating').value),host.querySelector('#gestao-topic').value);
  message.textContent=ok?'Obrigado! Sua opinião foi recebida.':'Não foi possível registrar agora. Só é aceita uma avaliação por sessão. Tente novamente mais tarde.';b.disabled=false;
 };
 refresh();
}
reset();
})();
