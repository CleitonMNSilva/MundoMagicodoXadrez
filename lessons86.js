(function(root){
"use strict";
const pieceNames={N:"cavalo",B:"bispo",R:"torre",K:"rei",Q:"rainha",P:"peão",p:"peão preto",n:"cavalo preto"};
const lessons=[
{title:"O salto do cavalo",piece:"N",from:"d4",board:{d4:"N"},rule:"O cavalo anda em L: duas casas em uma direção e uma na outra.",goal:"Toque no cavalo e depois em qualquer casa marcada!"},
{title:"Cavalo em missão",piece:"N",from:"c3",to:"d5",board:{c3:"N"},rule:"O cavalo pode saltar duas casas para cima e uma para o lado.",goal:"Leve o cavalo de c3 até a estrela em d5."},
{title:"Captura do cavalo",piece:"N",from:"e5",to:"f7",board:{e5:"N",f7:"p"},rule:"O cavalo captura uma peça adversária onde termina o seu salto em L.",goal:"Capture o peão preto em f7 com o cavalo."},
{title:"Bispo na diagonal",piece:"B",from:"c1",to:"f4",board:{c1:"B"},rule:"O bispo anda na diagonal, sempre na mesma cor, sem pular peças.",goal:"Leve o bispo de c1 até a estrela em f4."},
{title:"Captura diagonal",piece:"B",from:"d4",to:"g7",board:{d4:"B",g7:"p"},rule:"O bispo pode capturar na diagonal se o caminho estiver livre.",goal:"Com o bispo, capture o peão preto em g7."},
{title:"Torre em linha reta",piece:"R",from:"a1",to:"a5",board:{a1:"R"},rule:"A torre anda em linhas retas: para cima, para baixo ou para os lados.",goal:"Leve a torre de a1 até a estrela em a5."},
{title:"Torre em ação",piece:"R",from:"d4",to:"g4",board:{d4:"R",g4:"p",d7:"P"},rule:"A torre não pula peças. Pode capturar uma peça adversária no fim do caminho.",goal:"Capture o peão preto em g4 com a torre."},
{title:"O passo do rei",piece:"K",from:"e4",to:"f5",board:{e4:"K"},rule:"O rei anda uma casa por vez, inclusive na diagonal, quando a casa é segura.",goal:"Leve o rei de e4 até a estrela em f5."},
{title:"Rei cuidadoso",piece:"K",from:"g2",to:"h2",board:{g2:"K"},rule:"O rei pode andar uma casa para o lado quando ela está livre e segura.",goal:"Leve o rei de g2 até a estrela em h2."},
{title:"Rainha em linha reta",piece:"Q",from:"d4",to:"d7",board:{d4:"Q"},rule:"A rainha combina os movimentos da torre e do bispo.",goal:"Conduza a rainha de d4 até a estrela em d7."},
{title:"A diagonal da rainha",piece:"Q",from:"d4",to:"g7",board:{d4:"Q",g7:"p"},rule:"A rainha também anda e captura na diagonal quando o caminho está livre.",goal:"Capture o peão preto em g7 com a rainha."},
{title:"Primeiro passo do peão",piece:"P",from:"e2",to:"e3",board:{e2:"P"},rule:"O peão branco normalmente avança uma casa, se estiver livre.",goal:"Avance o peão de e2 uma casa até e3."},
{title:"Dois passos do peão",piece:"P",from:"d2",to:"d4",board:{d2:"P"},rule:"No primeiro movimento, um peão pode avançar duas casas se ambas estiverem livres.",goal:"Avance o peão de d2 até a estrela em d4."},
{title:"Peão captura na diagonal",piece:"P",from:"e4",to:"f5",board:{e4:"P",f5:"p"},rule:"O peão avança reto, mas captura uma peça inimiga uma casa na diagonal à frente.",goal:"Capture o peão preto em f5."},
{title:"Desafio final: o cavalo pula!",piece:"N",from:"d4",to:"f5",board:{d4:"N",e4:"P",d5:"P",e5:"P"},rule:"Só o cavalo pode saltar por cima das outras peças. Lembre-se do movimento em L.",goal:"Salte por cima dos amigos e chegue à estrela em f5."}
];
function legalMoves(lesson){
const {from,board,piece}=lesson;const x=from.charCodeAt(0)-97,y=Number(from[1])-1;
const result=[];const at=(a,b)=>a>=0&&a<8&&b>=0&&b<8?String.fromCharCode(97+a)+(b+1):null;
const own=v=>v&&v===v.toUpperCase();
function jump(dx,dy){let p=at(x+dx,y+dy);if(p&&!own(board[p]))result.push(p)}
function slide(dirs){for(const [dx,dy] of dirs)for(let i=1;i<8;i++){const p=at(x+dx*i,y+dy*i);if(!p||own(board[p]))break;result.push(p);if(board[p])break}}
const straight=[[1,0],[-1,0],[0,1],[0,-1]],diag=[[1,1],[1,-1],[-1,1],[-1,-1]];
switch(piece){
case"N":for(const [a,b] of [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]])jump(a,b);break;
case"B":slide(diag);break;
case"R":slide(straight);break;
case"Q":slide([...straight,...diag]);break;
case"K":for(const d of [...straight,...diag])jump(...d);break;
case"P":{let p=at(x,y+1);if(p&&!board[p]){result.push(p);const two=at(x,y+2);if(y===1&&two&&!board[two])result.push(two)}for(const dx of [-1,1]){const c=at(x+dx,y+1);if(c&&board[c]&&!own(board[c]))result.push(c)}break}
}
return result;
}
function accepted(lesson){return lesson.to?[lesson.to].filter(p=>legalMoves(lesson).includes(p)):legalMoves(lesson)}
function answer(lesson,pos){return accepted(lesson).includes(pos)}
root.Lessons={lessons,pieceNames,legalMoves,accepted,answer};if(typeof module!=="undefined")module.exports=root.Lessons;
})(typeof window!=="undefined"?window:globalThis);
