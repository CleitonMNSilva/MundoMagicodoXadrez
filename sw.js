const CACHE_NAME = 'mundo-magico-xadrez-v52';
const APP_FILES = [
  "./peao-valente-192.png",
  "./peao-valente-512.png",
  "./peao-valente-maskable.png",
  "./voz-peao-aberturas.mp3",
  "./voz-rei.mp3.mp3",
  "./voz-rainha.mp3.mp3",
  "./voz-bispo.mp3.mp3",
  "./voz-cavalo.mp3.mp3",
  "./voz-torre.mp3.mp3",
  "./",
  "./index.html",
  "./numeros.js?v=37",
  
  "./aventuras40.js?v=41",
  
  "./style.css?v=40",
  "./script.js?v=52",
  "./pwa.js?v=10",
  "./manifest.webmanifest?v=51",
  "./personagem-peao.webp",
  "./mascote-valente-192.svg",
  "./mascote-valente-512.svg",
  "./mascote-valente-maskable.svg",
  "./personagem-rainha.webp",
  "./personagem-rei.webp",
  "./personagem-bispo.webp",
  "./personagem-cavalo.webp",
  "./personagem-torre.webp",
  "./fundo-xadrez.webp",
  "./musica-mundo-magico.mp3",
  "./ElevenLabs_audio_elevenlabs-v4_Ol%C3%A1%2C%20pequeno%20ca_2026-12-03T05_22_23.mp3",
  "./cenario-castelo-reino.svg",
  "./cenario-floresta-magica.svg",
  "./cenario-salao-trono.svg",
  "./peca-branca-rei.svg?v=10",
  "./peca-branca-rainha.svg?v=10",
  "./peca-branca-torre.svg?v=10",
  "./peca-branca-bispo.svg?v=10",
  "./peca-branca-cavalo.svg?v=10",
  "./peca-branca-peao.svg?v=10",
  "./peca-preta-rei.svg?v=10",
  "./peca-preta-rainha.svg?v=10",
  "./peca-preta-torre.svg?v=10",
  "./peca-preta-bispo.svg?v=10",
  "./peca-preta-cavalo.svg?v=10",
  "./peca-preta-peao.svg?v=10"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => Promise.allSettled(APP_FILES.map(file=>cache.add(new Request(file,{cache:'reload'}))))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('mundo-magico-xadrez-') && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Let the browser handle media byte-range requests normally.
  if (request.headers.has('range')) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request,{cache:'no-cache'}).then((response) => {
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
