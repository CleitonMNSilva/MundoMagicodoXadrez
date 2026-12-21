/* Biblioteca original do Peão Valente, gravada na voz 2SkYIfyzuRTrp5E5AUcL.
 * Os 15 áudios de aula são resumos, não uma síntese das respostas livres.
 * Não selecionar vozes de sistema, não enviar perguntas a serviços externos. */
(function(root){
'use strict';
const topics=['movimento do peão','captura do peão','movimento da torre','movimento do bispo','movimento do cavalo','movimento da rainha','movimento do rei','primeiro avanço do peão','caminho bloqueado','salto e captura do cavalo','promoção do peão','roque','captura de passagem','saída do xeque','xeque-mate'];
const intro='ElevenLabs_audio_elevenlabs-v4_Ol%C3%A1%2C%20pequeno%20ca_2026-12-03T05_22_23.mp3';
function clip(number){return Number.isInteger(number)&&number>=1&&number<=15?{number,topic:topics[number-1],src:'narracao-aula-'+number+'.mp3?v=81'}:null}
function forReply(text){
 const t=String(text||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 // Don't turn a personalized move, a question or a safety message into unrelated narration.
 if(/\b[a-h][1-8]\b|\?|adulto de confianca|informacoes pessoais|dados pessoais|nao entendi|\b(quanto vale|pontos|preco|valor material)\b/.test(t))return null;
 // The glossary sometimes omits the piece name because the question supplied it.
 if(t.startsWith('anda uma casa para a frente se ela estiver livre. no primeiro movimento'))return clip(1);
 if(t.startsWith('salta em l. conte duas casas'))return clip(5);
 if(t.startsWith('anda em linha reta, para cima, para baixo ou para os lados'))return clip(3);
 if(t.startsWith('anda uma casa em qualquer direcao, desde que o destino seja seguro'))return clip(7);
 if(/\b(xeque[- ]mate|mate)\b/.test(t)&&/\b(sem (defesa|saida)|nenhum[ao] (lance|jogada|resposta|defesa)|nao (tem|ha|pode)|ameacad[oa])\b/.test(t))return clip(15);
 if(/\b(en passant|de passagem)\b/.test(t)&&/\b(peao|captur\w*)\b/.test(t))return clip(13);
 if(/\broque\b/.test(t)&&/\b(rei|torre)\b/.test(t)&&/\b(duas casas|movimento especial|seguranca)\b/.test(t))return clip(12);
 if(/\b(promocao|promover|promove|ultima (linha|fileira))\b/.test(t)&&/\b(peao|dama|rainha)\b/.test(t))return null; // a aula gravada promove à dama; não confundir com escolha livre.
 if(/\bpeao\b/.test(t)&&/captur\w*/.test(t)&&/diagonal/.test(t))return clip(2);
 if(/\bpeao\b/.test(t)&&/\b(frente|avanca|avancar|anda)\b/.test(t)&&/\b(primeiro|duas casas)\b/.test(t))return clip(1);
 if(/\b(bispo|bispos)\b/.test(t)&&/diagonal/.test(t)&&!/\b(dama|rainha|torre)\b/.test(t))return clip(4);
 if(/\b(cavalo|cavalos)\b/.test(t)&&/\b(em l|salta|pula|saltador)\b/.test(t))return clip(5);
 if(/\b(dama|rainha)\b/.test(t)&&/\b(diagonal|reta)\b/.test(t))return clip(6);
 if(/\btorre\b/.test(t)&&/\b(reta|horizontal|vertical)\b/.test(t))return clip(3);
 if(/\brei\b/.test(t)&&/\b(uma casa|uma casinha)\b/.test(t)&&/\b(anda|move|mover|direcao)\b/.test(t))return clip(7);
 return null;
}
function forArena(id){return clip(({x1:4,x2:5,x3:15,x4:15,e1:7,e4:15})[id]);}
root.mmxVoiceGuide=Object.freeze({intro,clip,forReply,forArena});
})(typeof window!=='undefined'?window:globalThis);
