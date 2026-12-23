/* Mundo Mágico v87 — navegação, personalização e prática complementar, somente neste dispositivo. */
(()=>{"use strict";
const $=id=>document.getElementById(id),nav=document.querySelector("body > nav[aria-label='Navegação principal']"),hero=document.querySelector("body > header.hero");
const host=$("personalizar-reino"),practice=$("treino-reforco"),account=$("perfil-reino"),subs=$("planos-reino");
if(!nav||!hero||!host||!practice||!account||!subs||!window.Personalize||!window.Lessons)return;
const {companions,options:avatarOptions,defaults,normalizeAvatar,avatarHTML,randomAvatar,presets}=window.Personalize,{lessons,pieceNames,accepted,answer,legalMoves}=window.Lessons;
const scenes=[["magic","Reino Mágico","🏰"],["forest","Floresta Encantada","🌿"],["ocean","Reino dos Oceanos","🌊"],["royal","Castelo Real","👑"],["space","Galáxia do Xadrez","🚀"],["sun","Reino Solar","☀️"]];
const roles=[["crianca","Criança","🧒"],["responsavel","Pai, mãe ou responsável","👨‍👩‍👧"],["professor","Professor","🎓"],["treinador","Treinador","🏅"],["escola","Escola ou instituição","🏫"],["adulto","Jogador adulto","♟️"]];
function read(key,alt){try{return localStorage.getItem(key)??alt}catch{return alt}}
function write(key,val){try{localStorage.setItem(key,val)}catch{}}
let companionId=read("mmx-companion","peao");if(!companions.some(c=>c.id===companionId))companionId="peao";
let scene=read("mmx-design","magic");if(!scenes.some(s=>s[0]===scene))scene="magic";
let avatar;try{avatar=normalizeAvatar(JSON.parse(read("mmx-avatar","null")))}catch{avatar={...defaults}}
let role=read("mmx-perfil-local","");if(!roles.some(r=>r[0]===role))role="";
let done=Number(read("mmx-practice-progress-v2","0"));if(!Number.isInteger(done)||done<0||done>lessons.length)done=0;
let selected=false,celebration=null,advanceTimer=0,message="",toastTimer=0;
const companion=()=>companions.find(c=>c.id===companionId);
const path=id=>"#"+id;
function activePage(){const hash=(location.hash||"#inicio").slice(1);const target=$(hash),section=target?.closest("section");return section?.id||"inicio"}
function notify(text){const box=$("mmx86-status");box.textContent=text;box.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.hidden=true,3200)}
function add(html,parent){const wrap=document.createElement("div");wrap.innerHTML=html;const e=wrap.firstElementChild;parent.append(e);return e}
function buttonLink(id,text,cls=""){return '<a class="mmx-btn '+cls+'" href="#'+id+'">'+text+'</a>'}
function menuLink(id,text){return '<a href="#'+id+'">'+text+'</a>'}
function applyScene(){document.documentElement.dataset.mmxScene=scene}
function closeMenu(){drawer.hidden=true;shade.hidden=true;toggle.setAttribute("aria-expanded","false")}
function openMenu(){drawer.hidden=false;shade.hidden=false;toggle.setAttribute("aria-expanded","true");$("mmx-close").focus()}
nav.querySelectorAll(":scope > a").forEach(e=>e.hidden=true);
const toggle=add('<button type="button" class="mmx-navtoggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="mmx-drawer">☰</button>',nav);
add('<a class="mmx-navbrand" href="#inicio"><img src="peao-valente-192.png" alt=""><span>Mundo Mágico<small>DO XADREZ</small></span></a>',nav);
add('<a class="mmx-navprofile" href="#perfil-reino">👤 Meu reino</a>',nav);
const shade=add('<div class="mmx-menu-shade" id="mmx-menu-shade" hidden></div>',document.body);
const drawer=add('<aside class="mmx-drawer" id="mmx-drawer" aria-label="Menu do reino" hidden><div class="mmx-drawer-head">Explore o reino<button id="mmx-close" aria-label="Fechar menu">×</button></div>'+menuLink("inicio","🏠 Início")+menuLink("jogar","♟️ Jogar xadrez")+menuLink("aprender-reino","📚 Academia do Xadrez")+menuLink("jornada-reino","🗺️ Aventuras")+menuLink("mundos","🏆 Desafios")+'<details><summary>👤 Meu reino</summary>'+menuLink("perfil-reino","Meu perfil")+menuLink("personalizar-reino","Avatar, cenário e companheiro")+menuLink("adultos","Pais e professores")+menuLink("planos-reino","Planos em preparação")+menuLink("privacidade","Privacidade")+menuLink("direitos","Direitos e créditos")+'</details><h3 class="realm-menu-audio">Som e músicas</h3><div id="mmx-audio-mount"></div><div id="mmx-music-slot"></div><button type="button" id="mmx-update-manual" data-mmx-update>↻ Verificar atualização</button><p id="mmx-update-note" role="status" aria-live="polite"></p></aside>',document.body);
const music=$("musica-hero");if(music)$("mmx-music-slot").append(music);
const footer=add('<div class="mmx-footer" role="navigation" aria-label="Atalhos">'+[["inicio","⌂","Início"],["jogar","♞","Jogar"],["aprender-reino","▣","Aprender"],["jornada-reino","★","Aventuras"]].map(([id,ic,label])=>'<a href="#'+id+'"><span aria-hidden="true">'+ic+'</span>'+label+'</a>').join("")+'</div>',document.body);
// Keep the original tutor button (and its event handlers) in a reserved navigation slot.
const pawn=$("pf"),mobileDock=matchMedia("(max-width:640px)");
if(pawn){
 const image=pawn.querySelector("img"),label=document.createElement("span");
 label.className="mmx-pawn-label";pawn.replaceChildren(image,label);pawn.classList.add("mmx-pawn-docked");pawn.title="Conversar com o Peão Valente";
 pawn.setAttribute("aria-label","Conversar com o Peão Valente");
 const dock=()=>{const mobile=mobileDock.matches;label.textContent=mobile?"Peão":"Peão Valente";if(mobile)footer.append(pawn);else nav.append(pawn);};
 dock();mobileDock.addEventListener("change",dock);
 const measureFooter=()=>document.documentElement.style.setProperty("--mmx-footer-height",footer.getBoundingClientRect().height+"px");
 if(window.ResizeObserver)new ResizeObserver(measureFooter).observe(footer);
 window.addEventListener("resize",measureFooter);measureFooter();
}
add('<div class="mmx-status" id="mmx86-status" role="status" aria-live="polite" hidden></div>',document.body);
toggle.onclick=openMenu;shade.onclick=closeMenu;$("mmx-close").onclick=()=>{closeMenu();toggle.focus()};
drawer.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!drawer.hidden){closeMenu();toggle.focus()}});
hero.querySelectorAll(":scope > h1,:scope > p,:scope > a.btn").forEach(e=>e.classList.add("mmx-original-intro"));
const homepage=document.createElement("div");homepage.id="mmx-home";hero.prepend(homepage);
const tiles=[["jogar","play","♟","Jogar"],["aprender-reino","learn","📖","Aprender"],["jornada-reino","adventure","🧭","Aventuras"],["mundos","challenge","🏆","Desafios"],["perfil-reino","profile","🏰","Meu Reino"]];
const friends=hero.querySelector(":scope > .chars"),friendsSlot=$("realm-friends-slot");if(friends&&friendsSlot)friendsSlot.append(friends);
function renderHome(){
 homepage.innerHTML='<div class="realm-cinema"><h1 class="realm-sr">Mundo Mágico do Xadrez</h1><div class="realm-cinema-art"><img src="reino-entrada101.webp" alt="Peão Valente, Rainha, Rei, Cavalinho, Torre e Bispo recebem você no reino mágico" fetchpriority="high" width="1888" height="833"></div><div class="realm-cinema-tools" aria-label="Controles do reino"><div class="realm-cinema-player"><span id="realm-track" aria-live="polite">Música</span><button id="realm-next" type="button" aria-label="Próxima música">⏭</button><button id="realm-mute" type="button" aria-label="Ligar ou desligar música">🔊</button><button id="realm-sound" type="button" aria-label="Configurar sons">⚙</button></div><button class="realm-cinema-chat" type="button" id="realm-chat" aria-label="Conversar com o Peão Valente"><img src="personagem-peao.webp" alt="">Peão Valente</button></div><div class="realm-cinema-portals" aria-label="Escolha sua aventura">'+tiles.map(([id,cls,icon,title])=>'<a class="realm-cinema-link '+cls+'" href="#'+id+'"><span aria-hidden="true">'+icon+'</span><b>'+title+'</b></a>').join("")+'</div><div class="realm-preview"><div class="realm-preview-heading"><strong>O despertar do Peão</strong><span>Prévia da transformação · 7 s</span></div><div id="realm-preview-panel" class="realm-preview-panel"><video id="realm-preview-video" controls playsinline preload="metadata" poster="despertar-peao-poster101.jpg" aria-label="Prévia da promoção do peão à dama"><source src="o-despertar-do-peao.webm" type="video/webm"><source src="o-despertar-do-peao.mp4" type="video/mp4"></video><p id="realm-preview-status" role="status"></p></div></div></div>';
 const updateMusic=()=>{const audio=window.MMXAudio;if(!audio)return;const list=audio.playlist();$("realm-track").textContent="Música "+String(audio.currentMusic()+1).padStart(2,"0")+"/"+String(list.length).padStart(2,"0");$("realm-mute").textContent=audio.allowed("music")?"🔊":"🔇";$("realm-mute").setAttribute("aria-pressed",String(!audio.allowed("music")));$("realm-next").disabled=list.length<2;};
 $("realm-next").onclick=()=>{window.MMXAudio?.nextMusic();updateMusic()};
 $("realm-mute").onclick=()=>{const a=window.MMXAudio;if(a)a.set("music",!a.allowed("music"));updateMusic()};
 $("realm-chat").onclick=()=>pawn?.click();
 const preview=$("realm-preview-video"),previewStatus=$("realm-preview-status");
 const syncPreviewAudio=()=>{preview.muted=window.MMXAudio?.allowed("music")===false||window.MMXAudio?.allowed("voice")===false};
 preview.addEventListener("play",syncPreviewAudio);preview.addEventListener("loadedmetadata",()=>{previewStatus.textContent=""});
 preview.addEventListener("error",()=>{previewStatus.textContent="Não foi possível carregar a prévia. Tente novamente com internet."});
 document.addEventListener("mmx-audio-change",syncPreviewAudio);document.addEventListener("visibilitychange",()=>{if(document.hidden)preview.pause()});window.addEventListener("hashchange",()=>preview.pause());
 $("realm-sound").onclick=()=>{openMenu();const panel=drawer.querySelector(".mmx-audio-settings");if(panel){panel.open=true;panel.querySelector("summary")?.focus();panel.scrollIntoView({block:"nearest"})}};
 homepage._updateMusic=updateMusic;updateMusic();
}
document.addEventListener("mmx-audio-change",()=>homepage._updateMusic?.());
document.addEventListener("mmx-music-track",()=>homepage._updateMusic?.());
document.addEventListener("DOMContentLoaded",()=>homepage._updateMusic?.(),{once:true});
function avatarControls(key,title){const color=["skin","hair","outfit","background","iris"].includes(key);return '<fieldset class="avatar-group"><legend>'+title+'</legend><div class="avatar-options '+(key==="style"?"avatar-hairstyles":"")+'">'+avatarOptions[key].map(v=>'<button type="button" class="avatar-choice '+(avatar[key]===v.value?'chosen':'')+(color?' swatch':'')+'" data-avatar-key="'+key+'" data-avatar-value="'+v.value+'" aria-pressed="'+(avatar[key]===v.value)+'">'+(color?'<span class="avatar-swatch" style="background:'+v.value+'"></span>':key==="style"?'<span class="avatar-hair-thumb" aria-hidden="true">'+avatarHTML({...avatar,style:v.value,accessory:"none"},"thumb")+'</span>':"")+v.name+'</button>').join("")+'</div></fieldset>'}
function avatarPresets(){return '<fieldset class="avatar-group"><legend>Comece com um modelo</legend><div class="avatar-presets">'+presets.map((a,i)=>'<button type="button" class="avatar-preset" data-preset="'+i+'" aria-label="Escolher modelo '+(i+1)+'">'+avatarHTML(a,"thumb")+'</button>').join("")+'</div></fieldset>'}
function renderPersonal(){host.innerHTML='<h2>Meu mundo, meu jeito</h2><p>Escolha seu cenário, companheiro e avatar.</p><h3>🎨 Cenários do reino</h3><div class="mmx-scene-grid">'+scenes.map(([id,name,ic])=>'<button type="button" class="mmx-card" data-scene="'+id+'" aria-pressed="'+(scene===id)+'"><img class="mmx-scene-art" src="scene-'+id+'.webp" alt=""><strong>'+ic+' '+name+'</strong><span class="mmx-check">'+(scene===id?'✓ Em uso':'Aplicar cenário')+'</span></button>').join("")+'</div><h3>Meu companheiro</h3><p>Peão Valente é nosso protagonista. Todos podem escolher livremente um amigo.</p><div class="mmx-friend-grid">'+companions.map(c=>'<button type="button" class="mmx-card" data-companion="'+c.id+'" aria-pressed="'+(companionId===c.id)+'"><img class="mmx-character-art" src="'+c.asset+'" alt="" style="background:'+c.color+'"><strong>'+c.name+'</strong><small>'+c.trait+'</small><span class="mmx-check">'+(companionId===c.id?'✓ Escolhido':'Escolher')+'</span></button>').join("")+'</div><h3>Meu avatar</h3><div class="mmx-panel avatar-editor"><div class="avatar-preview"><div id="mmx-avatar-live">'+avatarHTML(avatar)+'</div><strong>Seu jeitinho!</strong><div class="mmx-actions"><button class="mmx-btn mmx-outline" id="mmx-random-avatar" type="button">🎲 Surpresa</button><button class="mmx-btn mmx-outline" id="mmx-reset-avatar" type="button">Restaurar</button></div></div><div class="avatar-customize">'+avatarPresets()+avatarControls("skin","Tom de pele")+avatarControls("style","Textura e penteado")+avatarControls("hair","Cor do cabelo")+avatarControls("shape","Formato do rosto")+avatarControls("eyes","Formato dos olhos")+avatarControls("iris","Cor dos olhos")+avatarControls("nose","Nariz")+avatarControls("lips","Lábios")+avatarControls("detail","Marcas da pele")+avatarControls("outfit","Roupa")+avatarControls("expression","Expressão")+avatarControls("accessory","Acessórios")+avatarControls("background","Fundo")+'</div></div><p class="mmx-note">Suas escolhas ficam neste aparelho. Não pedimos fotografias nem dados pessoais.</p>'+buttonLink("inicio","Salvar e voltar ao início")}
function saveAvatar(){write("mmx-avatar",JSON.stringify(avatar));$("mmx-avatar-live").innerHTML=avatarHTML(avatar);host.querySelectorAll("[data-avatar-key]").forEach(b=>{const {avatarKey:k,avatarValue:v}=b.dataset;const selected=avatar[k]===v;b.classList.toggle("chosen",selected);b.setAttribute("aria-pressed",selected);if(k==="style")b.querySelector(".avatar-hair-thumb").innerHTML=avatarHTML({...avatar,style:v,accessory:"none"},"thumb")});renderHome();renderAccount()}
host.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const {scene:id,companion:friend,avatarKey:key,avatarValue:value}=b.dataset;
if(scenes.some(x=>x[0]===id)){scene=id;write("mmx-design",scene);applyScene();renderPersonal();renderHome();notify("Cenário aplicado!")}
else if(companions.some(x=>x.id===friend)){companionId=friend;write("mmx-companion",friend);renderPersonal();renderHome();renderAccount();if(activePage()==="treino-reforco")renderPractice();notify(companion().name+" é seu companheiro!")}
else if(b.dataset.preset!==undefined&&presets[Number(b.dataset.preset)]){avatar={...presets[Number(b.dataset.preset)]};saveAvatar()}
else if(key&&avatarOptions[key]?.some(v=>v.value===value)){avatar={...avatar,[key]:value};saveAvatar()}
else if(b.id==="mmx-random-avatar"){avatar=randomAvatar();saveAvatar()}else if(b.id==="mmx-reset-avatar"){avatar={...defaults};saveAvatar()}});
function renderAccount(){account.innerHTML='<h2>Meu reino</h2><div class="mmx-panel">'+avatarHTML(avatar,"small")+'<h3>Meu avatar</h3><p>Companheiro: '+companion().name+'</p>'+buttonLink("personalizar-reino","Personalizar")+' <a class="mmx-btn mmx-outline" href="passaporte.html">🏅 Conquistas e certificado</a></div><h3>Quem vai usar o jogo?</h3><p>Selecione seu perfil local. Não é uma conta online.</p><div class="mmx-role-grid">'+roles.map(([id,label,ic])=>'<button class="mmx-role" data-role="'+id+'" type="button" aria-pressed="'+(role===id)+'">'+ic+' '+label+(role===id?' ✓':'')+'</button>').join("")+'</div><p class="mmx-note">Cadastro e login com senha, Google e Apple estão em preparação. Nenhum dado pessoal é solicitado aqui.</p><div class="mmx-actions">'+buttonLink("inicio","Voltar ao reino")+buttonLink("adultos","Pais e professores","mmx-outline")+buttonLink("planos-reino","Planos","mmx-outline")+'</div>'}
account.addEventListener("click",e=>{const id=e.target.closest("[data-role]")?.dataset.role;if(roles.some(r=>r[0]===id)){role=id;write("mmx-perfil-local",id);renderAccount();notify("Perfil local salvo")}})
subs.innerHTML='<h2>Planos em preparação</h2><p>Conheça a proposta para o Mundo Mágico do Xadrez. Nenhuma assinatura ou cobrança está ativa.</p>'+[["Gratuito","Aulas e desafios introdutórios, partidas e materiais básicos."],["Premium e Família","Jornada completa, acompanhamento familiar e conteúdos educativos."],["Escolas","Turmas, atividades e relatórios pedagógicos."]].map(([title,desc])=>'<div class="mmx-panel"><h3>'+title+'</h3><p>'+desc+'</p></div>').join("")+buttonLink("inicio","Voltar ao início");
const glyphs={N:"♘",B:"♗",R:"♖",K:"♔",Q:"♕",P:"♙",p:"♟"};
function board(l){let h="",b=celebration?celebration.board:l.board,v=accepted(l);for(let r=8;r>=1;r--)for(let c=0;c<8;c++){const pos="abcdefgh"[c]+r,p=b[pos],source=!celebration&&pos===l.from,goal=!celebration&&pos===l.to,valid=!celebration&&selected&&v.includes(pos);h+='<button type="button" class="mmx-square '+((c+r)%2?"dark":"light")+(source?' source':'')+(source&&selected?' sel':'')+(goal?' goal':'')+(valid?' valid':'')+(celebration&&pos===celebration.to?' success':'')+'" data-square="'+pos+'" aria-label="'+pos+(p?', '+pieceNames[p]:'')+(goal?', objetivo':'')+'">'+(p?glyphs[p]:"")+(goal?'<span class="mmx-star">★</span>':"")+(c===0?'<span class="mmx-coord">'+r+'</span>':"")+'</button>'}return h}
function renderPractice(){const c=companion(),index=celebration?celebration.index:done,l=lessons[index];if(!l){practice.innerHTML='<h2>Treino rápido</h2><div class="mmx-panel"><h3>🏆 Parabéns! 15 desafios concluídos</h3><img src="'+c.asset+'" alt="'+c.name+'" style="height:145px;max-width:100%;object-fit:contain"><p>+300 XP neste treino.</p><div class="mmx-actions"><button class="mmx-btn" id="mmx-restart" type="button">Praticar novamente</button>'+buttonLink("escola","Escolinha completa","mmx-outline")+'</div></div>';return}
practice.innerHTML='<h2>15 desafios rápidos</h2><div class="mmx-practice-wrap"><div class="mmx-practice-head"><span>Desafio '+(index+1)+' de '+lessons.length+'</span><span>⭐ '+20*done+' XP</span></div><progress class="mmx-progress" value="'+done+'" max="'+lessons.length+'" aria-label="Progresso"></progress><div class="mmx-mission '+(celebration?'mmx-reward':'')+'"><img class="mmx-mission-friend" src="'+c.asset+'" alt="'+c.name+'"><strong>'+l.title+'</strong><p>'+l.rule+'</p><p><b>'+l.goal+'</b></p><div class="mmx-feedback" role="status" aria-live="polite">'+(celebration?'🎉 Muito bem! +20 XP — próximo desafio em instantes…':message||(selected?'Toque na casa marcada.':'Toque primeiro no '+pieceNames[l.piece]+'.'))+'</div>'+(celebration?'<button class="mmx-btn" id="mmx-next" type="button">Continuar agora</button>':"")+'</div><div class="mmx-board-hold"><div class="mmx-board" aria-label="Tabuleiro de xadrez 8 por 8">'+board(l)+'</div>'+(celebration?'<div class="mmx-confetti" aria-hidden="true">'+Array.from({length:18},(_,i)=>'<i style="--x:'+((i*37)%100)+'%;--delay:'+((i%5)*.07)+'s;--color:'+['#ffcb3d','#60ddad','#bf86ff','#ff7088','#54cbff'][i%5]+'"></i>').join("")+'</div>':"")+'</div><div class="mmx-board-files">'+[..."abcdefgh"].map(x=>'<span>'+x+'</span>').join("")+'</div><div class="mmx-actions" style="margin-top:14px"><button class="mmx-btn mmx-outline" id="mmx-try-again" type="button">Tentar de novo</button>'+buttonLink("escola","Escolinha completa")+'</div><p>Treino complementar. O progresso deste treino fica neste aparelho e não altera sua jornada principal.</p></div>'}
function advance(){clearTimeout(advanceTimer);celebration=null;selected=false;message="";renderPractice()}
practice.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
if(b.id==="mmx-next"){advance();return}if(b.id==="mmx-restart"){clearTimeout(advanceTimer);done=0;write("mmx-practice-progress-v2","0");advance();return}if(b.id==="mmx-try-again"){if(celebration)advance();else{selected=false;message="";renderPractice()}return}
const pos=b.dataset.square,l=lessons[done];if(!pos||!l||celebration)return;if(pos===l.from){selected=true;message="";renderPractice();return}if(!selected){message="Primeiro toque no "+pieceNames[l.piece]+".";renderPractice();return}
if(!answer(l,pos)){message=legalMoves(l).includes(pos)?"Boa tentativa. Agora procure o objetivo da missão.":"Quase! Observe a regra e escolha uma casa marcada.";renderPractice();return}
const moved={...l.board};delete moved[l.from];moved[pos]=l.piece;celebration={index:done,to:pos,board:moved};done++;write("mmx-practice-progress-v2",String(done));selected=false;message="";renderPractice();notify("🎉 +20 XP!");window.MMXAudio?.cue("correct");advanceTimer=setTimeout(advance,1750)});
// Start the real chess engine first; then present its board immediately.
const game=$("jogar"),opponents=$("opp"),two=$("dois"),gamePlay=game?.querySelector(".play"),gameBoard=$("pg");
if(game&&opponents&&two&&gamePlay&&gameBoard){
 const choiceElements=[game.querySelector(":scope > h2"),game.querySelector(":scope > p.sub"),opponents,two.parentElement].filter(Boolean);
 choiceElements.forEach(e=>e.classList.add("mmx-match-choice"));
 const toolbar=document.createElement("div");toolbar.className="mmx-match-toolbar";toolbar.hidden=true;
 toolbar.innerHTML='<div class="mmx-match-heading"><strong id="mmx-match-label" aria-live="polite">Partida</strong><button type="button" id="mmx-match-choose">Trocar adversário</button></div><button type="button" id="mmx-match-help" aria-label="Abrir ajuda do Peão Valente">💬 Ajuda</button>';
 game.insertBefore(toolbar,gamePlay);
 const resume=document.createElement("button");resume.type="button";resume.id="mmx-match-resume";resume.className="mmx-btn";resume.textContent="Voltar à partida em andamento";resume.hidden=true;game.insertBefore(resume,gamePlay);
 let hasMatch=false;
 function showMatch(name){hasMatch=true;game.classList.add("mmx-match-active");toolbar.hidden=false;resume.hidden=true;if(name)$("mmx-match-label").textContent=name;
  requestAnimationFrame(()=>{if(game.hidden)return;const top=nav.getBoundingClientRect().height+6;const position=toolbar.getBoundingClientRect().top+window.scrollY-top;window.scrollTo({top:Math.max(0,position),behavior:"instant"});gameBoard.setAttribute("tabindex","-1");gameBoard.focus({preventScroll:true})});
 }
 game.classList.add("mmx-match-ready");
 opponents.addEventListener("click",e=>{const b=e.target.closest(".ob");if(b&&opponents.contains(b))showMatch([b.querySelector("b")?.textContent,b.querySelector("small")?.textContent].filter(Boolean).join(" · "))});
 two.addEventListener("click",()=>showMatch("Dois jogadores"));
 $("mmx-match-choose").addEventListener("click",()=>{game.classList.remove("mmx-match-active");toolbar.hidden=true;resume.hidden=!hasMatch;window.scrollTo({top:0,behavior:"instant"});opponents.querySelector("button")?.focus({preventScroll:true})});
 resume.addEventListener("click",()=>showMatch());
 $("mmx-match-help").addEventListener("click",()=>{const trigger=$("pf");if(trigger){trigger.click()}});
}
function route(){const page=activePage();document.body.dataset.mmxPage=page;const group=["escola","pecas","treino-reforco"].includes(page)?"aprender-reino":["aventura","historias","reino","historia"].includes(page)?"jornada-reino":["quiz","logica","matrix-lab","financas"].includes(page)?"mundos":page;for(const el of [...drawer.querySelectorAll("a[href^='#']"),...footer.querySelectorAll("a")]){if(el.hash==="#"+group)el.setAttribute("aria-current",group===page?"page":"location");else el.removeAttribute("aria-current")}closeMenu();if(activePage()==="treino-reforco")renderPractice()}
document.body.classList.add("mmx-v86");applyScene();renderHome();renderPersonal();renderAccount();renderPractice();route();window.addEventListener("hashchange",route);window.addEventListener("popstate",route);
})();


