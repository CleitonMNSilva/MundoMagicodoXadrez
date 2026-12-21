(function(root){
"use strict";
const companions=[
{id:"peao",name:"Peão Valente",asset:"personagem-peao.webp",trait:"Coragem e curiosidade",greeting:"Eu te ajudo a descobrir novas jogadas!",color:"#fff0c4"},
{id:"rainha",name:"Rainha Estrela",asset:"personagem-rainha.webp",trait:"Estratégia e confiança",greeting:"Vamos pensar juntos e fazer jogadas incríveis!",color:"#fbe3f2"},
{id:"cavalo",name:"Cavalo Faísca",asset:"personagem-cavalo.webp",trait:"Criatividade e diversão",greeting:"Que tal um salto para uma nova aventura?",color:"#dcf9e7"},
{id:"torre",name:"Torre Forte",asset:"personagem-torre.webp?v=86",trait:"Firmeza e planejamento",greeting:"Com calma e atenção, vamos conquistar o desafio!",color:"#e3f1ff"},
{id:"bispo",name:"Bispo Sorriso",asset:"personagem-bispo.webp",trait:"Sabedoria e alegria",greeting:"Cada diagonal pode nos mostrar algo novo!",color:"#f2e6ff"},
{id:"rei",name:"Rei Sábio",asset:"personagem-rei.webp",trait:"Paciência e cuidado",greeting:"Vamos observar bem antes de cada movimento.",color:"#fff0d7"}];
const list=(entries)=>entries.map(([name,value])=>({name,value}));
const options={
skin:list([["Porcelana","#fde3ce"],["Areia clara","#f6d5b4"],["Pêssego","#f4c69d"],["Rosado","#edb4a5"],["Mel","#dca16d"],["Dourado","#cf9a62"],["Caramelo","#ba8054"],["Bronze","#a66f4b"],["Castanho","#965e3e"],["Cacau","#82513d"],["Marrom profundo","#6f442f"],["Ébano","#402921"],["Marrom escuro","#513326"]]),
hair:list([["Preto intenso","#201b20"],["Preto","#38251e"],["Castanho escuro","#49302c"],["Castanho","#6b3929"],["Castanho claro","#9b6741"],["Loiro","#e5b756"],["Loiro claro","#f3d78d"],["Ruivo","#b85a32"],["Grisalho","#a7a4b1"],["Branco","#f2f1ef"],["Roxo","#8656be"],["Azul","#326ab0"],["Rosa","#d875a5"]]),
style:list([["Liso curto","short"],["Ondulado","wavy"],["Cacheado","curly"],["Crespo curto","coily"],["Afro volumoso","afro"],["Tranças","braids"],["Locs","locs"],["Liso comprido","long"],["Cacheado comprido","longcurly"],["Franja","fringe"],["Coques","buns"],["Rabo de cavalo","pony"],["Raspado","buzz"],["Sem cabelo","bald"]]),
shape:list([["Oval","oval"],["Redondo","round"],["Quadrado suave","square"],["Coração","heart"]]),
eyes:list([["Redondos","round"],["Amendoados","almond"],["Suaves","soft"]]),
iris:list([["Castanho escuro","#39251f"],["Castanho claro","#966335"],["Preto","#211b22"],["Verde","#4e8055"],["Azul","#407fac"],["Cinza","#7b8491"],["Mel","#b88b44"]]),
nose:list([["Pequeno","small"],["Arredondado","round"],["Largo","wide"]]),
lips:list([["Delicados","small"],["Médios","medium"],["Cheios","full"]]),
detail:list([["Sem marcas","none"],["Sardas","freckles"],["Sinal","mole"],["Vitiligo","vitiligo"]]),
outfit:list([["Azul","#3b80d4"],["Rosa","#e16d9d"],["Verde","#2da47c"],["Roxo","#805bc9"],["Vermelho","#db6751"],["Dourado","#dcac43"],["Turquesa","#2eabb2"],["Laranja","#e7833b"],["Marinho","#2f3b65"],["Lilás","#ac8ce5"]]),
accessory:list([["Nenhum","none"],["Coroa","crown"],["Óculos redondos","glasses"],["Óculos quadrados","squareglasses"],["Flor","flower"],["Estrela","star"],["Faixa","headband"],["Boné","cap"],["Aparelho auditivo","hearing"],["Lenço","scarf"]]),
expression:list([["Sorriso","smile"],["Radiante","happy"],["Piscadinha","wink"]]),
background:list([["Lilás","#ebe1ff"],["Menta","#d9f6e7"],["Céu","#dceeff"],["Sol","#fff0c3"],["Coral","#ffe0da"],["Turquesa","#cff6f5"],["Pôr do sol","#ffd9ab"]])
};
const defaults={skin:"#dca16d",hair:"#6b3929",style:"curly",shape:"oval",eyes:"round",iris:"#39251f",nose:"round",lips:"medium",detail:"none",outfit:"#3b80d4",accessory:"none",expression:"smile",background:"#ebe1ff"};
function normalizeAvatar(input){const result={...defaults};if(input&&typeof input==="object")for(const key of Object.keys(options))if(options[key].some(x=>x.value===input[key]))result[key]=input[key];return result}
const presets=[
{skin:"#402921",hair:"#201b20",style:"afro",shape:"round",lips:"full",outfit:"#dcac43",background:"#d9f6e7"},
{skin:"#fde3ce",hair:"#b85a32",style:"wavy",iris:"#4e8055",detail:"freckles",outfit:"#805bc9",background:"#fff0c3"},
{skin:"#cf9a62",hair:"#38251e",style:"long",eyes:"almond",outfit:"#2eabb2",background:"#ffe0da"},
{skin:"#82513d",hair:"#201b20",style:"braids",nose:"wide",accessory:"glasses",outfit:"#e16d9d",background:"#dceeff"},
{skin:"#f4c69d",hair:"#e5b756",style:"short",iris:"#407fac",accessory:"hearing",outfit:"#2da47c",background:"#fff0c3"},
{skin:"#513326",hair:"#49302c",style:"coily",shape:"square",outfit:"#3b80d4",background:"#ebe1ff"},
{skin:"#ba8054",hair:"#38251e",style:"longcurly",detail:"vitiligo",outfit:"#db6751",background:"#cff6f5"},
{skin:"#edb4a5",hair:"#201b20",style:"bald",accessory:"headband",eyes:"soft",outfit:"#ac8ce5",background:"#ffd9ab"}
].map(normalizeAvatar);
const part=(type,x,y,w,h,r=0)=>'<i class="a87-hair '+type+'" style="left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%;transform:rotate('+r+'deg)"></i>';
const pieces=(type,arr)=>arr.map(p=>part(type,...p)).join("");
function curls(rows,type="curl"){return rows.map(([y,start,n,size,step])=>Array.from({length:n},(_,i)=>part(type,start+i*step,y+((i%2)*2),size,size,(i%3-1)*12)).join("")).join("")}
function hairArt(style){let back="",front="";const cap=part("smooth",19,9,62,39,-4),sides=part("smooth",18,13,64,57);
switch(style){
case "bald":break;
case "buzz":front=part("buzz",22,12,56,26);break;
case "short":back=sides;front=pieces("smooth",[[18,11,64,30,-8],[19,21,16,25,13],[66,19,15,23,-12],[23,10,49,24,-12]]);break;
case "wavy":back=part("smooth",17,10,66,65);front=pieces("wave",[[16,13,28,31,-25],[35,6,30,36,-18],[57,12,27,32,25],[15,32,14,36,12],[71,30,14,40,-9]]);break;
case "curly":back=part("smooth",18,11,64,54);front=curls([[9,24,4,18,12],[19,14,6,18,11],[30,14,2,15,10],[30,70,1,15,0]]);break;
case "coily":back=part("smooth",17,9,66,56);front=curls([[7,24,6,12,9],[15,16,8,12,8],[23,14,9,11,8],[32,15,2,10,7],[32,75,1,10,0]],"coil");break;
case "afro":back=part("smooth",8,3,84,78);back+=curls([[2,20,6,16,11],[11,8,8,15,10],[23,4,9,14,10],[35,5,2,15,10],[35,76,2,15,10],[48,5,2,15,10],[48,76,2,15,10],[60,9,2,13,10],[60,68,2,13,10]],"coil");front=curls([[13,19,7,14,9],[22,15,8,13,9],[30,12,2,13,9],[30,74,1,13,0]],"coil");break;
case "braids":back=pieces("braid",[[12,23,12,67,11],[22,22,11,65,4],[68,22,11,65,-4],[79,23,10,67,-9]]);front=pieces("braid",[[20,10,13,36,25],[30,7,13,29,17],[41,6,12,28,6],[52,6,12,28,-6],[63,8,12,32,-17],[72,12,11,35,-24],[15,30,10,53,8],[75,30,10,53,-8]]);break;
case "locs":back=pieces("loc",[[10,20,13,72,9],[22,17,12,65,6],[65,17,13,65,-6],[78,20,13,72,-9]]);front=pieces("loc",[[17,10,13,47,18],[28,8,13,28,16],[40,7,13,29,4],[52,8,13,26,-7],[63,10,13,30,-16],[73,20,12,55,-10]]);break;
case "long":back=part("smooth",15,8,70,83);front=pieces("smooth",[[17,10,65,29,-6],[15,26,12,60,4],[73,25,12,63,-4]]);break;
case "longcurly":back=part("smooth",10,8,80,84)+curls([[32,9,2,16,9],[43,9,2,16,9],[55,9,2,16,9],[67,10,2,16,9],[32,66,2,16,9],[43,66,2,16,9],[55,66,2,16,9],[67,66,2,16,9]]);front=curls([[8,23,4,19,12],[19,14,6,18,11],[31,14,1,15,0],[31,72,1,15,0]]);break;
case "fringe":back=sides;front=pieces("smooth",[[17,8,65,32,-7],[24,15,48,27,11],[17,23,25,20,20]]);break;
case "buns":back=sides+pieces("curl",[[6,4,29,29],[65,4,29,29]]);front=part("smooth",19,11,62,23);break;
case "pony":back=pieces("smooth",[[60,8,30,65,-13],[66,40,22,46,14],[18,10,64,56]]);front=part("smooth",19,8,62,29,-4);break;
}return [back,front]}
function avatarHTML(avatar,size="large"){const a=normalizeAvatar(avatar);const [back,front]=hairArt(a.style);
const access=a.accessory==="glasses"||a.accessory==="squareglasses"?'<span class="a87-glasses '+a.accessory+'"><i></i><i></i></span>':a.accessory==="hearing"?'<span class="a87-hearing"></span>':["headband","cap","scarf"].includes(a.accessory)?'<span class="a87-headwear '+a.accessory+'"></span>':a.accessory!=="none"?'<span class="a87-accessory '+a.accessory+'">'+({crown:"👑",flower:"🌸",star:"⭐"}[a.accessory]||"")+'</span>':"";
return '<div class="avatar-picture avatar-'+size+' avatar-v87" role="img" aria-label="Avatar personalizado" style="--skin:'+a.skin+';--hair:'+a.hair+';--outfit:'+a.outfit+';--iris:'+a.iris+';--avatar-bg:'+a.background+'"><div class="a87-art">'+back+'<div class="a87-body"></div><div class="a87-neck"></div><div class="a87-ears"></div><div class="a87-face face-'+a.shape+' eyes-'+a.eyes+' exp-'+a.expression+' nose-'+a.nose+' lips-'+a.lips+' detail-'+a.detail+'"><span class="a87-eye left"></span><span class="a87-eye right"></span><span class="a87-nose"></span><span class="a87-mouth"></span><span class="a87-mark"></span></div>'+front+access+'<span class="a87-badge">♟</span></div></div>'}
function randomAvatar(){const result={};for(const [key,values] of Object.entries(options))result[key]=values[Math.floor(Math.random()*values.length)].value;return result}
root.Personalize={companions,options,defaults,presets,normalizeAvatar,avatarHTML,randomAvatar};if(typeof module!=="undefined")module.exports=root.Personalize;
})(typeof window!=="undefined"?window:globalThis);
