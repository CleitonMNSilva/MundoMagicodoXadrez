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

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
        .then(registration => registration.update()).catch((error) => console.warn('Não foi possível ativar o modo offline:', error));
    });
  }
})();

// Check only our own public page. No profile, questions or progress are sent.
(()=>{
 const version=Number(document.querySelector('meta[name="mmx-version"]')?.content);
 if(!version||location.protocol!=='https:')return;
 let busy=false,asked=0,lastCheck=0;
 async function readRelease(){
  const abort=new AbortController();
  const timer=setTimeout(()=>abort.abort(),7000);
  try{
   const u=new URL('./index.html',location.href);
   u.searchParams.set('_mmx_check',String(Date.now()));
   const response=await fetch(u.href,{cache:'no-store',credentials:'omit',headers:{'X-MMX-Version':'check'},signal:abort.signal});
   if(!response.ok)return 0;
   const html=await response.text();
   return Number(html.match(/<meta name="mmx-version" content="(\d+)">/)?.[1])||0;
  }finally{clearTimeout(timer);}
 }
 async function check(){
  if(document.hidden||busy||!navigator.onLine||Date.now()-lastCheck<30000)return;
  busy=true;lastCheck=Date.now();
  try{
   const latest=await readRelease();
   if(!(latest>version&&latest>asked)||document.hidden)return;
   const modal=document.createElement('dialog');modal.id='mmx-version';
   const title=document.createElement('strong'),detail=document.createElement('p');
   title.textContent='Versão '+latest+' disponível';
   detail.textContent='Seu progresso salvo continua aqui. Se estiver numa partida, termine antes de atualizar.';
   const now=document.createElement('button'),later=document.createElement('button');
   now.className=later.className='btn';now.textContent='Atualizar agora';later.textContent='Depois';
   now.onclick=async()=>{
    now.disabled=true;
    detail.setAttribute('role','status');detail.textContent='Conferindo a versão nova…';
    try{
     const ready=await readRelease();
     if(!modal.open)return;
     if(ready<latest)throw Error('Release ainda indisponível');
     const u=new URL(location.href);
     u.searchParams.set('v',String(ready));
     u.searchParams.set('_mmx_reload',String(Date.now()));
     detail.textContent='Abrindo a versão '+ready+'…';
     location.replace(u.href);
    }catch{
     if(!modal.open)return;
     detail.textContent='Não foi possível carregar a versão nova. Confira a conexão e tente de novo. Seu progresso não foi apagado.';
     now.disabled=false;
    }
   };
   later.onclick=()=>modal.close();
   modal.onclose=()=>modal.remove();
   modal.append(title,detail,now,later);document.body.append(modal);
   modal.showModal();asked=latest;
  }catch{}finally{busy=false}
 }
 window.addEventListener('pageshow',check);
 window.addEventListener('online',check);
 document.addEventListener('visibilitychange',check);
 setInterval(check,300000);
})();
