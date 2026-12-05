(() => {
  const $=id=>document.getElementById(id);
  if(!$("piloto-form"))return;
  const key="mmx-pilot-summary-v1",format="mmx-pilot-v1",max=500;
  const labels={
    didatica:{title:"A aula ajudou?",values:{sim:"Sim",parte:"Em parte",nao:"Ainda não",pular:"Sem resposta"}},
    trava:{title:"Onde ficou difícil?",values:{nenhuma:"Fluiu bem",escola:"Escolinha",jogar:"Partida",peao:"Conversa com o Peão",navegacao:"Menu e navegação",som:"Voz e som",mundos:"Outras atividades em Mundos",pular:"Sem resposta"}},
    retorno:{title:"Usaria de novo?",values:{sim:"Sim",talvez:"Talvez",nao:"Ainda não",pular:"Sem resposta"}}
  };
  const token=/^[a-f0-9]{32}$/;
  const categories=Object.keys(labels);
  const empty=()=>({ids:[],aulas:0,trilha:0,opinioes:Object.fromEntries(categories.map(k=>[k,Object.fromEntries(Object.keys(labels[k].values).map(v=>[v,0]))]))});
  function has(obj,key){return Object.prototype.hasOwnProperty.call(obj,key);}
  function clean(raw){
    if(!raw||typeof raw!=="object"||Array.isArray(raw)||Object.keys(raw).length!==4||raw.formato!==format||typeof raw.recibo!=="string"||!token.test(raw.recibo)||!Number.isInteger(raw.aulas)||raw.aulas<0||raw.aulas>2)return null;
    const input=raw.opinioes;if(!input||typeof input!=="object"||Array.isArray(input)||Object.keys(input).length!==categories.length)return null;
    if(categories.some(k=>!has(input,k)||typeof input[k]!=="string"||!has(labels[k].values,input[k])))return null;
    return {recibo:raw.recibo,aulas:raw.aulas,opinioes:Object.fromEntries(categories.map(k=>[k,input[k]]))};
  }
  function readPanel(){
    const base=empty();
    try{
      const v=JSON.parse(localStorage.getItem(key));
      if(!v||!Array.isArray(v.ids)||v.ids.length>max||!v.ids.every(id=>typeof id==="string"&&token.test(id))||new Set(v.ids).size!==v.ids.length)return base;
      const n=v.ids.length;
      if(!Number.isInteger(v.aulas)||v.aulas<0||v.aulas>n*2||!Number.isInteger(v.trilha)||v.trilha<0||v.trilha>n)return base;
      for(const k of categories){
        let total=0;
        for(const value of Object.keys(labels[k].values)){
          const count=v.opinioes?.[k]?.[value];if(!Number.isInteger(count)||count<0||count>n)return base;
          total+=count;
        }
        if(total!==n)return base;
      }
      return v;
    }catch(_){return base;}
  }
  let panel=readPanel(),example=false,lastExport=null,busy=false;
  const progress=()=>{
    try{
      const v=JSON.parse(localStorage.getItem("mmx-resume-v1"));
      const aulas=v?.school60?.progress;return Array.isArray(aulas)?aulas.slice(0,2).filter(x=>x?.done===true).length:0;
    }catch(_){return 0;}
  };
  function add(panel,r){
    panel.ids.push(r.recibo);panel.aulas+=r.aulas;if(r.aulas===2)panel.trilha++;
    for(const k of categories)panel.opinioes[k][r.opinioes[k]]++;
  }
  function sample(){
    const demo=empty();
    add(demo,{recibo:"exemplo-1",aulas:2,opinioes:{didatica:"sim",trava:"nenhuma",retorno:"sim"}});
    add(demo,{recibo:"exemplo-2",aulas:1,opinioes:{didatica:"parte",trava:"escola",retorno:"sim"}});
    add(demo,{recibo:"exemplo-3",aulas:0,opinioes:{didatica:"nao",trava:"navegacao",retorno:"talvez"}});
    return demo;
  }
  function render(){
    const v=example?sample():panel;
    $("piloto-modo").textContent=example?"Exemplo com dados inventados. Não conta no seu painel.":panel.ids.length?"Totais dos arquivos que você importou.":"Sem resumos recebidos. Importe um arquivo ou veja um exemplo.";
    $("piloto-exemplo").textContent=example?"Voltar aos resultados reais":"Ver exemplo";
    $("piloto-total").textContent=String(v.ids.length);
    $("piloto-aulas").textContent=v.aulas+" / "+(v.ids.length*2);
    $("piloto-trilha").textContent=String(v.trilha);
    $("piloto-limpar").disabled=!panel.ids.length||example;
    const root=$("piloto-distribuicao");root.replaceChildren();
    for(const k of categories){
      const article=document.createElement("article"),head=document.createElement("h4"),list=document.createElement("ul");
      head.textContent=labels[k].title;article.append(head,list);
      for(const [value,name] of Object.entries(labels[k].values)){
        const n=v.opinioes[k][value];
        if(!n)continue;
        const li=document.createElement("li");li.textContent=name+": "+n;list.append(li);
      }
      if(!list.childElementCount){const li=document.createElement("li");li.textContent="Nenhuma resposta";list.append(li);}
      root.append(article);
    }
  }
  function save(){try{localStorage.setItem(key,JSON.stringify(panel));return true;}catch(_){return false;}}
  function updateProgress(){$("piloto-progresso").textContent="Aulas do peão concluídas neste navegador: "+progress()+" de 2.";}
  function revealTarget(){
    const target=window.location.hash.slice(1);if(target==="teste-piloto"||target==="painel-testes")$(target).open=true;
    updateProgress();
  }
  $("teste-piloto").addEventListener("toggle",updateProgress);
  window.addEventListener("hashchange",revealTarget);
  $("piloto-form").addEventListener("submit",event=>{
    event.preventDefault();
    if(!$("piloto-adulto").checked)return;
    const f=new FormData(event.currentTarget),aulas=progress();
    const opinioes=Object.fromEntries(categories.map(k=>{const v=f.get(k);return [k,typeof v==="string"&&has(labels[k].values,v)?v:"pular"];}));
    const fingerprint=JSON.stringify([aulas,opinioes]);
    if(lastExport?.fingerprint!==fingerprint){
      const bytes=crypto.getRandomValues(new Uint8Array(16));lastExport={fingerprint,id:Array.from(bytes,x=>x.toString(16).padStart(2,"0")).join("")};
    }
    const payload={formato:format,recibo:lastExport.id,aulas,opinioes};
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
    const link=document.createElement("a");link.href=url;link.download="feedback-mundo-magico.json";document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),3000);
    $("piloto-export-status").textContent="Resumo pronto. O jogo não enviou o arquivo. Você pode compartilhá-lo com o Cleiton.";
  });
  $("piloto-importar").addEventListener("change",async event=>{
    if(busy)return;
    busy=true;const input=event.currentTarget,items=Array.from(input.files||[]).slice(0,50),selected=input.files?.length||0;input.disabled=true;
    let added=0,duplicate=0,invalid=0,full=0;
    try{
      for(const file of items){
        try{
          const r=file.size<=8192?clean(JSON.parse(await file.text())):null;
          if(!r){invalid++;continue;}
          if(panel.ids.includes(r.recibo)){duplicate++;continue;}
          if(panel.ids.length>=max){full++;continue;}
          add(panel,r);added++;
        }catch(_){invalid++;}
      }
      const persisted=!added||save();example=false;render();
      $("piloto-import-status").textContent=added+" recebido(s), "+duplicate+" repetido(s), "+invalid+" inválido(s)."+(full?" O painel atingiu o limite de 500 resumos.":"")+(selected>50?" Importe no máximo 50 arquivos de cada vez.":"")+(persisted?"":" O navegador não conseguiu salvar os novos totais para a próxima sessão.");
    }finally{input.value="";input.disabled=false;busy=false;}
  });
  $("piloto-exemplo").onclick=()=>{example=!example;render();};
  $("piloto-limpar").onclick=()=>{
    if(busy||example||!panel.ids.length||!confirm("Limpar apenas os resumos e totais que você importou neste navegador? As aulas do jogo não serão apagadas."))return;
    try{localStorage.removeItem(key);}catch(_){$("piloto-import-status").textContent="Não consegui limpar o armazenamento deste navegador.";return;}
    panel=empty();render();$("piloto-import-status").textContent="Totais locais limpos. Nenhuma aula foi apagada.";
  };
  revealTarget();render();
})();
