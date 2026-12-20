/* Motor de regras compartilhado com a partida v81; sem rede. */
(function(root){
'use strict';
const NM=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],KM=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],DM=[[-1,-1],[-1,1],[1,-1],[1,1]],RM=[[-1,0],[1,0],[0,-1],[0,1]];
const isW=p=>p<"a";
function att(b,sq,byW){const r=sq>>3,f=sq&7,pr=byW?r+1:r-1;
if(pr>=0&&pr<8)for(const df of[-1,1]){const nf=f+df;if(nf>=0&&nf<8&&b[pr*8+nf]===(byW?"P":"p"))return true}
for(const[dr,df]of NM){const nr=r+dr,nf=f+df;if(nr>=0&&nr<8&&nf>=0&&nf<8&&b[nr*8+nf]===(byW?"N":"n"))return true}
for(const[dr,df]of KM){const nr=r+dr,nf=f+df;if(nr>=0&&nr<8&&nf>=0&&nf<8&&b[nr*8+nf]===(byW?"K":"k"))return true}
for(const[dr,df]of DM){let nr=r+dr,nf=f+df;while(nr>=0&&nr<8&&nf>=0&&nf<8){const p=b[nr*8+nf];if(p){if(p===(byW?"B":"b")||p===(byW?"Q":"q"))return true;break}nr+=dr;nf+=df}}
for(const[dr,df]of RM){let nr=r+dr,nf=f+df;while(nr>=0&&nr<8&&nf>=0&&nf<8){const p=b[nr*8+nf];if(p){if(p===(byW?"R":"r")||p===(byW?"Q":"q"))return true;break}nr+=dr;nf+=df}}
return false}
function pseudo(s){const b=s.b,w=s.t==="w",m=[],add=(f,t,x)=>{
 if(b[t]?.toLowerCase()==="k")return;
 if(b[f].toLowerCase()==="p"&&(t<8||t>=56)){
   for(const promotion of "QRBN")m.push({f,t,x,promotion});
 }else m.push({f,t,x});
};
for(let i=0;i<64;i++){const p=b[i];if(!p||isW(p)!==w)continue;const r=i>>3,f=i&7,q=p.toLowerCase();
if(q==="p"){const d=w?-1:1,r1=r+d;if(r1>=0&&r1<8){if(!b[r1*8+f]){add(i,r1*8+f);if(r===(w?6:1)&&!b[(r+2*d)*8+f])add(i,(r+2*d)*8+f,"d")}
for(const df of[-1,1]){const nf=f+df;if(nf<0||nf>7)continue;const t=r1*8+nf,x=b[t];if(x&&isW(x)!==w)add(i,t);else if(!x&&t===s.e&&b[t+(w?8:-8)]===(w?"p":"P"))add(i,t,"e")}}}
else if(q==="n"||q==="k"){for(const[dr,df]of q==="n"?NM:KM){const nr=r+dr,nf=f+df;if(nr<0||nr>7||nf<0||nf>7)continue;const t=nr*8+nf,x=b[t];if(!x||isW(x)!==w)add(i,t)}
if(q==="k"&&i===(w?60:4)){const o=!w,z=w?56:0,c=s.c;
if(c.includes(w?"K":"k")&&!b[z+5]&&!b[z+6]&&b[z+7]===(w?"R":"r")&&!att(b,z+4,o)&&!att(b,z+5,o)&&!att(b,z+6,o))add(i,z+6,"c");
if(c.includes(w?"Q":"q")&&!b[z+1]&&!b[z+2]&&!b[z+3]&&b[z]===(w?"R":"r")&&!att(b,z+4,o)&&!att(b,z+3,o)&&!att(b,z+2,o))add(i,z+2,"c")}}
else{for(const[dr,df]of q==="b"?DM:q==="r"?RM:DM.concat(RM)){let nr=r+dr,nf=f+df;while(nr>=0&&nr<8&&nf>=0&&nf<8){const t=nr*8+nf,x=b[t];if(!x)add(i,t);else{if(isW(x)!==w)add(i,t);break}nr+=dr;nf+=df}}}}
return m}
function make(s,m){const b=s.b.slice(),p=b[m.f],w=isW(p),q=p.toLowerCase();let c=s.c,e=-1,h=s.h+1;
if(b[m.t]||q==="p")h=0;
if(m.x==="e")b[m.t+(w?8:-8)]="";
b[m.t]=p;b[m.f]="";
if(q==="p"&&((m.t>>3)===0||(m.t>>3)===7))b[m.t]=w?m.promotion:m.promotion.toLowerCase();
if(m.x==="d")e=(m.f+m.t)>>1;
if(m.x==="c"){const z=w?56:0;if(m.t===z+6){b[z+5]=b[z+7];b[z+7]=""}else{b[z+3]=b[z];b[z]=""}}
if(q==="k")c=c.replace(w?/[KQ]/g:/[kq]/g,"");
for(const[sq,ch]of[[56,"Q"],[63,"K"],[0,"q"],[7,"k"]])if(m.f===sq||m.t===sq)c=c.replace(ch,"");
return{b,t:s.t==="w"?"b":"w",c,e,h,previous:h?s:null}}
function inCheck(s){return att(s.b,s.b.indexOf(s.t==="w"?"K":"k"),s.t!=="w")}
function legal(s){const w=s.t==="w",k=w?"K":"k";return pseudo(s).filter(m=>{const n=make(s,m);return!att(n.b,n.b.indexOf(k),!w)})}
function keyOf(s){
 const ep=s.e!==-1&&legal(s).some(m=>m.x==="e")?s.e:-1;
 return s.b.map(p=>p||".").join("")+s.t+s.c+ep;
}
function repeats(s){
 const key=keyOf(s);let count=1;
 for(let prev=s.previous;prev;prev=prev.previous)if(keyOf(prev)===key)count++;
 return count;
}
function status(s){const ms=legal(s);if(!ms.length)return inCheck(s)?"mate":"stale";if(s.h>=150||repeats(s)>=5)return"draw";
const o=s.b.filter(p=>p&&p.toLowerCase()!=="k");if(o.every(p=>p.toLowerCase()==="b")&&new Set(s.b.flatMap((p,i)=>p&&p.toLowerCase()==="b"?[(i+(i>>3))%2]:[])).size<=1)return"draw";if(!o.length||(o.length===1&&/[nb]/i.test(o[0])))return"draw";return null}

const coord=i=>"abcdefgh"[i%8]+(8-(i>>3));
const index=s=>typeof s==="string"&&/^[a-h][1-8]$/.test(s)?(8-Number(s[1]))*8+"abcdefgh".indexOf(s[0]):-1;
function position(pieces,turn="w"){const b=Array(64).fill("");for(const [s,p] of Object.entries(pieces)){if(index(s)<0||! /^[KQRBNPkqrbnp]$/.test(p))throw Error("posição");b[index(s)]=p;}if(b.filter(x=>x==="K").length!==1||b.filter(x=>x==="k").length!==1)throw Error("reis");return {b,t:turn,c:"",e:-1,h:0};}
const mate=s=>inCheck(s)&&legal(s).length===0;
function mateIn2(s,m){const n=make(s,m);const replies=legal(n);return replies.length>0&&replies.every(r=>{const next=make(n,r);return legal(next).some(x=>mate(make(next,x)));});}
const api={att,legal,make,inCheck,status,isW,index,coord,position,mate,mateIn2};
if(typeof module==="object")module.exports=api;else root.MMXMotor=api;
})(typeof globalThis!=="undefined"?globalThis:this);
