{
const {KINDS,pet,mud,ART,icon,star,circ,ell,INK}=Art,$=i=>document.getElementById(i),TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,k)=>a+(b-a)*k,rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
let ids=Object.keys(KINDS);const NUM=['zero','uno','due','tre','quattro','cinque'];
const FOOD={carota:['una carota','carote'],mela:['una mela','mele'],pesce:['un pesciolino','pesciolini'],biscotto:['un biscotto','biscotti'],banana:['una banana','banane'],fragola:['una fragola','fragole']};
/* vestiti: nome, etichetta, cuori necessari (M.stars), dove si mette */
const WEAR=[['fiocco','Fiocco',0,'testa'],['cappellino','Festa',10,'testa'],['paglia','Da sole',20,'testa'],['antApe','Ape',25,'testa'],['fascia','Fascia',32,'testa'],['antFarfalla','Farfalla',39,'testa'],['corna','Renna',54,'testa'],['alberelli','Alberelli',70,'testa'],['antAlieno','Alieno',80,'testa'],['corona','Corona',90,'testa'],['tocco','Diploma',100,'testa'],['redHood','Cappuccio',120,'testa'],['dinoHood','Dinosauro',130,'testa'],['pirateHat','Pirata',140,'testa'],['knightHelmet','Elmo',150,'testa'],['wizardHat','Mago',160,'testa'],
 ['occhiali','Tondi',5,'occhi'],['scuri','Da sole',20,'occhi'],['cuori','Cuori',62,'occhi'],['eyePatch','Benda',140,'occhi'],
 ['sciarpa','Sciarpa',15,'corpo'],['magApe','Ape',25,'corpo'],['canotta','Basket',32,'corpo'],['ali','Farfalla',39,'corpo'],['mantello','Mantello',46,'corpo'],['maglione','Maglione',54,'corpo'],['abete','Abete',70,'corpo'],['tuta','Alieno',80,'corpo'],['overalls','Fattore',110,'corpo'],['redCape','Mantellina',120,'corpo'],['dinoSuit','Dinosauro',130,'corpo'],['pirateShirt','Pirata',140,'corpo'],['knightArmor','Armatura',150,'corpo'],['wizardRobe','Mago',160,'corpo'],
 ['pitchfork','Forca',110,'mano'],['basket','Cestino',120,'mano'],['spyglass','Cannocchiale',140,'mano'],['woodenSword','Spada',150,'mano'],['wand','Bacchetta',160,'mano']];
const SLOTS=['testa','occhi','corpo','mano'];
/* travestimenti coordinati: si mettono con un tocco */
const COMPLETI=[['Vacanza',20,{testa:'paglia',occhi:'scuri'}],['Ape',25,{testa:'antApe',corpo:'magApe'}],['Basket',32,{testa:'fascia',corpo:'canotta'}],['Farfalla',39,{testa:'antFarfalla',corpo:'ali'}],['Renna',54,{testa:'corna',corpo:'maglione'}],['Albero di Natale',70,{testa:'alberelli',corpo:'abete'}],['Alieno',80,{testa:'antAlieno',corpo:'tuta'}],
 ['Fattore',110,{testa:'paglia',corpo:'overalls',mano:'pitchfork'}],['Cappuccetto Rosso',120,{testa:'redHood',corpo:'redCape',mano:'basket'}],['Dinosauro',130,{testa:'dinoHood',corpo:'dinoSuit'}],['Pirata',140,{testa:'pirateHat',occhi:'eyePatch',corpo:'pirateShirt',mano:'spyglass'}],['Cavaliere',150,{testa:'knightHelmet',corpo:'knightArmor',mano:'woodenSword'}],['Mago',160,{testa:'wizardHat',corpo:'wizardRobe',mano:'wand'}]];
const DIPLOMA_HEARTS=100,GROW=[0,30,65],SIZE=[.8,.92,1.04],NEEDS=[['fame','pappa'],['pulito','bagno'],['sonno','nanna'],['gioia','sorriso']];

/* ---------- memoria: un cucciolo per specie ---------- */
const KEY='toppet.v1';let S={};if(!Incorporato.attivo)try{S=JSON.parse(localStorage.getItem(KEY));}catch{}
/* accetta uno stato qualsiasi e lo rende sicuro; le specie e i vestiti sconosciuti restano dentro senza essere mostrati */
const num=(v,a,b,d)=>Number.isFinite(v)?clamp(v,a,b):d,ogg=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},finiteOnly=v=>Object.fromEntries(Object.entries(ogg(v)).filter(([,n])=>Number.isFinite(n)));
function pulisci(r){r=ogg(r);const o={...r,v:1,sel:typeof r.sel==='string'?r.sel:'gatto',sound:r.sound===0||r.sound===false?0:1,age:r.age===3?3:2,wins:finiteOnly(r.wins),best:finiteOnly(r.best),pets:Object.create(null)};
  for(const[k,p]of Object.entries(ogg(r.pets))){if(!p||typeof p!=='object')continue;const m={...p};
    if(typeof m.acc==='string'){const w=WEAR.find(a=>a[0]===m.acc);m.acc=w?{[w[3]]:w[0]}:{};}/* prima il vestito era uno solo */
    m.acc=Object.fromEntries(Object.entries(ogg(m.acc)).filter(([q,v])=>SLOTS.includes(q)&&typeof v==='string'));
    m.name=String(m.name||(Object.hasOwn(KINDS,k)?KINDS[k].names[0]:k)).slice(0,14);m.col=Math.trunc(num(m.col,0,2,0));m.stars=Math.trunc(num(m.stars,0,1e6,0));m.at=num(m.at,0,8.64e15,0);for(const[n]of NEEDS)m[n]=num(m[n],0,1,.6);o.pets[k]=m;}
  if(!ids.includes(o.sel))o.sel=ids[0]||'gatto';return o;}
S=pulisci(S);
const save=()=>{if(Incorporato.attivo)return Incorporato.salva(S);try{localStorage.setItem(KEY,JSON.stringify(S));return true;}catch{return false;}};
const mine=k=>S.pets[k]??={name:KINDS[k].names[0],col:0,stars:0,acc:{},fame:.6,pulito:.55,sonno:.8,gioia:.6,at:0};
/* mentre il gioco è chiuso i bisogni calano piano e si fermano: il cucciolo aspetta, non si ammala mai */
function wakeUp(m){const h=m.at?(Date.now()-m.at)/36e5:0;for(const[n]of NEEDS)m[n]=Math.max(Math.min(m[n],.25),m[n]-h*.06);m.sonno=m.at?Math.min(1,m.sonno+h*.12):m.sonno;}
const level=s=>GROW.filter(g=>s>=g).length-1;

