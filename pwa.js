(() => {
  const installButton = document.getElementById('installApp');
  let pendingInstall = null;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    pendingInstall = event;
    if (installButton) installButton.hidden = false;
  });

  if (installButton) {
    installButton.addEventListener('click', async () => {
      if (!pendingInstall) return;
      pendingInstall.prompt();
      try { await pendingInstall.userChoice; } catch (_) { /* escolha cancelada pelo usuário */ }
      pendingInstall = null;
      installButton.hidden = true;
    });
  }

  window.addEventListener('appinstalled', () => {
    pendingInstall = null;
    if (installButton) installButton.hidden = true;
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
        .then(registration => registration.update()).catch((error) => console.warn('Não foi possível ativar o modo offline:', error));
    });
  }
})();

// Verifica somente o índice público; preserva dados e progresso local.
(()=>{
 const version=Number(document.querySelector('meta[name="mmx-version"]')?.content);
 if(!version||!window.isSecureContext)return;
 let busy=false,asked=0,lastCheck=0;
 const note=msg=>{const n=document.getElementById('mmx-update-note');if(n)n.textContent=msg;};
 const timeout=(p,ms)=>Promise.race([p,new Promise(resolve=>setTimeout(resolve,ms))]);
 async function check(manual=false){
  if(busy||document.hidden)return;
  if(!navigator.onLine){if(manual)note('Sem internet. Seu progresso está salvo; tente quando estiver conectado.');return;}
  if(!manual&&Date.now()-lastCheck<30000)return;
  busy=true;lastCheck=Date.now();if(manual)note('Verificando a versão…');
  try{
   const response=await fetch('./index.html?mmx_check='+Date.now(),{cache:'no-store',credentials:'omit',headers:{'X-MMX-Version':'check'}});
   if(!response.ok)throw Error('Versão não disponível');
   const found=(await response.text()).match(/<meta name="mmx-version" content="(\d+)">/);
   const latest=Number(found?.[1]);if(!latest)throw Error('Versão inválida');
   if(latest<=version){if(manual)note('Você já está na versão '+version+'.');return;}
   if((!manual&&latest<=asked)||document.hidden)return;
   if(document.getElementById('mmx-version'))return;
   if(manual)note('Versão '+latest+' encontrada.');
   const modal=document.createElement('dialog');modal.id='mmx-version';
   const title=document.createElement('strong'),detail=document.createElement('p'),status=document.createElement('p');status.setAttribute('role','status');
   title.textContent='Versão '+latest+' disponível';
   detail.textContent='Seu progresso salvo continua aqui. Termine a partida antes de atualizar.';
   const now=document.createElement('button'),later=document.createElement('button');now.className=later.className='btn';now.textContent='Atualizar agora';later.textContent='Depois';
   now.onclick=async()=>{now.disabled=true;later.disabled=true;status.textContent='Preparando a nova versão…';try{const reg=await navigator.serviceWorker?.getRegistration();if(reg)await timeout(reg.update().catch(()=>{}),4500);}catch{} const u=new URL(location.href);u.searchParams.set('v',latest);u.searchParams.set('mmx_refresh',Date.now());status.textContent='Abrindo versão '+latest+'…';location.replace(u.href);};
   later.onclick=()=>modal.close();modal.onclose=()=>modal.remove();modal.append(title,detail,status,now,later);document.body.append(modal);modal.showModal();asked=latest;
  }catch{if(manual)note('Não consegui consultar a versão. Verifique sua internet e tente novamente.');}finally{busy=false}
 }
 window.addEventListener('pageshow',()=>check());window.addEventListener('online',()=>check());document.addEventListener('visibilitychange',()=>check());
 document.addEventListener('click',e=>{if(e.target.closest?.('[data-mmx-update]'))check(true)});
 setInterval(()=>check(),300000);
})();
