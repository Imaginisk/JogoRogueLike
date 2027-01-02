/* ===== SPRITES: todo corpo do jogo em pixel, desenhado por código num corpo de 16x16 =====
   Aqui só há desenho (nada de three.js): uma ficha de personagem entra, uma folha de quadros sai.
   Letras das plantas: 0-4 pano, 5-8 capa, g G Y ouro, i I J W ferro, Z z s S pele, h H F cabelo, b B N osso,
   l L M couro, x X V extra, c C D segundo extra, e olho aceso, k vazio, w branco, o O Q fogo. */
const SPR=(()=>{
const hex=c=>{if(Array.isArray(c))return c;if(typeof c==='number')return[c>>16&255,c>>8&255,c&255];c=c.replace('#','');if(c.length===3)c=c.replace(/./g,'$&$&');const n=parseInt(c,16);return[n>>16&255,n>>8&255,n&255]};
const mix=(a,b,t)=>{a=hex(a);b=hex(b);return a.map((v,i)=>v+(b[i]-v)*t)};
const lum=c=>(c[0]*.3+c[1]*.59+c[2]*.11)/255;
const sat=(c,k)=>{const l=lum(c)*255;return c.map(v=>Math.max(0,Math.min(255,l+(v-l)*k)))};
/* rampa de pixel art: a sombra puxa para o roxo, a luz puxa para o creme */
const ramp=c=>{c=sat(hex(c),1.18);const l=lum(c),k=l<.16?1.9:l<.25?1.45:1;c=c.map(v=>Math.min(255,v*k));return[mix(c.map(v=>v*.30),[34,16,52],.40),mix(c.map(v=>v*.60),[52,26,84],.22),c,mix(c.map(v=>v*1.10),[255,226,170],.28),mix(c,[255,244,214],.56)]};
const INK=[20,10,24];
const OSSO=ramp('#d8c8a4');OSSO[3]=[248,238,214];OSSO[4]=[255,252,240];
const FIRE={o:[226,84,26],O:[255,150,44],Q:[255,232,140]};
function palette(S){const P={},R=(ch,c)=>{const r=ramp(c);ch.forEach((q,i)=>{if(q)P[q]=r[i]})};
 R(['0','1','2','3','4'],S.col||'#7a5a4a');R([0,'5','6','7','8'],S.cape||S.col||'#4a3a4a');R([0,'g','G','Y'],S.gold||'#d9a441');
 {const r=ramp(S.iron||'#8a93a4');P.i=r[1];P.I=r[2];P.J=r[3];P.W=[240,244,250]}
 R(['Z','z','s','S'],S.skin||'#e0a884');R([0,'h','H','F'],S.hair||'#6a3a22');P.b=OSSO[1];P.B=OSSO[2];P.N=OSSO[3];
 R([0,'l','L','M'],S.lea||'#6a4028');R([0,'x','X','V'],S.ex||'#d8c8a4');R([0,'c','C','D'],S.ex2||'#3a2a4a');
 P.p=mix(P.s,[240,84,96],.48);P.P=mix(P.s,[110,24,40],.62);P.k=[24,13,28];P.w=[252,248,236];P.e=hex(S.eyes||'#ffb43c');P.E=mix(P.e,INK,.72);Object.assign(P,FIRE);P.r=mix(S.glow||'#9fd0ff',[60,30,90],.35);P.R=hex(S.glow||'#9fd0ff');P.T=mix(S.glow||'#9fd0ff',[255,255,255],.6);P.q=mix(S.glow||'#9fd0ff',[255,255,255],.35);P.u=[196,40,44];P.U=[255,122,96];return P}
const EMI='eoOQq';
/* ---- célula ---- */
function Cell(n,P){return{n,P,ox:n===32?0:8,oy:n===32?0:8,c:new Array(n*n).fill(null),l:new Uint8Array(n*n),m:new Array(n*n).fill(''),L:1}}
const put=(C,x,y,ch)=>{x+=C.ox;y+=C.oy;if(ch==='.'||ch===' '||x<0||y<0||x>=C.n||y>=C.n||y>C.max)return;const i=y*C.n+x;C.c[i]=C.P[ch]||[255,0,255];C.m[i]=ch;C.l[i]=C.L};
/* planta: linhas de texto, com troca de letras e recorte */
function pl(C,rows,x,y,tr,o={}){C.L++;rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){let ch=r[i];if(ch==='.')continue;if(tr&&tr[ch])ch=tr[ch];if(o.max&&y+j>o.max)continue;put(C,x+i,y+j,ch)}})}
const rm=(a,b)=>{const o={};for(let i=0;i<a.length;i++)o[a[i]]=b[i];return o};
function line(C,x0,y0,x1,y1,w,f){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1),st=Math.abs(y1-y0)>=Math.abs(x1-x0);for(let i=0;i<=n;i++){const t=i/n,x=Math.round(x0+(x1-x0)*t),y=Math.round(y0+(y1-y0)*t);for(let k=0;k<w;k++)put(C,x+(st?k:0),y+(st?0:k),f(t,k))}}
function arm(C,sx,sy,hx,hy,a,b,h,hl){C.L++;line(C,sx,sy,hx,hy,2,(t,k)=>k?b:a);C.L++;put(C,hx,hy,hl||h);put(C,hx+1,hy,h);put(C,hx,hy+1,h);put(C,hx+1,hy+1,h)}
/* ---- armas: desenhadas pelo ângulo, a partir da mão ---- */
const W=(u0,u1,v,f)=>({u0,u1,v,f});
const blade=(u,v,h=.5)=>v<-.1?'W':v<h?'J':'I';
const ARMA={
espada:(u,v,k)=>{const L=k==='sword_short'?8:k==='sword_great'||k==='greatsword'?13:k==='sword_longsword'?11:10,w=k==='sword_great'||k==='greatsword'?1.5:k==='sword_rapier'?.55:k==='sword_falchion'?(u>5?1.5:1.05):1.05,a=Math.abs(v);if(u<-2.4)return'';if(u<-1.4)return a<1?'G':'';if(u<.8)return a<.65?'L':'';if(u<2)return a<(w>1.2?3.1:2.5)?(v<0?'Y':'g'):'';if(u>L)return'';if(u>L-1.3)return a<w*.55?'W':'';return a<w?(v<-.2?'W':v<.5?'R':'I'):''},
adaga:(u,v,k)=>{const a=Math.abs(k==='dagger_curved'&&u>4?v-(u-4)*.45:v);if(u<-1.5)return'';if(u<.8)return a<.65?'L':'';if(u<1.8)return a<1.6?'G':'';if(u>6.6)return'';return a<(u>5.6?.5:.95)?(v<0?'W':'R'):''},
machado:(u,v,k)=>{const a=Math.abs(v),L=k==='axe_hand'?7:k==='axe_great'?12:10;if(u>L+.5||u<-3)return'';const d=u-(L-2.2),s=k==='axe_double'?a:v;if(Math.abs(d)<2.9&&s>.3&&s<1.2+2.6*(1-Math.abs(d)/6)){const e=s>2.5;if(s*s*.5+d*d<9.8)return e?'W':s>1.5?'R':'I'}if(a<.65)return u>L-.5?'G':v<0?'M':'L';return''},
martelo:(u,v,k)=>{const a=Math.abs(v),L=k==='hammer_great'?11:9;if(u<-3||u>L+2.6)return'';if(u>L-2&&a<(k==='hammer_great'?3.6:3))return a>2?'R':v<-.5?'J':v<1?'I':'i';return a<.65?(v<0?'M':'L'):''},
maca:(u,v,k)=>{const a=Math.abs(v),L=8.2,d=Math.hypot(u-L,v);if(u<-2)return'';if(k==='mace_spiked'&&d>1.9&&d<3.5&&(Math.abs(Math.abs(u-L)-Math.abs(v))<.5||Math.min(Math.abs(u-L),a)<.4))return'W';if(k==='mace_flanged'&&u>L-2.5&&a>1.4&&a<3.2&&Math.abs(u-L)<1.9)return v<0?'W':'R';if(d<(k==='mace_spiked'?2:2.5))return d>1.7&&k!=='mace_flanged'&&(Math.round(u+v*2)%2===0)?'W':v<-.4?'J':v<.9?'R':'i';return u<L&&a<.65?(k==='flail'&&u>3.5?(Math.round(u)%2?'J':'i'):v<0?'M':'L'):''},
lanca:(u,v,k)=>{const a=Math.abs(v);if(u<-5||u>12.5)return'';if(k==='trident'&&u>7.5){if(u<8.6)return a<2.6?'R':'';return(a<.6||Math.abs(a-2.1)<.6)&&u<(a<.6?12.5:11.5)?'W':''}if(k==='halberd'&&u>5.5&&u<9.5&&v>.4&&v<3.4-Math.abs(u-7.5)*.6)return v>2?'W':'R';if(u>9)return a<(12.9-u)*.55?(v<0?'W':'R'):'';if(u>8)return a<1.2?'G':'';return a<.6?(u>-.5&&u<1?'g':v<0?'M':'L'):''},
foice:(u,v,k)=>{const a=Math.abs(v),L=k==='sickle'?5:10;if(u<-4)return'';const cx=L-3.2,cv=2.2,d=Math.hypot(u-cx,v-cv);if(u>cx-.4&&d<4.7&&d>3&&v>-1.8&&(v<6.4))return d>4?'W':'R';if(u>L-.4)return'';return a<.6?(v<0?'M':'L'):''},
cajado:(u,v,k)=>{const a=Math.abs(v),d=Math.hypot(u-10,v);if(u<-6||u>13)return'';if(d<1.5)return d<.9?'T':'q';if(u>7.4&&d<3&&d>1.7&&(u<10.8))return k==='staff_nature'?'H':'G';return u<8.4&&a<.65?(Math.round(u)===3?'G':v<0?'M':'L'):''},
bastao:(u,v)=>{const a=Math.abs(v);if(u<-7||u>9)return'';return a<.65?(u>7||u<-5?'G':v<0?'M':'L'):''},
varinha:(u,v)=>{const a=Math.abs(v),d=Math.hypot(u-6,v);if(d<1.2)return'q';return u>-1&&u<5.2&&a<.6?(u<1?'G':'L'):''}};
const DUAL={};
function weapon(C,t,k,hx,hy,ang,o={}){const f=ARMA[t];if(!f)return;C.L++;const a=ang*Math.PI/180,c=Math.cos(a),s=-Math.sin(a),f2=o.flip?-1:1;for(let y=0;y<C.n;y++)for(let x=0;x<C.n;x++){const dx=x-C.ox-hx,dy=y-C.oy-hy,u=dx*c+dy*s,v=(-dx*s+dy*c)*f2;const ch=f(u,v,k);if(ch)put(C,x-C.ox,y-C.oy,ch)}}
/* arco, besta, tomo, alaúde: objetos com planta própria */
const BOWF=['..LM','.L.J','L..J','M..J','L..J','.L.J','..LM'],BOWS=['LLM....','J..LL..','J....L.','J....M.','J....L.','J..LL..','LLM....'];
const XB=['.L....L..','.JL..LJ..','MMMMMMMJW','..LLL....'],XBF=['LMMMMML','J..M..J','.J.M.J.','..JMJ..','...L...'];
const BOOK=['xXXXXXx','XVVXwwX','XVqVwwX','XVVXwwX','xXXXXXx'],LUTE=['.......LG','.....GLL.','.MMM.L...','MLLLM....','MLkLLM...','MLLLM....','.MMM.....'];
/* ---- cabeças ---- */
const DOME=['..tuuumd..','.tummmmmd.','.mmtmmmmd.'];
const SKIN={f:['..SSsssz..','.Sssssssz.','.ssssssss.','.sskssksz.','.sskssksz.','..zssssz..'],s:['..SSsssz..','.Sssssssz.','.ssssssss.','.sssskssk.','.sssskssk.','..zsssszz.'],b:['..SSsssz..','.Sssssssz.','.ssssssss.','.ssssssss.','.zsssssss.','..zzzzzz..']};
const MASK={f:['..NNNBBb..','.NNBBBBBb.','.NBBBBBBb.','.BkkBBkkb.','.BkkBBkkb.','.BkkBBkkb.','..bBBBBb..'],s:['..NNNBBb..','.NNBBBBBb.','.NBBBBBBb.','.BBBkkBkk.','.BBBkkBkk.','.bBBkkBkb.','..bbBBBb..'],b:['..NNNBBb..','.NNBBBBBb.','.NBBBBBBb.','.BBBBBBBb.','.BBBBBBBb.','.bBBBBBbb.','..bbbbbb..']};
const HAIR={
short:{f:['..FFHHHh..','.FHHHHHHh.','.HHFHHHHh.','.H.HH.H.h.','.h......h.'],s:['..FFHHHh..','.FHHHHHHh.','.HHFHHHHh.','.HHHh..H..','.HHh......','.hh.......'],b:['..FFHHHh..','.FHHHHHHh.','.HHFHHHHh.','.HHHHHHHh.','.hHHHHHhh.','..hhhhhh..']},
long:{f:['..FFHHHh..','.FHHHHHHh.','.HHFHHHHh.','FH.HH.H.hh','FH......hh','HH......hh','Hh......hh','.h......h.'],s:['..FFHHHh..','.FHHHHHHh.','.HHFHHHHh.','FHHHh..H..','FHHH......','HHHh......','HHh.......','hhh.......'],b:['..FFHHHh..','.FHHHHHHh.','.HHFHHHHh.','FHHHHHHHhh','FHHHHHHHhh','HHFHHHHHhh','HhHHHHHhhh','.hhHHhhhh.']},
wild:{f:['.F..FF..F.','.FFFHHFHh.','FHHHHHHHhh','HHHFHHHHHh','FH.HH.H.hh','HH......hh','.H......h.'],s:['F..FF..F..','.FFHHFHHh.','FHHHHHHHhh','HHHFHHHHHh','FHHHh..H..','HHHh......','.Hh.......'],b:['.F..FF..F.','.FFFHHFHh.','FHHHHHHHhh','HHHFHHHHHh','FHHHHHHHhh','HHHHHHHHhh','.HhHhHhhh.']},
fogo:{f:['....O.....','..O.Oo.O..','..OoQO.Oo.','.oOQQOOOo.','.OQQQQQOo.','.O.QQ.Q.O.','.o......o.'],s:['...O......','.O.Oo.O...','.OoQO.Oo..','oOQQOOOo..','OQQQQQOOo.','OQQQO..O..','.OOo......'],b:['....O.....','..O.Oo.O..','..OoQO.Oo.','.oOQQOOOo.','.OQQQQQOo.','.OQQQQQQO.','.oOQQQOOo.','..oOOOOo..']}};
const GEAR={
/* elmo aberto com crista */
elmo:{y:14,f:['....34....','...3322...','..JJIIIi..','.JJIIIIIi.','.JGGGGGGi.','.I......i.','.I......i.','.i......i.'],s:['..334.....','.33222....','..JJIIIi..','.JJIIIIIi.','.JIGGGGGi.','.IIi......','.IIi......','.iii......'],b:['....34....','...3322...','..JJ32Ii..','.JJI32IIi.','.JII32IIi.','.IIIIIIIi.','.IIIIIIii.','.iIIIIiii.']},
/* elmo fechado, fenda acesa */
fechado:{y:16,f:['..JJIIIi..','.JJIIIIIi.','.JIIIIIIi.','.IGGGGGGi.','.IkekkekI.','.IIIkkIIi.','..iIIIii..'],s:['..JJIIIi..','.JJIIIIIi.','.JIIIIIIi.','.IIGGGGGG.','.IIikekke.','.IIIIkkIi.','..iiIIIi..'],b:['..JJIIIi..','.JJIIIIIi.','.JIIIIIIi.','.IIIIIIIi.','.IIIIIIIi.','.iIIIIIii.','..iiiiii..']},
pluma:{y:12,f:['.....V....','...VVX....','..VXXXx...','...XXx....'],s:['.VV.......','VXXXV.....','XXxXXX....','x..xXx....'],b:['.....V....','...VVX....','..VXXXx...','...XXx....','....Xx....','....x.....']},
/* capuz aberto */
capuz:{y:15,f:['....77....','..877666..','.87666666.','8766555665','76......65','76......65','66......65','.66....65.'],s:['...77.....','..877666..','.87666666.','8766665566','7666......','7666......','6665......','.665......'],b:['....77....','..877666..','.87666666.','8766666665','7666666665','7666766665','6666666655','.66666655.']},
/* capuz vazio com olhos */
vazio:{y:18,f:['..kkkkkk..','..kkkkkk..','..kekkek..','..kkkkkk..','...kkkk...'],s:['..kkkkkk..','..kkkkkkk.','..kkkekke.','..kkkkkkk.','...kkkk...'],b:[]},
mago:{y:12,f:['......32..','.....332..','....4322..','...43222..','..4322221.','..GGGYGG..','3322222211','.11111111.'],s:['.33.......','..332.....','..4322....','..43222...','..4322221.','..GGGYGG..','3322222211','.11111111.'],b:['..23......','..233.....','..2234....','..22234...','.1222234..','..GGGGGG..','1122222233','.11111111.']},
mitra:{y:12,f:['....NN....','...NNBB...','..NNGGBB..','..NGGGGB..','..NNGGBb..','.YGGGGGGg.'],s:['....NN....','...NNBB...','..NNBGGB..','..NNGGGG..','..NNBGGb..','.YGGGGGGg.'],b:['....NN....','...NNBB...','..NNBBBB..','..NNBBBb..','..NNBBBb..','.YGGGGGGg.']},
galhada:{y:12,f:['.N......b.','.N.N..b.b.','.BBB..Bbb.','...B..b...'],s:['.N....b...','.N.N..b.b.','.BBB..Bbb.','...B..b...'],b:['.N......b.','.N.N..b.b.','.BBB..Bbb.','...B..b...']},
folhas:{y:16,f:['..3343221.','.32.23.21.','.2......1.'],s:['..3343221.','.32233.21.','.22.......'],b:['..3343221.','.32323221.','.2.22.211.']},
chapeu:{y:13,f:['.......wV.','......wVX.','..443322x.','.43333221.','.GGGGGGGg.','3332222211','.11111111.'],s:['.wV.......','wVX.......','xV433322..','.43333221.','.GGGGGGGg.','3332222211','.11111111.'],b:['.Vw.......','.XVw......','.x223344..','.12233334.','.gGGGGGGG.','1122222333','.11111111.']},
faixa:{y:18,f:['.32222221.'],s:['.32222221.','22........'],b:['.32222221.','....21....','...2.1....']},
asas:{y:14,f:['N...JJ...N','NN.JJII.Nb','.NJJIIIiNb','.NYGGGGgb.','.JIIWWIIi.','.I......i.','.i......i.'],s:['NN.JJ.....','NNNJJII...','.NNNIIIi..','.BNNGGGG..','.JIBIIWWi.','.IIi......','.iii......'],b:['N...JJ...N','NN.JJII.Nb','.NJJIIIiNb','.NYGGGGgb.','.JIIIIIIi.','.IIIIIIIi.','.IIIIIIii.','..iiiiii..']},
chifres:{y:13,f:['.N......b.','.NB....Bb.','..B....b..'],s:['.N....b...','.NB..Bb...','..B..b....'],b:['.N......b.','.NB....Bb.','..B....b..']},
chifrinho:{y:14,f:['.0......0.','.01....10.','..1....1..'],s:['.0....0...','.01..10...','..1..1....'],b:['.0......0.','.01....10.','..1....1..']},
oculos:{y:17,f:['.lGGllGGl.','.lqGllqGl.'],s:['.llllGGGG.','.llllqGqG.'],b:['.llllllll.','.llllllll.']},
gorro:{y:14,f:['...32.....','..33222...','.3322221..','.GGGGGGGg.'],s:['.32.......','..33222...','.3322221..','.GGGGGGGg.'],b:['.....23...','...22233..','..1222233.','.gGGGGGGG.']},
coroa:{y:14,f:['..Y.YY.Y..','..YYGGYg..','..GuGGuG..'],s:['..Y.YY.Y..','..YYGGYg..','..GGuGGu..'],b:['..Y.YY.Y..','..YYGGYg..','..GGGGGG..']},
aba:{y:13,f:['....7766....','...876665...','...7GGGG5...','.8776666655.','775555555555'],s:['...776......','...876665...','...7GGGG5...','.8776666655.','775555555555'],b:['....7766....','...876665...','...7GGGG5...','.8776666655.','775555555555']}};
const WIDE={aba:1};
const BICHO={
sapo:{x:10,y:15,f:['..SS....SS..','.SYks..SYks.','.SYksssSYks.','SSSSsssssssz','SssssssssssZ','sZZZZZZZZZZz','CDDDDDDDDDCc','.cCCCCCCCCc.'],s:['...SS..SS...','..SYksSYks..','.SSYkssYkss.','SSSsssssssss','Sssssssssssz','ssszZZZZZZZZ','sszCDDDDDDDc','.zzcCCCCCCc.'],b:['..SS....SS..','.SSsz..SSsz.','.SSsssssssz.','SSSsssssssss','SsszsssszssZ','sssssssssssz','sszssssssszz','.zzzzzzzzzz.']},
rato:{x:10,y:14,f:['.ss......sz.','sXXs....sXXz','sXXsSSsssXXz','.ssSssssssz.','..ssssssss..','..skssssks..','..skSSSSkz..','...sSxxSz...','....zwwz....'],s:['.ss..sz.....','sXXssXXz....','sXXssXXz....','.ssSssssss..','.sssssssssz.','.ssssskssks.','..sssskSSSSx','..zsssSSSSz.','...zzzzww...'],b:['.ss......sz.','sssz....sssz','ssszSSssszsz','.ssSssssssz.','..ssssssss..','..ssssssss..','..sssssssz..','...sssssz...','....zzzz....']},
vela:{x:11,y:11,f:['....Q.....','..Q.O.Q...','..O.N.O...','..N.N.N...','..NNNNBb..','.87NNBB65.','.7NNBBBB5.','76NBBBBb65','76NeBBeb65','66NeBBeb65','.66bBBb65.','..6.bb.5..'],s:['....Q.....','..Q.O.Q...','..O.N.O...','..N.N.N...','..NNNNBb..','.877NNBB..','.776NBBBB.','7766BBBBB.','7766BeBBe.','6665BeBBe.','.665bBBBb.','..65.bbb..'],b:['....Q.....','..Q.O.Q...','..O.N.O...','..N.N.N...','..NNNNBb..','.87666665.','.76666665.','7666666665','7666766665','6666666655','.66666655.','..655555..']},
corvo:{x:10,y:18,f:['..kkkkkkkk..','..kekNNkek..','..kkkNBkkk..','..kkkNBkkk..','...kkBbkk...','.....Bb.....','......b.....'],s:['..kkkkkkk...','..kkkkekkNB.','..kkkkkkNNBb','..kkkkkkk.Bb','...kkkkk...b'],b:['..66666665..','..66666665..','..66666655..','..66666655..','...666655...']},
flor:{x:10,y:14,f:['...VV..VX...','..VXXVVXXx..','.VXXXXXXXXx.','VVXXkkkkXXXx','VXXkkkkkkXXx','.XXkekkekXx.','VXXkekkekXXx','VXXkkkkkkXXx','.xXXkkkkXXx.','..xx.xx.xx..'],s:['...VV..VX...','..VXXVVXXx..','.VXXXXXXXXx.','VVXXXkkkkXXx','VXXXkkkkkkXx','.XXXkkekkex.','VXXXkkekkeXx','VXXXkkkkkkXx','.xXXXkkkkXx.','..xx.xx.xx..'],b:['...VV..VX...','..VXXVVXXx..','.VXXXXXXXXx.','VVXXxHHxXXXx','VXXxHHhhxXXx','.XXxHhhhxXx.','VXXXxhhxXXXx','VXXXXXXXXXXx','.xXXxXXxXXx.','..xx.xx.xx..']},
veu:{x:11,y:16,f:['..DDCCCc..','.DDCCCCCc.','.DCCCCCCc.','.DCCCCCCc.','.DCeCCeCc.','.DCCCCCCc.','DDCCCCCCcc','DC.CCCC.Cc','D...CC...c'],s:['..DDCCCc..','.DDCCCCCc.','.DCCCCCCc.','.DDCCCCCc.','.DDCCeCCe.','.DDCCCCCc.','DDDCCCCCc.','DDc.CCCc..','Dc...C....'],b:['..DDCCCc..','.DDCCCCCc.','.DCCCCCCc.','.DCCDCCCc.','.DCCDCCCc.','.DCDCCCCc.','DDCDCCCCcc','DCCCCCCCCc','DcCCcCCccc','.c.cc.cc..']},
caveira:{x:11,y:16,f:['..NNNBBb..','.NNBBBBBb.','.NBBBBBBb.','.NkkBBkkb.','.BkeBBekb.','.bBBkkBbb.','..BkBkBb..'],s:['..NNNBBb..','.NNBBBBBb.','.NBBBBBBb.','.NBBBkkBk.','.BBBBkeBk.','.bbBBBBkb.','...BBkBk..'],b:['..NNNBBb..','.NNBBBBBb.','.NBBBBBBb.','.NBBBBBBb.','.BBBBBBbb.','.bBBBBbbb.','..bbbbbb..']}};
/* ---- troncos (6 de largura, no meio) ---- */
const TOR={
plate:{f:['JJGGIi','JIIIIi','i3221i','GGYGGg'],s:['JIIGi.','JIIIi.','3322i.','GGGYg.'],b:['JIIIIi','JIiiIi','i3221i','GGGGGg']},
wrap:{f:['322221','2N22N1','22NN21','LMLLLl'],s:['32221.','22N21.','2N221.','LLLMl.'],b:['322221','2N22N1','22NN21','LLLLLl']},
hood:{f:['3L22l1','32Ll21','L322lL','lLGGLl'],s:['3L221.','32L21.','3221l.','LLLGl.'],b:['322221','322221','322221','lLLLLl']},
fur:{f:['FHFHFh','zSssSz','zsSssz','LLGGLl'],s:['FHFHh.','Sssss.','zssss.','LLLGl.'],b:['FHFHFh','HFHFHh','hHhHhh','LLLLLl']},
robe:{f:['322221','32GG21','322221','GGYGGg'],s:['32221.','322G1.','32221.','GGGYg.'],b:['322221','322221','322221','GGGGGg']},
bones:{f:['NBNBBb','kkNBkk','NBNBBb','kkBbkk'],s:['NBNBb.','kkNkk.','NBNBb.','kkBkk.'],b:['NBNBBb','kkNBkk','NBNBBb','kkBbkk']},
hat:{f:['32NN21','32YN21','322221','LLGGLl'],s:['322N1.','322Y1.','32221.','LLLGl.'],b:['322221','322221','322221','LLLLLl']},
couro:{f:['M2LL2l','ML3LLl','MLLLLl','GlGGlG'],s:['M2LLl.','MLLLl.','MLLLl.','GlGGl.'],b:['M2222l','MLLLLl','MLLLLl','GllllG']},
nu:{f:['SSssss','sSssSz','zsSssz','LLGGLl'],s:['Sssss.','ssSsz.','zsssz.','LLLGl.'],b:['Ssssss','sszssz','zsssss','LLLLLl']},
gordo:{f:['.322221.','3DDDDCC1','2DDDDDC1','LLLGGLLl'],s:['.32221..','332DDDC.','222DDDDC','LLLLGGl.'],b:['.322221.','33222221','32222221','LLLLLLLl']}};
const PER={f:['.11.01..','.LL.Ll..','.Ll.ll..'],s:['..111...','..LLl...','..LLLl..']};
const SAIA={f:['.322222 1.'.replace(' ',''),'.32222221.','3232212211','2222112111'],s:['.3222221..','.3222221..','3232212211','2222211111'],b:['.32222221.','.32222221.','3232212211','2222112111']};
/* ---- poses: mãos e ângulo da arma; frente (f), lado olhando para a direita (s), costas (b) ---- */
const Q=(R,a,L,o={})=>({R,a,L,...o});
const POSEP={
par:{f:Q([10,25],104,[20,25]),s:Q([19,26],34,[17,25]),b:Q([20,25],76,[10,25])},
sl0:{f:Q([9,20],128,[20,24],{dx:-1}),s:Q([10,20],142,[18,23],{dx:-1}),b:Q([21,20],52,[10,24],{dx:1})},
sl1:{f:Q([12,26],-128,[20,24],{dy:1}),s:Q([21,23],4,[11,24],{dx:2}),b:Q([18,20],68,[10,24],{dy:0})},
sl2:{f:Q([18,26],-38,[20,23],{dx:1}),s:Q([18,26],-48,[11,24],{dx:1}),b:Q([12,23],158,[10,24],{dx:-1})},
ov0:{f:Q([12,15],78,[18,15]),s:Q([13,15],116,[15,15],{dx:-1}),b:Q([18,15],102,[13,15])},
ov1:{f:Q([14,26],-82,[16,26],{dy:1}),s:Q([21,25],-22,[19,25],{dx:2}),b:Q([16,21],90,[14,21])},
th0:{f:Q([9,24],-96,[19,24],{dx:-1}),s:Q([10,24],6,[17,24],{dx:-2}),b:Q([21,24],96,[11,24],{dx:1})},
th1:{f:Q([14,26],-86,[19,24],{dy:1}),s:Q([22,24],0,[11,24],{dx:2}),b:Q([16,18],90,[11,24])},
ca0:{f:Q([9,17],96,[21,17]),s:Q([12,17],104,[18,18],{dx:-1}),b:Q([21,17],84,[9,17])},
ca1:{f:Q([10,23],108,[19,26],{dy:1,fx:1}),s:Q([15,20],84,[22,23],{dx:1,fx:1}),b:Q([20,23],76,[13,19],{fx:1})},
bo0:{f:Q([12,23],0,[13,25],{bow:1}),s:Q([12,23],0,[22,23],{bow:1}),b:Q([19,23],0,[16,20],{bow:1})},
bo1:{f:Q([10,22],0,[13,25],{bow:2}),s:Q([10,22],0,[22,23],{bow:2}),b:Q([21,22],0,[16,20],{bow:2})},
gu:{f:Q([12,24],28,[18,25],{g:1,dy:1}),s:Q([19,25],78,[20,24],{g:1}),b:Q([18,23],150,[13,24],{g:1})},
hu:{f:Q([8,22],150,[22,22],{dy:1,dx:1}),s:Q([9,24],168,[19,21],{dx:-2}),b:Q([22,22],30,[8,22],{dy:1})},
ti:{f:Q([11,27],-62,[19,27],{dy:2}),s:Q([18,27],-40,[19,27],{dx:2,dy:2}),b:Q([20,27],-110,[11,27],{dy:2})},
si:{f:Q([12,27],0,[18,27],{sit:1,hide:1}),s:Q([18,27],0,[18,27],{sit:1,hide:1}),b:Q([20,27],0,[11,27],{sit:1,hide:1})},
dr:{f:Q([10,25],104,[17,22],{dk:1}),s:Q([17,27],30,[20,21],{dk:1,dx:-1}),b:Q([20,25],76,[13,21],{dk:1})}};
/* ordem dos quadros na folha */
const FR=['par','par2','an0','an1','an2','an3','sl0','sl1','sl2','ov0','ov1','th0','th1','ca0','ca1','bo0','bo1','gu','hu','ti','si','dr','h2','de0','de1','de2','de3','de4','de5','id1','id2','id3','wk0','wk1','wk2','wk3','wk4','wk5'],FI=Object.fromEntries(FR.map((k,i)=>[k,i]));
const VW=['f','s','b'];
/* ---- um quadro ---- */
function quadro(S,v,fr){const C=Cell(48,S.P),walk=fr.startsWith('an')?+fr[2]:-1,b2=fr==='par2',p0=POSEP[walk>=0||b2?'par':fr][v],p={...p0,R:[...p0.R],L:[...p0.L]};
 const bob=walk===1||walk===3?-1:0,sh=S.sh||0,br=b2?1:0,sit=p.sit?2:0,dy=(p.dy||0)+bob+sit,dx=p.dx||0,big=S.fat?1:0;
 if(walk>=0){const s=walk===0?1:walk===2?-1:0;if(v==='s'){p.R[0]-=s*3;p.L[0]+=s*3;p.a-=s*8}else{p.R[1]-=s;p.L[1]+=s}}
 const ty=23+sh+dy,hy=dy+sh+br*(S.still?0:1),sx=12+dx,side=v==='s';
 for(const h of[p.R,p.L])h[1]+=Math.min(sh,2)*(h[1]>21?0.5:1)|0;if(br){p.R[1]++;p.L[1]++}
 const t=S.arm,mg=S.mg||['3','2'],hd=S.hand||'s',hl=hd==='s'?'S':hd,ghostW=!p.hide;
 const wpn=S.w&&ghostW&&!['punhos','alaude'].includes(S.w);
 const drawW=()=>{if(!wpn)return;if(S.w==='arco'){if(p.bow){if(side){pl(C,BOWS.map(r=>[...r].reverse().join('')).map(r=>r),p.L[0]-5,p.L[1]-3,{J:p.bow>1?'.':'J'});if(p.bow<2)weaponArrow(C,p.R[0]+1,p.L[1]);}else pl(C,BOWF,p.L[0]-1,p.L[1]-3)}else pl(C,side?BOWF:BOWF,p.L[0]-1,p.L[1]-4);return}
  if(S.w==='besta'){pl(C,side||v==='b'?XB:XBF,(p.bow?p.R[0]+1:p.R[0]-1)+(side?0:-2),p.R[1]-(p.bow?3:2));return}
  if(S.w==='tomo'){const q=p.fx?[p.L[0]-2,p.L[1]-4]:[p.L[0]-2,p.L[1]-2];pl(C,v==='b'?BOOK.map(r=>r.replace(/[Vwq]/g,'X')):BOOK,q[0],q[1]);return}
  weapon(C,S.w,S.sk,p.R[0]+.5,p.R[1]+.5,p.a,{flip:side?fr!=='sl0'&&fr!=='ov0':false})};
 const armR=()=>{arm(C,side?sx+2:v==='b'?19+dx:11+dx,ty+(side?1:0),p.R[0],p.R[1],mg[0],mg[1],hd,hl)},armL=()=>{arm(C,side?sx+3:v==='b'?11+dx:19+dx,ty+(side?1:0),p.L[0],p.L[1],mg[0],mg[1],hd,hl)};
 const torch=()=>{if(!S.torch||p.hide||p.bow||p.dk||S.w==='arco'||S.w==='besta'||S.w==='tomo')return;const[x,y]=p.L,k=fr==='par2'||walk%2===1;C.L++;put(C,x+1,y-1,'M');put(C,x+1,y-2,'L');put(C,x,y-3,'g');put(C,x+1,y-3,'G');put(C,x+2,y-3,'g');pl(C,k?['.o.','.Oo','oQO','OQO']:['..o','oO.','OQo','OQO'],x,y-7)};
 const shield=()=>{if(!S.shield||p.hide)return;const g=p.g,x=g?(side?19+dx:v==='b'?11:14):(side?p.L[0]-1:v==='b'?p.L[0]-2:p.L[0]-1),y=p.L[1]-3;if(v==='b'&&!g)pl(C,['lLLl','LLLL','LllL','LLLL','.Ll.'],x,y);else if(side&&!g)pl(C,['YG','23','2Y','23','.g'],x+1,y);else pl(C,['YGGGg','Y323g','G3Y2g','G232g','.G2g.','..g..'],x,y)};
 /* capa atrás */
 const capeBack=()=>{if(!S.cp)return;const w=walk>=0?(walk%2?1:0):0;if(side)pl(C,['.66','.66','766','766','766','765','765'].map((r,i)=>i>3-w&&(walk>=0||p.dx>0)?r.slice(0,3)+'':r),9+dx-(walk>=0?1:0)+(p.dx>0?-1:0),ty);else if(v==='f'&&!S.robe)pl(C,['8......5','8......5','7......5','76....65','76....65','66....55'],12+dx,ty+0,null,{max:28});};
 const capeFront=()=>{if(v!=='b'||!S.cp)return;const w=walk>=0?walk%2:b2?1:0;pl(C,['.8776665.'.slice(0,9),'.8776665.','877676655','876676655','876676655','776666555',w?'7.66.655.':'.66.66.55'].map(r=>r),12+dx-(1)+0,ty,null,{max:29})};
 /* pernas */
 const legs=()=>{if(S.float)return;const y0=27+Math.max(0,sh-1),ly=y0;if(p.sit){pl(C,side?['LLLLL1','lLLLLL']:v==='b'?['.1111.','.llll.']:['LL..LL','.LLLL.'],side?sx+1:13,28);return}
  if(S.robe){const R=SAIA[v].slice();pl(C,R,11+dx,ty+3);if(walk>=0){C.L++;const k=[1,0,-1,0][walk];put(C,side?14+k*3:14+k,29,'l');put(C,side?15+k*3:15+k,29,'L')}return}
  const A=S.legc||['2','1'],bt=S.boot||['L','l'];const L1=(x,up,sh2)=>{C.L++;for(let y=ly;y<=29-up;y++){const q=y>29-up-(S.bare?1:2);put(C,x,y,q?bt[0]:A[0]);put(C,x+1,y,q?bt[1]:A[1])}if(side)put(C,x+2,29-up,bt[1])};
  if(side){const s=walk<0?(p.dx>1?[-2,3]:p.dx<-1?[-1,2]:[0,1]):[[-2,3],[0,1],[3,-2],[1,0]][walk],u=walk===0?[1,0]:walk===2?[0,1]:walk===1?[0,1]:walk===3?[1,0]:[0,0];L1(sx+1+s[0],u[0]);L1(sx+1+s[1],u[1])}
  else{const u=walk===0?[1,0]:walk===2?[0,1]:[0,0],sp=p.dx||p.dy?1:0;L1(13-sp+(big?-1:0),u[0]);L1(17+sp+(big?1:0),u[1])}
  C.L++;for(let x=13;x<19-(side?1:0);x++)if(!C.c[(ly+8)*48+x+8+(side?dx:0)])put(C,x+(side?dx:0),ly,A[1])};
 const torso=()=>{const T=TOR[S.fat?'gordo':t]||TOR.hood,r=T[v].slice();if(sh>=2)r.splice(2,1);pl(C,r,(S.fat?12:13)+dx-(side?0:0),ty);if(sh<0)0;
  if((t==='plate'||S.sho)&&!S.fat){C.L++;const q=S.sho==='fur'?['F','H','h']:S.sho==='ouro'?['Y','G','g']:['W','J','i'];if(!side){for(const[x,a]of[[11,0],[19,1]]){put(C,x+dx,ty,q[a?1:0]);put(C,x+1+dx,ty,q[1]);put(C,x+dx,ty+1,q[a?2:1]);put(C,x+1+dx,ty+1,q[2])}}}
  if(S.sash&&v!=='b'&&!S.robe){C.L++;put(C,(side?16:15)+dx,ty+4,'3');put(C,(side?16:15)+dx,ty+5,'2');put(C,(side?17:16)+dx,ty+4,'2');put(C,(side?17:16)+dx,ty+5,'1')}
  if(S.tail&&v!=='f'){C.L++;const s=walk%2===1||b2;const pts=side?[[11,27],[10,28],[9,28],[8,s?27:28],[7,s?26:27]]:[[16,27],[17,28],[18,s?28:29],[19,28],[20,s?27:28]];for(const[x,y]of pts)put(C,x+dx,y,'X')}};
 const sho=()=>{if(side&&(t==='plate'||S.sho)&&!S.fat){C.L++;const q=S.sho==='fur'?['F','H','h']:S.sho==='ouro'?['Y','G','g']:['W','J','i'],x=sx+1;put(C,x,ty,q[0]);put(C,x+1,ty,q[1]);put(C,x+2,ty,q[1]);put(C,x,ty+1,q[1]);put(C,x+1,ty+1,q[1]);put(C,x+2,ty+1,q[2])}};
 const head=()=>cabeca(C,S,v,dx,hy,fr);
 const lute=()=>{if(S.w==='alaude'&&v!=='b')pl(C,LUTE,side?13+dx:12+dx,ty-2)};
 if(v==='b'){drawW();shield();torch();legs();if(fr==='sl1'||fr==='ov1'||fr==='th1'||fr==='ca1'||p.bow){armR();armL();torso()}else{torso();armR();armL()}capeFront();head()}
 else if(side){capeBack();armL();torch();if(!p.g)shield();legs();torso();if(S.w==='arco')drawW();lute();head();if(S.w!=='arco')drawW();armR();sho();if(p.g)shield();if(p.dk)frasco(C,p.L)}
 else{const atras=fr==='ov0'||fr==='ca0'||fr==='sl0';capeBack();if(atras)drawW();legs();torso();armL();lute();if(atras)armR();head();if(!atras){if(S.w!=='tomo')drawW();armR()}if(S.w==='tomo'){drawW();}torch();shield();if(p.dk)frasco(C,p.L)}
 return C}