/* ---------- suoni ---------- */
let ac;const audio=()=>{try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume();}catch{}};
function tone(f,d=.14,o={}){if(!S.sound||!ac)return;const t=ac.currentTime+(o.at||0),a=ac.createOscillator(),g=ac.createGain();a.type=o.type||'triangle';a.frequency.setValueAtTime(f,t);if(o.to)a.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(o.v||.14,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);a.connect(g).connect(ac.destination);a.start(t);a.stop(t+d+.02);}
function noise(d,f,v=.12){if(!S.sound||!ac)return;const n=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start();}
const cry=()=>{const[a,b,d]=KINDS[S.sel].voice;tone(a,d*.5,{to:b,type:'sawtooth',v:.05});tone(b,d*.7,{to:a*.8,at:d*.42,type:'triangle',v:.11});};
/* "ta-daa": un accordo breve e uno lungo più in alto, con timbro da ottoni; big = fanfara di vittoria */
function brass(f,at,d,v){const t=ac.currentTime+at,q=ac.createBiquadFilter(),e=ac.createGain();q.type='lowpass';q.Q.value=1;q.frequency.setValueAtTime(700,t);q.frequency.exponentialRampToValueAtTime(3400,t+.05);q.frequency.exponentialRampToValueAtTime(1300,t+d);
  e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(v,t+.02);e.gain.setValueAtTime(v,t+d*.55);e.gain.exponentialRampToValueAtTime(.0001,t+d);q.connect(e).connect(ac.destination);
  for(const c of[-5,5]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.detune.value=c;o.connect(q);o.start(t);o.stop(t+d+.02);}}
function tada(big){if(!S.sound||!ac)return;const chord=(n,at,d,v)=>n.forEach(f=>brass(f,at,d,v));
  if(big){[0,.13,.26].forEach(a=>chord([392,494,587],a,.11,.045));chord([523,659,784,1047],.4,1.1,.05);}
  else{chord([392,494,587],0,.12,.045);chord([523,659,784],.16,.6,.05);}}
/* "oh-oh": due note discendenti con le risonanze della vocale O */
/* bip leggeri per le attività di tutti i giorni; la fanfara resta per i giochi vinti */
const bip=()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,{at:i*.09,v:.09}));
let ohAt=-1e9;function ohoh(){const n=performance.now();if(!S.sound||!ac||n-ohAt<450)return;ohAt=n;
  for(const[at,f,d]of[[0,310,.15],[.23,225,.3]]){const t=ac.currentTime+at,o=ac.createOscillator(),e=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*1.05,t);o.frequency.exponentialRampToValueAtTime(f*.9,t+d);
    e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(.5,t+.02);e.gain.setValueAtTime(.5,t+d*.65);e.gain.exponentialRampToValueAtTime(.0001,t+d);
    for(const[F,q,v]of[[450,5,1],[820,7,.55],[2600,8,.06]]){const b=ac.createBiquadFilter(),g=ac.createGain();b.type='bandpass';b.frequency.value=F;b.Q.value=q;g.gain.value=v;o.connect(b).connect(g).connect(e);}
    e.connect(ac.destination);o.start(t);o.stop(t+d+.02);}}
let purrAt=0;const purr=()=>{const n=performance.now();if(n-purrAt<240)return;purrAt=n;tone(92,.2,{type:'sawtooth',v:.05});};

/* ---------- fumetto ---------- */
let saying;function say(t,o={}){const el=$('say'),shown=saying={};el.hidden=!t;el.replaceChildren();if(!t)return;el.append(t);
  if(o.pics){const d=document.createElement('div');o.pics.forEach(([n,on])=>{const i=new Image();i.src=icon(n);i.alt='';if(!on)i.className='off';d.append(i);});el.append(d);}
  if(o.ms)Incorporato.later(()=>{if(saying===shown)el.hidden=true;},o.ms);}

/* ================= scelta del cucciolo ================= */
const cards={};
function buildHome(){
  $('pets').replaceChildren(...ids.map(k=>{const b=document.createElement('button'),c=document.createElement('canvas'),s=document.createElement('span');b.append(c,s);b.id='pet-'+k;b.onclick=()=>{audio();choose(k);cards[k].hop=performance.now();cry();};cards[k]={b,c,s,hop:-9999};return b;}));
  $('dice').innerHTML=`<img src="${icon('dado')}" alt="">`;
  choose(S.sel);
}
function choose(k){S.sel=k;const m=mine(k);save();$('name').value=m.name;
  $('cols').replaceChildren(...KINDS[k].pal.map((p,i)=>{const b=document.createElement('button');b.style.background=p[0];b.ariaLabel='Colore '+(i+1);b.ariaPressed=String(i===m.col);b.onclick=()=>{m.col=i;choose(k);cards[k].hop=performance.now();};return b;}));
  for(const q of ids){const r=S.pets[q],{b,s}=cards[q];b.ariaPressed=String(q===k);s.textContent=KINDS[q].name;if(r?.at){const e=document.createElement('small');const z=new Image();z.className='zam';z.src=icon('cuore');z.alt='cuori';const count=document.createElement('i');count.append(r.stars,z);e.append(`${r.name} `,count);s.append(e);}}}
$('name').oninput=e=>{mine(S.sel).name=e.target.value.trim()||KINDS[S.sel].names[0];save();};
$('dice').onclick=()=>{const m=mine(S.sel);m.name=pick(KINDS[S.sel].names.filter(n=>n!==m.name));$('name').value=m.name;save();};
function drawHome(t){
  for(const k of ids){const{c,hop}=cards[k],r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)continue;if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
    const g=c.getContext('2d'),on=S.sel===k,m=S.pets[k],q=clamp((t-hop)/700),up=q<1?Math.sin(q*Math.PI)*46:0,s=Math.min(w/265,h/405);
    g.clearRect(0,0,w,h);g.save();g.translate(w/2,h-16*s);g.scale(s,s);g.fillStyle='rgba(35,38,77,.25)';ell(g,0,0,84-up*.6,12);g.fill();g.translate(0,-up);
    const T=t/1000+ids.indexOf(k)*1.7;pet(g,k,KINDS[k].pal[m?.col||0],{t:T,happy:on?.8:.3,blink:T%4<.12,armL:on?2.3+Math.sin(T*9)*.25:.25,armR:.25,look:{x:Math.sin(T*.7)*.6,y:0},acc:m?.acc,tilt:on?Math.sin(T*3)*.05:0,squash:q<1?0:Math.sin(T*2)*.008});g.restore();}
}

/* ================= gioco ================= */
const cv=$('cv'),g=cv.getContext('2d');
const upright={get matches(){const a=$('app');return a.clientHeight>a.clientWidth&&a.clientWidth<900;}};let tall=false,W=0,HH=0,D=1,U=1,M=null,mode='',on=false,now=0,dt=0,floor=0;
const A={x:0,tx:0,y:0,s:1,walk:false,happy:.3,mouth:0,look:{x:0,y:0},trick:null,chew:0,sleep:0,night:0,stroke:0,strokeAt:-1e9,sad:false};   // stato animato del cucciolo
let mouse={x:0,y:0,on:false,down:false,t:0},parts=[],foods=[],ball=null,spots=[],want=null,Q={};
const BT={pappa:'Pappa',bagno:'Bagno',palla:'Palla',nanna:'Nanna',giochi:'Giochi',vola:'Vola',vestiti:'Vestiti',foto:'Foto'};
const dock=(el,a)=>el.append(...a.map(k=>{const b=document.createElement('button');b.className='act';b.id='a-'+k;b.innerHTML=`<img src="${icon(k)}" alt="">${BT[k]}`;b.onclick=()=>act(k);return b;}));
dock($('dl'),['pappa','bagno','palla','nanna']);dock($('dr'),['giochi','vola','vestiti','foto']);
$('need').innerHTML=NEEDS.map(([n,i])=>`<div id="m-${n}"><img src="${icon(i)}" alt="${{fame:'Pancia piena',pulito:'Pulizia',sonno:'Energia',gioia:'Gioia'}[n]}"><i><b></b></i></div>`).join('')+`<div id="stars"></div>`;
$('bHome').innerHTML=`<img src="${icon('casa')}" alt="">`;
const soundIcon=()=>$('bSound').innerHTML=`<img src="${icon(S.sound?'audio':'muto')}" alt="">`;soundIcon();
$('bSound').onclick=()=>{S.sound=S.sound?0:1;audio();save();soundIcon();};
$('bHome').onclick=stop;

