const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const source=fs.readFileSync(__dirname+'/central-gestao.js','utf8');
const fid='123e4567-e89b-42d3-a456-426614174001',cid='123e4567-e89b-42d3-a456-426614174002';
const jwt=aal=>'x.'+Buffer.from(JSON.stringify({aal})).toString('base64url')+'.x';
async function run(existing,configured=true){
 const els={},requests=[];let wrong=true;
 function el(id){return els[id] ||= {id,hidden:true,value:id==='days'?'30':'',textContent:'',addEventListener(ev,fn){this[ev]=fn},replaceChildren(){},append(){},setAttribute(){}}}
 const context={window:{MMXGestaoConfig:{url:'https://demo.supabase.co',publishableKey:configured?'sb_publishable_example':'sb_secret_example',analyticsEnabled:false}},document:{getElementById:el,createElement:()=>({append(){},setAttribute(){}})},atob,Date,console,navigator:{clipboard:{writeText:async()=>{}}},fetch:async(url,opts)=>{
 const p=new URL(url).pathname;requests.push([p,opts]);let data;
 if(p.endsWith('/token'))data={access_token:jwt('aal1')};
 else if(p.endsWith('/user'))data={factors:existing?[{id:fid,factor_type:'totp',status:'verified'}]:[]};
 else if(p.endsWith('/factors'))data={id:fid,totp:{secret:'EXAMPLE'}};
 else if(p.endsWith('/challenge'))data={id:cid};
 else if(p.endsWith('/verify')){if(wrong){wrong=false;return {ok:false,status:422}}data={access_token:jwt('aal2')}}
 else if(p.endsWith('mmx_admin_summary')){assert.equal(opts.headers.Authorization,'Bearer '+jwt('aal2'));data={sessions:0,online:0,installs:0,ratings:0,average:0,revenue:0,expenses:0,sections:[],topics:[],daily:[],ledger:[]}}
 else if(p.endsWith('/logout'))return{ok:true,status:204};
 else throw Error(p);
 return{ok:true,status:200,json:async()=>data}
 }};
 vm.runInNewContext(source,context);
 if(!configured){assert.equal(el('admin-login').hidden,true);assert.equal(el('config-alert').hidden,false);return}
 const submit=()=>({preventDefault(){},submitter:{}});
 el('email').value='owner@example.com';el('password').value='EXAMPLE';
 await el('login-form').submit(submit());assert.equal(el('admin-mfa').hidden,false);assert.equal(el('dashboard').hidden,true);assert.ok(!requests.some(x=>x[0].includes('summary')));
 if(!existing){await el('mfa-start').onclick();assert.equal(el('mfa-secret').textContent,'EXAMPLE');assert.equal(el('mfa-form').hidden,false)}
 el('mfa-code').value='123456';await el('mfa-form').submit(submit());assert.equal(el('dashboard').hidden,true);assert.ok(!requests.some(x=>x[0].includes('summary')));
 el('mfa-code').value='123456';await el('mfa-form').submit(submit());assert.equal(el('dashboard').hidden,false);assert.equal(el('mfa-secret').textContent,'');assert.ok(requests.some(x=>x[0].includes('summary')));
 el('logout').onclick();assert.equal(el('dashboard').hidden,true);
}
(async()=>{await run(false);await run(true);await run(false,false);console.log('MFA: primeiro acesso, acesso recorrente, codigo invalido, chave secreta rejeitada, logout: OK')})().catch(e=>{console.error(e);process.exitCode=1});
