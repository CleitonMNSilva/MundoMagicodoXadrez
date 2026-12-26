const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const handlers={},offline=new Map(),added=[];
const cache={add:async request=>{added.push(request.url)},match:async key=>{const hit=offline.get(typeof key==='string'?key:key.url);return hit?.clone?hit.clone():hit},put:async()=>{}};
const caches={open:async()=>cache,keys:async()=>[],delete:async()=>true,match:async(r)=>offline.get(typeof r==='string'?r:r.url)};
const base='https://example.com/MundoMagicodoXadrez/';
const self={location:new URL(base),addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
const sw=fs.readFileSync('sw.js','utf8');
vm.runInNewContext(sw,{self,caches,URL,Request:class{constructor(url){this.url=url}},Response,fetch:async()=>{throw Error('offline')}});
async function get(url,mode='cors',range=null){
 let delivered;
 handlers.fetch({request:{url:base+url,method:'GET',mode,headers:{get:k=>k==='range'?range:null}},respondWith:p=>delivered=p});
 return delivered;
}
(async()=>{
 let installed;handlers.install({waitUntil:p=>installed=p});await installed;
 const pages=['index.html','arena-magica-3d.html','escolinha-guiada.html','jornada-magica.html','passaporte.html','central-gestao.html'];
 for(const page of pages){
  assert(added.includes('./'+page),page);
  const html=fs.readFileSync(page,'utf8');
  for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
   if(!ref||/^(#|https?:|data:|mailto:)/.test(ref))continue;
   const path=ref.split('#')[0];
   if(!path||path==='trailer-mundo-magico-v103.mp4')continue; // explicit streaming-only asset, not offline
   assert(added.includes('./'+path),page+' → '+path);
  }
 }
 for(const p of ['arena-magica-3d.js?v=96','motor82.js?v=82','audio91.js?v=100','pwa.js?v=101','scene-royal.webp','personagem-peao.webp','personagem-bispo.webp','personagem-cavalo.webp','personagem-rei.webp'])assert(added.includes('./'+p),p);
 for(const color of ['branca','preta'])for(const name of ['peao','rei','rainha','bispo','cavalo','torre'])assert(added.includes('./peca-'+color+'-'+name+'.svg'));
 for(const p of pages.filter(p=>p!=='index.html')){const response={ok:true,page:p};offline.set(base+p,response);assert.equal(await get(p,'navigate'),response,p);}
 // Browser requests ranges for media; prove a cached voice clip works offline and invalid ranges return 416.
 const bytes=new Uint8Array([0,1,2,3,4,5]);offline.set(base+'o-despertar-do-peao.mp4',new Response(bytes));
 const partial=await get('o-despertar-do-peao.mp4','cors','bytes=2-4');
 assert.equal(partial.status,206);assert.equal(partial.headers.get('Content-Range'),'bytes 2-4/6');assert.deepEqual([...new Uint8Array(await partial.arrayBuffer())],[2,3,4]);
 assert.equal((await get('o-despertar-do-peao.mp4','cors','bytes=8-9')).status,416);
 // Trailer intentionally not cached; do not intercept a streaming range.
 assert.equal(await get('trailer-mundo-magico-v103.mp4','cors','bytes=0-9'),undefined);
 const html=fs.readFileSync('index.html','utf8'),version=html.match(/name="mmx-version" content="(\d+)"/)[1];
 assert(sw.includes('mundo-magico-xadrez-v'+version),'cache e versão do HTML devem coincidir');
 assert.match(html,/href="arena-magica-3d.html"/);
 console.log('Cache: '+pages.length+' páginas, referências exatas, 12 peças, navegação offline e ranges de mídia aprovados.');
})().catch(e=>{console.error(e);process.exitCode=1})