function meters(){for(const[n]of NEEDS){const e=$('m-'+n);e.querySelector('b').style.width=Math.round(M[n]*100)+'%';e.className=M[n]<.35?'low':'';}
  $('stars').innerHTML=`<img src="${icon('cuore')}" alt="Cuori" style="width:26px;height:26px;vertical-align:-6px"> ${M.stars}`;}
function size(){const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,1.5);W=r.width;HH=r.height;const w=Math.round(W*D),h=Math.round(HH*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  tall=upright.matches;floor=HH*(tall?.92:.9);U=tall?Math.min((floor-170)*.62/275,W*.72/235):Math.min(HH*.52/275,(W-60)/235);}

function start(){$('app').scrollTop=0;
  audio();M=mine(S.sel);M.name=$('name').value.trim()||M.name;wakeUp(M);M.at=Date.now();save();
  $('home').hidden=true;$('play').hidden=false;on=true;mode='';now=performance.now()-pausedTime;size();Object.assign(A,{x:W/2,tx:W/2,y:0,s:SIZE[level(M.stars)],trick:null,sleep:0,night:0,happy:.8});parts=[];foods=[];ball=null;
  meters();setMode('');cry();do_('jump');say(`Ciao! Sono ${M.name}. Accarezzami!`,{ms:5000});
}
function stop(){setMode('');on=false;M.at=Date.now();save();$('panel').hidden=true;$('play').hidden=true;$('home').hidden=false;choose(S.sel);notifyBreak();}
/* ---------- mouse o dito ---------- */
const mh={x:0,y:0,px:0,py:0,vx:0,vy:0,size:60};
cv.onpointermove=cv.onpointerdown=e=>{const r=cv.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;
  if(!mouse.on){mh.x=mh.px=mouse.x;mh.y=mh.py=mouse.y;}
  if(e.type==='pointerdown'){audio();mouse.down=true;try{cv.setPointerCapture(e.pointerId);}catch{}tap(mouse.x,mouse.y);}
  mouse.on=e.pointerType==='mouse'||mouse.down;mouse.touch=e.pointerType!=='mouse';};
cv.onpointerup=cv.onpointercancel=e=>{mouse.down=false;if(e.pointerType!=='mouse')mouse.on=false;};cv.onpointerleave=()=>{if(!mouse.down)mouse.on=false;};
const cursors=()=>mouse.on?[mh]:[];

/* ---------- posizione del cucciolo ---------- */
const K=()=>U*A.s;const at=(x,y)=>[A.x+x*K(),floor+A.y+y*K()];
const inside=(x,y,p=1)=>{const k=K();return((x-A.x)/(105*k*p))**2+((y-(floor+A.y-140*k))/(150*k*p))**2<1;};
const mouthAt=()=>at(0,-140);
function do_(n,ms){A.trick={n,t:now,ms:ms||{jump:600,spin:900,flip:900,dance:1900,five:1300,no:800,shake:1100,yes:700}[n]};}
const heart=(x,y,n=1,k='cuore')=>{for(let i=0;i<n;i++)parts.push({k,x:x+rnd(-20,20),y:y+rnd(-10,10),vx:rnd(-40,40),vy:rnd(-150,-70),r:rnd(12,22),t:0,life:1.3,a:rnd(-.4,.4)});};
function party(big){big?tada(true):bip();for(let i=0;i<60;i++)parts.push({k:'c',c:pick(['#ffd045','#16918d','#ff4f7a','#8fa8ff','#fff']),x:W/2+rnd(-W*.3,W*.3),y:-10,vx:rnd(-60,60),vy:rnd(80,260),r:rnd(5,10),t:rnd(-.5,0),life:3,a:rnd(0,6)});}
const MAX_CUDDLES=5,BORED_MS=4000,BORED_EVERY=10000,cuddles={};let boredAt=0;
function cuddle(){const given=(cuddles[S.sel]||0)+1;reward('gioia','Che belle coccole!');cuddles[S.sel]=given;}
function sayBored(){if(now<boredAt||!$('say').hidden)return;boredAt=now+BORED_EVERY;Q.idle=Math.max(Q.idle,now+BORED_MS);say('Mi sto annoiando, giochiamo?',{ms:BORED_MS});}
function reward(need,text,big){cuddles[S.sel]=0;const was=level(M.stars),w=WEAR.filter(a=>a[2]<=M.stars).length;M[need]=1;M.gioia=clamp(M.gioia+.12);M.stars++;M.at=Date.now();save();meters();party(big);do_('jump');A.happy=1;
  const p=at(0,-180);heart(p[0],p[1],6);
  if(level(M.stars)>was)text=`Evviva, sono cresciuto! ${text}`;else if(WEAR.filter(a=>a[2]<=M.stars).length>w){text+=' C’è un vestito nuovo!';$('a-vestiti').classList.add('call');}
  setMode('');say(text,{ms:5500});}

/* ---------- attività ---------- */
function setMode(m){mode=m;foods=[];ball=null;if(m!=='bagno')spots=spots.filter(()=>0);if(m!=='gioco')Giochi.stop();$('play').classList.toggle('gaming',m==='gioco');if(m!=='nanna')A.sleep=0;A.mouth=0;Q={};for(const k in BT)$('a-'+k).ariaPressed=String(k===m);if(!m){say('');dirt();}Q.t0=now;Q.idle=now+9000;}
const DIRT=[[-34,-52],[38,-74],[-58,-196],[50,-158],[14,-248],[-14,-96],[62,-206]];
function dirt(){const n=Math.round((1-M.pulito)*6);spots=DIRT.slice(0,n).map(([x,y],i)=>({x,y,a:1,i}));}
function act(k){
  audio();$('a-'+k).classList.remove('call');if(k===mode){setMode('');tone(400,.1,{to:300});return;}
  tone(600,.1,{to:900});if(k==='vestiti')return wardrobe();if(k==='foto')return photo();if(k==='giochi'){setMode('');return Giochi.menu();}
  setMode(k);
  if(k==='pappa')newMeal();
  if(k==='bagno'){dirt();while(spots.length<4){const i=spots.length;spots.push({x:DIRT[i][0],y:DIRT[i][1],a:1,i});}say('Strofina le macchie!',{pics:[['bagno',1]]});}
  if(k==='palla'){ball={x:W/2,y:HH*.25,vx:rnd(-60,60),vy:0,r:Math.min(W,HH)*.075,a:0,hit:0};Q.n=0;Q.goal=10;ballSay();}
  if(k==='nanna'){A.sleep=.01;say('Buonanotte! Accarezzami piano piano.',{pics:[['nanna',1]],ms:6000});Q.note=0;}
  if(k==='vola'){Q.got=0;Q.goal=8;newStar();say('Prendiamo i palloncini!',{pics:[['palloncino',1]]});}
}
/* pappa: il cucciolo chiede un certo numero di cibi */
function newMeal(){const max=[3,4,5][level(M.stars)],n=1+Math.floor(Math.random()*max),f=pick(Object.keys(FOOD));want={f,n,got:0};
  const others=Object.keys(FOOD).filter(k=>k!==f).sort(()=>Math.random()-.5).slice(0,3);Q.set=[f,...others].sort(()=>Math.random()-.5);foods=Q.set.map(mkFood);meal();}
