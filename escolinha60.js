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
  const labels=["1. Veja o exemplo","2. Pratique com ajuda","3. Tente sozinho","Aula concluída"];
  const names=["demo","guided","solo"];
  const empty=()=>({current:0, progress:[{step:0,done:false},{step:0,done:false}]});
  const valid=x=>x&&lessons[x.current]&&Array.isArray(x.progress)&&x.progress.length===lessons.length&&x.progress.every(p=>p&&Number.isInteger(p.step)&&p.step>=0&&p.step<=3&&typeof p.done==="boolean");
  let state=valid(resumeData.school60)?resumeData.school60:empty();
  let selected=false, played=false, hint=false, lock=false, scenario=null, position=[];
  const feedback=$("escola-resposta"), next=$("escola-seguir"), aid=$("escola-pista");
  const stage=$("escola-etapa"), boardEl=$("escola-board");
  const cell=i=>boardEl.children[i];
  const board=Board(boardEl,tryMove);
  const ruleAudio=$("escola-audio-regra"),ruleButton=$("escola-ouvir-regra"),ruleStatus=$("escola-audio-status");
  const music=$("audio-tema"),musicButton=$("musica-hero");
  let playing=false,resumeMusic=false,claimedMusicButton=false,audioTurn=0;
  function stopRule(failed=false){
    if(!playing)return;
    playing=false;audioTurn++;
    ruleAudio.pause();
    if(ruleAudio.readyState)ruleAudio.currentTime=0;
    if(claimedMusicButton&&musicButton)musicButton.disabled=false;
    claimedMusicButton=false;
    const resume=resumeMusic;resumeMusic=false;
    if(resume&&music)music.play().catch(()=>{});
    ruleButton.textContent="🔊 Ouvir a regra";
    ruleStatus.textContent=failed?"O áudio não abriu. A regra continua escrita acima.":"";
  }
  function playRule(){
    if(playing){stopRule();return;}
    document.dispatchEvent(new Event("mmx-stop-character"));
    document.dispatchEvent(new Event("mmx-stop-tutor"));
    playing=true;const now=++audioTurn;
    resumeMusic=!!music&&!music.paused;if(resumeMusic)music.pause();
    claimedMusicButton=!!musicButton&&!musicButton.disabled;
    if(claimedMusicButton)musicButton.disabled=true;
    ruleStatus.textContent="";
    ruleButton.textContent="⏹ Parar áudio";
    ruleAudio.play().catch(()=>{if(now===audioTurn)stopRule(true);});
  }
  const index=s=>(8-Number(s[1]))*8+"abcdefgh".indexOf(s[0]);
  function coord(i){return "abcdefgh"[i%8]+(8-Math.floor(i/8));}
  function persist(){remember("school60",state);}
  function current(){return state.progress[state.current];}
  function active(){return lessons[state.current];}
  function describe(){
    for(let i=0;i<64;i++){
      const p=position[i], kind=p==="P"?"peão branco":p==="p"?"peão preto":"casa vazia";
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
    if(current().step===1&&scenario.dest)return [index(scenario.dest)];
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
    board.move(from,t);position[t]="P";position[from]="";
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
  function tryMove(i){
    const step=current().step;
    if(lock||step===0||step===3||!scenario)return;
    if(i===index(scenario.from)){
      if(!selected)report(null);
      selected=true;showMarks();
      setText(step===1||hint?"Agora escolha uma das casas com destaque.":"Agora escolha a casa de destino.");
      return;
    }
    if(!selected){report("select-first");setText("Primeiro toque no peão branco que vai se mover.");return;}
    if(!allowed().includes(i)){if(step===1&&scenario.dest){setText("Neste treino, repita a jogada mostrada: "+scenario.from+" até "+scenario.dest+".");return;}report(errorCode(i));setText(explainWrong(i));return;}
    report(null);lock=true;move(i);const p=current();p.step=step+1;if(step===2)p.done=true;persist();
    setText(active().success+(step===2?" Você concluiu a aula!":""));
    aid.hidden=true;next.hidden=false;next.textContent=step===2?"Ver conclusão":"Tentar sozinho";
  }
  function show(focus=false){
    const p=current(),l=active();
    ruleButton.hidden=state.current!==0;
    played=false;selected=false;hint=false;lock=false;
    scenario=l[names[p.step]]??null;
    $("escola-aula").textContent=l.name;stage.textContent=labels[p.step];
    $("escola-regra").textContent=l.rule;
    $("escola-instrucao").textContent=scenario?(p.step===0?"Toque em Mostrar movimento para ver no tabuleiro.":scenario.text):"Você demonstrou o movimento no tabuleiro. Pode repetir para treinar ou seguir.";
    $("escola-total").textContent=state.progress.filter(x=>x.done).length+" de 2 aulas concluídas";
    $("escola-adult-total").textContent=$("escola-total").textContent;
    $("escola-medidor").value=state.progress.filter(x=>x.done).length;
    lessons.forEach((_,i)=>{
      const b=$("escola-aula-"+i);
      b.setAttribute("aria-pressed",String(i===state.current));
      b.textContent=lessons[i].name+(state.progress[i].done?" ✓":"");
    });
    $("escola-exemplo").hidden=p.step!==0;
    $("escola-exemplo").textContent="Mostrar movimento";
    aid.hidden=!(p.step===1||p.step===2);
    next.hidden=p.step!==3||state.current!==0;
    next.textContent="Ir para a aula de captura";
    $("escola-repetir").hidden=p.step!==3;
    $("escola-missao").hidden=p.step!==3||!state.progress.every(x=>x.done);
    boardEl.hidden=!scenario;
    position=Array(64).fill("");
    if(scenario){
      position[index(scenario.from)]="P";
      for(const sq of scenario.black??[])position[index(sq)]="p";
      for(const sq of scenario.white??[])position[index(sq)]="P";
    }
    board.set(position);showMarks();
    for(let i=0;i<64;i++)cell(i).tabIndex=scenario&&i===index(scenario.from)?0:-1;
    setText("");
    if(focus)stage.focus({preventScroll:true});
  }
  function choose(i){
    stopRule();state.current=i;persist();show(true);
  }
  listeners();
  function listeners(){
    ruleButton.onclick=playRule;
    ruleAudio.addEventListener("ended",()=>stopRule());
    ruleAudio.addEventListener("error",()=>stopRule(true));
    document.addEventListener("mmx-stop-character",()=>stopRule());
    document.addEventListener("mmx-stop-tutor",()=>stopRule());
    window.addEventListener("hashchange",()=>{if($("escola").hidden)stopRule();});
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
      played=true;move(index(scenario.dest));setText(scenario.text);
      $("escola-exemplo").textContent="Rever movimento";next.textContent="Praticar com ajuda";next.hidden=false;
    };
    aid.onclick=()=>{hint=true;selected=true;showMarks();setText("Veja o peão selecionado e as casas destacadas. Tente uma delas.");};
    next.onclick=()=>{
      if(played&&current().step===0){current().step=1;persist();show(true);return;}
      if(lock){show(true);return;}
      if(current().step===3&&state.current===0)choose(1);
    };
    $("escola-repetir").onclick=()=>{current().step=0;persist();show(true);};
    document.addEventListener("mmx-reset-school",()=>{state=empty();show();});
  }
  show();
})();
