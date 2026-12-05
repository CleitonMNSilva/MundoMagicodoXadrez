(() => {
  const q = sel => document.querySelector(sel);
  const simple = t => String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
  const read = sel => q(sel)?.textContent.trim()||"";
  const visible = el => !!el&&!el.closest("[hidden]")&&!!el.getClientRects().length;
  const mode = sel => Array.from(document.querySelectorAll(sel)).findIndex(el=>el.getAttribute("aria-pressed")==="true"||el.classList.contains("on"));
  const pair=(id,name,start,hints)=>({id,name,start,hints});
  const school = () => {
    const stage=read("#escola-etapa"),capture=read("#escola-aula").includes("captura");
    const id="escola:"+read("#escola-aula")+":"+stage;
    const choose=capture?"Compare as casas na diagonal à frente do peão branco. Para capturar, a casa precisa ter uma peça preta.":"Ache o peão branco. Veja a casa imediatamente à frente na mesma coluna e confira se está livre.";
    if(stage.includes("Veja"))return pair(id,"Escolinha", "Toque em “Mostrar movimento” para ver o exemplo. Ainda não precisa escolher uma casa.",[capture?"Repare como o peão muda de coluna quando captura.":"Repare que o peão avança na mesma coluna.",choose]);
    if(stage.includes("concluída"))return pair(id,"Escolinha","Você chegou ao fim desta aula. Pode repetir o treino ou abrir a outra aula.",["Na Aventura das seis peças, procure a primeira missão dos peões."]);
    return pair(id,"Escolinha",stage.includes("ajuda")?"Toque primeiro no peão branco. Depois observe o que o jogo destaca.":"Agora é sua vez. Escolha o peão branco e olhe as casas à frente antes de decidir.",[choose,capture?"Uma peça branca não pode capturar outra peça branca. E uma peça bem à frente não pode ser capturada pelo peão.":"Duas casas só no primeiro movimento do peão. Se ele já andou, experimente pensar em apenas uma casa."]);
  };
  const quiz=()=>{
    const question=read("#qq"), prompt=simple(question);
    let hint="Leia uma parte da pergunta de cada vez. Tente eliminar uma opção que não combina.";
    let extra="Lembre de uma situação parecida no tabuleiro antes de escolher.";
    if(/coordenada|linha|coluna|casa destacada/.test(prompt)){
      hint="As letras mostram as colunas, e os números mostram as linhas. Veja primeiro a letra e depois o número.";
      extra="Siga a coluna da casa até a letra na borda; depois siga a linha até o número.";
    }else if(/captur|pula|anda|moviment|diagonal|promoc/.test(prompt)){
      hint="Imagine a peça no tabuleiro. É um caminho reto, diagonal ou em L? Compare as opções com o movimento.";
      extra="Veja se a pergunta fala em andar, capturar ou chegar ao outro lado. Não são a mesma coisa.";
    }else if(/xeque|empate/.test(prompt)){
      hint="Compare duas coisas: se o rei está atacado e se alguém do lado dele ainda pode fazer uma jogada permitida.";
    }
    return pair("quiz:"+question,"Quiz","Olhe o que a pergunta pede antes de ler as alternativas. Posso dar uma pista, sem escolher a resposta.",[hint,extra]);
  };
  const mission=()=>{
    const n=mode("#missoes button");
    let routes=["Veja se o caminho à frente do peão está livre.","Siga uma linha reta sem sair da coluna ou da linha.","Siga a diagonal: uma casa para o lado e uma para a frente ao mesmo tempo.","Conte duas casas numa direção e uma de lado.","Procure uma linha reta ou diagonal livre.","O rei anda só uma casa. Não entre numa casa atacada."];
    return pair("aventura:"+read("#missao-titulo"),"Aventura","Leia a missão e encontre a peça do exercício. Depois trace o caminho antes de tocar numa casa.",[routes[n]||"Releia o enunciado e conte uma casa por vez.","Conte a distância a partir da casa ao lado da peça, sem contar a casa onde ela começa."]);
  };
  const matrix=()=>pair("matrix:"+read("#matrix-world .scene h3:last-of-type"),"Matrizes","Uma linha vai de lado a lado; uma coluna vai de cima a baixo. A casa certa fica onde as duas se encontram.",["Ache a linha pedida contando de cima para baixo. Pare nela e só então conte as colunas da esquerda para a direita.","Imagine o dedo descendo pela coluna e outro cruzando pela linha. Procure o ponto em que eles se encontram."]);
  const logic=()=>{
    const n=mode("#logic-world nav button");
    const directions=["Comece no robô e imagine o primeiro passo. Cada seta anda uma casa. Não atravesse as pedras.","Leia quem poderia ter feito isso. Depois risque mentalmente quem estava em outro lugar.","Compare os dois primeiros números. Veja quanto cresceu e teste se o mesmo salto se repete até o fim.","Veja quais cores o enunciado diz que não podem ser. Elimine uma por vez.","Parta de onde a peça está e planeje uma seta por vez. Veja se a próxima casa está livre.","Separe a parte do ‘se’ da parte do ‘senão’. Aconteceu o que vem depois do ‘se’ ou não?"];
    const extra=["Antes de mandar executar, leia as setas devagar e imagine cada passo no tabuleiro.","Compare as pistas com os nomes, sem escolher só porque um nome aparece primeiro.","Descubra a regra antes de olhar as opções.","Depois de eliminar, confirme se a cor que sobrou está entre as opções.","Marque o destino mentalmente e observe as pedras perto do caminho.","Use só o caminho que corresponde ao que aconteceu hoje no enunciado."];
    return pair("logica:"+n+":"+read("#logic-world .scene > p"), "Lógica","Olhe a regra do desafio antes de testar. Vamos dividir em passos pequenos.",[directions[n]||"Leia uma pista por vez.",extra[n]||"Experimente conferir uma opção de cada vez."]);
  };
  const finance=()=>{
    const n=mode("#finance-world nav button");
    const directions=["Decida para que serve cada pote: gastar agora, guardar para depois ou ajudar alguém. Distribua uma moeda de cada vez.","Comece pelo que a missão pediu. Confira a quantidade de cada item e some os preços antes de pagar.","Depois de cada troca, veja quantas moedas entraram e quantas saíram. Compare com o que você tinha antes.","Escolha um objetivo e veja o que já está guardado. Pense no quanto falta, sem confundir saldo com o tempo de espera."];
    const extra=["Quando colocar uma moeda num pote, confira que ela saiu da carteira.","Tire produtos a mais e confira se o dinheiro cobre o total. Só depois use o botão de pagar.","Se a compra usa mais dinheiro do que você tem, diminua a quantidade ou espere.","Veja a diferença entre o dinheiro guardado e o valor do seu objetivo."];
    return pair("financas:"+n,"Finanças","Aqui usamos dinheiro de brincadeira para praticar escolhas. Confira o objetivo e o valor que você tem.",[directions[n]||"Olhe o valor disponível antes de escolher.",extra[n]||"Faça uma escolha e confira o que mudou."]);
  };
  const wheat = () => pair("trigo","Trigo no tabuleiro","Cada casa recebe o dobro da anterior. O acumulado é a soma de todas as casas que já passaram.",["Se a primeira tem 1 grão e a segunda tem 2, o acumulado até a segunda é 1 + 2. Compare isso com os grãos da próxima casa.","Dobre só os grãos da casa anterior. Depois some os novos grãos ao total acumulado."]);
  const routes = {
    inicio:()=>pair("inicio","Início","Quer aprender a mexer uma peça? Vá em Aprender. Se já quiser praticar, escolha Jogar ou Mundos.",["Escolha uma atividade e me chame de novo quando quiser ajuda."]),
    jogar:()=>pair("jogar","Partida","Toque numa peça sua para ver as casas permitidas. Posso olhar o tabuleiro se você pedir uma dica ou disser de onde para onde quer mover.",["Veja qual lado está na vez. Escolha uma peça desse lado e confira as casas marcadas."]),
    mundos:()=>pair("mundos","Mundos","Escolha o que quer praticar: linhas e colunas em Matrizes, pistas em Lógica ou moedas em Finanças.",["Comece por um desafio curto. Você pode voltar e escolher outro sem perder o que fez."]),
    escola:school,quiz,aventura:mission,"matrix-lab":matrix,logica:logic,financas:finance,
    historia:()=>pair("historia","História","Leia um quadro por vez e veja em que ordem os acontecimentos são contados.",["Pergunte o que mudou entre um quadro e o seguinte. A historinha do trigo é uma lenda, não uma prova de como o xadrez nasceu."]),
    historias:()=>pair("historias:"+read("#tabs .on"),"Historinhas","Escolha uma historinha. Toque em Próxima jogada e observe de onde a peça saiu e onde parou.",["Volte uma jogada e compare os dois tabuleiros. O que a peça mudou ou passou a proteger?","No roque, veja como rei e torre mudam de lugar na mesma jogada. Nas outras aberturas, procure quem disputa o centro."]),
    pecas:()=>pair("pecas","Peças","Escolha uma peça e pergunte como ela anda, por exemplo: “Como a torre anda?”",["Compare uma peça que anda em linha reta e outra que anda na diagonal. Depois teste na Escolinha ou numa partida."]),
    reino:()=>pair("reino","Reino Bagunçado","Leia os quadrinhos em ordem e veja como cada personagem ajuda com o que sabe fazer.",["Essa é uma história inventada. Para ver as regras de verdade, compare as peças na Escolinha."]),
    adultos:()=>pair("adultos","Pais e professores","Esta área é para os adultos acompanharem o que foi praticado e escolherem uma atividade em família ou na escola.",["As marcações mostram o progresso neste aparelho, não uma nota nem uma avaliação formal."]),
    privacidade:()=>pair("privacidade","Privacidade","Não precisa escrever seu nome, seu endereço ou sua senha para usar minha ajuda.",["Se ficar com dúvida sobre o que compartilhar, pergunte a um adulto de confiança."]),
    direitos:()=>pair("direitos","Informações para responsáveis","Peça a um adulto para ler essa parte com você, se quiser saber mais sobre os cuidados do jogo.",["Você pode voltar para Aprender para praticar sem informar dados."])
  };
  let last="",cursor=0;
  function active(qs=""){
    let hash=location.hash.slice(1);try{hash=decodeURIComponent(hash)}catch(_){hash="";}
    const el=document.getElementById(hash);
    let page=el?.closest("body > section")?.id||hash||"inicio";
    if((page==="historia"&&(/trigo|graos|acumulado|dobro/.test(qs)||hash==="wheat-lab")))return wheat();
    if(page==="inicio"){
      const game=q("#pg"); if(visible(game)){const rect=game.getBoundingClientRect();if(rect.bottom>100&&rect.top<innerHeight/2)page="jogar";}
    }
    return (routes[page]||routes.inicio)();
  }
  function intent(s){
    if(/^(?:mais uma|outra) (?:dica|pista)$|^(?:nao entendi|pode repetir|de novo|mais uma explicacao)$|^(?:por que|porque) (?:eu )?errei$/.test(s))return "next";
    if(/^(?:(?:peao(?: valente)?)[, ]+)?(?:me ajuda(?: aqui| nessa| com isso)?|me ajude(?: aqui| nessa| com isso)?|socorro no jogo|ajuda|dica|pista|(?:me (?:da|de)|quero|preciso de) (?:uma )?(?:dica|pista|ajuda)|como eu faco|como faco|o que eu faco|por onde comeco|estou travado|nao consigo|como (?:joga|jogar|funciona|passa|passar) (?:aqui|nesta (?:fase|atividade)|nessa (?:fase|atividade)|esta (?:fase|atividade)|essa (?:fase|atividade)))$/.test(s))return "help";
    const subject=/\b(esta|essa|este|esse|nesta|nessa|aqui|atividade|desafio|missao|fase|exercicio)\b/;
    if(subject.test(s)&&/^(?:como (?:comeco|eu comeco|passo|eu passo|faco|eu faco)|o que (?:eu )?(?:faco|preciso fazer)|me ajuda|estou travad[ao]|nao consigo)/.test(s))return "help";
    return "";
  }
  function answer(s,board){
    const type=intent(s),ctx=active(s);
    if(!type){
      if(ctx.id==="trigo"&&/\b(dobro|acumulado|trigo)\b/.test(s))return ctx.start+" "+ctx.hints[0];
      return null;
    }
    if(ctx.id!==last){last=ctx.id;cursor=0;}
    if(ctx.id==="jogar"&&type==="help")return board("dica")||ctx.start;
    if(type==="next"){cursor=Math.min(cursor+1,ctx.hints.length-1);return ctx.hints[cursor];}
    const start=/^(?:como|por onde|o que)/.test(s);
    if(start)return ctx.start;
    const hint=ctx.hints[cursor];if(cursor===0&&ctx.hints.length>1)cursor=1;
    return hint;
  }
  window.mmxPeaoContext={active,answer};
})();