function mkFood(f,i){let side=i<2?-1:1,x=W/2+side*Math.min(W*.4,Math.max(W*.24,K()*165)),y=HH*(i%2?.62:.36);if(!tall&&W<700){const r=Math.min(W,HH)*.075,top=Math.max(HH*.36,150+r);y=i%2?Math.max(HH*.62,top+2.5*r+8):top;}if(tall){x=W*(.14+.24*i);y=floor-U*SIZE[level(M.stars)]*370;}return{f,i,x,y,hx:x,hy:y,r:Math.min(W,HH)*.075,pop:now,by:null};}
const meal=t=>say(t||(want.n===1?`Vorrei ${FOOD[want.f][0]}!`:`Vorrei ${NUM[want.n]} ${FOOD[want.f][1]}!`),{pics:Array.from({length:want.n},(_,i)=>[want.f,i>=want.got])});
function eat(o){foods=foods.filter(f=>f!==o);const p=mouthAt();
  if(o.f!==want.f){do_('no');ohoh();foods.push(mkFood(o.f,o.i));meal(want.n===1?`No, grazie! Vorrei ${FOOD[want.f][0]}.`:`No, grazie! Vorrei ${FOOD[want.f][1]}.`);return;}
  want.got++;A.chew=now+900;[0,.18,.36].forEach(d=>Incorporato.later(()=>noise(.09,900,.3),d*1000));tone(500+want.got*90,.18);for(let i=0;i<8;i++)parts.push({k:'c',c:'#ffd9a0',x:p[0],y:p[1],vx:rnd(-120,120),vy:rnd(-160,-20),r:rnd(3,6),t:0,life:.8,a:0});
  M.fame=clamp(M.fame+.12);meters();
  if(want.got>=want.n){const w=want;meal(NUM[w.got][0].toUpperCase()+NUM[w.got].slice(1)+'!');Q.end=now+1300;}
  else{foods.push(mkFood(o.f,o.i));meal(NUM[want.got][0].toUpperCase()+NUM[want.got].slice(1)+'!');}}
/* volo: si porta l'animaletto a prendere i palloncini */
function newStar(){const m=tall?.14:.13;let x,y,i=0;do{x=W*rnd(m,1-m);y=rnd(HH*.24,floor-HH*.12);}while(++i<20&&Math.hypot(x-A.x,y-(floor+A.y))<Math.min(W,HH)*.35);Q.star={x,y,t:now};}
const ballSay=()=>say(Q.n?`${Q.n}!`:'Colpisci la palla!',{pics:Q.n?null:[['palla',1]]});
/* tocco diretto, per chi preferisce puntare e cliccare */
function tap(x,y){
  if(mode==='pappa'){const f=foods.find(f=>!f.fly&&Math.hypot(f.x-x,f.y-y)<f.r*1.4);if(f){f.fly=now;f.fx=f.x;f.fy=f.y;tone(700,.08);}return;}
  if(mode==='bagno'){const k=K();for(const s of spots){const p=at(s.x,s.y);if(Math.hypot(p[0]-x,p[1]-y)<40*k){s.a-=.5;foam(x,y,5);}}return;}
  if(mode==='palla'&&ball){if(Math.hypot(ball.x-x,ball.y-y)<ball.r*1.5)kick((ball.x-x)*3,-HH*1.05);return;}
  if((!mode||mode==='gioco')&&!A.hide&&inside(x,y)){do_(pick(['jump','spin','yes']));cry();heart(x,y,2);M.gioia=clamp(M.gioia+.02);meters();}
}
function kick(vx,vy){if(now-ball.hit<280)return;ball.hit=now;ball.vx=clamp(vx,-W*.45,W*.45);ball.vy=vy;Q.n++;tone(260+Q.n*35,.14,{to:420+Q.n*35});ballSay();if(Q.n>=Q.goal)Q.end=now+500;}
const foam=(x,y,n)=>{for(let i=0;i<n;i++)parts.push({k:'b',x:x+rnd(-24,24),y:y+rnd(-20,20),vx:rnd(-20,20),vy:rnd(-60,-15),r:rnd(6,17),t:0,life:rnd(1,2.2),a:0});if(Math.random()<.3)tone(rnd(700,1300),.07,{to:1700,v:.05});};

/* ---------- vestiti e foto ---------- */
const TRICK=['jump','spin','dance','flip','five'];
Giochi.init({S,save,tone,open:()=>openPanel(),close:()=>closePanel(),enter:()=>{setMode('gioco');},leave:()=>{setMode('');tone(400,.1,{to:300});notifyBreak();},hide:v=>{A.hide=v;},who:()=>({k:S.sel,col:M.col,acc:M.acc,key:JSON.stringify(M.acc)}),
  good(n){tada();do_(TRICK[(n-1)%5]);A.happy=1;const p=at(0,-190);if(!A.hide)heart(p[0],p[1],3);},bad(){do_('no');ohoh();},tada:bip,quick(ok,row){if(ok){tone(620+Math.min(row,8)*70,.16,{to:900+Math.min(row,8)*90});do_('jump',360);A.happy=1;}else{ohoh();do_('no');}},
  finish(star){cuddles[S.sel]=0;const w=WEAR.filter(a=>a[2]<=M.stars).length;if(star){M.stars++;M.gioia=clamp(M.gioia+.3);if(WEAR.filter(a=>a[2]<=M.stars).length>w)$('a-vestiti').classList.add('call');party(true);do_('dance');}else tone(440,.3,{to:300});save();meters();},
  sing(){do_('yes',300);A.chew=now+320;},won(t){save();reward('gioia',t,true);notifyBreak();}});
function openPanel(){$('panel').hidden=false;}
const closePanel=()=>{$('panel').hidden=true;};
const SCHEDE=[['completi','Travestimenti'],['testa','Testa'],['occhi','Occhi'],['corpo','Corpo'],['mano','In mano']];let scheda='completi';
const uguale=o=>SLOTS.every(k=>(M.acc[k]||'')===(o[k]||''));
const permesso=v=>Catalogo.ok('vestiti',v);
function wardrobe(){setMode('');const c=$('card');c.className='guarda';
  c.innerHTML=`<h2>Che cosa mi metto?</h2><div class="armadio"><div class="prova"><canvas id="wPrev" aria-label="Prova"></canvas><b><img src="${icon('cuore')}" alt="Cuori"> ${M.stars}</b></div><div><div class="eta" role="group" aria-label="Tipo di vestito">${SCHEDE.map(([k,n])=>`<button id="ws-${k}">${n}</button>`).join('')}</div><div class="wear" id="wGrid"></div></div></div><div class="r"><button class="btn" id="wVia">Togli tutto</button>${M.stars<DIPLOMA_HEARTS?'':`<button class="btn" id="wDiploma"><img src="${icon('tocco')}" alt="">Diploma</button>`}<button class="btn go" id="wOk">Fatto</button></div>`;
  for(const[k]of SCHEDE)$('ws-'+k).onclick=()=>{scheda=k;griglia();};
  if($('wDiploma'))$('wDiploma').onclick=()=>showDiploma(wardrobe);
  $('wVia').onclick=()=>{M.acc={};save();tone(400,.1,{to:300});griglia();};$('wOk').onclick=()=>{closePanel();Q.t0=now;Q.idle=now+9000;do_('spin');say(Object.keys(M.acc).length?'Come sto?':'Sto bene anche così!',{ms:3000});};griglia();openPanel();}
