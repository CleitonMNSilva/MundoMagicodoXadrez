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