const weaponArrow=(C,x,y)=>{C.L++;for(let i=0;i<9;i++)put(C,x+i,y,i>7?'W':i<2?'w':'M')};
const frasco=(C,h)=>{pl(C,['.w','uU','uu'],h[0]+1,h[1]-3)};
/* ---- cabeça completa ---- */
function gear(C,k,v,x,y,tr){const g=GEAR[k];if(!g)return;pl(C,g[v],(WIDE[k]?10:11)+x,g.y+y,tr)}
function raca(C,S,v,x,y){const r=S.race,s=v==='s';C.L++;const P=(a,b,c)=>put(C,a+x,b+y,c);
 if(['elf','drow','tiefling','gnome','half_orc','hobgoblin','orc','ogre'].includes(r)){if(s){P(14,19,'S');P(13,18,'s');P(14,20,'z')}else{P(11,19,'s');P(10,18,'S');P(20,19,'z');P(21,18,'s')}}
 if(r==='goblin'){if(s){P(13,20,'s');P(12,19,'s');P(11,18,'S');P(10,18,'s');P(12,20,'z')}else{P(11,20,'s');P(10,19,'s');P(9,18,'S');P(8,18,'s');P(10,20,'z');P(20,20,'s');P(21,19,'s');P(22,18,'s');P(23,18,'z');P(21,20,'z')}}
 if(['orc','half_orc','ogre','hobgoblin'].includes(r)&&v!=='b'){if(s){P(16,22,'w');P(19,22,'w');P(16,21,r==='orc'?'w':'.')}else{P(13,22,'w');P(18,22,'w');if(r==='orc'){P(13,21,'w');P(18,21,'w')}}}
 if(r==='dwarf'){const b=s?['.Hh......','.HHHFHHh.','..HHFHHh.','...hHHh..','....hh...']:v==='b'?[]:['.h......h.','.HHFHHHHh.','.hHFHHHh..','..hHHHh...','....h.....'];pl(C,b,(s?12:11)+x,21+y)}
 if(r==='tiefling')pl(C,s?['.0...0...','.01.01...','..1..1...']:['0........0','01......10','.1......1.'],11+x,15+y);
 if(r==='dragonborn'){pl(C,s?['0...0.....','01..01....']:['..0....0..','..01..10..'],11+x,14+y);if(v!=='b')pl(C,s?['SSSs','zzzz']:['.SSs.','.zzz.'],(s?18:14)+x-(s?0:0),21+y)}
 if(r==='aasimar'){C.L++;const q=s?[13,18]:[13,18];for(let i=q[0];i<=q[1];i++)put(C,i+x,12+y,'Q');put(C,12+x,13+y,'O');put(C,19+x,13+y,'O')}}
