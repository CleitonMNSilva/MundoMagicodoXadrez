const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const handlers={};const offline=new Map(),added=[];
const cache={add:async request=>{added.push(request.url)},match:async()=>undefined,put:async()=>{}};
const caches={open:async()=>cache,keys:async()=>[],delete:async()=>true,match:async(r,options)=>offline.get(typeof r==='string'?r:r.url)};
const base='https://example.com/MundoMagicodoXadrez/';
const self={location:new URL(base),addEventListener:(type,fn)=>handlers[type]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}};
vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,URL,Request:class{constructor(url){this.url=url}},fetch:async()=>{throw Error('offline')}});
(async()=>{
let installed;handlers.install({waitUntil:p=>installed=p});await installed;
for(const path of ['arena-magica-3d.html','arena-magica-3d.css?v=90','arena-magica-3d.js?v=91','motor82.js?v=82','pwa.js?v=72','scene-royal.webp','personagem-peao.webp','personagem-bispo.webp','personagem-cavalo.webp','personagem-rei.webp'])assert(added.includes('./'+path),path);
for(const color of ['branca','preta'])for(const name of ['peao','rei','rainha','bispo','cavalo','torre'])assert(added.includes('./peca-'+color+'-'+name+'.svg'));
const path=base+'arena-magica-3d.html',response={ok:true};offline.set(path,response);let delivered;
handlers.fetch({request:{url:path,method:'GET',mode:'navigate',headers:{get:()=>null}},respondWith:p=>delivered=p});assert.equal(await delivered,response);
const html=fs.readFileSync('index.html','utf8');assert(html.includes('name="mmx-version" content="93"'));assert.equal((html.match(/href="arena-magica-3d.html"/g)||[]).length,2);
console.log('Arena: cache v93, 12 peças, navegação offline simulada e 2 atalhos aprovados.');
})().catch(e=>{console.error(e);process.exitCode=1})

