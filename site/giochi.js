/* Giochi da fare insieme all'animaletto. Ogni quiz è una funzione che, dato il livello (2: 7-9 anni, 3: 10+),
   restituisce una domanda: {id, q testo, vis immagini, o risposte [{h html, ok}], dopo frase finale}.
   Memory e Musica hanno una logica propria. */
{
const {ART,KINDS,pet,shape,circ,star,INK,icon}=Art,TAU=Math.PI*2,$=i=>document.getElementById(i);
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rint(0,a.length-1)],mix=a=>{a=a.slice();for(let i=a.length;i>1;){const j=rint(0,--i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const C5={rosso:'#e8384f',giallo:'#ffd045',blu:'#2f6fd6',verde:'#3fa648',viola:'#8f5bd0'};
/* parola italiana, disegno, parola inglese */
const TUTTE=[['mela','mela','apple'],['pesce','pesce','fish'],['banana','banana','banana'],['fragola','fragola','strawberry'],['carota','carota','carrot'],['biscotto','biscotto','cookie'],['palla','palla','ball'],['luna','nanna','moon'],['stella','stella','star'],['cuore','cuore','heart'],['casa','casa','house'],['gatto','gatto','cat'],['cane','cane','dog'],['coniglio','coniglio','rabbit'],['tartaruga','tartaruga','turtle'],['criceto','criceto','hamster'],['pappagallo','pappagallo','parrot']];
/* niente animali non ancora incontrati */
let WORDS=TUTTE;const parole=()=>{WORDS=TUTTE.filter(w=>!KINDS[w[1]]||Catalogo.ok('specie',w[1]));};
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- disegni ---------- */
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p;};
const txt=(g,t,x,y,s,c,w=11)=>{g.font=`${s}px "Bagel Fat One",Lexend,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(w){g.lineWidth=w;g.strokeStyle=INK;g.strokeText(t,x,y);}g.fillStyle=c;g.fillText(t,x,y);};
const poly=(n,r)=>{const p=new Path2D(),a0=-Math.PI/2+(n%2?0:Math.PI/n);for(let i=0;i<n;i++)p[i?'lineTo':'moveTo'](Math.cos(a0+i*TAU/n)*r,Math.sin(a0+i*TAU/n)*r);p.closePath();return p;};
const SH={cerchio(g,c){g.beginPath();g.arc(0,0,38,0,TAU);g.fillStyle=c;g.fill();g.lineWidth=6;g.strokeStyle=INK;g.stroke();},quadrato(g,c){shape(g,rr(-36,-36,72,72,4),c,6);},triangolo(g,c){const p=new Path2D('M0-40L42 34H-42Z');shape(g,p,c,6);},stella(g,c){star(g,0,4,46,c,6);},cuore(g,c){shape(g,'M0 40C-60 0-46-40-20-38C-8-38 0-28 0-20C0-28 8-38 20-38C46-40 60 0 0 40Z',c,6);}};
const fig=(k,c)=>g=>SH[k](g,c);
function clock(h,m,nums=true){return g=>{circ(g,0,0,46,INK);circ(g,0,0,41,'#fff');for(let i=1;i<=12;i++){const a=i*TAU/12-Math.PI/2;if(nums)txt(g,i,Math.cos(a)*31,Math.sin(a)*31+.5,11.5,INK,0);else circ(g,Math.cos(a)*35,Math.sin(a)*35,2,INK);}
  const L=(a,l,w,c)=>{g.lineCap='round';g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*l,-Math.cos(a)*l);g.stroke();};L((h%12+m/60)*TAU/12,17,6,'#e8384f');L(m*TAU/60,27,4,'#2f6fd6');circ(g,0,0,4,INK);};}
const BIN={carta:['#2f6fd6','giornale','nella carta'],plastica:['#ffc928','bottigliaP','nella plastica'],vetro:['#3fa648','bottigliaV','nel vetro'],organico:['#8a5a34','torsolo','nell’organico']};
const bin=k=>g=>{const[c,i]=BIN[k];shape(g,'M-34-20H34L28 46H-28Z',c,6);shape(g,rr(-40,-32,80,14,6),c,6);shape(g,rr(-10,-41,20,10,4),c,5);circ(g,0,14,21,'#fff');g.save();g.translate(0,14);g.scale(.36,.36);ART[i](g);g.restore();};
const box=(c,who,out)=>g=>{if(who){g.save();g.beginPath();g.rect(-60,-90,120,out?104:97);g.clip();g.translate(0,out?46:58);g.scale(.265,.265);pet(g,who.k,KINDS[who.k].pal[who.col],{t:1,happy:out?1:.3,armL:out?2.4:.2,armR:out?2.4:.2,look:{x:0,y:0},acc:out?who.acc:null});g.restore();}
  shape(g,rr(-38,4,76,42,5),c,6);shape(g,out?'M-38 4L-52 18L-46 24L-32 10Z':rr(-43,-6,86,16,4),c,6);if(out)shape(g,'M38 4L52 18L46 24L32 10Z',c,6);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-7,out?7:12,14,out?36:31);};
Object.assign(ART,{
 giochi(g){shape(g,'M-26-20H26C44-20 50 20 42 30C34 38 24 24 18 14H-18C-24 24-34 38-42 30C-50 20-44-20-26-20Z','#8f5bd0',6);g.fillStyle='#fff';g.fillRect(-31,-6,18,6);g.fillRect(-25,-12,6,18);circ(g,17,2,5.5,'#ffd045');circ(g,28,-8,5.5,'#ff4f7a');shape(g,'M-3-20V-34H3V-20',INK,3);circ(g,0,-36,7,'#e8384f');},
 forme(g){g.save();g.scale(.52,.52);g.translate(-38,30);SH.quadrato(g,C5.blu);g.translate(76,4);SH.cerchio(g,C5.rosso);g.translate(-38,-72);SH.triangolo(g,C5.giallo);g.restore();},
 ombre(g){g.save();g.translate(14,40);g.scale(.29,.29);g.globalAlpha=.9;g.fillStyle=INK;for(const s of[-1,1]){g.save();g.scale(s,1);g.fill(new Path2D('M22-264L80-318L98-208Z'));g.restore();}g.beginPath();g.ellipse(0,-186,100,84,0,0,TAU);g.ellipse(0,-60,68,76,0,0,TAU);g.fill();g.restore();g.save();g.translate(-14,44);g.scale(.29,.29);pet(g,Catalogo.prima(),KINDS[Catalogo.prima()].pal[0],{t:1,happy:.3,armL:.25,armR:.25,look:{x:0,y:0}});g.restore();},
 memory(g){g.save();g.rotate(-.2);shape(g,rr(-42,-30,40,56,7),'#16918d',5);txt(g,'?',-22,-1,30,'#fff',7);g.restore();g.save();g.rotate(.14);shape(g,rr(2,-32,40,56,7),'#fff',5);star(g,22,-4,14,'#ffd045',4);g.restore();},
 musica(g){for(const[x,y]of[[-20,26],[24,18]]){g.beginPath();g.ellipse(x,y,14,10,-.35,0,TAU);g.fillStyle='#ff4f7a';g.fill();g.lineWidth=5;g.strokeStyle=INK;g.stroke();}shape(g,'M-10 24V-30L36-40V16H28V-22L-2-15V24Z','#ff4f7a',5);},
 inglese(g){shape(g,'M-30-36H30Q46-36 46-20V8Q46 24 30 24H-4L-24 42V24H-30Q-46 24-46 8V-20Q-46-36-30-36Z','#fff',6);txt(g,'Hi!',0,-5,36,'#2f6fd6',0);},
 riciclo(g){bin('vetro')(g);},orologio(g){clock(3,0,false)(g);},
 lampo(g){shape(g,'M10-46L-30 8H-4L-12 46L32-12H5L20-46Z','#fff',6);},
 nascondino(g){g.scale(.92,.92);box('#e8384f',{k:Catalogo.prima(),col:0},true)(g);},
 giornale(g){shape(g,'M-36-30H28V34H-30Q-36 34-36 28Z','#f4f1ea',5);shape(g,'M28-16H40V26Q40 34 34 34H28Z','#d8d2c4',5);g.fillStyle=INK;g.fillRect(-28,-22,48,9);g.fillStyle='#9a93a5';g.fillRect(-28,-6,20,18);for(let i=0;i<5;i++)g.fillRect(i<3?-3:-28,-6+i*8,i<3?23:48,4);},
 cartone(g){g.translate(-6,0);shape(g,'M-38-10L0 6V44L-38 26Z','#c98d4e',5);shape(g,'M38-10L0 6V44L38 26Z','#b0763b',5);shape(g,'M0-26L38-10L0 6L-38-10Z','#e2ab6c',5);shape(g,'M38-10L52-24L14-40L0-26Z','#d99f60',5);},
 bottigliaP(g){shape(g,'M-8-34H8V-24Q20-16 20-2V38Q20 44 14 44H-14Q-20 44-20 38V-2Q-20-16-8-24Z','#c9efff',5);shape(g,rr(-11,-46,22,13,3),'#2f6fd6',5);g.fillStyle='#5fb8ea';g.fillRect(-17,4,34,20);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(-11,-6);g.lineTo(-11,0);g.moveTo(-11,28);g.lineTo(-11,38);g.stroke();},
 flacone(g){shape(g,'M-22-14Q-22-24-10-24H12Q24-24 24-14V38Q24 44 18 44H-16Q-22 44-22 38Z','#ff9ac0',5);shape(g,'M-5-34H7V-24H-5Z','#fff',5);shape(g,'M-24-44H10V-34H-14L-24-36Z','#fff',5);circ(g,1,10,12,'#fff');circ(g,-2,8,5,'#9fe0ff');circ(g,6,13,4,'#9fe0ff');},
 bottigliaV(g){shape(g,'M-7-46H7V-20Q18-12 18 2V38Q18 44 12 44H-12Q-18 44-18 38V2Q-18-12-7-20Z','#4fb870',5);shape(g,rr(-17,6,34,22,2),'#fff3dc',4);g.strokeStyle='#c4f0d0';g.lineWidth=4;g.beginPath();g.moveTo(-10,-8);g.lineTo(-10,1);g.stroke();},
 vasetto(g){shape(g,'M-26-22Q-34-14-34-4V34Q-34 44-24 44H24Q34 44 34 34V-4Q34-14 26-22Z','#e8384f',5);shape(g,rr(-30,-38,60,17,4),'#ffd045',5);shape(g,rr(-22,-2,44,28,3),'#fff3dc',4);g.save();g.translate(0,12);g.scale(.26,.26);ART.fragola(g);g.restore();},
 buccia(g){shape(g,'M-6-40H6L10-14Q34-4 44 28Q24 26 12 8Q10 30 0 44Q-10 30-12 8Q-24 26-44 28Q-34-4-10-14Z','#ffd23d',5);shape(g,'M-6-40H6L7-32H-7Z','#7a5a1f',3);},
 torsolo(g){shape(g,'M-26-24Q0-36 26-24Q22-12 8-6Q4 8 8 20Q22 26 24 36Q0 48-24 36Q-22 26-8 20Q-4 8-8-6Q-22-12-26-24Z','#fff3c4',5);shape(g,'M-26-24Q0-36 26-24Q0-14-26-24Z','#e8384f',4);shape(g,'M-24 36Q0 28 24 36Q0 48-24 36Z','#e8384f',4);circ(g,0,6,3.4,INK);circ(g,0,14,3,INK);g.lineWidth=5;g.strokeStyle=INK;g.beginPath();g.moveTo(0,-28);g.lineTo(5,-42);g.stroke();}
});
const memo={};
/* disegna in un quadrato e restituisce un <img>; ombra = solo sagoma */
function img(key,fn,o={}){const id=key+(o.ombra?'!'+(o.rot||0):'');memo[id]??=(()=>{const c=document.createElement('canvas');c.width=c.height=240;const g=c.getContext('2d');g.lineCap=g.lineJoin='round';g.translate(120,120);if(o.rot)g.rotate(o.rot);g.scale(2.1,2.1);fn(g);if(o.ombra){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#2c2350';g.fillRect(0,0,240,240);}return c.toDataURL();})();
  return `<img src="${memo[id]}" alt="${o.alt||''}">`;}
const petPic=k=>g=>{g.translate(0,49);g.scale(.262,.262);pet(g,k,KINDS[k].pal[0],{t:1,happy:.3,armL:.25,armR:.25,look:{x:0,y:0}});};
const pic=(n,o={})=>KINDS[n]?img('p-'+n,petPic(n),o):img('a-'+n,g=>{g.scale(.92,.92);ART[n](g);},o);

/* ---------- quiz ---------- */
const num=(ok,n,lo=0,span=3)=>{const s=new Set([ok]);let k=0;while(s.size<n){const v=ok+rint(-span,span);if(v>=lo&&v!==ok)s.add(v);if(++k>60)s.add(ok+s.size+span);}return mix([...s]).map(v=>({h:`<b>${v}</b>`,ok:v===ok}));};
const from=(ok,all,n,h)=>mix([ok,...mix(all.filter(x=>x!==ok)).slice(0,n-1)]).map(x=>({h:h(x),ok:x===ok}));
const fmt=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
const RIF=[['giornale','Il giornale','carta'],['cartone','La scatola di cartone','carta'],['bottigliaP','La bottiglia di plastica','plastica'],['flacone','Il flacone del sapone','plastica'],['bottigliaV','La bottiglia di vetro','vetro'],['vasetto','Il vasetto della marmellata','vetro'],['buccia','La buccia di banana','organico'],['torsolo','Il torsolo di mela','organico']];
const POLI={3:'triangolo',4:'quadrato',5:'pentagono',6:'esagono',7:'ettagono',8:'ottagono',9:'ennagono',10:'decagono'};
const C6={rosso:C5.rosso,giallo:C5.giallo,blu:C5.blu,arancione:'#ff8a2b',verde:C5.verde,viola:C5.viola},PRIMI=['rosso','giallo','blu'],MISTI={arancione:['rosso','giallo'],verde:['giallo','blu'],viola:['rosso','blu']};
const somma=(a,b)=>Object.keys(MISTI).find(k=>MISTI[k].includes(a)&&MISTI[k].includes(b));
const vernice=c=>g=>{shape(g,'M-6-36C14-46 24-30 30-22C46-22 48-2 36 6C44 22 28 36 14 28C8 44-14 42-16 28C-32 36-46 20-36 6C-50-4-42-24-28-22C-26-32-18-40-6-36Z',c,6);g.fillStyle='#fff';g.globalAlpha=.6;g.beginPath();g.ellipse(-14,-14,9,5,-.6,0,TAU);g.fill();};
const QUIZ={
 forme(L){const n=L===2?pick([3,4,5,6,8]):rint(5,10),vis=img('n'+n,g=>shape(g,poly(n,44),Object.values(C5)[n%5],5));
  return Math.random()<.5?{id:'n'+n,q:'Come si chiama?',vis,o:from(n,L===2?[3,4,5,6,8]:[5,6,7,8,9,10],4,x=>`<b class="p">${POLI[x]}</b>`)}:{id:'l'+n,q:'Quanti lati ha?',vis,o:num(n,4,3,2)};},
 ombre(L){const P0=Object.keys(KINDS).filter(k=>Catalogo.ok('specie',k)),F=['mela','pesce','banana','fragola','carota','palla','casa','foto','pappa'],P=P0.length<4?F:P0,all=Math.random()<.6?P:F,k=pick(all);return{id:k,q:'Di chi è quest’ombra?',vis:pic(k,{ombra:1,rot:L===3?pick([Math.PI,Math.PI/2,-Math.PI/2]):0}),o:from(k,all,4,x=>pic(x))};},
 inglese(L){const w=pick(WORDS);if(L===3)return{id:w[2],q:'Come si dice in inglese?',vis:pic(w[1]),o:from(w,WORDS,4,x=>`<b class="p">${x[2]}</b>`),dopo:`${cap(w[2])}!`};
  return{id:w[2],q:'Che cosa vuol dire?',vis:`<b>${w[2]}</b>`,o:from(w,WORDS,4,x=>pic(x[1])),dopo:`${cap(w[2])} = ${w[0]}`};},
 riciclo(){const[k,n,b]=pick(RIF);return{id:k,q:`${n}: dove va?`,vis:pic(k),o:from(b,Object.keys(BIN),4,x=>img('b-'+x,bin(x))+`<i>${cap(x)}</i>`),dopo:`Va ${BIN[b][2]}!`};},
 orologio(L){const h=rint(1,12),m=L===2?pick([0,30,15,45]):rint(0,11)*5;
  const s=new Set([fmt(h,m)]);while(s.size<4)s.add(pick([fmt(rint(1,12),m),fmt(h,L===2?pick([0,15,30,45]):rint(0,11)*5),fmt(m?m/5:12,h%12*5)]));return{id:fmt(h,m),q:'Che ore sono?',vis:img('o'+h+'_'+m,clock(h,m)),o:mix([...s]).map(x=>({h:`<b class="p">${x}</b>`,ok:x===fmt(h,m)}))};},
 /* colori da mescolare: 7-9 una somma o una sottrazione con le macchie di vernice, 10+ due passaggi e solo parole */
 nascondino(L,r=0){const S=pick(Object.keys(MISTI)),[a,b]=mix(MISTI[S]),who=api.who();let ok,parti;
  if(L===2){if(r%2){ok=b;parti=[S,'−',a];}else{ok=S;parti=[a,'+',b];}}
  else if(Math.random()<.75){const d=PRIMI.find(x=>x!==a&&x!==b);ok=somma(b,d);parti=[S,'−',a,'+',d];}else{ok=pick(MISTI[S]);const t=MISTI[S].find(x=>x!==ok);parti=[ok,'+',t,'−',t];}
  const conto=parti.join(' ');return{id:conto,q:'Mescola i colori: in che scatola sono?',row:true,hide:true,
   vis:parti.map(x=>C6[x]?`<span class="tinta">${L===2?img('v'+x,vernice(C6[x])):''}<i>${x}</i></span>`:`<b>${x}</b>`).join('')+'<span class="result"><b>=</b><b class="q">?</b></span>',
   o:mix(Object.keys(C6)).map(c=>({h:img('s'+c,box(C6[c]))+`<i>${c}</i>`,ok:c===ok,poi:img('s'+c+who.k+who.col+who.key+'fuori',box(C6[c],who,true))+`<i>${c}</i>`})),dopo:`${cap(conto)} = ${ok}!`};}
};

/* ---------- lavagna ---------- */
const LIST=[['gelato','Gelato al volo'],['traccia','Segui la strada'],['corsa','Corsa'],['labirinto','Labirinto'],['memory','Memory'],['musica','Musica'],['nascondino','Nascondino'],['inglese','Inglese'],['orologio','Orologio'],['forme','Forme'],['ombre','Ombre'],['riciclo','Ricicla']];
const LISTA=()=>LIST.filter(x=>Catalogo.ok('giochi',x[0]));
let api,G=null,run=0;
const later=(f,ms)=>{const r=run;Incorporato.later(()=>{if(r===run&&G)f();},ms);};
function menu(){const L=Math.max(2,api.S.age||2),w=api.S.wins||={};
  $('card').className='wide';$('card').innerHTML=`<h2>A che cosa giochiamo?</h2><div class="eta" role="group" aria-label="Età">${['7-9','10+'].map((t,i)=>`<button id="eta-${i+2}" aria-pressed="${L===i+2}">${t} anni</button>`).join('')}</div>${Catalogo.ok('giochi','lampo')?`<button class="sfida" id="g-lampo">${pic('lampo')}<span><b>Sfida lampo</b>60 secondi, domande a sorpresa</span><em>${api.S.best?.[L]?`Record ${api.S.best[L]}`:'Nuova!'}</em></button>`:''}<div class="tiles">${LISTA().map(([k,n])=>`<button id="g-${k}">${pic(k)}<span>${n}</span>${w[k+L]?`<em aria-label="Vinto ${w[k+L]} volte">${pic('cuore')}${w[k+L]}</em>`:''}</button>`).join('')}</div><div class="r"><button class="btn" id="gNo">Chiudi</button></div>`;
  for(const i of[2,3])$('eta-'+i).onclick=()=>{api.S.age=i;api.save();menu();};for(const[k]of[...(Catalogo.ok('giochi','lampo')?[['lampo']]:[]),...LISTA()])$('g-'+k).onclick=()=>{api.close();play(k);};$('gNo').onclick=api.close;api.open();}
function play(id){parole();run++;Azione.stop();$('bc').hidden=false;api.enter();api.hide(false);const L=Math.max(2,api.S.age||2);G={id,L,r:0,tot:5,used:new Set()};$('board').hidden=false;
  if(Azione.GIOCHI[id])return azione(id,L);if(id==='lampo')return lampo(L);if(id==='memory')return memory(L);if(id==='musica')return musica(L);ask();}
function dots(){$('bd').innerHTML=Array.from({length:G.tot},(_,i)=>`<img src="${icon('cuore')}" alt="" class="${i<G.r?'':'off'}">`).join('');$('bd').ariaLabel=`${G.r} su ${G.tot}`;}
/* la domanda in alto; esito della risposta scritto al suo posto per un attimo */
function head(q){G.note=null;G.q=q;$('bq').className='';$('bq').textContent=q;$('bAgain').hidden=!G.again;dots();}
function note(t,c,ms){const shown=G.note={};$('bq').className=c;$('bq').textContent=t;if(ms)later(()=>{if(G.note===shown){$('bq').className='';$('bq').textContent=G.q;}},ms);}
function win(){const w=api.S.wins||={},k=G.id+G.L;w[k]=(w[k]||0)+1;api.won('Ce l’abbiamo fatta! Che bella squadra!');}
function good(dopo){G.r++;dots();api.good(G.r);note(dopo||pick(['Esatto!','Giusto!','Perfetto!']),'si',G.id==='memory'?1300:0);}
function bad(){G.miss=(G.miss||0)+1;api.bad();note(pick(['Riprova!','Quasi, riprova!']),'ma',1100);}
function ask(){if(G.r>=G.tot)return win();let q,i=0;do q=QUIZ[G.id](G.L,G.r);while(G.used.has(q.id)&&++i<30);G.used.add(q.id);G.miss=0;let locked=false;
  api.hide(!!q.hide);$('board').className=(q.vis?'':'solo ')+(q.row?'row ':'')+(q.hide?'full ':'')+'n'+q.o.length+' g-'+G.id;$('bv').hidden=!q.vis;$('bv').innerHTML=q.vis||'';G.again=null;
  $('bc').replaceChildren(...q.o.map((o,j)=>{const b=document.createElement('button');b.id='c-'+j;b.innerHTML=o.h;b.onclick=()=>{if(locked||b.classList.contains('bad'))return;
    if(o.ok){locked=true;b.classList.add('good');if(o.poi)b.innerHTML=o.poi;good(q.dopo);later(ask,q.dopo?2600:1500);}
    else{b.classList.add('bad');bad();if(G.miss>=2)$('bc').children[q.o.findIndex(x=>x.ok)].classList.add('aiuto');}};return b;}));
  head(q.q);}
/* schermata finale con record, per la Sfida lampo e i giochi d'azione; meno = vince il numero più basso */
function esito(id,o){const L=G.L,B=api.S.best||={},key=id==='lampo'?L:id+L,old=B[key],rec=o.n>0&&(old===undefined||(o.meno?o.n<old:o.n>old));if(rec)B[key]=o.n;const w=api.S.wins||={};if(o.star)w[id+L]=(w[id+L]||0)+1;api.finish(o.star);
  $('board').className='fine';$('bq').className=rec?'si':'';$('bq').textContent=rec?'Nuovo record!':'Finito!';$('bd').innerHTML='';$('bc').hidden=false;$('bv').hidden=false;api.hide(false);
  $('bv').innerHTML=`<div class="esito"><b>${o.n}</b><p>${o.unit}</p>${o.riga?`<small>${o.riga}</small>`:''}<small>Record: ${B[key]??0}</small><small class="premio">${o.star?'Hai vinto':o.hint} 1 <img class="zam" src="${icon('cuore')}" alt="cuore"></small></div>`;
  $('bc').innerHTML='<button class="btn go" id="lAncora">Rigioca</button><button class="btn" id="lFine">Fine</button>';$('lAncora').onclick=()=>play(id);$('lFine').onclick=()=>api.leave();}
function azione(id,L){$('board').className='azione full g-'+id;api.hide(true);$('bAgain').hidden=true;$('bc').hidden=true;$('bc').replaceChildren();$('bv').hidden=false;$('bv').innerHTML='<canvas id="az"></canvas>';$('bd').ariaLabel='Punti';let ultimo='';
  Azione.run(id,$('az'),{L,who:api.who(),tone:api.tone,tada:api.tada,no:()=>api.quick(false),title(t,c=''){if(!G)return;$('bq').className=c;$('bq').textContent=t;},status(h){if(h!==ultimo)$('bd').innerHTML=ultimo=h;},end:o=>esito(id,o)});}
/* Sfida lampo: 60 secondi di domande prese da tutti i quiz veloci. Un errore costa 3 secondi, così rispondere a caso non conviene. Il tempo si ferma se la pagina è nascosta. */
const VELOCI=['forme','ombre','inglese','riciclo','orologio'],DURATA=60;
function lampo(L){let left=DURATA,score=0,errors=0,row=0,best=0,bag=[],last='',locked=true,prev=0,beep=6;
  $('board').className='lampo solo';$('bv').hidden=false;$('bc').replaceChildren();$('bAgain').hidden=true;
  $('bd').innerHTML='<div class="tempo"><i></i></div><strong></strong>';$('bd').ariaLabel='Tempo e punti';const bar=$('bd').querySelector('i'),pts=$('bd').querySelector('strong');
  const show=()=>{bar.style.width=left/DURATA*100+'%';bar.className=left<10?'poco':'';pts.textContent=`${Math.ceil(left)} s · ${score} ${score===1?'punto':'punti'}`;};
  const title=(t,c='')=>{$('bq').className=c;$('bq').textContent=t;};
  const next=()=>{if(left<=0)return;if(!bag.length)bag=mix(VELOCI);const k=bag.pop();let q,i=0;do q=QUIZ[k](L,0);while(k+q.id===last&&++i<9);last=k+q.id;locked=false;
    $('board').className='lampo n'+q.o.length+' g-'+k;$('bv').innerHTML=q.vis||'';title(q.q);
    $('bc').replaceChildren(...q.o.map((o,j)=>{const b=document.createElement('button');b.id='c-'+j;b.innerHTML=o.h;b.onclick=()=>{if(locked)return;locked=true;
      if(o.ok){score++;row++;best=Math.max(best,row);b.classList.add('good');api.quick(true,row);title(row>2?`${row} di fila!`:pick(['Esatto!','Giusto!','Perfetto!']),'si');later(next,420);}
      else{errors++;row=0;b.classList.add('bad');$('bc').children[q.o.findIndex(x=>x.ok)].classList.add('good');api.quick(false);left=Math.max(0,left-3);title('Tre secondi in meno!','ma');later(next,1300);}show();};return b;}));};
  const end=()=>{locked=true;run++;esito('lampo',{n:score,unit:score===1?'risposta giusta':'risposte giuste',star:score>=8,hint:'Con 8 risposte giuste vinci',riga:`${errors} sbagliate, ${best} di fila`});};
  const tick=()=>{const n=performance.now(),d=Math.min(.3,(n-prev)/1000);prev=n;if(!document.hidden&&!Incorporato.pausa)left=Math.max(0,left-d);if(left<beep-1&&left>0){beep=Math.ceil(left);api.tone(880,.07,{v:.07});}show();if(left<=0)end();else later(tick,100);};
  let n=3;const via=()=>{if(n){$('bv').innerHTML=`<b class="conto">${n}</b>`;api.tone(440,.1);n--;later(via,650);return;}api.tone(880,.25);prev=performance.now();next();tick();};
  show();title('Se sbagli perdi 3 secondi!');via();}
/* da tastiera i tasti 1-9 scelgono la risposta */
addEventListener('keydown',e=>{if(G&&!Incorporato.pausa&&!e.repeat&&/^[1-9]$/.test(e.key))$('c-'+(e.key-1))?.click();});
function memory(L){const n=6,W=mix(WORDS).slice(0,n);G.tot=n;let up=[],lock=false;
  const cards=mix(W.flatMap(w=>[{w,h:pic(w[1])},{w,h:L===3?`<b class="p">${w[2]}</b>`:pic(w[1])}]));$('board').className='solo mem n'+n*2;$('bv').hidden=true;$('bv').innerHTML='';
  $('bc').replaceChildren(...cards.map((c,i)=>{const b=document.createElement('button');b.id='c-'+i;b.ariaLabel='Carta '+(i+1);const flip=o=>{b.className=o?'su':'';b.innerHTML=o?c.h:pic('zampa');};flip(false);b.onclick=()=>{if(lock||b.className)return;flip(true);api.tone(600,.08);up.push({b,c,flip});if(up.length<2)return;const[x,y]=up;up=[];
    if(x.c.w===y.c.w){x.b.className=y.b.className='su good';good(L===3?`${cap(c.w[2])} = ${c.w[0]}`:'');if(G.r===n){lock=true;later(win,1700);}}else{lock=true;api.tone(260,.15);later(()=>{x.flip(false);y.flip(false);lock=false;},950);}};return b;}));
  head('Trova le coppie!');}
function musica(L){const N=[392,494,587,784],col=['#e8384f','#ffd045','#16918d','#8f5bd0'],from=[1,2,3][L-1];G.tot=[3,5,6][L-1];const seq=[];let i=0,listen=false;$('board').className='solo pads n4';$('bv').hidden=true;
  $('bc').replaceChildren(...N.map((f,k)=>{const b=document.createElement('button');b.id='c-'+k;b.style.background=col[k];b.innerHTML=pic('musica');b.ariaLabel='Nota '+(k+1);b.onclick=()=>{if(!listen)return;hit(k,.3);
    if(k!==seq[i]){listen=false;bad();later(show,1500);return;}if(++i===seq.length){listen=false;good();if(G.r>=G.tot)later(win,1500);else later(()=>{seq.push(rint(0,3));show();},1700);}};return b;}));
  const hit=(k,d)=>{api.tone(N[k],d,{type:'triangle',v:.2});api.sing();const b=$('c-'+k);b.classList.add('lit');setTimeout(()=>b.classList.remove('lit'),d*900);};
  const show=()=>{listen=false;i=0;const gap=L===3?430:580;head('Guarda, ascolta e ripeti!');seq.forEach((k,j)=>later(()=>hit(k,.36),500+j*gap));later(()=>{listen=true;head('Tocca a te!');},600+seq.length*gap);};
  G.again=show;for(let k=0;k<from;k++)seq.push(rint(0,3));head('Guarda, ascolta e ripeti!');later(show,1500);}
function stop(){run++;Azione.stop();G=null;$('board').hidden=true;api?.hide(false);}
window.Giochi={elenco:['lampo',...LIST.map(x=>x[0])],stato(s){api.S=s;},init(a){api=a;$('bAgain').innerHTML='<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.5-5.4M17 2.5v5h-5" fill="none" stroke="#23264d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';$('bAgain').onclick=()=>{if(!G)return;G.again?.();};$('bX').onclick=()=>api.leave();},menu,stop,play,QUIZ,get G(){return G;}};
}