function rosto(C,S,v,x,y){const st=S.fr,M=MASK[v],K=SKIN[v];if(S.fr===undefined||st<=0){pl(C,M,11+x,16+y);if(S.eyeOn&&v!=='b'){C.L++;for(const[a,b]of v==='s'?[[16,20],[19,20]]:[[13,20],[17,20]])put(C,a+x+(v==='s'?-1:0),b+y,'e')}return}
 if(st>=5){pl(C,K,11+x,17+y);if(v!=='b'){C.L++;for(const a of v==='s'?[16,19]:[14,17]){put(C,a+x,20+y,'k');put(C,a+x,21+y,'E')}for(const a of v==='s'?[14,20]:[12,18]){const q=(21+y+C.oy)*C.n+a+x+(v!=='s'&&a===18?1:0)+C.ox;if(C.m[q]&&'sSz'.includes(C.m[q]))put(C,a+x+(v!=='s'&&a===18?1:0),21+y,'p')}put(C,(v==='s'?17:15)+x,22+y,'P');if(v!=='s')put(C,16+x,22+y,'P')}return}
 /* meio a meio: a casca cai de baixo para cima, em lascas */
 pl(C,K,11+x,17+y);C.L++;const lim=[0,.22,.45,.70,.90][st];M.forEach((r,j)=>{for(let i=0;i<r.length;i++){if(r[i]==='.')continue;const n=((i*7+j*13)%10)/10,d=(1-j/6.5)*.72+n*.28+(i<5?.10:-.10);if(d>lim)put(C,11+x+i,16+y+j,r[i])}})}
