const CACHE_NAME = 'mundo-magico-xadrez-v6';
const APP_FILES = [
  "./",
  "./index.html",
  "./style.css?v=6",
  "./script.js?v=6",
  "./pwa.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./personagem-peao.webp",
  "./personagem-rainha.webp",
  "./personagem-rei.webp",
  "./personagem-bispo.webp",
  "./personagem-cavalo.webp",
  "./personagem-torre.webp",
  "./fundo-xadrez.webp",
  "./musica-mundo-magico.mp3",
  "./cenario-castelo-reino.svg",
  "./cenario-floresta-magica.svg",
  "./cenario-salao-trono.svg",
  "./peca-branca-rei.svg",
  "./peca-branca-rainha.svg",
  "./peca-branca-torre.svg",
  "./peca-branca-bispo.svg",
  "./peca-branca-cavalo.svg",
  "./peca-branca-peao.svg",
  "./peca-preta-rei.svg",
  "./peca-preta-rainha.svg",
  "./peca-preta-torre.svg",
  "./peca-preta-bispo.svg",
  "./peca-preta-cavalo.svg",
  "./peca-preta-peao.svg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then((response) => {
      if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)); }
      return response;
    }).catch(() => caches.match('./index.html')));
    return;
  }

  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)); }
    return response;
  })));
});
