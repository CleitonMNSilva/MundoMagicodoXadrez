const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const code=fs.readFileSync('pwa.js','utf8');
const read=(path)=>fs.readFileSync(path,'utf8');
const homepage=read('index.html');
assert.doesNotMatch(homepage,/<video[^>]+src="o-despertar-do-peao\.mp4"/);
assert.match(read("arena-magica-3d.html"),/<video[^>]+controls[^>]+playsinline[^>]+src="o-despertar-do-peao\.mp4"/);
assert.ok(fs.statSync('o-despertar-do-peao.mp4').size>1000);
assert.ok(read('sw.js').includes('./o-despertar-do-peao.mp4'));
async function scenario(versions){
 const listeners={},roots=[],replacements=[],fetches=[];
 const element=()=>({open:false,disabled:false,children:[],setAttribute(){},addEventListener(){},append(...x){this.children.push(...x)},showModal(){this.open=true},close(){this.open=false;this.onclose?.()},remove(){}});
 const doc={hidden:false,querySelector:()=>({content:'100'}),getElementById:()=>null,addEventListener:(name,fn)=>{listeners[name]=fn},createElement:element,body:{append:x=>roots.push(x)}};
 const ctx={document:doc,window:{addEventListener:(name,fn)=>{listeners[name]=fn}},navigator:{onLine:true},location:{protocol:'https:',href:'https://test.example/chess/?s=mine#escola',replace:x=>replacements.push(new URL(x))},URL,AbortController,setTimeout,clearTimeout,setInterval(){},fetch:async(url,options)=>{fetches.push([new URL(url),options]);const version=versions.shift();if(version==='offline')throw Error('offline');return{ok:true,text:async()=>'<meta name="mmx-version" content="'+version+'">'};}};
 vm.runInNewContext(code,ctx);
 await listeners.pageshow();
 return {roots,replacements,fetches};
}
(async()=>{
 let result=await scenario([100]);assert.equal(result.roots.length,0);
 result=await scenario([101,101]);assert.equal(result.roots.length,1);await result.roots[0].children[2].onclick();
 let url=result.replacements[0];assert.equal(url.hash,'#escola');assert.equal(url.searchParams.get('s'),'mine');assert.equal(url.searchParams.get('v'),'101');assert.ok(url.searchParams.has('_mmx_reload'));
 assert.ok(result.fetches.every(([u,o])=>u.pathname==='/chess/index.html'&&u.searchParams.has('_mmx_check')&&o.headers['X-MMX-Version']==='check'));
 result=await scenario([101,'offline',101]);const retry=result.roots[0].children[2];await retry.onclick();assert.equal(retry.disabled,false);assert.match(result.roots[0].children[1].textContent,/Confira a conexão/);assert.equal(result.replacements.length,0);await retry.onclick();assert.equal(result.replacements.length,1);
 console.log('Atualização: versão existente, avanço de versão, rota preservada e erro com nova tentativa; vídeo local presente.');
})().catch(e=>{console.error(e);process.exitCode=1});
