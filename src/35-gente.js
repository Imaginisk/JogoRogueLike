/* ===== A GENTE DO LIMIAR: quem chega, o que conta a cada volta, e o menu que leva até eles ===== */
/* [progresso mínimo, fala, resposta de quem joga]. Uma conversa nova por descida, na ordem. */
const PROSA={
crianca:[
[0,'Uma criança risca o chão com um pedaço de cal. “Você acordou. Às vezes você não acorda, fica só sentado.” Ela aponta a escada. “É por ali que você sempre vai.”','Quem é você?'],
[0,'“Eu conto. Alguém pediu para eu não perder a conta.” Ela mostra os dedos brancos. “Quando você cai, eu faço mais um.”','Quem pediu?'],
[1,'“Ficou uma luz acesa na porta. Ela viu.” Você pergunta quem. A criança olha para você como se a pergunta fosse uma piada antiga. “A de verdade.”','A de verdade?'],
[2,'“Eu não sou ela, sabe? Eu sou o que você lembra dela. Por isso eu tenho sempre a mesma idade.”','Eu me esqueci de muita coisa.'],
[3,'“Do lado de lá ela já alcança a prateleira de cima. Eu ainda peço para você pegar.” Ela ri. “Você nunca lembra qual prateleira.”','A do pote azul.'],
[4,'“Você falou do pote azul.” Ela larga a cal. “Isso não estava em mim. Isso é seu mesmo.”','Está voltando.'],
[5,'“Agora tem alguém encostado na porta. Tem a sua altura. Ele não é mau. Ele só acha que ir embora é abandonar.”','E ir embora é o quê?'],
[7,'“Quando você passar, eu sumo. Tudo bem. Lembrança some quando a coisa chega.” Ela põe a cal na sua mão. “O último risco é você que faz.”','Obrigado por contar.']],
tavo:[
[0,'“Você me soltou lá embaixo e voltou morto. Justo.” Tavo varre a sua cela com uma vassoura sem cerdas. “Eu fico por aqui, se não atrapalhar.”','Fique.'],
[0,'“Quem me prendeu foi você. Eu pedi.” Ele mostra os pulsos. “De noite eu ando dormindo até a porta e tento abrir. Você achou a corrente mais gentil que achou.”','Eu não lembro disso.'],
[0,'“O Carcereiro não é ruim. Ele tem medo do silêncio. Por isso arrasta a arma: para ter companhia.”','Vou lembrar disso.'],
[1,'“Eu ouvi a porta chamar com a voz da minha mãe. Quase fui.” Ele ri baixo. “Aí lembrei que ela nunca acertou o meu nome.”','O que ela dizia?'],
[2,'“Sonhei que eu tinha um filho. Acordei e o sonho não estava mais. Guarda um pedaço para mim: ele assobiava.”','Assobiava como?'],
[3,'“Três notas. Descendo.” Tavo assobia e para na segunda. “A terceira some toda vez.”','Continue tentando.'],
[5,'“Você voltou inteiro. Dá para ver no jeito de pisar.” Ele olha as próprias mãos. “Quando você for, deixa a corrente comigo. Eu seguro a porta por um tempo.”','Não precisa.'],
[6,'Ele assobia as três notas. Descendo. A última fica no ar. “Beno”, ele diz. “O nome dele é Beno. Eu não preciso mais da corrente.”','Beno. É um bom nome.']],
odo:[
[0,'“Achei um forno frio e uma bigorna com o meu nome.” Odo cospe na mão. “Traz brasa de guardião e eu faço a sua arma antes de você descer. Não é favor. É vício.”','Eu trago.'],
[0,'“Fui eu que fiz as trancas. Cinco. Você desenhou, eu bati. Perguntei se você queria uma chave.”','E o que eu disse?'],
[1,'“Você disse: a chave sou eu.” Ele balança a cabeça. “Eu achei que era poesia. Era só instrução.”','Eu fui claro, então.'],
[1,'“A primeira tranca acendeu. Bonito trabalho, modéstia à parte. Não faz barulho nenhum quando abre.”','Quando abre?'],
[3,'“Já tentei derreter a porta. Uma noite só, por curiosidade. O metal voltou do outro lado, frio, com um desenho de criança riscado.” Ele mostra: um sol torto.','Posso ficar com isso?'],
[4,'“Fica. Eu fiz a moldura.” O sol torto está preso num aro de cobre. “Não protege de nada. Leva assim mesmo.”','Protege, sim.'],
[5,'“Eu sei bater em aço, em ferro e em gente. Em casca, não sei. Casca não amassa. Racha.” Ele pensa. “Bata no mesmo lugar.”','No mesmo lugar.'],
[7,'“Tem uma maçaneta aqui. Fiz ontem.” Ele não olha para você. “Para o lado de dentro. Se um dia alguém quiser voltar para dizer oi.”','Eu volto para dizer oi.']],
mirela:[
[0,'“Abri filial.” Mirela já montou a barraca. “Um quarto do seu ouro sempre volta com você, reparou? É a taxa de ressurreição. Eu fico com o resto do troco.”','Isso é justo?'],
[0,'“Eu vendo o que cai dos bolsos de quem não levanta. Você é o meu melhor fornecedor.”','De nada.'],
[1,'“Sabe o que nunca caiu do seu bolso? Um botão amarelo. Você segura até morto. Tive que abrir dedo por dedo, uma vez, e devolvi.”','De que roupa era?'],
[2,'“De casaco de criança. Dá para ver pela linha.” Ela fecha uma gaveta com cuidado. “Não vendo. Já me ofereceram bem.”','Quem ofereceu?'],
[3,'“A coisa atrás da porta. Ela compra saudade, paga em qualquer moeda. Eu tenho princípios. Poucos, mas de boa qualidade.”','Obrigado, Mirela.'],
[4,'“Não me agradeça, negocie. É assim que eu sei que alguém está vivo.”','Vinte por cento.'],
[5,'“Dez, e um abraço que eu não vou anotar.” Ela anota.','Anotou.'],
[7,'“Quando você atravessar, a loja fecha. Sem cliente não há comércio.” Ela tira o botão amarelo da gaveta. “Costure bem. A linha é cortesia.”','Eu costuro.']],
osvaldo:[
[1,'“Boa noite! Me disseram que aqui treina-se. Trouxe a minha espada e nenhuma expectativa.” Osvaldo saúda o boneco de palha. O boneco ganha.','Bem-vindo.'],
[1,'“Descobri que estou morto. Ninguém me avisou. Tinha um clima, mas ninguém falava.”','Sinto muito.'],
[2,'“Tudo bem! Fiz uma lista de vantagens. Não sinto frio. Não sinto fome. Não acho as minhas chaves, mas também não acho a porta.”','E desvantagens?'],
[3,'“Lembrei de uma mulher rindo num barco. Não sei se é minha lembrança ou se veio com o fêmur.”','O fêmur é seu?'],
[4,'“Era emprestado. Devolvi. O dono ficou emocionado, na medida do que um monte de ossos fica.”','Você é um bom sujeito.'],
[5,'“Sonhei que remava. Esqueletos não sonham, eu li isso. Então ou o livro errou, ou eu.”','O livro errou.'],
[6,'“O nome dela é Dora. Ela tinha medo de água e entrou no barco assim mesmo. Porque eu pedi.” Ele fica quieto, o que é raro. “Isso é coisa de gente viva, não é?”','É. É, sim.']],
ilse:[
[2,'“Eu copiava o seu mapa. Agora ele muda sozinho.” Ilse abre três folhas iguais e diferentes. “A masmorra se redesenha quando você cai. Ela aprende. Eu também. Tenho encomendas, se quiser um motivo a mais.”','Quero.'],
[2,'“Cada andar é uma noite sua. O brejo é a noite da febre. O cemitério é a noite do corvo. Você desenhou os lugares onde teve medo.”','E a cripta?'],
[3,'“A cripta é a noite em que você trancou a porta de casa, por dentro, para ela não ver você chorando.” Ela dobra o mapa. “Desculpe. Mapas são indiscretos.”','Continue.'],
[4,'“Falta desenhar um cômodo. Fica depois do salão da Rainha. Tem uma mesa, duas cadeiras, um pote azul. Eu não consigo medir as paredes.”','Eu sei quanto medem.'],
[5,'“Então me diga.” Você diz. Ela escreve, e a tinta não some. É a primeira coisa que ela desenha que fica no lugar.','Ficou bom.'],
[6,'“Terminei o mapa. Pela primeira vez o caminho sai do papel.” Ela assina com o seu nome e risca. Depois assina com o dela.','Agora é seu.']]};
const LUGAR={crianca:[2.1,-10.6,()=>1],tavo:[-11.2,.4,c=>c.desc>=1],odo:[-10.4,-11.5,c=>c.desc>=2],mirela:[9.4,-5.2,c=>c.desc>=3],osvaldo:[5.4,3.4,c=>ATO()>=1],ilse:[11.5,-10.6,c=>ATO()>=2]};
const proxima=id=>{const c=CP(),s=c.npc[id]||(c.npc[id]={i:0,d:-1}),L=PROSA[id],q=L[s.i];return q&&q[0]<=ATO()&&s.d!==c.desc?q:null};
/* quem derrubou você: Tavo sempre tem um palpite */
const PALP={'g:um_cripta':'“O Carcereiro bate duas vezes seguidas. Role no segundo golpe, para dentro, não para trás.”','g:cera':'“Irmã Cera não gosta de gente perto. Os três disparos deixam um buraco no meio: ande para a frente.”','g:um_brejo':'“O Rei Coaxo avisa quando vai pular: ele se abaixa. Saia da sombra e bata quando ele cair.”','g:rata':'“Mãe Rata corre em linha reta. Espere, saia de lado, e ela passa ofegando.”','g:um_luar':'“Dona Corva some e aparece nas suas costas. Quando ela sumir, role.”','g:cavdono':'“O Cavaleiro bate no chão em dois círculos. O segundo é maior. Não volte cedo.”','g:um_ermo':'“Sir Ombro investe reto. Deixe ele bater na parede do ar e puna.”','g:colheita':'“A Colheita chove em cima de onde você está. Não pare de andar.”','g:um_corte':'“A Rainha bate três vezes. O terceiro demora. É nele que todo mundo cai.”','g:casca':'“Ele luta como você. Então faça o que você nunca faz: espere.”'};
function prosa(n){const c=CP(),id=n.id,s=c.npc[id]||(c.npc[id]={i:0,d:-1}),L=PROSA[id],q=proxima(id),N=n.name,volta=()=>prosa(n),bye={t:'Até já',f:()=>UI.close()};
 const serv={odo:{t:'Ver a forja',f:()=>UI.forja(volta)},mirela:{t:'Ver a barraca',f:()=>UI.barraca(volta)},ilse:{t:'Ver as encomendas',f:()=>UI.encomenda(volta)},tavo:c.ult&&!c.ult.cheg&&{t:`Falar de ${c.ult.quem.split(',')[0]}`,f:()=>UI.talk(N,PALP[Object.keys(PALP).find(k=>BESTA().some(b=>b[0]===k&&c.ult.quem.startsWith(b[1].n.split(',')[0])))]||'“Esse eu não conheço de perto. Mas todo mundo aqui ofega depois de bater. Espere o ofego.”',[{t:'Voltar',f:volta},bye])},crianca:{t:'Quantos dias são?',f:()=>UI.talk(N,`“${extenso(dia())[0].toUpperCase()+extenso(dia()).slice(1)}.” Ela não precisa olhar para a parede.`,[{t:'Voltar',f:volta},bye])},osvaldo:{t:'Treinar no boneco',f:()=>UI.talk(N,'“Ele não revida! É um avanço.” Bata no boneco de palha à vontade: ele mostra o dano e não quebra.',[bye])}}[id];
 if(q){s.i++;s.d=c.desc;saveMeta();if(n.sin){worldG.remove(n.sin);n.sin=null}const fim=s.i>=L.length;return UI.talk(N,q[1],[{t:q[2],f:()=>{if(fim){META.risco+=8;saveMeta();toast(`A história de ${N.split(/[ ,]/)[0]} está completa: +8 riscos`,'#e3c26b');sfx('level')}serv?UI.talk(N,{odo:'O forno está aceso.',mirela:'As gavetas estão abertas.',ilse:'Ela espera com a pena na mão.',tavo:'Ele encosta na vassoura.',crianca:'Ela volta a riscar.',osvaldo:'Ele ajeita a mandíbula.'}[id],[serv,bye]):UI.close()}}])}
 const esp=id==='crianca'?'“Hoje eu já falei tudo. Volta quando cair.”':id==='tavo'?'“Varri. Pode sujar.”':id==='odo'?'“Brasa. Traga brasa.”':id==='mirela'?'“Moeda ou conversa. Conversa acabou.”':id==='osvaldo'?'“Estou ganhando do boneco. Ele não sabe ainda.”':'“A tinta está secando.”';
 UI.talk(N,s.i>=L.length?{crianca:'“Eu estou aqui. Até você não precisar.”',tavo:'Ele assobia três notas enquanto varre.',odo:'“A maçaneta está pronta. Quando quiser.”',mirela:'“Cliente antigo não paga conselho. Paga o resto.”',osvaldo:'“Bom dia! Ou boa noite. Dora dizia que tanto faz.”',ilse:'“O mapa está pronto. Falta só você andar nele.”'}[id]:esp,[serv,bye])}
