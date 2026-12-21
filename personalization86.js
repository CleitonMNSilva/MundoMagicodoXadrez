(function(root){
"use strict";
const companions=[
{id:"peao",name:"Peão Valente",asset:"personagem-peao.webp",trait:"Coragem e curiosidade",greeting:"Eu te ajudo a descobrir novas jogadas!",color:"#fff0c4"},
{id:"rainha",name:"Rainha Estrela",asset:"personagem-rainha.webp",trait:"Estratégia e confiança",greeting:"Vamos pensar juntos e fazer jogadas incríveis!",color:"#fbe3f2"},
{id:"cavalo",name:"Cavalo Faísca",asset:"personagem-cavalo.webp",trait:"Criatividade e diversão",greeting:"Que tal um salto para uma nova aventura?",color:"#dcf9e7"},
{id:"torre",name:"Torre Forte",asset:"personagem-torre.webp?v=86",trait:"Firmeza e planejamento",greeting:"Com calma e atenção, vamos conquistar o desafio!",color:"#e3f1ff"},
{id:"bispo",name:"Bispo Sorriso",asset:"personagem-bispo.webp",trait:"Sabedoria e alegria",greeting:"Cada diagonal pode nos mostrar algo novo!",color:"#f2e6ff"},
{id:"rei",name:"Rei Sábio",asset:"personagem-rei.webp",trait:"Paciência e cuidado",greeting:"Vamos observar bem antes de cada movimento.",color:"#fff0d7"}];
const options={
skin:[{name:"Pêssego",value:"#f4c69d"},{name:"Mel",value:"#dca16d"},{name:"Caramelo",value:"#ba8054"},{name:"Castanho",value:"#965e3e"},{name:"Marrom profundo",value:"#6f442f"}],
hair:[{name:"Preto",value:"#38251e"},{name:"Castanho",value:"#6b3929"},{name:"Loiro",value:"#e5b756"},{name:"Ruivo",value:"#b85a32"},{name:"Roxo",value:"#8656be"},{name:"Azul",value:"#326ab0"}],
style:[{name:"Curto",value:"short"},{name:"Cacheado",value:"curly"},{name:"Comprido",value:"long"},{name:"Franja",value:"fringe"},{name:"Coques",value:"buns"},{name:"Sem cabelo",value:"bald"}],
outfit:[{name:"Azul",value:"#3b80d4"},{name:"Rosa",value:"#e16d9d"},{name:"Verde",value:"#2da47c"},{name:"Roxo",value:"#805bc9"},{name:"Vermelho",value:"#db6751"},{name:"Dourado",value:"#dcac43"}],
accessory:[{name:"Nenhum",value:"none"},{name:"Coroa",value:"crown"},{name:"Óculos",value:"glasses"},{name:"Flor",value:"flower"},{name:"Estrela",value:"star"}],
expression:[{name:"Sorriso",value:"smile"},{name:"Radiante",value:"happy"},{name:"Piscadinha",value:"wink"}],
background:[{name:"Lilás",value:"#ebe1ff"},{name:"Menta",value:"#d9f6e7"},{name:"Céu",value:"#dceeff"},{name:"Sol",value:"#fff0c3"},{name:"Coral",value:"#ffe0da"}]
};
const defaults={skin:"#dca16d",hair:"#6b3929",style:"curly",outfit:"#3b80d4",accessory:"none",expression:"smile",background:"#ebe1ff"};
function normalizeAvatar(input){const result={...defaults};if(input&&typeof input==="object")for(const key of Object.keys(options))if(options[key].some(x=>x.value===input[key]))result[key]=input[key];return result}
function avatarHTML(avatar,size="large"){const a=normalizeAvatar(avatar);return '<div class="avatar-picture avatar-'+size+' avatar-style-'+a.style+' avatar-expression-'+a.expression+'" role="img" aria-label="Avatar personalizado" style="--skin:'+a.skin+';--hair:'+a.hair+';--outfit:'+a.outfit+';--avatar-bg:'+a.background+'"><div class="avatar-illustration"><div class="av-hair-back"></div><div class="av-body"></div><div class="av-neck"></div><div class="av-ears"></div><div class="av-face"><span class="av-eye av-eye-left"></span><span class="av-eye av-eye-right"></span><span class="av-cheek av-cheek-left"></span><span class="av-cheek av-cheek-right"></span><span class="av-nose"></span><span class="av-mouth"></span></div><div class="av-hair-top"></div>'+(a.accessory==="glasses"?'<span class="av-glasses"></span>':a.accessory!=="none"?'<span class="av-accessory av-accessory-'+a.accessory+'">'+({crown:"👑",flower:"🌸",star:"⭐"}[a.accessory])+'</span>':"")+'<span class="av-badge">♟</span></div></div>'}
function randomAvatar(){const result={};for(const [key,values] of Object.entries(options))result[key]=values[Math.floor(Math.random()*values.length)].value;return result}
root.Personalize={companions,options,defaults,normalizeAvatar,avatarHTML,randomAvatar};if(typeof module!=="undefined")module.exports=root.Personalize;
})(typeof window!=="undefined"?window:globalThis);