function cabeca(C,S,v,x,y,fr){const h=S.head;
 if(BICHO[h]){const b=BICHO[h];pl(C,b[v],b.x+x,b.y+y);if(h==='corvo')gear(C,'aba',v,x,y,rm('5678','xxXV'));for(const g of S.gear||[])gear(C,g,v,x,y);if(S.crown)gear(C,'coroa',v,x,y-(h==='sapo'?1:h==='veu'?1:0));if(S.capk&&h==='sapo')pl(C,['....JJIi....','....JIIi....'],10+x,14+y);if(S.pluma)gear(C,'pluma',v,x,y);return}
 if(h==='fechado'){gear(C,'fechado',v,x,y);if(S.pluma)gear(C,'pluma',v,x,y);return}
 if(h==='vazio'){gear(C,'vazio',v,x,y);gear(C,'capuz',v,x,y);if(S.chf)gear(C,'chifres',v,x,y);return}
 if(h==='pedra'){pl(C,v==='b'?['..IIii..','.IIIIii.','.IIIIii.','.iIIiii.']:v==='s'?['..IIii..','.JIIIii.','.IIIeoe.','.iIIiii.']:['..JIii..','.JIIIii.','.IeIIei.','.iIIiii.'],12+x,19+y);return}
 rosto(C,S,v,x,y);const ok=S.fr===undefined?S.hk:S.fr>=3||S.pel;if(S.hk&&ok&&HAIR[S.hk])pl(C,HAIR[S.hk][v],11+x,(S.hk==='wild'?15:S.hk==='fogo'?14:16)+y);else if(S.hk==='fogo')pl(C,HAIR.fogo[v],11+x,14+y);
 if(S.barba&&v!=='b'&&(S.fr===undefined||S.fr>=4)&&S.race!=='dwarf')pl(C,v==='s'?['.HHhHHh.','..HFHHh.','...hHh..']:['.H....h.','.HFHHHh.','..HFHh..','...hh...'],12+x,(v==='s'?22:21)+y);
 raca(C,S,v,x,y);for(const g of S.gear||[])gear(C,g,v,x,y,g==='capuz'&&S.capc?rm('5678',S.capc):null)}
/* ---- acabamento: contorno tingido, normais por parte ---- */
function fim(C,o={}){const n=C.n,c=C.c,out=new Array(n*n).fill(null);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;if(c[i])continue;let b=null,lit=0;for(const[a,d]of[[0,1],[0,-1],[1,0],[-1,0]]){const X=x+a,Y=y+d;if(X<0||Y<0||X>=n||Y>=n)continue;const q=Y*n+X;if(c[q]){if('oOQ'.includes(C.m[q])){lit=1;continue}if(!b||lum(c[q])>lum(b))b=c[q]}}if(b)out[i]=mix(b.map(v=>v*.26),INK,.45)}
 for(let i=0;i<n*n;i++)if(out[i]){c[i]=out[i];C.m[i]='#';C.l[i]=255}return C}
/* Scale2x: o guardião é a mesma planta no dobro da resolução, com pixel do mesmo tamanho */
function dobra(C){const n=C.n,D=Cell(n*2,C.P);D.ox=D.oy=0;const g=(x,y)=>x<0||y<0||x>=n||y>=n?-1:y*n+x,eq=(a,b)=>(a<0?'':C.m[a]+(C.m[a]?C.l[a]:''))===(b<0?'':C.m[b]+(C.m[b]?C.l[b]:''));
 const set=(x,y,i)=>{if(i<0||!C.c[i])return;const k=y*n*2+x;D.c[k]=C.c[i];D.m[k]=C.m[i];D.l[k]=C.l[i]};
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const p=g(x,y),a=g(x,y-1),b=g(x+1,y),c=g(x-1,y),d=g(x,y+1);let q=[p,p,p,p];if(!eq(a,d)&&!eq(c,b)){q=[eq(c,a)?a:p,eq(a,b)?b:p,eq(c,d)?c:p,eq(d,b)?b:p]}set(x*2,y*2,q[0]);set(x*2+1,y*2,q[1]);set(x*2,y*2+1,q[2]);set(x*2+1,y*2+1,q[3])}
 /* detalhe que só cabe no corpo grande: dobras no pano, fio de luz no metal, pontinhos na pele */
 const N=n*2,UP={'2':'3','3':'4','1':'2','6':'7','7':'8','5':'6',I:'J',J:'W',i:'I',G:'Y',g:'G',s:'S',z:'s',H:'F',h:'H',X:'V',x:'X',B:'N',b:'B',L:'M',l:'L',C:'D',c:'C'},DN={'4':'3','3':'2','2':'1','1':'0','8':'7','7':'6','6':'5',W:'J',J:'I',I:'i',Y:'G',G:'g',S:'s',s:'z',F:'H',H:'h',V:'X',X:'x',N:'B',B:'b',M:'L',L:'l',D:'C',C:'c'};
 const m0=D.m.slice(),sm=(i,j)=>D.l[i]===D.l[j]&&m0[i]===m0[j];for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x,m=m0[i];if(!m)continue;const h=(x*73+y*179+(x*y)%31)%97,dif=D.l[i]!==D.l[i-N]||!m0[i-N],dib=D.l[i]!==D.l[i+N]||!m0[i+N];let r=m;
  if(dif&&UP[m])r=UP[m];else if(dib&&DN[m])r=DN[m];else if('123567'.includes(m)&&(x+Math.floor(y/5))%7===0&&DN[m])r=DN[m];else if('IJi'.includes(m)&&h<7)r=(h<4?DN:UP)[m]||m;else if('sSz'.includes(m)&&h<6)r=DN[m]||m;
  if(r!==m){D.m[i]=r;D.c[i]=D.P[r]}}
 return D}