function povoa(){const c=CP();for(const id in LUGAR){const[x,z,q]=LUGAR[id];if(!q(c))continue;NPC.spawn(id,x,z);const n=W.npcs[W.npcs.length-1];n.it.f=()=>prosa(n);n.r.g.rotation.y=.78;if(proxima(id)){const m=new T.Mesh(cached('centelha',()=>new T.SphereGeometry(.17,20,16)),centM(0xffd070));m.userData.keep=1;m.scale.setScalar(.8);const s=new T.Sprite(sprMat(0xffc050,.5));s.scale.setScalar(1.1);m.add(s);m.position.set(x,2.8*n.s+.3,z);worldG.add(m);n.sin=m}if(!c.npc[id]?.v){c.npc[id]={...(c.npc[id]||{i:0,d:-1}),v:1};if(id!=='crianca')later(4.4,()=>toast(`${n.name.split(/[ ,]/)[0]} agora mora no Limiar`,'#8ac4f0'))}}}
/* mapa do Limiar: letras dos lugares */
{const m0=HUD.map;HUD.map=function(){m0.call(this);if(!W?.limiar)return;const c=mapC,S=316,k=S/2/21,f=[Math.sin(G.yaw),Math.cos(G.yaw)];for(const o of It){const L={cela:['#e8dcc0','C'],porta:['#ffd070','P'],nos:['#ff8a4a','N'],espelho:['#9ad8ff','E'],diario:['#8affd0','D'],portal:['#7ac8ff','↓']}[o.k];if(!L)continue;const dx=o.x-P.x,dz=o.z-P.z;let x=(-dx*f[1]+dz*f[0])*k,y=-(dx*f[0]+dz*f[1])*k;const d=Math.hypot(x,y);if(d>S/2-24){x*=(S/2-24)/d;y*=(S/2-24)/d}c.font='800 26px "Alegreya Sans",sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=6;c.strokeStyle='#0a0708';c.strokeText(L[1],S/2+x,S/2+y);c.fillStyle=L[0];c.fillText(L[1],S/2+x,S/2+y)}}}
/* dicas do Limiar; as outras só valem na masmorra */
for(const k in DIC)if(k!=='andar'){const f=DIC[k][1];DIC[k][1]=()=>!W?.limiar&&f()}
DIC.limiar=[()=>TCH?'Siga a luz azul até a escada e toque em interagir para descer.':`Siga a luz azul até a escada e aperte ${K('E')} para descer.`,()=>W?.limiar&&G.t0F>5&&!CP()?.desc,()=>!W?.limiar];
DIC.parede=[()=>'Cada descida deixa riscos na parede da cela. Eles compram melhorias que ficam para sempre.',()=>W?.limiar&&META.risco>=3&&G.t0F>3,()=>!mo.classList.contains('hide')];
DIC.centelha=[()=>'Uma centelha dourada sobre alguém quer dizer conversa nova.',()=>W?.limiar&&G.t0F>14&&W.npcs?.some(n=>n.sin),()=>0];
/* ---- menu e recomeço ---- */
menuTitulo=function(){const R=$('#title .row');if(!R)return;R.innerHTML='';const s=loadSave(),c=CP(),b=(t,k,fn,sub)=>{const e=document.createElement('button');e.className='mi '+k;e.innerHTML=`<b>${t}</b>${sub?`<small>${sub}</small>`:''}`;e.onclick=()=>{audioOn();sfx('ui');fn()};R.append(e)},eu=()=>`${META.nome||'Sem nome'}, ${CLS[META.cls].n.toLowerCase()} ${RACE[META.race]?.n.toLowerCase()}`;
 if(s)b('Continuar','go',resume,`${s.P.nome?s.P.nome+', ':''}${CLS[s.P.cls].n.toLowerCase()}, acampado depois do andar ${s.floor+1}`);else if(c&&META.cls)b('Continuar','go',()=>goLimiar({de:'menu'}),`${eu()}. ${c.fix.length} de 5 trancas acesas`);
 b('Novo jogo',s||c?'':'go',()=>novoJogo(META.cls||pc,META.race||'humano'),c?'Recomeça a história do zero':'Começa com um guerreiro humano');if(!c)b('Criar personagem','',toPick,'Classe, raça e nome');if(META.abertura)b('Rever a abertura','',()=>CENA.toca(ABERTURA,{segue:null}));b('Opções','',()=>opcoes());b('Créditos','',()=>creditos(0));if(ehApp())b('Sair do jogo','',()=>window.veuApp.sair());
 $('#title').classList.toggle('cheio',!!(s||c));$('#title .fx').textContent=c?`${c.desc} ${c.desc===1?'descida':'descidas'} · ${c.cheg} ${c.cheg===1?'chegada':'chegadas'} · ${META.eco.length} de ${ECO.length} ecos · ${META.fins?.length||0} de 3 finais`:''};
novoJogo=async function(c,r){const vai=async()=>{META.cls=c;META.race=r;pr=r;clearSave();novaCampanha();if(!META.abertura){META.abertura=1;saveMeta();$('#pick').classList.add('hide');P||(P=newPlayer(c,r));await CENA.toca(ABERTURA)}$('#pick').classList.add('hide');goLimiar({de:'novo'})};
 if(CP()&&(CP().desc||loadSave())){ACT=[];UI.open(UI.hd('Começar de novo?')+`<p class="talk">Isto apaga a história em andamento: trancas, riscos, forja e conversas. Os ecos ouvidos e os finais vistos continuam.</p><div class="acts"><button class="btn go" ${A(()=>{UI.close();META.abertura=0;vai()})}>Começar do zero</button><button class="btn" ${A(()=>UI.close())}>Manter a minha história</button></div>`);return}vai()};
{const dp=drawPick;drawPick=function(k){dp(k);if(!G.doLim)$('#pick [data-g]').onclick=()=>novoJogo(k,pr)}}
/* partida guardada de versão antiga: entra na campanha sem perder riscos */
{const rs=resume;resume=function(){if(!CP()){const r=META.risco,l=META.cela;novaCampanha();META.risco=r;META.cela=l;saveMeta()}rs();P.pronto=1;P.ct||(P.ct={});recompute()}}
if(!META.c&&(META.runs>0||META.risco>0)){const r=META.risco,l=META.cela;novaCampanha();META.risco=r;META.cela=l;META.c.desc=Math.min(6,META.runs);saveMeta()}
