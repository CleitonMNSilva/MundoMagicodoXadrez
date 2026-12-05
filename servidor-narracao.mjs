// Protótipo privado. Node 20+. Não publique chaves nem tokens.
import http from "node:http";
import {timingSafeEqual} from "node:crypto";
const {ELEVENLABS_API_KEY:key,VOICE_TEST_TOKEN:token,SITE_ORIGIN:origin}=process.env;
const budget=Number(process.env.VOICE_MAX_CHARS||3000);
let used=0,busy=false;
const cache=new Map();
function authorized(value){const a=Buffer.from(value||""),b=Buffer.from("Bearer "+token);return a.length===b.length&&timingSafeEqual(a,b)}
const server=http.createServer(async(req,res)=>{
res.setHeader("Cache-Control","no-store");
if(!origin||req.headers.origin!==origin){res.writeHead(403);return res.end()}
res.setHeader("Access-Control-Allow-Origin",origin);res.setHeader("Vary","Origin");
if(req.method==="OPTIONS"){res.setHeader("Access-Control-Allow-Methods","POST");res.setHeader("Access-Control-Allow-Headers","Authorization, Content-Type");res.writeHead(204);return res.end()}
if(req.method!=="POST"||req.url!=="/narrar"||!key||!token||!authorized(req.headers.authorization)){res.writeHead(403);return res.end()}
try{let raw="";for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>2048){res.writeHead(413);return res.end()}}
const {text}=JSON.parse(raw);if(typeof text!=="string"||!text.trim()||text.length>480||!Number.isFinite(budget)||budget<=0){res.writeHead(400);return res.end()}
if(cache.has(text)){res.writeHead(200,{"Content-Type":"audio/mpeg"});return res.end(cache.get(text))}
if(busy||used+text.length>budget){res.writeHead(429);return res.end()}
busy=true;used+=text.length;
try{const r=await fetch("https://api.elevenlabs.io/v1/text-to-speech/2SkYIfyzuRTrp5E5AUcL?output_format=mp3_44100_128",{method:"POST",headers:{"xi-api-key":key,"Content-Type":"application/json"},body:JSON.stringify({text:text.replace(/\b([a-h])([1-8])\b/gi,(_,a,b)=>({a:"á",b:"bê",c:"cê",d:"dê",e:"é",f:"efe",g:"gê",h:"agá"}[a.toLowerCase()])+" "+["","um","dois","três","quatro","cinco","seis","sete","oito"][Number(b)]),model_id:"eleven_v4",language_code:"pt"}),signal:AbortSignal.timeout(30000)});if(!r.ok){console.warn('ElevenLabs HTTP',r.status);res.writeHead(502);return res.end()}const audio=Buffer.from(await r.arrayBuffer());if(cache.size<100)cache.set(text,audio);res.writeHead(200,{"Content-Type":"audio/mpeg"});res.end(audio)}finally{busy=false}
}catch{if(!res.headersSent)res.writeHead(400);res.end()}
});
server.listen(Number(process.env.PORT)||8080,"0.0.0.0");
