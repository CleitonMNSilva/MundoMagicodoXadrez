(() => {
  const $ = id => document.getElementById(id);
  if (!$("escolinha-pratica")) return;
  const lessons = [
    {
      name: "Como o peão anda",
      rule: "O peão branco anda para a frente, na mesma coluna, se a casa estiver livre. No primeiro movimento, pode andar duas casas se as duas estiverem livres.",
      demo: {from:"e2", dest:"e3", text:"O peão vai de e2 para e3: uma casa para a frente."},
      guided: {from:"e2", dest:"e3", text:"Repita o exemplo: toque no peão em e2 e leve-o até e3."},
      solo: {from:"c4", text:"Este peão já saiu da posição inicial. Mova-o uma casa para a frente."},
      success: "Isso! O peão andou para a frente sem mudar de coluna."
    },
    {
      name: "Como o peão captura",
      rule: "O peão captura uma peça adversária uma casa na diagonal para a frente. Ele não pode capturar reto nem uma peça do mesmo lado.",
      demo: {from:"e4", dest:"d5", black:["d5"], text:"O peão branco sai de e4 e captura o peão preto em d5, na diagonal."},
      guided: {from:"e4", dest:"d5", black:["d5"], text:"Repita o exemplo: toque no peão branco em e4 e capture o peão preto em d5."},
      solo: {from:"f4", black:["e5"], white:["g5"], text:"Capture o peão preto. Cuidado: o outro peão branco é seu companheiro!"},
      success: "Isso! O peão capturou na diagonal uma peça do outro lado."
    }
  ];
  lessons.push(...[{"name":"Torre","rule":"A torre anda em linha reta, na horizontal ou vertical, sem saltar peças.","piece":"R","demo":{"from":"a1","dest":"a5","text":"Veja: de a1 até a5."},"guided":{"from":"a1","dest":"a5","text":"Repita: de a1 até a5."},"solo":{"from":"d4","dest":"g4","text":"Agora leve a peça de d4 até g4."},"success":"Muito bem! Você realizou o movimento."},{"name":"Bispo","rule":"O bispo anda na diagonal, sem saltar peças.","piece":"B","demo":{"from":"c1","dest":"f4","text":"Veja: de c1 até f4."},"guided":{"from":"c1","dest":"f4","text":"Repita: de c1 até f4."},"solo":{"from":"d4","dest":"b6","text":"Agora leve a peça de d4 até b6."},"success":"Muito bem! Você realizou o movimento."},{"name":"Cavalo","rule":"O cavalo anda em L: duas casas em uma direção e uma de lado. Pode saltar peças.","piece":"N","demo":{"from":"b1","dest":"c3","text":"Veja: de b1 até c3."},"guided":{"from":"b1","dest":"c3","text":"Repita: de b1 até c3."},"solo":{"from":"d4","dest":"f5","text":"Agora leve a peça de d4 até f5."},"success":"Muito bem! Você realizou o movimento."},{"name":"Rainha","rule":"A rainha anda em linha reta ou diagonal, sem saltar peças.","piece":"Q","demo":{"from":"d1","dest":"h5","text":"Veja: de d1 até h5."},"guided":{"from":"d1","dest":"h5","text":"Repita: de d1 até h5."},"solo":{"from":"d4","dest":"d7","text":"Agora leve a peça de d4 até d7."},"success":"Muito bem! Você realizou o movimento."},{"name":"Rei","rule":"O rei anda uma casa em qualquer direção, desde que não fique ameaçado.","piece":"K","demo":{"from":"e1","dest":"f1","text":"Veja: de e1 até f1."},"guided":{"from":"e1","dest":"f1","text":"Repita: de e1 até f1."},"solo":{"from":"d4","dest":"e5","text":"Agora leve a peça de d4 até e5."},"success":"Muito bem! Você realizou o movimento."}]);
  // Each demonstration is replayed from the same position before independent practice.
  const scene=(from,dest,text,pieces={},special="")=>({from,dest,text,pieces,special});
  function lesson(name,piece,rule,demo,solo,success){
    lessons.push({name,piece,rule,demo,guided:{...demo,text:"Sua vez! Repita de "+demo.from+" até "+demo.dest+". "+demo.text},solo,success});
  }
  lesson("Primeiro avanço","P","Da segunda linha, um peão branco pode avançar duas casas se ambas estiverem livres.",
    scene("d2","d4","De d2, passe por d3 e chegue a d4."),
    scene("b2","b4","Avance duas casas com o peão que tem caminho livre.",{e2:"P",e3:"p"}),"Você conferiu as duas casas antes de avançar!");
  lesson("Caminho bloqueado","R","A torre não salta. Para capturar, pare na primeira peça adversária do caminho.",
    scene("a3","a6","Capture em a6. A peça de a7 está atrás dela.",{a6:"p",a7:"p"}),
    scene("c4","f4","Capture o primeiro peão preto à direita.",{f4:"p",g4:"p"}),"A torre parou no primeiro alvo.");
  lesson("Salto do cavalo","N","O cavalo salta sobre as peças, mas precisa pousar em casa livre ou ocupada pelo adversário.",
    scene("b1","c3","Salte sobre a fileira de peões e capture em c3.",{a2:"P",b2:"P",c2:"P",c3:"p"}),
    scene("g1","f3","Salte em L e capture o peão preto.",{f2:"P",g2:"P",h2:"P",f3:"p"}),"Você saltou sem tirar os companheiros do lugar!");
  lesson("Promoção","P","Na última linha, escolha dama, torre, bispo ou cavalo da sua cor. Neste treino vamos usar a dama.",
    scene("b7","b8","Avance até b8 e veja a nova dama.",{},"promote"),
    scene("g7","g8","Leve o peão à última linha.",{},"promote"),"Seu peão conquistou a promoção!");
  lesson("Roque","K","Rei e torre ainda não se moveram. O caminho está livre. O rei não pode estar em xeque, passar por ataque nem terminar em xeque. Mova o rei duas casas em direção à torre.",
    scene("e1","g1","No roque curto, leve o rei a g1. A torre vai para f1.",{h1:"R",e8:"k"},"castle"),
    scene("e1","c1","Faça o roque longo com a torre da esquerda. Comece pelo rei.",{a1:"R",e8:"k"},"castle"),"As duas peças se moveram em um lance!");
  lesson("Captura en passant","P","Um peão preto acaba de avançar duas casas e parou ao seu lado. Só agora você pode capturá-lo na casa por onde passou.",
    scene("e5","d6","O peão veio de d7 para d5. Mova de e5 para d6 e retire o peão de d5.",{d5:"p"},"ep"),
    scene("c5","d6","O peão preto acabou de ir de d7 a d5. Capture de passagem.",{d5:"p"},"ep"),"Você capturou na casa de passagem!");
  lesson("Saindo do xeque","K","A torre preta ataca a coluna do rei. Saia dessa coluna sem entrar em outro ataque.",
    scene("a1","b1","Escape para a direita, até b1.",{a8:"r",h8:"k",b2:"P"}),
    scene("h1","g1","Encontre a única casa segura para o rei.",{h8:"r",a8:"k",g2:"P"}),"Seu rei está seguro!");
  lesson("Xeque-mate","Q","Mate é um xeque sem defesa. Coloque a dama ao lado do rei adversário, protegida pelo seu rei.",
    scene("g5","g7","Leve a dama a g7. O rei branco em f6 protege a dama e o rei preto não tem saída.",{f6:"K",h8:"k"}),
    scene("b4","b7","Dê mate com a dama na mesma coluna dela, na diagonal do rei preto.",{c6:"K",a8:"k"}),"Xeque-mate! O rei não é capturado. A partida termina aqui.");
  ["Mova a torre três casas à direita.","Mova o bispo duas casas na diagonal para cima e à esquerda.","Salte duas casas para a direita e uma para cima.","Leve a dama três casas para cima.","Mova o rei uma casa na diagonal para cima e à direita."].forEach((text,i)=>lessons[i+2].solo.text=text);
  const labels=["1. Veja o exemplo","2. Pratique com ajuda","3. Tente sozinho","Aula concluída"];
  const names=["demo","guided","solo"];
  const empty=()=>({current:0, progress:lessons.map(()=>({step:0,done:false}))});
  const valid=x=>x&&lessons[x.current]&&Array.isArray(x.progress)&&x.progress.length===lessons.length&&x.progress.every(p=>p&&Number.isInteger(p.step)&&p.step>=0&&p.step<=3&&typeof p.done==="boolean");
  let state=valid(resumeData.school60)?resumeData.school60:empty();
  if(!valid(resumeData.school60)&&Array.isArray(resumeData.school60?.progress)){resumeData.school60.progress.slice(0,lessons.length).forEach((p,i)=>{if(p&&Number.isInteger(p.step)&&p.step>=0&&p.step<=3&&typeof p.done==="boolean")state.progress[i]=p;});}
  if(Number.isInteger(resumeData.school60?.current)&&lessons[resumeData.school60.current])state.current=resumeData.school60.current;
  $("escola-medidor").max=lessons.length;
  const group=$("escola-aula-0").parentElement;
  lessons.slice(2).forEach((l,i)=>{const b=document.createElement("button");b.type="button";b.id="escola-aula-"+(i+2);b.textContent=l.name;group.appendChild(b);});
  let selected=false, played=false, hint=false, lock=false, scenario=null, position=[];
  let sceneEpoch=0, stepTimer=0;
  const feedback=$("escola-resposta"), next=$("escola-seguir"), aid=$("escola-pista");
  const stage=$("escola-etapa"), boardEl=$("escola-board");
  const cell=i=>boardEl.children[i];
  const board=Board(boardEl,tryMove);
  const ruleAudio=$("escola-audio-regra"),ruleButton=$("escola-ouvir-regra"),ruleStatus=$("escola-audio-status");
  const music=$("audio-tema"),musicButton=$("musica-hero");
  let playing=false,resumeMusic=false,claimedMusicButton=false,audioTurn=0,lastAutoLesson=-1;
  function stopRule(failed=false){
    if(!playing)return;
    playing=false;audioTurn++;
    window.mmxExperience?.stop();
    ruleAudio.pause();
    if(ruleAudio.readyState)ruleAudio.currentTime=0;
    if(claimedMusicButton&&musicButton)musicButton.disabled=false;
    claimedMusicButton=false;
    const resume=resumeMusic;resumeMusic=false;
    if(resume&&music)music.play().catch(()=>{});
    ruleButton.textContent="🔊 Ouvir a aula";
    ruleStatus.textContent=failed?"O áudio não abriu. A regra continua escrita acima.":"";
  }
  function playRule(){
    if(window.MMXAudio?.allowed("voice")===false)return;
    if(playing){stopRule();return;}
    document.dispatchEvent(new Event("mmx-stop-character"));
    document.dispatchEvent(new Event("mmx-stop-tutor"));
    window.mmxExperience?.stop();
    playing=true;const now=++audioTurn;
    resumeMusic=!!music&&!music.paused;if(resumeMusic)music.pause();
    claimedMusicButton=!!musicButton&&!musicButton.disabled;
    if(claimedMusicButton)musicButton.disabled=true;
    ruleStatus.textContent="";
    ruleButton.textContent="⏹ Parar áudio";
    ruleAudio.src="narracao-aula-"+(state.current+1)+".mp3?v=81";
    ruleAudio.play().catch(()=>{if(now===audioTurn)stopRule(true);});
  }
  const index=s=>(8-Number(s[1]))*8+"abcdefgh".indexOf(s[0]);
  function coord(i){return "abcdefgh"[i%8]+(8-Math.floor(i/8));}
  function persist(){remember("school60",state);}
  function current(){return state.progress[state.current];}
  function active(){return lessons[state.current];}
  function describe(){
    for(let i=0;i<64;i++){
      const p=position[i], kind=({k:"rei preto",r:"torre preta",P:"peão branco",p:"peão preto",R:"torre branca",B:"bispo branco",N:"cavalo branco",Q:"rainha branca",K:"rei branco"}[p]||"casa vazia");
      cell(i).setAttribute("aria-label",coord(i)+", "+kind+(selected&&scenario&&index(scenario.from)===i?", selecionado":""));
    }
  }
  function showMarks(last){
    const origin=scenario?index(scenario.from):-1;
    const reveal=current().step===1||hint;
    board.mark({sel:selected?origin:null,hint:current().step===0&&!played?[origin]:null,mv:selected&&reveal?allowed().map(t=>({t,cap:position[t]==="p"})):[],last:last??null});
    describe();
  }
  function allowed(){
    const from=index(scenario.from),file=from%8;
    if(scenario.dest&&(current().step===1||active().piece))return [index(scenario.dest)];
    if(state.current===0){
      const good=[];
      if(from>=8&&!position[from-8]){good.push(from-8);if(Math.floor(from/8)===6&&!position[from-16])good.push(from-16);}
      return good;
    }
    return [file>0?from-9:-1,file<7?from-7:-1].filter(t=>t>=0&&position[t]==="p");
  }
  function setText(t){feedback.textContent=t;}
  function move(t){
    const from=index(scenario.from);
    board.move(from,t);position[t]=position[from];position[from]="";
    if(scenario.special==="promote")position[t]="Q";
    if(scenario.special==="ep")position[t+8]="";
    if(scenario.special==="castle"){
      const start=t===62?63:56,end=t===62?61:59;
      position[start]="";position[end]="R";board.move(start,end);
    }
    selected=false;board.sync(position);showMarks([from,t]);
  }
  function errorCode(i){
    if(position[i]==="P")return "own-piece";
    const from=index(scenario.from),sameFile=from%8===i%8;
    if(state.current===1)return sameFile?"capture-straight":"capture-angle";
    if(!sameFile)return "walk-diagonal";
    if(i>from)return "walk-backwards";
    if(position[i]||position[from-8])return "walk-blocked";
    return "walk-distance";
  }
  function report(code){window.mmxPeaoContext?.record("escola",code);}
  function explainWrong(i){
    if(position[i]==="P")return "Esse peão é do mesmo lado que o seu. Escolha outra casa.";
    const from=index(scenario.from), sameFile=from%8===i%8;
    if(state.current===1) return sameFile?"O peão não captura reto. Procure uma peça preta uma casa na diagonal para a frente.":"Para capturar, escolha uma casa na diagonal para a frente que tenha uma peça preta.";
    if(position[i])return "A casa está ocupada. Para andar reto, o peão precisa de caminho livre.";
    if(!sameFile)return "Para andar sem capturar, o peão fica na mesma coluna.";
    if(i>from)return "O peão não volta para trás. Procure a próxima casa à frente.";
    return "Só no primeiro movimento o peão pode andar duas casas. Neste treino, escolha uma casa permitida logo à frente.";
  }
  // O Peão consulta a atividade que está na tela, não a partida que ficou em outra seção.
  window.mmxSchoolHelp=(q)=>{
    if($("escola").hidden||!scenario||!location.hash.startsWith("#escola"))return null;
    const coords=[...q.matchAll(/\b([a-h])\s*([1-8])\b/g)].map(m=>m[1]+m[2]);
    const refers=/\b(aula|exercicio|atividade|desafio|aqui|essa|esta|esse|este)\b/.test(q);
    const asksMove=/\b(mover|movo|andar|anda|ir|vou|jogar|capturar|capturo|casa|peca|destino)\b/.test(q);
    if(!asksMove||!coords.length&&!refers)return null;
    const l=active(),from=scenario.from,step=current().step;
    if(lock||step===3)return "Boa! A próxima etapa vai começar automaticamente.";
    if(step===0)return played?"Você já viu o movimento. A prática começa automaticamente em instantes.":"Primeiro veja o exemplo desta aula. "+l.rule+" Toque em Mostrar movimento ou assista ao vídeo.";
    if(coords.length>=2&&coords[0]!==from)return "Neste exercício, comece pela peça em "+from+". "+l.rule;
    if(coords.length===1&&!/\b(para|pra|ate)\b/.test(q))return coords[0]===from?"É a peça certa! "+l.rule+" "+scenario.text:"A peça que precisamos mover está em "+from+". "+l.rule;
    if(coords.length){
      const to=index(coords[coords.length-1]);
      if(allowed().includes(to))return "Sim, essa casa cumpre o objetivo desta atividade. Toque em "+from+" e depois em "+coord(to)+".";
      return "Essa casa não cumpre o objetivo deste exercício. "+l.rule+" "+scenario.text;
    }
    return "Comece tocando na peça em "+from+". "+l.rule+" "+scenario.text+" Se precisar, toque em Quero uma pista.";
  };
  function nextLesson(){
    if(state.progress.every(p=>p.done))return -1;
    const later=state.progress.findIndex((p,i)=>i>state.current&&!p.done);
    return later>=0?later:state.progress.findIndex(p=>!p.done);
  }
  function tryMove(i){
    const step=current().step;
    if(lock||step===0||step===3||!scenario)return;
    if(i===index(scenario.from)){
      if(!selected)report(null);
      selected=true;showMarks();
      setText(step===1||hint?"Agora escolha uma das casas com destaque.":"Agora escolha a casa de destino.");
      return;
    }
    if(!selected){if(state.current===7&&position[i]==="P"){setText("Há um peão na frente deste. Procure o caminho livre.");return;}report("select-first");setText("Primeiro toque na peça branca que vai se mover.");return;}
    if(!allowed().includes(i)){window.mmxExperience?.cue("retry");if(scenario.dest&&(step===1||active().piece)){setText(step===1?"Repita de "+scenario.from+" até "+scenario.dest+".":active().rule+" Tente de novo ou peça uma pista.");return;}report(errorCode(i));setText(explainWrong(i));return;}
    report(null);lock=true;move(i);window.mmxExperience?.cue("correct");const p=current();p.step=step+1;
    const epoch=sceneEpoch;
    aid.hidden=true;next.hidden=true;
    if(step===2){
      p.done=true;updateTotal();
      const target=nextLesson();
      // Save before celebrating, including the next lesson if the app closes now.
      remember("school60",{...state,current:target>=0?target:state.current});
      setText(active().success+" Você concluiu a aula! "+(target>=0?"A próxima aula começa automaticamente.":"Parabéns! Você completou todas as aulas."));
      celebrateVictory(active().name,"medal",()=>{
        if(epoch!==sceneEpoch)return;
        if(target>=0){stopRule();state.current=target;persist();}
        show(!$("escola").hidden);
      });
    }else{
      persist();
      setText(active().success+" Agora vamos tentar sozinho!");
      stepTimer=setTimeout(()=>{if(epoch===sceneEpoch)show($("escola").hidden?false:"practice");},900);
    }
  }
  function updateTotal(){
    $("escola-total").textContent=state.progress.filter(x=>x.done).length+" de "+lessons.length+" aulas concluídas";
    $("base70").textContent=$("escola-total").textContent;
    $("escola-adult-total").textContent=$("escola-total").textContent;
    $("escola-medidor").value=state.progress.filter(x=>x.done).length;
  }
  function autoRule(){if(!window.MMXAudio?.isUnlocked()||window.MMXAudio.allowed("voice")===false||$("escola").hidden||$("cinema")?.open||lastAutoLesson===state.current||playing)return;lastAutoLesson=state.current;playRule();}
  function show(focus=false){
    const anchor=focus==="practice"?window.mmxExperience?.anchor(boardEl):null;
    stopRule();sceneEpoch++;clearTimeout(stepTimer);
    const p=current(),l=active(),epoch=sceneEpoch;
    $("cinema-lesson").onclick=()=>window.filmeAula(state.current,l,()=>{
      if(epoch!==sceneEpoch||lock||current().step!==0)return;
      current().step=1;persist();show("practice");
    });
    ruleButton.hidden=false;
    played=false;selected=false;hint=false;lock=false;
    scenario=l[names[p.step]]??null;
    $("escola-aula").textContent=l.name;stage.textContent=labels[p.step];
    $("escola-regra").textContent=l.rule;
    $("escola-instrucao").textContent=scenario?(p.step===0?"Toque em Mostrar movimento para ver no tabuleiro.":scenario.text):state.progress.every(x=>x.done)?"🏆 Parabéns! Você concluiu as 15 aulas da Escola do Peão Valente. Agora pode praticar na Aventura ou revisar uma aula.":"Você concluiu esta aula. Pode revisar ou seguir.";
    updateTotal();
    lessons.forEach((_,i)=>{
      const b=$("escola-aula-"+i);
      b.setAttribute("aria-pressed",String(i===state.current));
      b.textContent=lessons[i].name+(state.progress[i].done?" ✓":"");
    });
    $("escola-exemplo").hidden=p.step!==0;
    $("escola-exemplo").textContent="Mostrar movimento";
    aid.hidden=!(p.step===1||p.step===2);
    next.hidden=p.step!==3||nextLesson()<0;
    next.textContent="Ir para a próxima aula";
    $("escola-repetir").hidden=p.step!==3;
    $("escola-missao").hidden=p.step!==3||!state.progress.every(x=>x.done);
    boardEl.hidden=!scenario;
    position=Array(64).fill("");
    if(scenario){
      for(const [sq,piece] of Object.entries(scenario.pieces||{}))position[index(sq)]=piece;
      position[index(scenario.from)]=l.piece||"P";
      for(const sq of scenario.black??[])position[index(sq)]="p";
      for(const sq of scenario.white??[])position[index(sq)]="P";
    }
    board.set(position);showMarks();
    for(let i=0;i<64;i++)cell(i).tabIndex=scenario&&i===index(scenario.from)?0:-1;
    setText("");
    queueMicrotask(autoRule);
    if(focus){
      if(focus!=="practice"){
        const tab=$("escola-aula-"+state.current);group.scrollLeft=tab.offsetLeft-group.offsetLeft-(group.clientWidth-tab.clientWidth)/2;
      }
      stage.focus({preventScroll:true});
      const ux=window.mmxExperience;
      if(ux){
        if(focus==="practice"&&scenario){if(!ux.restore(boardEl,anchor))ux.reveal($("escola-instrucao"));}
        else ux.reveal($("escola-aula"),true);
        // O leitor opcional anuncia a nova instrução; a gravação original fica no botão da aula.
      }
    }
  }
  // Advance only the demonstration that is still on screen; replay or changing lessons cancels its timer.
  function advanceDemo(epoch){
    if(epoch!==sceneEpoch||current().step!==0||!played)return;
    if($("cinema")?.open){stepTimer=setTimeout(()=>advanceDemo(epoch),350);return;}
    current().step=1;persist();show($("escola").hidden?false:"practice");
  }
  function choose(i){
    stopRule();state.current=i;persist();show(true);
  }
  listeners();
  function listeners(){
    const back=$("escola-voltar");if(back)back.onclick=()=>window.mmxExperience?.reveal($("escola-aula"),true);
    ruleButton.onclick=playRule;
    ruleAudio.addEventListener("ended",()=>stopRule());
    ruleAudio.addEventListener("error",()=>stopRule(true));
    document.addEventListener("mmx-stop-character",()=>stopRule());
    document.addEventListener("mmx-stop-tutor",()=>stopRule());
    window.addEventListener("hashchange",()=>{if($("escola").hidden){stopRule();lastAutoLesson=-1;}else queueMicrotask(autoRule);});
    document.addEventListener("mmx-audio-unlocked",()=>queueMicrotask(autoRule));
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stopRule();});
    boardEl.addEventListener("keydown",event=>{
      const indexNow=Array.prototype.indexOf.call(boardEl.children,event.target);
      const offsets={ArrowUp:-8,ArrowDown:8,ArrowLeft:-1,ArrowRight:1};
      const delta=offsets[event.key];
      if(indexNow<0||indexNow>=64||delta===undefined)return;
      event.preventDefault();
      const target=indexNow+delta;
      if(target<0||target>63||delta===-1&&indexNow%8===0||delta===1&&indexNow%8===7)return;
      cell(indexNow).tabIndex=-1;cell(target).tabIndex=0;cell(target).focus({preventScroll:true});
    });
    lessons.forEach((_,i)=>{$("escola-aula-"+i).onclick=()=>choose(i);});
    $("escola-exemplo").onclick=()=>{
      if(played)show();
      if(current().step!==0||!scenario)return;
      played=true;move(index(scenario.dest));setText(scenario.text+" Agora é sua vez! A prática começa automaticamente.");window.mmxExperience?.cue("move");
      window.mmxExperience?.speech(scenario.text);
      $("escola-exemplo").textContent="Rever movimento";next.textContent="Praticar agora";next.hidden=false;
      const epoch=sceneEpoch;stepTimer=setTimeout(()=>advanceDemo(epoch),1800);
    };
    aid.onclick=()=>{hint=true;selected=true;showMarks();setText("Veja a peça selecionada e as casas destacadas. Tente uma delas.");window.mmxExperience?.speech(feedback.textContent);};
    next.onclick=()=>{
      if(played&&current().step===0){advanceDemo(sceneEpoch);return;}
      if(lock)return;
      if(current().step===3){const target=nextLesson();if(target>=0)choose(target);}
    };
    $("escola-repetir").onclick=()=>{current().step=0;persist();show(true);};
    document.addEventListener("mmx-reset-school",()=>{state=empty();show();});
  }
  if(current().step===3){const target=nextLesson();if(target>=0){state.current=target;persist();}}
  show();
})();

function atualizarTrilhas(){
  const read=key=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
  const aulas=read('mmx-escola-guiada-2026-12-v1');
  const fases=read('mmx-jornada-mapa-piloto-v1')?.progress;
  document.getElementById('extra70').textContent=(Number.isInteger(aulas)&&aulas>=0&&aulas<=15?aulas:0)+' de 15 aulas guiadas';
  const total=Array.isArray(fases)?Math.min(1000,fases.length):0;
  document.getElementById('mapa70').textContent=total+' de 1.000 fases · '+(total*50).toLocaleString('pt-BR')+' XP';
}
atualizarTrilhas();
window.addEventListener('pageshow',atualizarTrilhas);
window.addEventListener('storage',atualizarTrilhas);

