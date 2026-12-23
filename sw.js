const CACHE_NAME = 'mundo-magico-xadrez-v101';
const APP_FILES = [
  "./mundos93.css?v=93","./gestao93.css?v=93","./gestao-config.js?v=93","./gestao-config.js?v=95","./gestao93.js?v=93",
  "./central-gestao.html","./central-gestao.css?v=94","./central-gestao.js?v=94",
  "./audio91.js?v=100","./audio91.css?v=97",
  "./arena-magica-3d.html","./arena-magica-3d.css?v=90","./arena-magica-3d.js?v=96","./cinema-arena96.js?v=96","./cinema-arena96.css?v=96","./o-despertar-do-peao.mp4","./o-despertar-do-peao.webm",
  ...["branca","preta"].flatMap(c=>["rei","rainha","torre","bispo","cavalo","peao"].map(p=>"./peca-"+c+"-"+p+".svg")),
  "./reino-voz88.js?v=91","./reino-rei.mp3?v=88","./reino-rainha.mp3?v=88","./reino-peao.mp3?v=88",
  "./reino-entrada98.css?v=98","./reino-entrada98.webp","./reino-entrada100.webp","./reino-entrada101.webp","./despertar-peao-poster101.jpg","./reino-entrada100.css?v=101","./mmx86.css?v=92","./mmx86.js?v=101","./personalization86.js?v=87","./lessons86.js?v=87",
  "./scene-magic.webp","./scene-forest.webp","./scene-ocean.webp","./scene-royal.webp","./scene-space.webp","./scene-sun.webp","./personagem-torre.webp?v=86",
  "./peao-valente-192.png",
  "./peao-valente-512.png",
  "./peao-valente-maskable.png",
  "./voz-rei.mp3.mp3",
  "./voz-rainha.mp3.mp3",
  "./voz-bispo.mp3.mp3",
  "./voz-cavalo.mp3.mp3",
  "./voz-torre.mp3.mp3",
  "./jornada-magica.html","./jornada-magica.css?v=83","./jornada-magica.js?v=91","./jornada-fases.js?v=70",
  "./escolinha-guiada.html","./escolinha-guiada.css?v=81","./escolinha-guiada.js?v=91","./escolinha-aulas.js?v=3",
  "./",
  "./index.html",
  "./experiencia81.js?v=91","./voz-peao84.js?v=84",
  "./passaporte.html","./passaporte82-core.js?v=82","./passaporte82.css?v=83","./passaporte82.js?v=91","./experiencia82.css?v=82","./motor82.js?v=82","./desafios82.js?v=82",
  ...Array.from({length:15},(_,i)=>"./narracao-aula-"+(i+1)+".mp3?v=81"),
  ...Array.from({length:15},(_,i)=>"./aula-"+(i+1)+".mp4?v=81"),
  "./viagem-xadrez.mp4?v=81",
  "./numeros.js?v=37",
  
  "./aventuras40.js?v=93",
  "./reino-logica.css?v=1",
  "./reino-logica.js?v=82",
  
  "./style.css?v=85",
  "./biblioteca.js?v=72",
  "./script.js?v=98","./voz-piloto85.js?v=85",
  "./cinema.js?v=81",
  "./pwa.js?v=101",
  "./escolinha60.js?v=91",
  "./piloto65.js?v=65",
  "./New%20music%20node.mp3",
  "./musica-mundo-magico.mp3",
  "./peao-regra-piloto.mp3",
  "./peao61.js?v=81",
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
  if (request.method !== 'GET' || request.headers.get('X-MMX-Version')==='check') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Keep the small prerecorded class clip usable even when audio requests a range offline.

  const range=request.headers.get('range');
  if(range){
    const clip=url;
    const match=/^bytes=(\d+)-(\d*)$/.exec(range);
    if(/\.(mp3|mp4|webm)$/.test(url.pathname)&&match){
      event.respondWith(caches.open(CACHE_NAME).then(c=>c.match(clip.href)).then(async cached=>{
        if(!cached)return fetch(request);
        const buffer=await cached.arrayBuffer(),length=buffer.byteLength;
        const start=Number(match[1]),end=Math.min(length-1,match[2]?Number(match[2]):length-1);
        if(start>=length||end<start)return new Response(null,{status:416,headers:{'Content-Range':`bytes */${length}`}});
        return new Response(buffer.slice(start,end+1),{status:206,headers:{
          'Content-Type':url.pathname.endsWith('.webm')?'video/webm':url.pathname.endsWith('.mp4')?'video/mp4':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${length}`,'Content-Length':String(end-start+1)
        }});
      }));
    }
    return;
  }

  if (request.mode === 'navigate') {
    if(['jornada-magica.html','escolinha-guiada.html','passaporte.html','arena-magica-3d.html','central-gestao.html'].includes(url.pathname.split('/').pop())){
      event.respondWith(fetch(request).catch(()=>caches.match(request,{ignoreSearch:true})));
      return;
    }
    if(!['', 'index.html'].includes(url.pathname.split('/').pop()))return;
    event.respondWith(fetch(request,{cache:url.searchParams.has('mmx_refresh')?'reload':'no-cache'}).then((response) => {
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