/* ---- guardiões: cabeça, peito e enfeites com planta própria de 32x32 ---- */
const SK='ZzzssS',IR='iiIIJW',BO='bbBBNN',CP='55667 8'.replace(' ',''),PN='011223',OU='ggGGYY',PT='xxXXVV',VE='cccCCD',PE='hhHHFF',CO='llLLMM';
const dth=(x,y)=>((x&1)^(y&1)?.055:-.055);
/* elipse com luz de cima e da esquerda, em degraus */
function el(D,cx,cy,rx,ry,q,o={}){D.L=(D.L+1)%250||1;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x-cx)/rx,v=(y-cy)/ry,d=u*u+v*v;if(d>1||o.y1!==undefined&&y>o.y1||o.y0!==undefined&&y<o.y0||o.x0!==undefined&&x<o.x0||o.x1!==undefined&&x>o.x1)continue;const e=d>(o.ol===0?2:1-1.9/Math.min(rx,ry))&&o.ol;let s=.56-u*.34-v*.42+dth(x,y)+(o.b||0);put(D,x,y,e?o.ol:q[Math.max(0,Math.min(q.length-1,Math.floor(s*q.length)))])}}
function rt(D,x0,y0,x1,y1,ch){D.L=(D.L+1)%250||1;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)put(D,x,y,typeof ch==='function'?ch(x,y):ch)}
function ln(D,x0,y0,x1,y1,ch,w=1){D.L=(D.L+1)%250||1;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);for(let k=0;k<w;k++)put(D,x+k,y,typeof ch==='string'?ch[Math.min(ch.length-1,Math.floor(i/(n+1)*ch.length))]:ch(i,k))}}
const pp=(D,L,ch)=>{for(const[x,y]of L)put(D,x,y,ch)};
const olho=(D,x,y,w=3,h=2)=>{rt(D,x-1,y-1,x+w,y+h,'k');rt(D,x,y,x+w-1,y+h-1,'e');put(D,x,y,'w')};
/* ---- colossos: corpo inteiro em 32x32, cabeça pequena, ombros de ruína, runa acesa no ponto fraco ---- */
/* tubo sombreado: perna, braço, pescoço, rabo */
function tb(D,x0,y0,x1,y1,r0,r1,q,o={}){D.L=(D.L+1)%250||1;const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1,R=Math.max(r0,r1)+1;for(let y=Math.floor(Math.min(y0,y1)-R);y<=Math.max(y0,y1)+R;y++)for(let x=Math.floor(Math.min(x0,x1)-R);x<=Math.max(x0,x1)+R;x++){let t=((x-x0)*dx+(y-y0)*dy)/L;t=t<0?0:t>1?1:t;const px=x-x0-dx*t,py=y-y0-dy*t,r=r0+(r1-r0)*t,d=Math.hypot(px,py);if(d>r)continue;if(o.ol&&d>r-.95){put(D,x,y,o.ol);continue}const s=.55-px/r*.34-py/r*.34+dth(x,y)-t*(o.fade||0);put(D,x,y,q[Math.max(0,Math.min(q.length-1,Math.floor(s*q.length)))])}}
/* bloco de pedra talhada, com quina clara e rachadura */
function bl(D,x,y,w,h,q='iiIIJW',o={}){D.L=(D.L+1)%250||1;for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(!o.q&&(i===0||i===w-1)&&(j===0||j===h-1))continue;const e=j===0?4:i===0?3:j===h-1?0:i===w-1?1:2+((i*7+j*13+x*3)%11===0?-1:0);put(D,x+i,y+j,q[e])}if(w>5&&h>3){const c=x+2+(x*5+y)%Math.max(1,w-4);put(D,c,y+1,q[0]);put(D,c+1,y+2,q[0])}}
/* pelo, musgo, pano rasgado: mechas que caem */
function pe(D,x0,x1,y,len,q,sd=0){D.L=(D.L+1)%250||1;for(let x=x0;x<=x1;x++){const h=((x*37+sd*11)%7)/7,n=Math.round(len*(.55+.6*h)),c=(x*5+sd)%4;for(let j=0;j<n;j++)put(D,x,y+j,q[Math.max(0,Math.min(q.length-1,(j<1?4:c===0?1:c===2?3:2)-(j>n*.7?1:0)))])}}
const runa=(D,x,y)=>{pp(D,[[x,y-2],[x-1,y-1],[x+1,y-1],[x-2,y],[x+2,y],[x,y],[x-1,y+1],[x+1,y+1],[x,y+2],[x,y+3]],'e')};
const aro=(D,x,y,r,ch,falta)=>{D.L=(D.L+1)%250||1;for(let i=0;i<90;i++){const a=i/90*6.283;if(falta&&a>falta[0]&&a<falta[1])continue;const c=Math.cos(a),s=Math.sin(a);put(D,Math.round(x+c*r),Math.round(y+s*r),ch[1]);put(D,Math.round(x+c*(r-1)),Math.round(y+s*(r-1)),s<-.2?ch[2]:ch[0])}};
/* armas de gigante: mesma régua u/v, no dobro da resolução */
const GIG={
laje:(u,v)=>{const a=Math.abs(v);if(u<-6||u>30)return'';if(u<2)return a<1.4?(v<0?'M':'l'):'';if(u<4)return a<6?(v<0?'J':'i'):'';const w=4.3-(u>25?(u-25)*.7:0)-((u|0)%9===0&&v>0?1.2:0);if(a>w)return'';if(a<.8&&(u|0)%5<3&&u>7&&u<23)return'e';return v<-w+1.2?'W':v<-.5?'J':v<w-1?'I':'i'},
tronco:(u,v)=>{const a=Math.abs(v);if(u<-7||u>28)return'';if(u<14)return a<1.5?(v<0?'M':'l'):'';if(a>(u<16||u>26?5:6.6))return'';if((u|0)===17||(u|0)===25)return'g';return(u|0)%4===0&&a<5?'l':v<-3?'M':v<2?'L':'l'},
foicona:(u,v)=>{const a=Math.abs(v);if(u<-9)return'';const cx=17,cv=7,d=Math.hypot(u-cx,(v-cv)*1.05);if(u>cx-2&&d<12.5&&d>8.6+(v>4?(v-4)*.22:0)&&v<17)return d>11.2?'N':d>10?'B':'b';if(u>23)return'';return a<1.3?((u|0)%6===0?'g':v<0?'M':'l'):''},
espadim:(u,v)=>{const a=Math.abs(v);if(u<-5||u>30)return'';if(u<2)return a<1?'k':'';if(u<4)return a<5-(u>3?2:0)?(v<0?'Y':'g'):'';const w=u>24?(30-u)*.35:2;return a<w?(v<-.4?'W':v<.5?'J':'I'):''},
cetro:(u,v)=>{const a=Math.abs(v),d=Math.hypot(u-20,v);if(u<-12||u>28)return'';if(d<3.2)return d<1.8?'Q':'O';if(d<6&&d>4.2&&!(u>22&&a<2.4))return'G';return u<16&&a<1.2?((u|0)%7===0?'G':v<0?'N':'b'):''},
gancho:(u,v)=>{const a=Math.abs(v);if(u<-4)return'';const d=Math.hypot(u-11,v-5);if(u>8&&d<8&&d>5&&v<11)return d>7?'W':d>6?'J':'i';return u<13&&a<1.4?(v<0?'N':'b'):''}};
const COL={
/* torre de prisão que aprendeu a andar: grade no peito, brasa presa lá dentro, correntes */
ash_jailer:{w:1.5,arma:GIG.laje,perna:[IR,4.6,8],braco:[IR,3.6,4.4],
 tras(D,X,Y,o){for(const k of[-1,1]){const x=X+k*17;for(let i=0;i<12;i++)put(D,x+Math.round(Math.sin(i*.6+o.t)*1),Y-6+i,i%3===0?'i':i%3===1?'J':'I')}if(o.v!=='f')pe(D,X-11,X+11,Y+2,15,CP,3)},
 tor(D,X,Y,o){const s=o.s*3;bl(D,X-11,Y-9,22,18);if(o.v==='b'){for(let j=0;j<4;j++)for(let i=0;i<4;i++)bl(D,X-11+i*6-(j%2?3:0),Y-9+j*5,6,5);pe(D,X-12,X+12,Y-8,18,CP,1);return}
  rt(D,X-6+s,Y-6,X+5+s,Y+6,(x,y)=>{const d=Math.hypot(x-X-s,y-Y-3);return d<3?'Q':d<5?'O':d<7?'o':'k'});for(let i=-6;i<=5;i+=3)rt(D,X+i+s,Y-7,X+i+s,Y+7,(x,y)=>y%5===0?'J':'i');rt(D,X-6+s,Y-2,X+5+s,Y-2,'I');rt(D,X-7+s,Y-7,X+6+s,Y-7,'J');rt(D,X-9,Y+9,X+9,Y+10,'g');pe(D,X-9,X+9,Y+10,7,PN,2)},
 cab(D,X,Y,o){const s=o.s*3;el(D,X+s,Y-1,5.5,6,IR,{ol:'i'});bl(D,X-4+s,Y-8,3,3);bl(D,X+2+s,Y-9,3,4);if(o.v==='b')return;rt(D,X-4+s,Y-2,X+4+s,Y,'k');rt(D,X-3+s,Y-1,X-2+s,Y-1,'e');rt(D,X+2+s,Y-1,X+3+s,Y-1,'e');for(let i=-2;i<=2;i+=2)rt(D,X+i+s,Y+2,X+i+s,Y+4,'k')},
 ombro(D,x,y,k){bl(D,x-6,y-5,12,9);for(let i=0;i<3;i++)bl(D,x-6+i*4,y-8,3,4);pe(D,x-5,x+5,y+3,5,PE,k);if(k>0)runa(D,x,y-1)}},
/* sapo que virou ilha: dorso de ruína e musgo, coroa de colunas */
reisapo:{w:1.75,arma:GIG.tronco,perna:[SK,5,13],braco:[SK,4,5],cy:3,
 tras(D,X,Y,o){for(const[a,h]of[[-9,12],[-3,17],[4,14],[10,9]]){bl(D,X+a-2-o.s*5,Y-6-h,5,h+4,'bbBBNN');bl(D,X+a-3-o.s*5,Y-7-h,7,3,'bbBBNN')}el(D,X-o.s*3,Y-2,18,12,IR,{ol:'i'});pe(D,X-16-o.s*3,X+15-o.s*3,Y-9,9,PE,4)},
 tor(D,X,Y,o){const s=o.s*4;el(D,X,Y+2,17,13,SK,{ol:'Z'});if(o.v==='b'){el(D,X,Y-1,15,11,IR,{ol:'i'});pe(D,X-14,X+14,Y-7,12,PE,2);runa(D,X,Y+2);return}el(D,X+s,Y+6,12,8.5,'cCCDDD');for(let i=0;i<3;i++)ln(D,X-7+s,Y+5+i*3,X+7+s,Y+5+i*3,'c');runa(D,X+s+1,Y+7);for(const k of o.s?[1]:[-1,1])pe(D,X+k*13-4,X+k*13+3,Y-5,8,PE,k+5)},
 cab(D,X,Y,o){if(o.v==='b')return;const s=o.s*6,y=Y+5;el(D,X+s,y,14,7.5,SK,{ol:'Z'});ln(D,X-12+s,y+1,X-5+s,y+3,'Z',2);rt(D,X-5+s,y+3,X+5+s,y+3,'k');ln(D,X+6+s,y+3,X+12+s,y+1,'Z',2);for(const k of o.s?[-3,8]:[-9,9]){el(D,X+k+s,y-5,4.4,4.2,SK,{ol:'Z'});rt(D,X+k-2+s,y-6,X+k+1+s,y-5,'e');rt(D,X+k-1+s+o.s,y-6,X+k-1+s+o.s,y-5,'k')}for(const[a,b]of[[-4,-2],[3,-3],[7,1],[-7,1]])put(D,X+a+s,y+b,'Z');pe(D,X-3+s,X+3+s,y+4,5,PE,9)}},
/* ave de osso, alta e magra, com manto de penas e uma lua quebrada nas costas */
coveira:{w:1.35,arma:GIG.foicona,perna:[BO,2,6],braco:[BO,1.7,1.7],cy:-3,
 tras(D,X,Y,o){aro(D,X-o.s*4,Y-9,14,'gGY',[.2,1.1]);for(let i=0;i<7;i++){const a=-2.8+i*.4;put(D,Math.round(X-o.s*4+Math.cos(a)*14),Math.round(Y-9+Math.sin(a)*14),'w')}},
 tor(D,X,Y,o){const s=o.s*3;for(let j=0;j<4;j++){const w=9+j*2.2;pe(D,Math.round(X-w),Math.round(X+w),Y-7+j*6,8,CP,j*3+(o.b2?1:0))}if(o.v==='b'){runa(D,X,Y);return}for(let i=0;i<4;i++)ln(D,X-4+s,Y-5+i*3,X+4+s,Y-5+i*3,i%2?'B':'N');rt(D,X+s,Y-7,X+s,Y+6,'N');el(D,X+s,Y+8,2.6,2.6,'oOOQQQ')},
 cab(D,X,Y,o){const s=o.s*5;tb(D,X,Y+5,X+s*.8,Y-3,2.4,2,BO);if(o.v==='b'){el(D,X,Y-5,5,5,CP,{ol:'5'});pe(D,X-5,X+5,Y-9,9,CP,2);return}el(D,X+s,Y-5,5,4.6,BO,{ol:'b'});if(o.s){for(let i=0;i<14;i++){const y=Y-4+Math.floor(i*i/26),h=Math.max(0,3-(i>>2));rt(D,X+s+3+i,y-h+1,X+s+3+i,y+1,i<9?'N':'b')}rt(D,X+s,Y-7,X+s+2,Y-5,'k');rt(D,X+s+1,Y-6,X+s+1,Y-6,'e')}else{for(let i=0;i<12;i++){const w=Math.max(0,3-Math.floor(i/3.4));rt(D,X-w,Y-3+i,X+w,Y-3+i,(x)=>x<X?'N':x===X?'B':'b')}for(const k of[-4,2]){rt(D,X+k,Y-7,X+k+2,Y-5,'k');put(D,X+k+1,Y-6,'e')}}for(let i=0;i<5;i++)ln(D,X-4+i*2,Y-9,X-7+i*3,Y-14-(i%2)*2,'67')},
 ombro(D,x,y,k){pe(D,x-5,x+5,y-4,11,CP,k+7);put(D,x,y-4,'N')}},
/* cavaleiro dourado tomado por uma flor que pesa mais que ele */
sirflor:{w:1.35,arma:GIG.espadim,perna:[OU,3,6],braco:[OU,2.6,2.6],cy:-1,
 tras(D,X,Y,o){if(o.v!=='b')pe(D,X-13-o.s*3,X+12-o.s*7,Y-7,25,CP,o.b2?2:1)},
 tor(D,X,Y,o){const s=o.s*2;el(D,X,Y-2,9.5,8.5,OU,{ol:'g'});rt(D,X-6,Y+6,X+6,Y+7,'l');for(let i=0;i<5;i++)bl(D,X-8+i*3,Y+8,4,7,'gggGGY');if(o.v==='b'){pe(D,X-13,X+13,Y-8,26,CP,o.b2?2:1);return}ln(D,X+s,Y-9,X+s,Y+5,'Yg');for(let i=0;i<3;i++)ln(D,X-6+s,Y-4+i*3,X+6+s,Y-4+i*3,'g');for(let i=0;i<15;i++){const x=X+8-i,y=Y-6+Math.round(i*.8+Math.sin(i)*1.2);put(D,x,y,'H');if(i%3===0)put(D,x,y-1,'V')}pe(D,X-3+s,X+2+s,Y+7,11,PN,2)},
 cab(D,X,Y,o){const s=o.s*3;el(D,X+s,Y-2,5,6.2,OU,{ol:'g'});ln(D,X+s,Y-9,X+s,Y-3,'wY');for(const k of[-1,1])ln(D,X+s+k*4,Y-5,X+s+k*8,Y-10,'GYw');if(o.v==='b')return;rt(D,X-3+s,Y-2,X+4+s,Y-1,'k');rt(D,X-2+s,Y-2,X-1+s,Y-2,'e');rt(D,X+2+s,Y-2,X+3+s,Y-2,'e');for(let i=0;i<3;i++)put(D,X-2+i*2+s,Y+2,'k')},
 ombro(D,x,y,k,o){if(k<0&&!o.s||o.s&&o.v==='s'){el(D,x,y,5,4.4,OU,{ol:'g'});rt(D,x-4,y+3,x+4,y+3,'Y');return}},
 fim(D,X,Y,o){/* a flor: no ombro esquerdo, maior que a cabeça */const x=X+(o.v==='b'?-13:o.s?-7:13),y=Y-9;for(let c=0;c<2;c++)for(let i=0;i<(c?6:9);i++){const a=i/(c?6:9)*6.283+c*.4,R=c?4:7.4;el(D,x+Math.cos(a)*R,y+Math.sin(a)*R,4.3-c,4.3-c,c?'xXXVVV':'xxXXVV',{ol:'x',b:-Math.sin(a)*.14})}el(D,x,y,3,3,'oOOQQQ');for(let i=0;i<4;i++)ln(D,x-5+i*3,y+9,x-5+i*3,y+12+(i%2)*3,'HhX')}},
/* rainha de quatro braços sob o véu, com um resplendor de espadas */
rainha:{w:1.2,arma:GIG.espadim,perna:null,braco:['ZzsSSS',1.6,1.5],cy:-4,
 tras(D,X,Y,o){const x=X-o.s*3,y=Y-10;aro(D,x,y,11,'gGY');for(let i=0;i<9;i++){const a=-Math.PI+i*Math.PI/8,c=Math.cos(a),s=Math.sin(a);ln(D,Math.round(x+c*11),Math.round(y+s*11),Math.round(x+c*(17+(i%2)*3)),Math.round(y+s*(17+(i%2)*3)),'GJW',1)}/* braços de trás */const lv=o.fr==='ov0'||o.fr==='ca0'?-9:0;for(const k of o.s?[-1,.6]:[-1,1]){tb(D,X+k*7,Y-4,X+k*16,Y-3+lv*.4,1.8,1.5,'Zzsss');tb(D,X+k*16,Y-3+lv*.4,X+k*19,Y-12+lv*.3,1.5,1.3,'Zzsss');ln(D,Math.round(X+k*19),Math.round(Y-12+lv*.3),Math.round(X+k*19),Math.round(Y-22+lv*.3),'YJW',1)}},
 tor(D,X,Y,o){const s=o.s*2;for(let y=Y-7;y<76;y++){const t=(y-Y+7)/(76-Y+7),w=Math.round(t<.28?7-t*9:4.6+Math.pow((t-.28)/.72,1.35)*10);for(let x=X-w;x<=X+w;x++){const f=(x-X+Math.round(Math.sin(y*.3+o.t)*.7)+60)%5,e=y>74?'Y':y>73?'g':(x+y)%8===0&&(x-y+80)%8===0&&t>.35?'Y':f===0?'0':f===2?(x<X?'3':'2'):x<X-w*.3?'2':x>X+w*.5?'0':'1';put(D,x,y,e)}}D.L++;if(o.v==='b'){pe(D,X-9,X+9,Y-8,28,CP,4);return}rt(D,X-3+s,Y-1,X+3+s,Y,'Y');runa(D,X+s,Y-5)},
 cab(D,X,Y,o){const s=o.s*2;el(D,X+s,Y-3,4.4,5.4,VE,{ol:'c'});for(let y=Y-2;y<Y+10;y++){const w=4+Math.floor((y-Y+2)*.42);for(let x=X-w;x<=X+w;x++){if(o.v==='f'&&Math.abs(x-X)<w-3&&y>Y+4)continue;put(D,x+s,y,(x+y*2+90)%5===0?'D':(x+90)%3===0?'c':'C')}}if(o.v!=='b'){put(D,X-2+s,Y-2,'e');put(D,X+2+s,Y-2,'e')}rt(D,X-4+s,Y-8,X+4+s,Y-7,'Y');for(const[k,h]of[[-4,3],[-2,5],[0,8],[2,5],[4,3]])ln(D,X+k+s,Y-9,X+k+s,Y-8-h,'GYw');put(D,X+s,Y-10,'u')}},
/* catedral de cera derretida: torres de vela, um incêndio no lugar do coração */
irmacera:{w:1.5,arma:GIG.cetro,perna:null,braco:[BO,2.6,2.4],cy:-1,
 tras(D,X,Y,o){for(const[a,h]of[[-15,14],[-10,20],[9,21],[14,13]]){const x=X+a-o.s*2;rt(D,x,Y-h,x+3,Y+6,(q)=>q===x?'N':q>x+2?'b':'B');pl(D,o.t?['.o..','oOo.','OQO.','.Q..']:['..o.','.oOo','.OQO','..Q.'],x-D.ox,Y-h-4-D.oy)}},
 tor(D,X,Y,o){const s=o.s*3;for(let y=Y-8;y<76;y++){const t=(y-Y+8)/(84-Y),w=Math.round(10+t*8+Math.sin(y*.9)*.8);for(let x=X-w;x<=X+w;x++){const g=(x*7+((x*13)%5)*3+90)%9,q=.62-(x-X)/w*.34-t*.2+(g===0?.16:g===4?-.18:0)+dth(x,y);put(D,x,y,BO[Math.max(0,Math.min(5,Math.floor(q*6)))])}}D.L++;pe(D,X-17,X+17,69,8,BO,3);if(o.v==='b'){pe(D,X-11,X+11,Y-8,20,CP,4);return}
  /* janela de vitral com fogo */el(D,X+s,Y+4,5.5,8,'kkkkkk');rt(D,X-4+s,Y-2,X+4+s,Y+11,(x,y)=>{const d=Math.abs(x-X-s)+(Y+11-y)*.34;return d<2.6?'Q':d<4.2?'O':d<5.4?'o':'.'});ln(D,X+s,Y-3,X+s,Y+12,'g');ln(D,X-5+s,Y+4,X+5+s,Y+4,'g');for(const k of[-1,1])pe(D,X+k*9-3+s,X+k*9+2+s,Y-6,15,CP,k+5)},
 cab(D,X,Y,o){const s=o.s*3;el(D,X+s,Y-1,6.5,7,CP,{ol:'5'});if(o.v!=='b'){el(D,X+s*1.3,Y,4.4,6,BO);rt(D,X-3+s,Y-1,X-2+s,Y+1,'k');rt(D,X+2+s,Y-1,X+3+s,Y+1,'k');put(D,X-2+s,Y+1,'e');put(D,X+2+s,Y+1,'e');ln(D,X-3+s,Y+2,X-3+s,Y+5,'N');rt(D,X-1+s,Y+4,X+1+s,Y+5,'k')}for(const[k,h]of[[-4,5],[-1,8],[3,6]]){rt(D,X+k+s,Y-6-h,X+k+1+s,Y-5,(x)=>x===X+k+s?'N':'B');pl(D,o.t?['.o','OQ']:['o.','QO'],X+k+s-D.ox,Y-8-h-D.oy)}},
 ombro(D,x,y,k){el(D,x,y,5.5,4.5,BO,{ol:'b'});pe(D,x-4,x+4,y+2,8,BO,k+3)}},
/* fera curvada sob uma montanha de ossos e tralha, focinho de caveira */
maerata:{w:1.6,arma:GIG.gancho,perna:[PE,4,10],braco:[PE,3,2.6],cy:4,
 tras(D,X,Y,o){const d=o.s?-6:0;tb(D,X+(o.s?-12:10),Y+10,X+(o.s?-24:20),Y+11-(o.t?3:0),2,1.2,'xxXXV');tb(D,X+(o.s?-24:20),Y+11-(o.t?3:0),X+(o.s?-29:25),Y+3,1.2,.7,'xxXXV');el(D,X+d,Y-5,16,13,PE,{ol:'h'});for(const[a,b,c,e]of[[-10,-10,-15,-19],[-4,-14,-5,-25],[4,-14,7,-24],[11,-9,17,-17]]){tb(D,X+a+d,Y+b,X+c+d,Y+e,2,.8,BO)}bl(D,X-8+d,Y-17,8,6);bl(D,X+1+d,Y-16,7,5,'llLLMM');el(D,X+10+d,Y-12,3.4,3.4,BO);rt(D,X+9+d,Y-13,X+9+d,Y-12,'k');rt(D,X+11+d,Y-13,X+11+d,Y-12,'k')},
 tor(D,X,Y,o){el(D,X+o.s*2,Y+2,14,11,PE,{ol:'h'});pe(D,X-13,X+14,Y-3,14,PE,o.b2?6:5);if(o.v==='b'){pe(D,X-14,X+14,Y-10,18,PE,8);runa(D,X,Y+1);return}const s=o.s*3;for(let i=0;i<4;i++){ln(D,X-5+s,Y+2+i*2,X-1+s,Y+3+i*2,'N');ln(D,X+1+s,Y+3+i*2,X+5+s,Y+2+i*2,'B')}},
 cab(D,X,Y,o){if(o.v==='b')return;const s=o.s*8,y=Y+4;for(const k of o.s?[-5,1]:[-9,9]){el(D,X+k+s,y-6,4.6,5,PE,{ol:'h'});el(D,X+k+s,y-5,2.6,3,'xxXXX')}pe(D,X-8+s,X+8+s,y-6,8,PE,3);if(o.s){tb(D,X+s,y-1,X+s+12,y+4,5.4,2.2,BO,{ol:'b'});el(D,X+s+2,y-2,2.2,2,'kkkkkk');put(D,X+s+2,y-2,'e');put(D,X+s+3,y-2,'e');rt(D,X+s+9,y+6,X+s+10,y+9,'w');for(let i=3;i<9;i+=2)put(D,X+s+i,y+5,'k');el(D,X+s+13,y+3,1.6,1.4,'kkkkkk')}else{el(D,X,y-1,6.5,5.4,BO,{ol:'b'});tb(D,X,y+1,X,y+7,4,2.6,BO);for(const k of[-4,3]){rt(D,X+k-1,y-3,X+k+1,y-1,'k');rt(D,X+k,y-2,X+k,y-1,'e')}rt(D,X-1,y+6,X+1,y+7,'k');rt(D,X-2,y+9,X-1,y+12,'w');rt(D,X+1,y+9,X+2,y+12,'N')}},
 ombro(D,x,y,k){pe(D,x-5,x+5,y-4,10,PE,k+4)}},
/* armadura sem ninguém: no lugar da cabeça, uma chama azul */
semdono:{w:1.4,arma:GIG.laje,perna:[IR,3.4,7],braco:[IR,2.8,3],cy:-1,
 tras(D,X,Y,o){if(o.v!=='b')pe(D,X-15-o.s*3,X+14-o.s*8,Y-8,26,CP,o.b2?2:1)},
 tor(D,X,Y,o){const s=o.s*2;el(D,X,Y-1,11,9,IR,{ol:'i'});ln(D,X+s,Y-9,X+s,Y+7,'WI');for(let i=0;i<3;i++)ln(D,X-8+s,Y-3+i*3,X+8+s,Y-3+i*3,'i');for(let i=0;i<5;i++)bl(D,X-9+i*4,Y+7,4,8,'iiIIJW');if(o.v==='b'){pe(D,X-15,X+15,Y-9,28,CP,o.b2?2:1);return}rt(D,X-4+s,Y-5,X+4+s,Y+4,(x,y)=>(x-X-s)*(y-Y)>0?'2':'J');rt(D,X-4+s,Y-6,X+4+s,Y-6,'Y');ln(D,X-5+s,Y+5,X+6+s,Y-6,'e');ln(D,X-4+s,Y+5,X+1+s,Y,'e');pe(D,X-3+s,X+3+s,Y+6,10,PN,3)},
 cab(D,X,Y,o){const s=o.s*2;el(D,X+s,Y+3,6,2.6,'kkkkkk');aro(D,X+s,Y+3,6,'iJW');const f=o.t;D.L++;for(let y=0;y<15;y++){const w=Math.round((y<4?3.4:4.4-(y-4)*.42)+Math.sin(y*1.3+f*2)*.7),c=Math.round(Math.sin(y*.5+f*3)*(y*.12));for(let x=-w;x<=w;x++)put(D,X+s+x+c,Y+3-y,Math.abs(x)<w-1&&y<9?'w':'e')}/* elmo rachado flutuando no fogo */if(o.v!=='b'){rt(D,X-2+s,Y-3,X-1+s,Y-2,'k');rt(D,X+2+s,Y-3,X+3+s,Y-2,'k')}for(const k of[-1,1])ln(D,X+s+k*6,Y-3,X+s+k*9,Y-10,'IJW')},
 ombro(D,x,y,k){el(D,x,y,6.4,5,IR,{ol:'i'});rt(D,x-5,y+3,x+5,y+3,'Y');ln(D,x+k*4,y-4,x+k*8,y-9,'iJW',2)}},
/* espantalho de vime do tamanho de um celeiro, com brasa nas costelas */
colheita:{w:1.6,arma:GIG.foicona,perna:[CO,2.6,7],braco:[CO,1.9,1.9],cy:-2,
 tras(D,X,Y,o){for(let i=0;i<13;i++){const a=-3.0+i*.24,R=19+(i%2)*4,x=X-o.s*3;ln(D,Math.round(x+Math.cos(a)*6),Math.round(Y-8+Math.sin(a)*6),Math.round(x+Math.cos(a)*R),Math.round(Y-8+Math.sin(a)*R),'lLGY',1);el(D,x+Math.cos(a)*R,Y-8+Math.sin(a)*R,1.7,2.5,OU)}},
 tor(D,X,Y,o){const s=o.s*2;el(D,X,Y,10,9.5,'kkkkkk');if(o.v!=='b')el(D,X+s,Y+2,5.5,5.5,'ooOOQQ');/* vime trançado */for(let i=-4;i<=4;i++){const b=Math.sqrt(Math.max(0,1-i*i/18))*9.5;ln(D,X+Math.round(i*2.3),Math.round(Y-b),X+Math.round(i*2.3),Math.round(Y+b),i%2?'LM':'lL')}for(let j=-3;j<=3;j+=2){const b=Math.sqrt(Math.max(0,1-j*j/13))*10;ln(D,Math.round(X-b),Y+j*3-(j>0?1:0),Math.round(X+b),Y+j*3-(j>0?1:0),'MLl')}pe(D,X-10,X+10,Y+8,12,OU,o.b2?4:3);if(o.v==='b'){pe(D,X-11,X+11,Y-8,20,CP,2);return}pe(D,X-9,X-4,Y+6,13,PN,2);pe(D,X+4,X+9,Y+6,13,PN,5)},
 cab(D,X,Y,o){const s=o.s*3;for(let i=0;i<10;i++){const a=i/10*6.283;el(D,X+s+Math.cos(a)*6.2,Y-2+Math.sin(a)*6,2.8,2.8,PT,{ol:'x'})}el(D,X+s,Y-2,5.6,5.6,o.v==='b'?CO:'kkkkkk');if(o.v==='b')return;ln(D,X-4+s,Y-4,X-2+s,Y-3,'e');ln(D,X+4+s,Y-4,X+2+s,Y-3,'e');rt(D,X-3+s,Y-2,X-2+s,Y-2,'e');rt(D,X+2+s,Y-2,X+3+s,Y-2,'e');for(let i=-3;i<=3;i++)put(D,X+i+s,Y+1+(i%2?1:0)-(Math.abs(i)>2?1:0),'e')},
 ombro(D,x,y,k){pe(D,x-5,x+5,y-4,9,OU,k+2);el(D,x,y-4,2.6,2.6,PT)}}};