function griglia(){const pieno=k=>k==='completi'?COMPLETI.some(c=>Object.values(c[2]).every(permesso)):WEAR.some(w=>w[3]===k&&permesso(w[0]));if(!pieno(scheda))scheda=SCHEDE.map(x=>x[0]).find(pieno)||scheda;for(const[k]of SCHEDE){$('ws-'+k).ariaPressed=String(k===scheda);$('ws-'+k).hidden=!pieno(k);}
  const V=scheda==='completi'?COMPLETI.map((c,i)=>[...c,i]).filter(c=>Object.values(c[2]).every(permesso)).map(([n,s,o,i])=>({id:'c'+i,n,s,pics:Object.values(o),on:uguale(o),set:()=>{M.acc=uguale(o)?{}:{...o};}})):WEAR.filter(w=>w[3]===scheda&&permesso(w[0])).map(([k,n,s])=>({id:k,n,s,pics:[k],on:M.acc[scheda]===k,set:()=>{if(M.acc[scheda]===k)delete M.acc[scheda];else M.acc[scheda]=k;}}));
  $('wGrid').replaceChildren(...V.map(v=>{const b=document.createElement('button'),no=M.stars<v.s;b.id='w-'+v.id;b.className=(no?'no ':'')+(v.pics.length>1?'due':'')+(v.pics.length>2?' many':'');b.ariaPressed=String(v.on);b.innerHTML=`<div>${v.pics.map(p=>`<img src="${icon(p)}" alt="">`).join('')}</div><span${v.n.length>15?' class="long"':''}>${v.n}</span>${no?`<em><img src="${icon('cuore')}" alt="Cuori necessari"> ${v.s}</em>`:''}`;
    b.onclick=()=>{if(no){tone(260,.15);$('card').firstChild.innerHTML=`${v.s-M.stars===1?'Ti manca':'Ti mancano'} ${v.s-M.stars} <img class="zam" src="${icon('cuore')}" alt="cuori">`;return;}v.set();save();tone(800,.12,{to:1200});$('card').firstChild.textContent='Che cosa mi metto?';griglia();};return b;}));}
/* anteprima dal vivo nell'armadio */
function prova(){const c=$('wPrev');if(!c||$('panel').hidden)return;const d=Math.min(devicePixelRatio||1,2),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(!w)return;if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
  const q=c.getContext('2d'),s=Math.min(w/290,h/400),t=now/1000;q.clearRect(0,0,w,h);q.save();q.translate(w/2,h-18*s);q.scale(s,s);q.fillStyle='rgba(35,38,77,.2)';ell(q,0,0,84,12);q.fill();pet(q,S.sel,KINDS[S.sel].pal[M.col],{t,happy:.7,blink:t%4<.12,armL:.35+Math.sin(t*2)*.08,armR:.35-Math.sin(t*2)*.08,look:{x:Math.sin(t*.8)*.5,y:0},acc:M.acc});q.restore();}
let shooting=false;
function photo(){if(shooting)return;shooting=true;setMode('');A.happy=1;let n=3;const step=()=>{if(!on){shooting=false;return;}if(n){say(String(n));tone(500,.12);n--;Incorporato.later(step,1000);return;}
    say('');draw(true);const u=cv.toDataURL('image/jpeg',.9);shooting=false;$('flash').className='';void $('flash').offsetWidth;$('flash').className='on';noise(.12,2500,.4);
    showPicture(u,{alt:`La tua foto con ${KINDS[S.sel].art}`,filename:'foto-top-pet.jpg',save:'Salva la foto',saved:'Salvata',failed:'Non salvata, riprova'});};
  step();}
function showPicture(u,{alt,filename,save:label,saved,failed,close=closePanel}){
  $('card').className='';$('card').innerHTML=`<img><div class="r"><button class="btn go" id="pSave">${label}</button><button class="btn" id="pNo">Chiudi</button></div>`;
  $('card').firstChild.alt=alt;$('card').firstChild.src=u;$('pNo').onclick=close;openPanel();
  const b=$('pSave');b.onclick=async()=>{try{const d=await window.claude?.use?.('downloads');
    if(d)await d.save({filename,data:new Blob([Uint8Array.from(atob(u.split(',')[1]),c=>c.charCodeAt(0))],{type:'image/jpeg'})});
    else{const a=document.createElement('a');a.href=u;a.download=filename;a.click();}b.textContent=saved;}catch{b.textContent=failed;}};}
function diplomaImage(){const c=document.createElement('canvas');c.width=1200;c.height=900;const q=c.getContext('2d');
  const sheet=(x,y,w,h,r,fill)=>{q.beginPath();q.roundRect(x,y,w,h,r);q.fillStyle=fill;q.fill();q.stroke();};
  const write=(text,y,px,color)=>{do{q.font=`${px}px "Bagel Fat One",Lexend,sans-serif`;px-=2;}while(q.measureText(text).width>500&&px>20);q.fillStyle=color;q.fillText(text,830,y);};
  q.lineCap=q.lineJoin='round';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#d9f0f6';q.fillRect(0,0,1200,900);
  q.strokeStyle=INK;q.lineWidth=10;sheet(70,85,1060,730,0,'#fff3d6');for(const y of[45,775]){sheet(40,y,1120,80,40,'#f0cf94');for(const x of[80,1120]){circ(q,x,y+40,20,INK);circ(q,x,y+40,11,'#fff3d6');}}
  q.strokeStyle='#ffc629';q.lineWidth=7;q.beginPath();q.roundRect(105,155,990,590,26);q.stroke();
  write('Diploma',265,130,'#6a48b8');write('di migliore amico',370,66,INK);write(M.name,510,110,'#c9321f');
  q.save();q.translate(830,655);q.scale(1.3,1.3);ART.cuore(q);q.restore();
  q.save();q.translate(330,705);q.scale(1.25,1.25);q.fillStyle='rgba(35,38,77,.2)';ell(q,0,0,84,12);q.fill();pet(q,S.sel,KINDS[S.sel].pal[M.col],{t:1.2,happy:.8,armL:.35,armR:.35,look:{x:0,y:0},acc:M.acc});q.restore();
  return c.toDataURL('image/jpeg',.92);}
function showDiploma(close){showPicture(diplomaImage(),{alt:`Diploma di migliore amico: ${M.name}`,filename:'diploma-top-pet.jpg',save:'Salva il diploma',saved:'Salvato',failed:'Non salvato, riprova',close});}

