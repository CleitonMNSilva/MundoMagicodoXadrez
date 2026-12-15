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
    const rule=read("#escola-regra"),task=read("#escola-instrucao");
    if(stage.includes("concluída"))return pair(id,"Escolinha","Você concluiu esta aula! Confira seu progresso.",[read("#escola-total")]);
    const demo=stage.includes("Veja");
    return pair(id,"Escolinha",task,[read("#escola-resposta")||rule,rule,demo?"Veja de onde a peça sai e onde ela para.":"Use o botão de pista e observe o destaque no tabuleiro."]);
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
  const matrix=()=>pair("matrix:"+mode("#matrix-world nav button")+":"+read("#matrix-world .scene h3:last-of-type"),"Matrizes","Uma linha vai de lado a lado; uma coluna vai de cima a baixo. A casa certa fica onde as duas se encontram.",["Ache a linha pedida contando de cima para baixo. Pare nela e só então conte as colunas da esquerda para a direita.","Imagine o dedo descendo pela coluna e outro cruzando pela linha. Procure o ponto em que eles se encontram."]);
  const logic=()=>{
    const n=mode("#logic-world nav button");
    if(n===0||n===4){
      const cue=read("#logic-world .robot-game output");
      const start=n===0?"Toque em uma seta. O robô anda na hora.":"Escolha as setas e toque em Executar para ver o robô andar.";
      return pair("logica:"+n+":"+cue,"Lógica",start+" "+cue,[cue||start,"Use Voltar 1 para desfazer o último passo. A lâmpada mostra um caminho."]);
    }
    const directions=["Comece no robô e imagine o primeiro passo. Cada seta anda uma casa. Não atravesse as pedras.","Leia quem poderia ter feito isso. Depois risque mentalmente quem estava em outro lugar.","Compare os dois primeiros números. Veja quanto cresceu e teste se o mesmo salto se repete até o fim.","Veja quais cores o enunciado diz que não podem ser. Elimine uma por vez.","Parta de onde a peça está e planeje uma seta por vez. Veja se a próxima casa está livre.","Separe a parte do ‘se’ da parte do ‘senão’. Aconteceu o que vem depois do ‘se’ ou não?"];
    const extra=["Antes de mandar executar, leia as setas devagar e imagine cada passo no tabuleiro.","Compare as pistas com os nomes, sem escolher só porque um nome aparece primeiro.","Descubra a regra antes de olhar as opções.","Depois de eliminar, confirme se a cor que sobrou está entre as opções.","Marque o destino mentalmente e observe as pedras perto do caminho.","Use só o caminho que corresponde ao que aconteceu hoje no enunciado."];
    return pair("logica:"+n+":"+read("#logic-world .scene > p"), "Lógica","Olhe a regra do desafio antes de testar. Vamos dividir em passos pequenos.",[directions[n]||"Leia uma pista por vez.",extra[n]||"Experimente conferir uma opção de cada vez."]);
  };
  const finance=()=>{
    const n=mode("#finance-world nav button");
    if(n===0||n===4){
      const cue=read("#logic-world .robot-game output");
      const start=n===0?"Toque em uma seta. O robô anda na hora.":"Escolha as setas e toque em Executar para ver o robô andar.";
      return pair("logica:"+n+":"+cue,"Lógica",start+" "+cue,[cue||start,"Use Voltar 1 para desfazer o último passo. A lâmpada mostra um caminho."]);
    }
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
  let last="",cursor=0,lastWritten=null;
  // Only a rule code, current activity, and hint index. No chat text or persistent attempt history.
  let mistake=null;
  const guidance={
    "select-first":["Primeiro escolha a peça que vai se mover. A casa de chegada fica para o segundo toque.","Pense em pegar uma peça com a mão: primeiro você escolhe qual peça pegar, depois onde vai colocá-la."],
    "capture-straight":["Você tentou capturar em frente. O peão só avança reto se a casa estiver vazia; para capturar, ele vai uma casa na diagonal.","Imagine um peão branco em a3. Se houver uma peça adversária em b4, ele pode capturá-la. Se estiver em a4, ela bloqueia o caminho."],
    "own-piece":["Essa peça é do mesmo lado que a sua. Uma peça branca não captura outra branca; procure uma adversária.","Num jogo em equipes, peças da mesma cor jogam do mesmo lado. Compare as cores antes de escolher a casa."],
    "capture-angle":["Na captura do peão, procure uma casa só, na diagonal e à frente, que esteja ocupada por uma peça adversária.","Desenhe um risquinho inclinado saindo da peça: ele vai uma casa para o lado e uma para a frente ao mesmo tempo."],
    "walk-diagonal":["Você foi para outra coluna. Sem capturar, o peão não muda de coluna: ele anda reto para a frente.","Imagine o peão numa trilha estreita. Para caminhar, ele fica nessa trilha; só sai dela para capturar na diagonal."],
    "walk-backwards":["Você tentou ir para trás. O peão branco avança em direção aos números maiores; o peão preto vai no sentido contrário.","Olhe os números na borda. Com as brancas, a próxima casa à frente tem um número maior, na mesma coluna."],
    "walk-blocked":["Não dá para avançar se houver uma peça bem à frente, mesmo que ela seja do outro lado.","O peão não salta obstáculos. Se a frente está ocupada, veja se existe uma captura na diagonal. Se não, tente outra peça."],
    "walk-distance":["Duas casas só no primeiro movimento do peão, se as duas estiverem livres. Depois ele avança uma por vez.","Compare dois peões: um ainda na casa inicial e outro que já saiu dela. Só o primeiro pode escolher avançar duas casas."],
    "king-in-check":["A jogada deixaria seu rei atacado. Antes de mover, veja quem ameaça o rei e escolha uma jogada que o proteja.","Você pode tirar o rei do ataque, bloquear o caminho da ameaça ou capturar quem ameaça. Nem sempre as três opções estão disponíveis."],
    "piece-move":["Essa casa não combina com o movimento da peça ou o caminho está bloqueado. Toque na peça para ver as casas permitidas.","Antes de tocar no destino, siga o caminho com os olhos. A maioria das peças não pula obstáculos; o cavalo é a exceção."],
    "quiz-coordinate":["Você pode ter trocado os dois eixos. Leia primeiro a letra da coluna e só depois o número da linha.","Por exemplo, b3 é o encontro da coluna b com a linha 3. Use o mesmo jeito de conferir a casa desta pergunta."],
    "quiz-choice":["Antes de tentar outra opção, diga para si mesmo o que a pergunta pede. Procure a alternativa que explica exatamente isso.","Elimine uma opção de cada vez: qual delas não obedece à regra que você viu no tabuleiro?"],
    "matrix-row":["A linha saiu diferente da pedida. Conte as fileiras de cima para baixo e pare na linha da missão antes de procurar a coluna.","Imagine um prédio: primeiro encontre o andar. Só depois procure a porta certa naquele andar."],
    "matrix-column":["Você achou a linha. Agora mantenha o dedo nela e conte as colunas da esquerda para a direita.","Imagine que já chegou ao andar certo: falta achar a porta. Não precisa mudar de fileira de novo."],
    "logic-wall":["Uma das setas levou para fora da grade ou esbarrou numa pedra. Confira a próxima casa antes de colocar a seta.","Imagine o robô andando uma seta por vez. Assim que o caminho parar, troque só a primeira seta que causou o problema e tente de novo."],
    "logic-goal":["As setas funcionaram, mas o robô não chegou ao tesouro. Compare a casa onde ele terminou com o destino.","Faça duas perguntas: ele precisa mudar de fila? E de coluna? Planeje um movimento de cada vez, evitando as pedras."],
    "logic-condition":["Confira a palavra que muda a decisão: o enunciado diz que aconteceu ou que não aconteceu?","No exemplo ‘se estiver sol, vou brincar fora; senão, vou ler’, leia primeiro como está o tempo. Só depois escolha um caminho."],
    "logic-sequence":["Não chute o próximo número. Descubra quanto muda de um número para o seguinte e veja se a mudança se repete.","Em 3, 6, 9, o salto é de 3 em 3. Descubra qual é o salto na sua sequência, sem copiar os números deste exemplo."],
    "market-quantity":["O carrinho ainda não corresponde ao pedido. Compare o nome e a quantidade de cada item, um por vez.","Imagine a lista ao lado do carrinho. Para cada item, pergunte: faltou algum, sobrou algum ou coloquei algo que não foi pedido?"],
    "market-budget":["Na compra, não basta o valor caber na carteira. Compare quanto sobra depois de pagar com o mínimo que a missão pede guardar.","Em um exemplo diferente, se você tem 10 moedas e gasta 4, sobram 6. Faça a mesma conta com os valores do seu carrinho."]
  };
  function record(scope,code){
    const id=active().id;
    if(id.split(":")[0]!==scope)return;
    if(lastWritten?.id===id)lastWritten=null;
    if(!code){if(mistake?.id===id)mistake=null;return;}
    if(!Object.hasOwn(guidance,code))return;
    if(mistake?.id===id&&mistake.code===code)return;
    mistake={id,code,shown:0};
  }
  window.addEventListener("hashchange",()=>{mistake=null;last="";cursor=0;lastWritten=null;});
  function resume(ctx){
    if(ctx.id.startsWith("escola:"))return "Você está na aula “"+read("#escola-aula")+"”. Etapa atual: "+read("#escola-etapa")+". "+ctx.start;
    if(ctx.id==="jogar")return "Você está na partida aberta. "+ctx.start;
    if(ctx.id.startsWith("historias:"))return "Você está em Historinhas. "+read("#story-progress")+". "+ctx.start;
    return "Você está em "+ctx.name+". "+ctx.start;
  }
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
    if(/^(?:mais|fala mais|fale mais|falar mais|pode falar mais|me fala mais|me conta mais|me explica melhor|pode explicar melhor|explica melhor|explique melhor|continua|continue|me ajuda e fala mais|me ajuda e falar mais)$|^(?:mais uma|outra) (?:dica|pista)$|^(?:(?:ainda )?nao entendi|pode repetir|me explica de novo|de novo|mais uma explicacao)$|^(?:por que|porque) (?:eu )?errei$/.test(s))return "next";
    if(/^(?:(?:peao(?: valente)?)[, ]+)?(?:me ajuda(?: aqui| nessa| com isso)?|me ajude(?: aqui| nessa| com isso)?|socorro no jogo|ajuda|dica|pista|(?:me (?:da|de)|quero|preciso de) (?:uma )?(?:dica|pista|ajuda)|como eu faco|como faco|o que eu faco|por onde comeco|estou travado|nao consigo|como (?:joga|jogar|funciona|passa|passar) (?:aqui|nesta (?:fase|atividade)|nessa (?:fase|atividade)|esta (?:fase|atividade)|essa (?:fase|atividade)))$/.test(s))return "help";
    const subject=/\b(esta|essa|este|esse|nesta|nessa|aqui|atividade|desafio|missao|fase|exercicio)\b/;
    if(subject.test(s)&&/^(?:como (?:comeco|eu comeco|passo|eu passo|faco|eu faco)|o que (?:eu )?(?:faco|preciso fazer)|me ajuda|estou travad[ao]|nao consigo)/.test(s))return "help";
    return "";
  }
  function answerText(s,board,ctx){
    if(/en passant|de passagem/.test(s))return "Se um peão avança duas casas e para ao lado do seu, você pode capturá-lo na casa por onde passou, só na resposta imediata, se seu rei ficar seguro.";
    if(/afogamento|rei afogado/.test(s))return "Sem xeque e sem nenhum lance legal para quem está na vez, a partida termina empatada. Isso é afogamento.";
    if(/boa jogada|jogada (e )?boa|jogar melhor/.test(s))return "Antes de jogar, confira três coisas. Meu rei fica seguro? O que meu adversário ameaça? Minha peça ficará protegida? Na partida, toque em Dica para comparar.";
    const type=intent(s.replace(/\s+/g," "));
    const other=/\b(matematica|matrizes|logica|dinheiro|financas|ciencia|prova|historia|portugues)\b/.test(s);
    const specific=/\b(peao|cavalo|bispo|torre|rei|dama|rainha|abertura|roque|xeque|captura|promocao)\b/.test(s);
    if(/\b(?:como (?:eu )?sei se (?:a|uma|minha) jogada e boa|como (?:faz|fazer|escolher) (?:a |uma )?boa jogada|o que (?:e|faz) uma (?:boa jogada|jogada boa))\b/.test(s)){
      return "Antes de mover, faça três perguntas: meu rei fica seguro? A outra pessoa pode capturar essa peça? O que essa jogada melhora? Por exemplo, um cavalo perto do centro costuma enxergar mais casas. Na partida, diga de qual casa quer sair e aonde quer ir que eu confiro a jogada com você.";
    }
    const orientation=/\b(?:por onde (?:eu )?(?:comeco|comecar)|o que (?:voce )?pode me ensinar|o que (?:eu )?posso aprender|como (?:eu )?(?:comeco|comecar) (?:a |no |pra |para )?(?:aprender|jogar|xadrez)|(?:me ensine|me ensina) (?:a jogar|xadrez|desde o inicio)|quero aprender (?:a jogar|xadrez))\b/.test(s)
      || /^(?:me ensina|me ensine|quero aprender|sou iniciante|nunca joguei|nao sei jogar|nao sei nada|como (?:eu )?jogo xadrez)[?.! ]*$/.test(s);
    if(orientation&&!specific&&!other){
      if(ctx.id==="jogar")return "Vamos do começo. As brancas jogam primeiro e cada lado joga uma vez. Escolha “Peão Valente · Bem fácil”, toque no peão branco em e2 e depois em e4: no primeiro movimento ele pode andar duas casas se estiverem livres. Se preferir ver um exemplo antes, vá em Aprender: lá eu mostro a jogada e deixo você tentar.";
      if(ctx.id==="inicio"||ctx.id.startsWith("escola:")||ctx.id==="pecas")return "Comece em Aprender. A primeira aula é a do cavalo: eu mostro o salto em L, depois você tenta no tabuleiro. Quando acertar, passa para o bispo. Não precisa saber jogar ainda.";
      return "Se quiser aprender xadrez do zero, toque em Aprender. Se quiser ajuda nesta tela, posso começar por aqui: "+ctx.start;
    }
    if(/^(?:onde (?:eu )?parei|de onde continuo|como continuo|continuar de onde parei)$/.test(s))return resume(ctx);
    if(!type){
      if(ctx.id==="trigo"&&/\b(dobro|acumulado|trigo)\b/.test(s))return ctx.start+" "+ctx.hints[0];
      return null;
    }
    if(ctx.id!==last){last=ctx.id;cursor=0;}
    if(mistake?.id===ctx.id){
      const hint=guidance[mistake.code][Math.min(mistake.shown,1)];mistake.shown++;
      return hint;
    }
    if(ctx.id==="jogar"&&type==="help")return board("dica")||ctx.start;
    if(ctx.id==="jogar"&&type==="next")return "Toque na peça destacada. Compare as casas que aparecem: alguma delas fica ao alcance de uma peça adversária? Procure uma casa segura antes de escolher.";
    if(type==="next"){cursor=Math.min(cursor+1,ctx.hints.length-1);return ctx.hints[cursor];}
    const start=/^(?:como|por onde|o que)/.test(s);
    if(start)return ctx.start;
    const hint=ctx.hints[cursor];if(cursor===0&&ctx.hints.length>1)cursor=1;
    return hint;
  }
  function answer(s,board){
    const ctx=active(s);
    if(/^(?:quero ouvir|ouvir|toque|toca) (?:a )?(?:sua |do peao )?apresentacao$/.test(s))return "Toque em “Ouvir apresentação” para escutar minha saudação gravada.";
    const wantsAudio=/^(?:(?:peao(?: valente)?)[, ]+)?(?:me (?:ajuda|ajude|explica|explique|responde|responda|ensina|ensine)|(?:pode )?(?:falar|ler|fala|fale|leia|explicar|responder))(?: (?:esta dica|essa dica|a dica|a resposta|isso))? (?:falando|em voz alta|por audio|por voz|com (?:a )?sua voz)$/.test(s)
      ||/^(?:(?:eu )?quero (?:ouvir|escutar)|(?:me )?deixa (?:ouvir|escutar)|pode ler) (?:a |essa |esta |sua )?(?:dica|resposta|explicacao)$/.test(s);
    if(wantsAudio){
      const text=lastWritten?.id===ctx.id?lastWritten.text:answerText("me ajuda",board,ctx);
      return "Ainda não tenho esta dica gravada com a minha voz. Por escrito: "+(text||ctx.start);
    }
    const text=answerText(s,board,ctx);
    if(text)lastWritten={id:ctx.id,text};
    return text;
  }
  window.mmxPeaoContext={active,answer,record};
})();