/* a Casca: o corpo do herói com um aro partido nas costas e cacos no ar */
function coroaQuebrada(C,S,v,fr){const D=Cell(96,S.P);D.ox=D.oy=0;const t=fr==='par2'?1:0,x=48+(v==='s'?-4:0),y=48-t;if(v!=='b'){aro(D,x,y,17,'bBN',[.5,1.5]);aro(D,x,y,13,'bBN',[3.6,4.4])}for(const[a,b,w]of[[-20,6,3],[-17,15,2],[18,4,2],[21,13,3],[15,-16,2],[-14,-15,3]])bl(D,x+a,y+b+(t?-1:1)*((a&1)?1:0),w,w+1,'bbBBNN');for(let i=0;i<C.c.length;i++)if(C.c[i]){D.c[i]=C.c[i];D.m[i]=C.m[i];D.l[i]=C.l[i]}if(v==='b'){aro(D,x,y+3,17,'bBN',[.5,1.5])}return D}
/* rastro do golpe: a lâmina passou por aqui há um instante */
const ARCO={sl1:{f:[104,192],s:[112,14],b:[40,62]},sl2:{b:[96,150]},ov1:{s:[112,-12]}};
function rastro(D,fr,v,hx,hy,Rm){const A=ARCO[fr]?.[v];if(!A)return;D.L=(D.L+1)%250||1;const n=D.n,g=D.ox,lg=Rm*.24;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=x-g-hx,dy=y-g-hy,d=Math.hypot(dx,dy);if(d>Rm||d<Rm-lg*1.6)continue;let a=Math.atan2(-dy,dx)*180/Math.PI;for(const q of[a,a+360,a-360]){const t=(q-A[0])/(A[1]-A[0]);if(t<0||t>1)continue;const e=Rm-d,lim=lg*1.5*Math.pow(t,.8);if(e>lim)continue;if(t<.45&&((x+y)&1))continue;if(t<.2&&(x&1))continue;const i=y*n+x;if(D.c[i]&&D.m[i]!=='.')continue;put(D,x-g,y-g,e<lim*.34?'w':e<lim*.7?'W':'J')}}}
/* a queda em seis quadros: cede, tomba, desaba e vira destroço */
const RESTO={ash_jailer:['iiIIJW','iiIIJW','gGYYww'],reisapo:['bbBBNN','hhHHFF','ZzssSS'],coveira:['bbBBNN','55667788','bbBBNN'],sirflor:['ggGGYY','xxXXVV','ggGGYY'],rainha:['011223','ggGGYY','55667788'],irmacera:['bbBBNN','bbBBNN','55667788'],maerata:['hhHHFF','bbBBNN','hhHHFF'],semdono:['iiIIJW','iiIIJW','55667788'],colheita:['llLLMM','ggGGYY','ggGGYY'],casca:['bbBBNN','bbBBNN','iiIIJW']};
function derruba(C,S,t){const n=C.n,D=Cell(n,S.P);D.ox=D.oy=C.ox;const big=n===96,gy=big?75:37,cx=n/2-.5,sq=(big?[.95,.82,.64,.50,.40,.32]:[.94,.76,.54,.38,.26,.18])[t],sp=[1,1.04,1.14,1.24,1.32,1.36][t],sh=[.10,.26,.34,.30,.2,.1][t],er=[0,0,.03,.14,.34,.60][t];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const h=(gy-y)/sq;if(h<-1)continue;const sy=Math.round(gy-h),sx=Math.round(cx+(x-cx)/sp+h*sh*(big?.45:.8));if(sx<0||sy<0||sx>=n||sy>=n)continue;const i=sy*n+sx;if(!C.c[i]||C.m[i]==='w'&&C.l[i]===0)continue;const r=((x*73+y*151+(x*y)%37)%101)/101;if(r<er*(.5+h/(big?34:17)))continue;let m=C.m[i];if(t>1&&'eoOQ'.includes(m))m=t<4&&r<.4?m:'k';const k=y*n+x;D.m[k]=m;D.c[k]=D.P[m]||C.c[i];D.l[k]=C.l[i]}
 if(big&&t>1){const Q=RESTO[S.b32||'casca'],N=[0,0,6,13,22,30][t];for(let i=0;i<N;i++){const a=(i*2.399)%6.283,d=((i*37)%19)/19*(10+t*2.6),x=Math.round(48+Math.cos(a)*d*1.25),y=Math.round(74-Math.pow(Math.max(0,1-d/25),.8)*(i%6)*2.5),q=Q[i%3],w=2+(i*7)%4;if(i%3===1)el(D,x,y-1,w*.9,w*.62,q);else bl(D,x-w,y-w+1,w+2,w,q.slice(0,6))}
  if(t>3){/* o que sobra da alma continua aceso */const y=57-(t-3)*3;D.L++;el(D,48,y,3.4,4.4,'eeeeww',{ol:'E'});runa(D,48,y)}}
 return D}