/* ---------- aggiornamento ---------- */
function update(){
  const C=cursors(),k=K(),open=!$('panel').hidden;
  mh.x=mouse.x;mh.y=mouse.y;
  for(const h of C){h.vx=lerp(h.vx,(h.x-h.px)/dt,.4);h.vy=lerp(h.vy,(h.y-h.py)/dt,.4);h.d=Math.hypot(h.x-h.px,h.y-h.py);h.px=h.x;h.py=h.y;h.inn=inside(h.x,h.y);h.in=h.inn&&h.d>.6;}
  if(open)return;
  for(const[n,r]of[['fame',900],['pulito',1300],['sonno',1500],['gioia',700]])M[n]=Math.max(0,M[n]-dt/r);
  if(now-(update.m||0)>3000){update.m=now;meters();M.at=Date.now();save();if(!mode&&Math.round((1-M.pulito)*6)>spots.length)dirt();}
  A.happy=lerp(A.happy,M.gioia>.6?.5:.25,dt*.5);A.sad=!mode&&Math.min(M.fame,M.sonno,M.pulito,M.gioia)<.2;
  /* carezze */
  if(mode===''||mode==='nanna'||mode==='gioco'){for(const h of C)if(h.in){A.stroke+=Math.min(h.d,60)/k;A.strokeAt=now;A.happy=1;if(mode!=='nanna')purr();
      if(A.stroke>90){A.stroke=0;if(!mode&&cuddles[S.sel]>=MAX_CUDDLES){sayBored();continue;}heart(h.x,h.y);Q.love=(Q.love||0)+1;M.gioia=clamp(M.gioia+.015);if(mode==='nanna')M.sonno=clamp(M.sonno+.02);if(!mode&&Q.love===14)cuddle();}}}
  const petted=now-A.strokeAt<500;
  /* movimento e sguardo */
  let tx=mode==='gioco'&&!tall?W*.155:W/2;const lead=C.find(h=>!h.inn)||C[0];
  if(mode===''&&lead&&!petted)tx=Math.abs(lead.x-A.x)>W*.16?clamp(lead.x,W*.34,W*.66):A.tx;if(petted)tx=A.x;
  if(mode==='palla'&&ball)tx=clamp(ball.x,W*.25,W*.75);
  A.tx=tx;const v=clamp((tx-A.x)*3,-W*.5,W*.5);let ty=0,ts=SIZE[level(M.stars)];if(mode==='gioco')ts=(tall?HH*.17:Math.min(HH*.5,W*.27*275/235))/(275*U)*(.9+.05*level(M.stars));
  if(mode==='vola'){const h=C[0];ts=.5*Math.min(1,HH*.5/275/U);if(h){Q.tx=h.x;Q.ty=h.y+55*K();}
    const X=Q.tx??W/2,Y=clamp(Q.ty??floor-HH*.12,HH*.2,floor),q=1-Math.exp(-dt*7),ox=A.x;A.x=lerp(A.x,X,q);ty=Y-floor;A.y=lerp(A.y,ty,q);A.lean=lerp(A.lean||0,clamp((A.x-ox)/dt/1300,-.45,.45),.15);
    const c=at(0,-130),z=Q.star;if(z&&Math.hypot(z.x-c[0],z.y-c[1])<Math.min(W,HH)*.045+110*K()){Q.got++;heart(z.x,z.y,4);tone(480+Q.got*70,.2,{to:900+Q.got*90});Q.star=null;A.happy=1;
      say(`${Q.got} su ${Q.goal}`);if(Q.got>=Q.goal)Q.end=now+900;else newStar();}
    if(Q.end&&now>Q.end){Q.end=0;A.lean=0;reward('gioia','Che bel giro!');return;}}
  else{A.lean=lerp(A.lean||0,0,.1);if(Math.abs(tx-A.x)>6)A.x+=v*dt;A.y=lerp(A.y,0,1-Math.exp(-dt*9));}
  A.walk=mode!=='vola'&&Math.abs(v)>25;A.s=lerp(A.s,ts,1-Math.exp(-dt*7));
  const eye=ball||foods.find(f=>f.by||f.fly)||lead,hp=at(0,-186),L=eye?{x:clamp((eye.x-hp[0])/(W*.25),-1,1),y:clamp((eye.y-hp[1])/(HH*.3),-1,1)}:{x:Math.sin(now/1400)*.5,y:0};A.look.x=lerp(A.look.x,L.x,dt*7);A.look.y=lerp(A.look.y,L.y,dt*7);
  let mo=petted&&mode!=='nanna'?.25:0;
  /* pappa */
  if(mode==='pappa'){const m=mouthAt();
    for(const f of foods.slice()){
      if(f.fly){const q=clamp((now-f.fly)/450);f.x=lerp(f.fx,m[0],q);f.y=lerp(f.fy,m[1],q)-Math.sin(q*Math.PI)*60;if(q>=1)eat(f);mo=1;continue;}
      if(f.by&&!C.includes(f.by))f.by=null;
      if(f.by){f.x=lerp(f.x,f.by.x,1-Math.exp(-dt*25));f.y=lerp(f.y,f.by.y,1-Math.exp(-dt*25));const q=Math.hypot(f.x-m[0],f.y-m[1]);if(q<230*k)mo=1;if(q<72*k&&!Q.end)eat(f);}
      else{f.x=lerp(f.x,f.hx,dt*5);f.y=lerp(f.y,f.hy+Math.sin(now/500+f.i)*6,dt*5);if(now-f.pop>500&&!Q.end){const h=C.find(h=>Math.hypot(h.x-f.x,h.y-f.y)<f.r*1.15&&!foods.some(o=>o.by===h));if(h){f.by=h;tone(700,.08);}}}}
    if(now<A.chew)mo=.35+.35*Math.sin(now/45);
    if(Q.end&&now>Q.end){Q.end=0;reward('fame','Gnam, che buono! Grazie!');}}
  /* bagno */
  if(mode==='bagno'){for(const h of C)if(h.in){for(const s of spots){const p=at(s.x,s.y);if(Math.hypot(p[0]-h.x,p[1]-h.y)<52*k)s.a-=h.d/k/330;}if(Math.random()<dt*22)foam(h.x,h.y,1);A.happy=1;}
    const n=spots.length;spots=spots.filter(s=>s.a>.12);if(spots.length<n){tone(900,.15,{to:1500});M.pulito=clamp(M.pulito+.1);meters();}
    if(!spots.length&&!Q.end){Q.end=now+1300;do_('shake');const p=at(0,-150);foam(p[0],p[1],26);say('Mi scrollo!');}
    if(Q.end&&now>Q.end){Q.end=0;reward('pulito','Che bel profumo! Sono pulito!');}}
  /* palla */
  if(mode==='palla'&&ball){const b=ball,G=HH*1.05;b.vy+=G*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=b.vx*dt/b.r;
    const l=W*.14,r=W*.86;if(b.x<l){b.x=l;b.vx=Math.abs(b.vx);}if(b.x>r){b.x=r;b.vx=-Math.abs(b.vx);}if(b.y<b.r){b.y=b.r;b.vy=Math.abs(b.vy)*.4;}
    for(const h of C)if(Math.hypot(h.x-b.x,h.y-b.y)<b.r+Math.max(24,h.size*.5)&&now-b.hit>280){kick((b.x-h.x)*3+h.vx*.25,Math.min(-HH*.8,h.vy*.5));break;}
    const hd=at(0,-275);if(b.vy>0&&Math.abs(b.x-hd[0])<95*k&&b.y+b.r>hd[1]&&b.y<hd[1]+90*k){b.vy=-HH*rnd(.85,1);b.vx=rnd(-W*.22,W*.22);do_('jump',420);tone(330,.12,{to:500});}
    if(b.y>floor-b.r){b.y=floor-b.r;b.vy=-Math.max(Math.abs(b.vy)*.7,HH*.75);b.vx+=(W/2-b.x)*.3;tone(180,.08);}
    if(Q.end&&now>Q.end){Q.end=0;reward('gioia','Dieci tocchi! Che bella partita!');}}
  /* nanna */
  if(mode==='nanna'){A.sleep=clamp(A.sleep+dt);M.sonno=clamp(M.sonno+dt*.04);if(now-(Q.z||0)>1500){Q.z=now;const p=at(60,-240);parts.push({k:'z',x:p[0],y:p[1],vx:22,vy:-45,r:rnd(20,34),t:0,life:2.4,a:0});}
    const N=[523,523,784,784,880,880,784,0,698,698,659,659,587,587,523,0];if(now-(Q.nt||0)>560){Q.nt=now;const f=N[Q.note++%16];if(f)tone(f,.9,{type:'sine',v:.05});}
    if(now-(update.z||0)>1000){update.z=now;meters();}
    if(M.sonno>=.995&&now-Q.t0>9000)reward('sonno','Buongiorno! Ho dormito benissimo!');}
  A.night=lerp(A.night,mode==='nanna'?1:0,dt*2);
  if(!mode&&!shooting&&!mouse.down&&!M.diploma&&M.stars>=DIPLOMA_HEARTS&&now-Q.t0>3500){M.diploma=true;save();tada(true);return showDiploma();}
    /* a riposo, chiede ciò che gli manca di più */
  if(!mode&&!shooting&&now>Q.idle){Q.idle=now+14000;const[low]=[['fame','pappa','Ho fame!'],['pulito','bagno','Voglio fare il bagno!'],['sonno','nanna','Ho sonno…'],['gioia','palla','Giochiamo a palla?']].sort((a,b)=>M[a[0]]-M[b[0]]);
    for(const e in BT)if(e!=='vestiti')$('a-'+e).classList.remove('call');
    if(M[low[0]]<.6){$('a-'+low[1]).classList.add('call');say(low[2],{pics:[[low[1],1]],ms:6000});cry();}else{do_(pick(['spin','dance','jump']));}}
  if(mode==='gioco'&&now<A.chew)mo=.9;
  A.mouth=lerp(A.mouth,mo,1-Math.exp(-dt*18));
  for(const p of parts){p.t+=dt;if(p.t<0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='c'){p.vy+=160*dt;p.a+=dt*4;}}parts=parts.filter(p=>p.t<p.life);if(parts.length>220)parts.splice(0,parts.length-220);
}

