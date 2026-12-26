const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
const sql=read('gestao-banco.sql'),config=read('gestao-config.js');
assert.match(config,/analyticsEnabled:false/);assert.match(sql,/collection_enabled boolean not null default false/);
assert.match(sql,/revoke all on all tables in schema mmx_management from public, anon, authenticated/);
for(const fn of ['mmx_admin_summary','mmx_admin_ledger_add']){
 assert.match(sql,new RegExp('revoke execute on function public\\.'+fn+'\\([^)]*\\) from public,anon,authenticated'));
 assert.match(sql,new RegExp('grant execute on function public\\.'+fn+'\\([^)]*\\) to authenticated'));
 assert.match(sql.slice(sql.indexOf('create or replace function public.'+fn)),/perform mmx_management\.require_admin\(\)/);
}
let network=0,events={};const store=new Map([['mmx-metrics-permission-v1','allow']]);
const base={window:{},document:{hidden:false,getElementById:()=>null,addEventListener:(k,fn)=>events[k]=fn},location:{pathname:'/index.html',hash:'#financas'},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)},sessionStorage:{getItem:()=>null,setItem(){}},addEventListener:(k,fn)=>events[k]=fn,clearInterval(){},setInterval(){return 1},fetch(){network++;return Promise.reject()},crypto:{randomUUID:()=> '00000000-0000-4000-8000-000000000000'}};
vm.runInNewContext(config+'\n'+read('gestao93.js'),base);
events.appinstalled();events.hashchange();events.visibilitychange();assert.equal(network,0,'No connection even if preference exists');
const el=()=>({hidden:false,textContent:'',replaceChildren(){},addEventListener(){}});
for(const [cfg,configured] of [[config,true],['window.MMXGestaoConfig={analyticsEnabled:false}',false],['window.MMXGestaoConfig={url:"https://demo.supabase.co",publishableKey:"sb_secret_example",analyticsEnabled:false}',false]]){
 const nodes={};vm.runInNewContext(cfg+';\n'+read('central-gestao.js'),{window:{},document:{getElementById:k=>nodes[k]??=el()},fetch(){network++},Date,console});
 assert.equal(nodes['config-alert'].hidden,configured);assert.equal(nodes['admin-login'].hidden,!configured);assert.equal(network,0);
}
const sw=read('sw.js');for(const f of ['mundos93.css?v=93','gestao93.js?v=93','central-gestao.html','central-gestao.js?v=94','gestao-config.js?v=93','aventuras40.js?v=93'])assert(sw.includes('./'+f),f);
console.log('Gestão: coleta desativada sem rede, interface sem dados fictícios, restrições declaradas no SQL e cache e estados de configuração conferidos. SQL requer integração com banco real.');