/* monta o colosso a partir das mesmas poses dos corpos pequenos */
function colosso(S,v,fr){const K=COL[S.b32],D=Cell(96,S.P);D.ox=D.oy=0;D.max=79;const walk=fr.startsWith('wk')?+fr[2]:-1,id=fr.startsWith('id')?+fr[2]:0,b2=id>1||walk>2,p=POSEP[walk>=0||id||fr==='par2'?'par':fr==='h2'?'hu':fr][v],s=v==='s'?1:0,ph=walk*Math.PI/3,
  /* respiração em camadas: tronco, cabeça e braços não sobem juntos */sob=id>1?1:0,cb=id===1?1:id===3?-1:0,pis=walk>=0?[1,0,-1,1,0,-1][walk]:0,h2=fr==='h2';
 const dx=(p.dx||0)*2+(h2?(s?-1:1):0),dy=(p.dy||0)*2+(p.sit?4:0)+sob+pis+(h2?1:0)+(K.cy||0),X=48+dx,Y=57+dy,w=K.w,H=q=>[Math.round(48+((q[0]+8.5)*2-48-(s?4:0))*(s?1.12:w*.87)+(s?3:0)),Math.round((q[1]+8.5)*2+sob)];
 const R=H(p.R),L=H(p.L);if(walk>=0){const k=3.6*Math.sin(ph);if(s){R[0]=Math.round(R[0]-k*1.7);L[0]=Math.round(L[0]+k*1.7)}else{R[1]=Math.round(R[1]-k);L[1]=Math.round(L[1]+k)}}
 const o={v,s,fr,t:b2?1:0,b2,walk},q=K.braco,SX=Math.round(9*w*.86),sR=s?X-1:v==='b'?X+SX:X-SX,sL=s?X+4:v==='b'?X-SX:X+SX,sy=Y-6;
 const braco=(x0,h,k)=>{const mx=(x0+h[0])/2+(s?-3:k*4),my=(sy+h[1])/2+1;tb(D,x0,sy,mx,my,q[1]+.6,q[1],q[0]);tb(D,mx,my,h[0],h[1],q[1],q[2],q[0]);el(D,h[0],h[1],q[2]+.8,q[2]+.8,q[0],q[2]>2?{ol:q[0][0]}:{})};
 const arma=()=>{if(p.hide||!K.arma||S.nu)return;D.L=(D.L+1)%250||1;const a=p.a*Math.PI/180,c=Math.cos(a),n=-Math.sin(a),f=s&&fr!=='sl0'&&fr!=='ov0'?-1:1;for(let y=0;y<96;y++)for(let x=0;x<96;x++){const ax=x-R[0],ay=y-R[1],ch=K.arma(ax*c+ay*n,(-ax*n+ay*c)*f);if(ch)put(D,x,y,ch)}};
 const pernas=()=>{if(!K.perna)return;const[pq,pr,px]=K.perna,up=walk>=0?[Math.round(Math.max(0,Math.sin(ph))*4),Math.round(Math.max(0,-Math.sin(ph))*4)]:[0,0],st=s?(walk>=0?[Math.round(-7*Math.cos(ph)),Math.round(7*Math.cos(ph))]:p.dx>1?[-5,7]:[-4,4]):[-px,px];for(const i of[0,1]){const x=X+(s?st[i]*.5:st[i]*.8),f=(s?48+dx*.5:X)+st[i],fy=75-pr-up[i];tb(D,x,Y+7,f,fy,pr,pr*.9,pq);el(D,f+(s?1.5:0),75-2-up[i],pr+1.6,2.6,pq,{ol:pq[0]})}};
 const om=(x,k)=>K.ombro?.(D,Math.round(x),sy,k,o);
 if(v==='b'){arma();K.tras?.(D,X,Y,o);pernas();braco(sL,L,-1);braco(sR,R,1);K.tor(D,X,Y,o);om(sL,-1);om(sR,1);K.cab(D,X,Y-12+cb,o);K.fim?.(D,X,Y,o)}
 else if(s){K.tras?.(D,X,Y,o);braco(sL,L,1);pernas();K.tor(D,X,Y,o);K.cab(D,X+2,Y-12+cb,o);K.fim?.(D,X,Y,o);arma();braco(sR,R,-1);om(sR,-1)}
 else{const at=fr==='ov0'||fr==='ca0'||fr==='sl0';K.tras?.(D,X,Y,o);if(at)arma();pernas();braco(sL,L,1);K.tor(D,X,Y,o);om(sL,1);K.cab(D,X,Y-12+cb,o);K.fim?.(D,X,Y,o);if(!at)arma();braco(sR,R,-1);om(sR,-1)}
 if(K.arma)rastro(D,fr,v,R[0],R[1],30);return D}