/* ---------- disegno ---------- */
/* stanza: carta da parati, finestra sulla città di Top Pop Ville */
const house=(x,y,s,c)=>{g.fillStyle='#fff3d6';g.fillRect(x-s*.4,y-s*.5,s*.8,s*.5);g.fillStyle=c;g.beginPath();g.moveTo(x-s*.52,y-s*.48);g.lineTo(x,y-s*.9);g.lineTo(x+s*.52,y-s*.48);g.fill();g.fillStyle='#8a5a3c';g.fillRect(x-s*.09,y-s*.26,s*.18,s*.26);};
function room(){
  g.fillStyle='#ffe9c2';g.fillRect(0,0,W,HH);g.fillStyle='#ffdf9f';for(let x=0;x<W;x+=80)g.fillRect(x,0,40,HH);
  g.fillStyle='#c98a5e';g.fillRect(0,floor-HH*.075,W,HH);g.fillStyle='#fff';g.fillRect(0,floor-HH*.075-14,W,14);
  const w=Math.min(W*.74,HH*.78),h=w*.56,x=W/2-w/2,y=HH*.17;g.fillStyle=INK;g.beginPath();g.roundRect(x-17,y-17,w+34,h+34,22);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(x-12,y-12,w+24,h+24,18);g.fill();
  g.save();g.beginPath();g.roundRect(x,y,w,h,10);g.clip();const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,'#8fd3e8');s.addColorStop(1,'#e6f6fa');g.fillStyle=s;g.fillRect(x,y,w,h);circ(g,x+w*.84,y+h*.2,h*.11,'#ffc629');
  g.fillStyle='#fff';const c=x+((now/90)%(w*1.5))-w*.25;for(const[a,b,r]of[[0,0,.08],[.07,-.05,.1],[.14,0,.07]]){g.beginPath();g.arc(c+a*w,y+h*(.24+b),h*r,0,TAU);g.fill();}
  g.fillStyle='#5fb53f';ell(g,x+w*.2,y+h,w*.5,h*.42);g.fill();ell(g,x+w*.85,y+h,w*.45,h*.36);g.fill();
  const b=y+h*.8;house(x+w*.12,b,h*.42,'#ef4f3c');house(x+w*.31,b,h*.36,'#2f6fd0');house(x+w*.7,b,h*.38,'#16918d');house(x+w*.9,b,h*.44,'#ef4f3c');
  g.fillStyle='#7ccf4f';g.fillRect(x,b,w,h);g.fillStyle='#5a5f73';g.fillRect(x,y+h*.85,w,h*.1);
  const v=x+((now/22)%(w*1.4))-w*.2,k=h*.07;g.fillStyle='#ffc629';g.beginPath();g.roundRect(v,y+h*.9-k*1.1,k*2.6,k,k*.3);g.roundRect(v+k*.55,y+h*.9-k*1.8,k*1.4,k,k*.3);g.fill();circ(g,v+k*.65,y+h*.9,k*.32,INK);circ(g,v+k*2,y+h*.9,k*.32,INK);
  g.restore();g.fillStyle='#fff';g.fillRect(x+w/2-5,y,10,h);}
function pose(t){const T=A.trick,o={t,happy:A.sleep>.5?0:A.happy,mouth:A.mouth,look:A.sleep>.5?{x:0,y:.6}:A.look,armL:.25,armR:.25,blink:t%3.7<.13,sleep:A.sleep>.5?1:0,walk:A.walk,acc:M.acc,squash:0,tilt:0,sad:A.sad,air:mode==='vola'};let up=0,rot=0,fx=1;
  if(now-A.strokeAt<500){o.tilt=Math.sin(t*7)*.08;o.squash=.03+Math.sin(t*9)*.02;}
  if(A.walk){up=Math.abs(Math.sin(t*13))*9;o.tilt=Math.sin(t*13)*.03;}
  if(o.sleep){o.squash=.1;o.nod=14;}
  if(mode==='vola'){o.armL=o.armR=1.9+Math.sin(t*8)*.2;o.happy=Math.max(o.happy,.6);}
  if(mode==='pappa'&&foods.some(f=>f.by))o.armL=o.armR=1.35;
  if(T){const q=(now-T.t)/T.ms;if(q>=1)A.trick=null;else{const s=Math.sin(q*Math.PI);
    if(T.n==='jump'){up=s*70;o.armL=o.armR=.3+s*2;o.happy=1;}
    if(T.n==='spin'){fx=Math.cos(q*TAU*2);up=s*24;o.happy=1;}
    if(T.n==='flip'){up=s*110;rot=q*TAU;o.happy=1;}
    if(T.n==='dance'){rot=Math.sin(q*TAU*4)*.16;up=Math.abs(Math.sin(q*TAU*4))*20;o.armL=1.4+Math.sin(q*TAU*4);o.armR=1.4-Math.sin(q*TAU*4);o.happy=1;}
    if(T.n==='five'){o.armR=2.5*Math.min(1,s*2.2);o.happy=1;o.tilt=-.08;}
    if(T.n==='no')o.look={x:Math.sin(q*TAU*3),y:0},o.tilt=Math.sin(q*TAU*3)*.08;
    if(T.n==='yes')o.nod=Math.sin(q*TAU*2)*9;
    if(T.n==='shake'){rot=Math.sin(q*60)*.09;o.blink=1;}}}
  return{o,up,rot,fx};}
