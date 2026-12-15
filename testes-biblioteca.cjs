const assert=require('node:assert/strict')
global.window={}
require('./biblioteca.js')
const b=window.bibliotecaXadrez
const rows=require('fs').readFileSync('biblioteca.js','utf8').split('\n').filter(l=>l.split('~').length===4)
for(const row of rows){
 const [pattern,a,e,next]=row.split('~')
 assert(pattern&&a&&e&&next)
 b.clear()
 assert(b.query(next),next)
}
for(const q of ['peão','cavalo','torre','bispo','rainha','rei']){
 b.clear()
 const a=b.query('como anda '+q)
 assert(a.diagram)
 assert.equal(b.query('não entendi').answer,a.example)
 assert.match(b.query('e pode voltar?').answer,q==='peão'?/não volta/:/Sim/)
}
const cases=[
 ['como dar xeque mate',/xeque-mate/],['peões dobrados',/coluna/],['quem começa',/brancas/],
 ['como o piao come',/diagonal/],['quanto vale cada peça',/dama como 9/],
 ['garfo',/ameaça/],['como fazer roque',/duas casas/],['como proteger o rei',/centro/],
 ['o que é afogamento',/empat/i],['quanto vale a rainha',/9/],['cheque mate',/xeque-mate/],
 ['como o cavalu anda',/em L/],['como jogar xadrez',/lance/],['o que é en passant',/peão/]]
for(const [q,re] of cases){b.clear();assert.match(b.query(q).answer,re,q)}
for(let i=0;i<64;i++){
 b.clear()
 const q='qual a cor de '+'abcdefgh'[i%8]+(1+(i>>3))
 assert.match(b.query(q).answer,(i%8+(i>>3))%2?/clara/:/escura/)
}
console.log(rows.length,'sugestões, 6 peças,',cases.length,'perguntas e 64 casas ok')