/* ---- bichos e coisas ---- */
const FERA={
lobo:{s:[['................','..........33....','.........3322...','........3322e21.','3......332222222','33.333333322221.','.322222222222...','..2222222221....','..22.22.22.21...','..11.11.11.11...','..1...1.1...1...'],['................','..........33....','.........3322...','3.......3322e21.','33.....332222222','.32333333322221.','..22222222222...','..2222222221....','...2221..2221...','...1111..1111...','....11....11....']],
 f:[['....3......3....','....32....32....','....33322222....','....3e2222e1....','....32222221....','.....2NkkN1.....','....3322211.....','...332222211....','...322222211....','...22.2..121....','...11.1..1.1....'],['....3......3....','....32....32....','....33322222....','....3e2222e1....','....32222221....','.....2NkkN1.....','....3322211.....','...332222211....','...322222211....','...12.2..221....','....1.1..11.....']],
 b:[['....3......3....','....32....32....','....33322222....','....33222221....','....32222221....','...332322211....','..3323322221....','..3322322221....','...322322211....','...22.3..121....','...11....1.1....'],['....3......3....','....32....32....','....33322222....','....33222221....','....32222221....','...332322211....','..3322332221....','..3322232221....','...322232211....','...12....221....','....1....11.....']]},
urso:{s:[['...33333..33....','..33333333333...','.3333222223323..','.332222222222e1.','.3222222222222LL','.322222222222k1.','.3222222222211..','.32222222221....','.2221122221.....','.221..22221.....','.221...2221.....','.111...1111.....'],['...33333..33....','..33333333333...','.3333222223323..','.332222222222e1.','.3222222222222LL','.322222222222k1.','.3222222222211..','.32222222221....','..222222221.....','..2221.2221.....','..1221.2211.....','...111.111......']],
 f:[['...33.....33....','...3233333321...','...3322222221...','...322e22e221...','...3222LL2221...','..332LLkkLL211..','..3322LLLL2211..','..32222222221...','..322222222211..','..3221...2221...','..3221...2221...','..BBb....BBb....'],['...33.....33....','...3233333321...','...3322222221...','...322e22e221...','...3222LL2221...','..332LLkkLL211..','..3322LLLL2211..','..32222222221...','..322222222211..','..2221...3221...','..1111...2221...','.........BBb....']],
 b:[['...33.....33....','...3233333321...','...3322222221...','...3322222221...','..33222222221...','..332222222211..','..322222222211..','..322232222211..','..322222222211..','..3221...2221...','..3221...2221...','..1111...1111...'],['...33.....33....','...3233333321...','...3322222221...','...3322222221...','..33222222221...','..332222222211..','..322222222211..','..322232222211..','..322222222211..','..2221...3221...','..1111...2221...','.........1111...']]},
aranha:{s:[['....3222........','..322221..11....','.3222222.1..1...','.22e22221NNN.1..','.222222221NNNN1.','.12222211eNeNb.1','..1111.1.NNNNb.1','.1.1..1.1.bkb..1','1..1..1..1..1...','1..1...1.1...1..'],['....3222........','..322221.11.....','.3222222.1.1....','.22e22221NNN1...','.222222221NNNN1.','.12222211eNeNb1.','.11111.1.NNNNb.1','1..1..1..1kb...1','1.1...1.1..1...1','.1.1..1..1..1...']],
 f:[['......3222......','.....322221.....','..11.322221.11..','.1..32222211..1.','1...NNNNNNb1...1','1.11NeeNeeb.11.1','11..NeeNeeb1..11','1...NNNNNNb...1.','1..1.bNkNb.1...1','...1..k.k..1....','..1.........1...'],['......3222......','.....322221.....','.11..322221..11.','1..1322222111..1','1...NNNNNNb....1','11.1NeeNeeb1.11.','1.1.NeeNeeb.1..1','..1.NNNNNNb1...1','.1...bNkNb..1...','.1....k.k...1...','..1........1....']],
 b:[['......3222......','.....322221.....','..11.3e22e1.11..','.1..32222221..1.','1...32e22e21...1','1.1132222221.1.1','11..22222221..11','1...12222211..1.','1..1.111111.1..1','...1.......1....','..1.........1...'],['......3222......','.....322221.....','.11..3e22e1..11.','1..132222221.1.1','1...32e22e21...1','11.132222221.11.','1.1.22222221.1.1','..1.12222211...1','.1...111111.1...','.1..........1...','..1........1....']]},
fungo:{s:[['.....3333.......','...33V3332......','..3333333V22....','.3V33333333221..','.333V33333V2221.','.1111111111111..','....BNNNNBb.....','....BNkNkNb.....','....BNkNkNb.....','....bBBBBBb.....','.....bb.bb......'],['................','.....3333.......','...33V3332......','..3333333V22....','.3V33333333221..','.333V33333V2221.','.1111111111111..','....BNkNkNb.....','....BNkNkNb.....','....bBBBBBb.....','....bb..bb......']]},
mimico:{s:[['................','..LLLLLLLLLLl...','.LMMMMGMMMMMLl..','.LMLLLGLLLLLLl..','.GGGGGYGGGGGGg..','.wkwkwkwkwkwkw..','.kkekkkkkkekkk..','.kwuuuuuuuuwkk..','.LMwLMGuuMLwLl..','.LMLLLGuuLLLLl..','.GGGGGGGGGGGGg..'],['..LLLLLLLLLLl...','.LMMMMGMMMMMLl..','.LMLLLGLLLLLLl..','.GGGGGYGGGGGGg..','.wkwkwkwkwkwkw..','.kkkkkkkkkkkkk..','.kkekkkkkkekkk..','.kwuuuuuuuuwkk..','.LMwLMGuuMLwLl..','.LMLLLGuuuLLLl..','.GGGGGGGuuGGGg..']]},
torre:{s:[['......NN........','.....NkkB.......','.....BeeB.......','......Bb........','....N.NB.N......','....BNNBBb......','......Bb........','...N.NNBb.N.....','...BNNNBBBb.....','.....NBb........','....NNBBBb......','...NNBBBBBb.....'],['......NN........','.....NkkB.......','.....BeeB.......','......Bb........','....N.NB.N......','....BNNBBb......','......Bb........','...N.NNBb.N.....','...BNNNBBBb.....','.....NBb........','....NNBBBb......','...NNBBBBBb.....']]}};
FERA.hound=FERA.lobo;FERA.fera=FERA.lobo;
function bicho(S,v,fr){const C=Cell(48,S.P),K=FERA[S.fera],A=K[v]||K.s,f=/^an/.test(fr)?+fr[2]%2:fr==='par2'?S.fera==='lobo'||S.fera==='urso'||S.fera==='aranha'?0:1:0,r=A[f],w=fr.endsWith('0')&&!/^an/.test(fr),s=/1$/.test(fr)&&!/^an/.test(fr),h=r.length,y=30-h+(fr==='par2'&&f===0?0:0),hu=fr==='hu'||fr==='ti';pl(C,r,8+(v==='s'?(w?-2:s?3:hu?-1:0):0),y+(w?-1:s||hu?0:0));return C}
/* ---- folha inteira ---- */
function corpo32(S,v,F,nu){if(nu)S={...S,w:null,torch:0};if(S.b32)return colosso(nu?{...S,nu:1}:S,v,F);if(S.fera){const C=bicho(S,v,F==='h2'?'hu':F);return S.big?dobra(C):C}let C=quadro(S,v,F==='h2'?'hu':F);if(S.rs&&S.w&&ARMA[S.w])rastro(C,F,v,F==='sl1'&&v==='s'?17:15,23,13);if(S.big){C=dobra(C);if(S.porc)C=coroaQuebrada(C,S,v,F)}return C}
const CACHE=new Map();
function folha(S){const key=S.key;if(CACHE.has(key)){const q=CACHE.get(key);CACHE.delete(key);CACHE.set(key,q);return q}
 S.P=palette(S);const n=S.big?96:48,nf=FR.length,w=n*nf,h=n*3,col=new Uint8Array(w*h*4),nor=new Uint8Array(w*h*4);
 const BASE=[];for(let r=0;r<3;r++)for(let f=0;f<nf;f++){const F=FR[f],ch=/^(id|wk)/.test(F);if(S.b32?/^(an|par2)/.test(F):ch)continue;const de=/^de/.test(F)?+F[2]:-1;let C;if(de>=0){BASE[r]||(BASE[r]=corpo32(S,VW[r],'hu',1));C=derruba(BASE[r],S,de)}else C=corpo32(S,VW[r],F);fim(C);grava(C,col,nor,f*n,(2-r)*n,w,S)}
 const q={n,w,h,nf,col,nor};CACHE.set(key,q);if(CACHE.size>90)CACHE.delete(CACHE.keys().next().value);return q}
/* cor e relevo na folha: normal arredondada por parte, metal no azul, luz própria no alfa */
function grava(C,col,nor,ox,oy,w,S){const n=C.n;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,k=((oy+n-1-y)*w+ox+x)*4,c=C.c[i];if(!c)continue;
 let x0=x,x1=x,y0=y,y1=y;const l=C.l[i],out=C.m[i]==='#',ok=j=>C.c[j]&&(out||C.l[j]===l||C.m[j]==='#');while(x0>0&&ok(y*n+x0-1))x0--;while(x1<n-1&&ok(y*n+x1+1))x1++;while(y0>0&&ok((y0-1)*n+x))y0--;while(y1<n-1&&ok((y1+1)*n+x))y1++;
 const u=(x-(x0+x1)/2)/((x1-x0)/2+1),v=(y-(y0+y1)/2)/((y1-y0)/2+1),nx=u*.78,ny=-v*.62+.10;
 const m=C.m[i],em=EMI.includes(m)?255:0,mt='iIJWgGY'.includes(m)?255:0;
 for(let q=0;q<3;q++)col[k+q]=Math.max(0,Math.min(255,c[q]));col[k+3]=out?200:255;nor[k]=128+nx*127;nor[k+1]=128+ny*127;nor[k+2]=mt;nor[k+3]=255-em}}

/* ---- da ficha 3D para a ficha de pixel ---- */
const PELE={human:'#eab48c',elf:'#f2cca6',drow:'#7d70a4',dwarf:'#e0a07c',halfling:'#edb98e',gnome:'#f0c09c',goblin:'#8fb648',hobgoblin:'#c86c42',orc:'#74985a',half_orc:'#a4b47e',ogre:'#b4ac62',tiefling:'#c84e48',dragonborn:'#a8623a',aasimar:'#f8dcc4'};
const PELO={elf:'#e8c46a',drow:'#e4e0f0',dwarf:'#c2642a',halfling:'#8a5028',gnome:'#e08a5a',goblin:'#3a3020',hobgoblin:'#2a1c1c',orc:'#2a2420',half_orc:'#3a2a22',ogre:'#4a3620',tiefling:'#2a1626',dragonborn:'#5a2c1a',aasimar:'#f4e6b4'};
const ALT={halfling:2,gnome:2,goblin:2,dwarf:1};
const CLA={
fighter:{arm:'plate',gear:['elmo'],hk:'short',sash:1,cp:1,mg:['J','I'],hand:'I',legc:['I','i'],boot:['I','i'],hair:'#6a3a22'},
rogue:{arm:'couro',gear:['capuz'],hk:'short',cp:1,mg:['3','2'],hand:'L',legc:['l','l'],hair:'#3a2a30'},
necromancer:{arm:'robe',robe:1,gear:['capuz','chifres'],hk:'long',cp:1,mg:['3','2'],hair:'#e4e0e8'},
wizard:{arm:'robe',robe:1,gear:['mago'],hk:'long',barba:1,cp:0,mg:['3','2'],hair:'#eae4dc'},
cleric:{arm:'robe',robe:1,gear:['mitra'],hk:'short',cp:0,mg:['N','B'],hair:'#a8642c',ouro:1},
druid:{arm:'hood',gear:['folhas','galhada'],hk:'long',barba:1,cp:1,mg:['3','2'],legc:['l','l'],hair:'#8a5a2c',sho:'fur'},
ranger:{arm:'hood',gear:['capuz'],hk:'short',cp:1,mg:['3','2'],hand:'L',legc:['L','l'],hair:'#c27a34'},
barbarian:{arm:'nu',hk:'wild',barba:1,sho:'fur',cp:0,mg:['s','z'],legc:['2','1'],hair:'#dc4c1e',pel:1},
bard:{arm:'hat',gear:['chapeu'],hk:'long',cp:1,mg:['3','2'],hair:'#d89a3a',ex:'#4ac0a0'},
monk:{arm:'wrap',gear:['faixa'],hk:'',cp:0,mg:['s','z'],legc:['N','B'],boot:['l','l'],bare:1,hair:'#2a2226',sash:1},
paladin:{arm:'plate',gear:['asas'],hk:'short',sho:'ouro',cp:1,sash:1,mg:['J','I'],hand:'G',legc:['J','I'],boot:['G','g'],hair:'#e0b050',iron:'#b4c0d4'},
sorcerer:{arm:'robe',robe:1,hk:'fogo',cp:1,mg:['3','2'],hair:'#ff8a3a'},
warlock:{arm:'robe',robe:1,gear:['capuz','chifres'],hk:'short',cp:1,mg:['3','2'],hair:'#2a2038'},
artificer:{arm:'couro',gear:['gorro','oculos'],hk:'short',cp:0,mg:['N','B'],hand:'L',legc:['l','l'],hair:'#b0562a'}};
function heroi(cls,race,o){const c=CLA[cls],p=o.pal||['#8a4a3a','#d9a441','#5a2a2a'];return{...c,col:p[0],gold:p[1],cape:p[2],iron:c.iron||'#9aa6b8',skin:PELE[race]||PELE.human,hair:PELO[race]&&!c.pel?PELO[race]:c.hair,race,sh:ALT[race]||0,fr:o.fr??5,torch:!c.shield&&!['fighter','paladin'].includes(cls),shield:['fighter','paladin'].includes(cls),glow:o.glow,eyes:'#ffe6a0'}}
/* quem tem rosto de porcelana com olho aceso (goblins, saqueadores, criança) usa a casca inteira */
function criatura(S,o={}){const a=S.cl.armor,hd=S.head||0,r=S.race2?.id||S.race||'human',bones=r==='skeletal',plate=a==='plate',rb=S.robe?1:0,sc=o.sc||1;
 const f={col:S.cl.color,cape:S.cape||S.cl.color,gold:S.gold||'#d9a441',iron:S.iron||'#8a93a8',skin:S.skin||S.race2?.skin||PELE[r]||PELE.human,hair:S.hair||PELO[r]||'#5a3a28',eyes:typeof S.eyes==='string'?S.eyes:'#ffb43c',glow:o.glow,
  arm:rb?'robe':plate?'plate':a==='bones'?'bones':a==='fur'?'fur':a==='wrap'?'wrap':a==='hat'?'hat':'hood',robe:rb,cp:S.nocape?0:1,race:r,sh:o.big?0:sc<.66?3:sc<.82?2:sc<.94?1:0,big:o.big?1:0,fat:S.fat>.35?1:0,tail:S.tail?1:0,sash:S.sash?1:0,
  mg:plate?['J','I']:rb||a==='hood'||a==='hat'?['3','2']:bones?['N','B']:['s','z'],hand:plate?'I':bones?'B':'s',legc:plate?['I','i']:bones?['B','b']:['l','l'],boot:bones?['B','b']:plate?['J','i']:['L','l'],sho:a==='fur'?'fur':0};
 if(hd){f.head=hd;if(hd==='sapo'){f.ex2=S.belly||'#e8dc98';f.capk=S.cap?1:0;if(S.cap)f.iron=S.cap}if(hd==='rato')f.ex=S.tail||'#e0a8a0';if(hd==='corvo'){f.ex=S.hat||S.cape||'#2a3058'}if(hd==='flor'){f.ex=S.petal;f.skin='#8aa04e';f.hair='#4a6a2a';f.mg=['H','h'];f.hand='H'}if(hd==='veu'){f.ex2=S.veil||'#33264a';f.crown=1}f.crown=f.crown||S.crown?1:0}
 else if(bones){f.head='caveira';if(a==='hat')f.gear=['chapeu'];if(a==='bones')f.gear=[]}
 else if(plate){f.head='fechado';f.pluma=S.plume?1:0;f.ex=S.plume}
 else if(S.casca){const c=CLA[S.casca]||{};f.fr=0;f.eyeOn=1;f.gear=S.casca==='barbarian'?0:c.gear;f.hk=S.casca==='barbarian'?'wild':0;if(S.casca==='barbarian'){f.hair='#2a2022';f.hk='wild';delete f.fr;f.hkOn=1}if(S.hk){f.hk=S.hk;f.fr=5;f.gear=0;f.eyeOn=0}}
 else if(a==='hood'||a==='bones')f.head='vazio';
 else{f.fr=5;f.hk='short';if(r==='dwarf'||r==='halfling')f.sh=1;if(a==='fur')f.barba=1}
 f.rs=1;if(S.ghost)f.ghost=1;if(o.big&&COL[S.cl.id]){f.b32=S.cl.id;f.iron=PEDRA[S.cl.id]||f.iron;if(MUSGO[S.cl.id])f.hair=MUSGO[S.cl.id]}return f}
const PEDRA={ash_jailer:'#8a8078',reisapo:'#8c9484'},MUSGO={ash_jailer:'#7a6a5a',reisapo:'#5a8a3a',maerata:'#7a5a40',sirflor:'#5a8a3a'};
return{folha,heroi,criatura,grava,CLA,PELE,PELO,ALT,palette,Cell,put,pl,line,weapon,fim,dobra,ramp,mix,hex,lum,sat,FR,FI,VW,ARMA,quadro,cabeca,bicho,BOWF,BOWS,XB,BOOK,LUTE,rm,GEAR,HAIR,FERA,CACHE}})();