function draw(clean){
  g.setTransform(D,0,0,D,0,0);g.lineCap=g.lineJoin='round';
  room();
  /* tappeto con la strada, come quello di Top Pop Ville */
  const rx=Math.min(W*(tall?.62:.46),HH*.72),ry=HH*(tall?.085:.115),cy=floor+HH*(tall?.012:.02);
  ell(g,W/2,cy+7,rx,ry);g.fillStyle='#4f9a35';g.fill();ell(g,W/2,cy,rx,ry);g.fillStyle='#7ccf4f';g.fill();
  const lane=ry*.3;for(const[lw,c,d]of[[lane+7,'#d9dde6'],[lane,'#5a5f73'],[3,'#fff',[13,12]]]){ell(g,W/2,cy,rx*.84,ry*.72);g.strokeStyle=c;g.lineWidth=lw;g.setLineDash(d||[]);g.lineCap='butt';g.stroke();}g.setLineDash([]);g.lineCap='round';
  if(A.night>.01){g.fillStyle=`rgba(24,16,74,${.68*A.night})`;g.fillRect(0,0,W,HH);for(let i=0;i<26;i++){g.globalAlpha=A.night*(.4+.6*Math.abs(Math.sin(now/900+i*2)));circ(g,(i*137.5)%W,(i*71)%(HH*.55),1.5+i%3,'#fff');}g.globalAlpha=1;g.save();g.globalAlpha=A.night;g.translate(W*.27,HH*.36);const s=HH/520;g.scale(s,s);ART.nanna(g);g.restore();}
  const t=now/1000,k=K(),{o,up,rot,fx}=pose(t);
  if(!A.hide&&(mode!=='vola'||A.y>-30)){g.fillStyle='rgba(35,38,77,.3)';ell(g,A.x,floor+2,(82-up*.35)*k,13*k);g.fill();}
  if(!A.hide){g.save();g.translate(A.x,floor+A.y-up*k);g.scale(k,k);if(A.lean||rot){g.translate(0,-120*(rot?1:0));g.rotate(rot+(A.lean||0));g.translate(0,120*(rot?1:0));}g.scale(Math.abs(fx)<.08?.08:fx,1);
  pet(g,S.sel,KINDS[S.sel].pal[M.col],o);for(const s of spots)mud(g,s.x,s.y,20+s.i%3*4,s.a,s.i);g.restore();}
  for(const f of foods){const q=clamp((now-f.pop)/300),s=f.r/42*(q<1?q*1.1:1);g.save();g.translate(f.x,f.y);if(!f.by&&!f.fly){circ(g,0,0,f.r*1.25,INK);circ(g,0,0,f.r*1.25-5,'#fff');}g.scale(s,s);ART[f.f](g);g.restore();}
  if(mode==='vola'&&Q.star){const z=Q.star,q=clamp((now-z.t)/300)*(1+.1*Math.sin(now/200)),r=Math.min(W,HH)*.055*q;g.save();g.translate(z.x,z.y);g.scale(r/30,r/30);ART.palloncino(g);g.restore();}
  if(ball){g.fillStyle='rgba(35,38,77,.25)';ell(g,ball.x,floor+4,ball.r*.8,7);g.fill();g.save();g.translate(ball.x,ball.y);g.rotate(ball.a);g.scale(ball.r/42,ball.r/42);ART.palla(g);g.restore();}
  for(const p of parts){if(p.t<0)continue;const q=p.t/p.life;g.save();g.translate(p.x,p.y);g.globalAlpha=q>.7?(1-q)/.3:1;
    if(p.k==='c'){g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.r,-p.r*.5,p.r*2,p.r);}
    else if(p.k==='b'){g.fillStyle='rgba(225,247,255,.75)';ell(g,0,0,p.r,p.r);g.fill();g.strokeStyle='#5fb8ea';g.lineWidth=2;g.stroke();circ(g,-p.r*.3,-p.r*.35,p.r*.22,'#fff');}
    else if(p.k==='z'){g.font=`${p.r}px "Bagel Fat One",Lexend,sans-serif`;g.lineWidth=6;g.strokeStyle=INK;g.strokeText('z',0,0);g.fillStyle='#fff';g.fillText('z',0,0);}
    else{g.rotate(p.a);g.scale(p.r/42,p.r/42);ART[p.k](g);}g.restore();}
  if(clean)return;
  if(!mouse.on||mode==='vola'||foods.some(f=>f.by))return;
  g.save();g.translate(mh.x,mh.y);if(mode==='bagno'){g.scale(.8,.8);ART.bagno(g);}else if(!mouse.touch){g.scale(.62,.62);Art.hand(g,5);}g.restore();
}
let last=0,homeAt=0,pausedTime=0;
function frame(t){requestAnimationFrame(frame);if(Incorporato.pausa){pausedTime+=t-(last||t);last=t;return;}dt=Math.min(.05,Math.max(.001,(t-last)/1000));last=t;now=t-pausedTime;
  if(!on){if(t-homeAt>30){homeAt=t;drawHome(t);}return;}
  size();update();if(on){draw();prova();}}
$('go').onclick=start;
const saveNow=()=>{if(M)M.at=Date.now();return save();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&M)saveNow();});
/** What the parents area needs from the game. `saveNow` returns false when the data could not be written. */
let notifyBreak=()=>{};window.TopPet={saveNow,isMuted:()=>!S.sound,isAtBreak:()=>!on||(!mode&&!shooting&&$('panel').hidden),onBreak(f){notifyBreak=f;},suspendSound(){ac?.suspend();},resumeSound(){ac?.resume();}};
if(!Incorporato.attivo){buildHome();requestAnimationFrame(frame);}
else{let girando=false;$('bCasa').hidden=false;$('bCasa').onclick=()=>Incorporato.chiudi();
  Incorporato.pronto({stato:()=>S,ferma(){if(on)stop();else save();},
    catalogo:()=>({species:Object.keys(KINDS),colors:Object.fromEntries(Object.keys(KINDS).map(k=>[k,KINDS[k].pal.map(p=>p[0])])),wear:WEAR.map(w=>w[0]),games:Giochi.elenco}),
    /* pet = quello toccato in casa: se è già adottato si entra subito nella sua stanza */
    apri(m){if(on)stop();ids=Object.keys(KINDS).filter(k=>Catalogo.ok('specie',k));S=pulisci(m.state);if(typeof m.sound==='boolean')S.sound=m.sound?1:0;soundIcon();Giochi.stato(S);
      const scelto=ids.includes(m.pet)?m.pet:null,gia=scelto&&S.pets[scelto]?.at;if(scelto)S.sel=scelto;
      $('app').classList.toggle('vuoto',!ids.length);document.documentElement.style.setProperty('--n',Math.max(1,ids.length));document.documentElement.style.setProperty('--m',Math.max(1,Math.min(3,ids.length)));
      $('sotto').textContent=ids.length?'Con chi vuoi giocare?':'Qui dormiranno i tuoi animaletti. Passa dal rifugio!';if(ids.length)buildHome();if(!girando){girando=true;requestAnimationFrame(frame);}if(gia)start();}});}

document.fonts?.load('58px "Bagel Fat One"').catch(()=>{});
/* uso senza rete: solo quando l'app è su un proprio sito */
if(!Incorporato.attivo&&!window.claude&&location.protocol.startsWith('http'))navigator.serviceWorker?.register('sw.js').catch(()=>{});
}
