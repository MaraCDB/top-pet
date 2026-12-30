/* Giochi d'azione: gelato al volo, segui la strada, corsa a ostacoli, labirinto.
   Ogni gioco è una funzione (E, V) che restituisce {step(dt), draw(g), down?, move?, up?, key?}.
   V = {W, H, t} misure e tempo; E = {L livello 2 o 3, who, title, status, tone, ok, no, tada, end}. */
{
const {ART,KINDS,pet,shape,circ,ell,star,INK}=Art,TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(a,b)=>a+Math.random()*(b-a),rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rint(0,a.length-1)],mix=a=>{a=a.slice();for(let i=a.length;i>1;){const j=rint(0,--i);[a[i],a[j]]=[a[j],a[i]];}return a;};
const GRASS='#7ccf4f',ROAD='#5a5f73',KERB='#eef0f4';
/* tre errori possibili: una crocetta rossa per ogni sbaglio (n = quanti ne restano) */
const errori=n=>`<span class="errori" role="img" aria-label="Errori: ${3-n} su 3">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24" class="${i<3-n?'si':''}"><path d="M5 5l14 14M19 5L5 19"/></svg>`).join('')}</span>`;
const buddy=(g,E,x,y,k,o)=>{const w=E.who;g.save();g.translate(x,y);g.scale(k,k);pet(g,w.k,KINDS[w.k].pal[w.col],{t:o.t,happy:.5,armL:.25,armR:.25,look:{x:0,y:0},acc:w.acc,...o});g.restore();};
/* frammenti: gocce, erba, coriandoli */
const bits=()=>{const P=[];return{add(x,y,n,cols,v=160){for(let i=0;i<n;i++)P.push({x,y,vx:rnd(-v,v),vy:rnd(-v*1.4,v*.2),r:rnd(3,8),c:pick(cols),t:0});},step(dt){for(const p of P){p.t+=dt;p.vy+=500*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;}for(let i=P.length;i--;)if(P[i].t>.8)P.splice(i,1);},draw(g){for(const p of P){g.globalAlpha=1-p.t/.8;circ(g,p.x,p.y,p.r,p.c);}g.globalAlpha=1;}};};
const casetta=(g,x,y,s,c)=>{g.fillStyle='#fff3d6';g.fillRect(x-s*.4,y-s*.5,s*.8,s*.5);g.fillStyle=c;g.beginPath();g.moveTo(x-s*.52,y-s*.48);g.lineTo(x,y-s*.92);g.lineTo(x+s*.52,y-s*.48);g.fill();g.fillStyle='#8a5a3c';g.fillRect(x-s*.09,y-s*.26,s*.18,s*.26);g.fillStyle='#8fd3e8';g.fillRect(x-s*.3,y-s*.38,s*.14,s*.14);g.fillRect(x+s*.16,y-s*.38,s*.14,s*.14);};
const albero=(g,x,y,s)=>{g.fillStyle='#8a5a3c';g.fillRect(x-s*.07,y-s*.4,s*.14,s*.4);circ(g,x,y-s*.62,s*.3,'#3fa34d');circ(g,x-s*.1,y-s*.7,s*.13,'#6cc46a');};
const nuvola=(g,x,y,s)=>{g.fillStyle='#fff';g.globalAlpha=.85;g.beginPath();for(const[a,b,r]of[[-.5,0,.28],[-.1,-.15,.38],[.38,0,.3]]){g.moveTo(x+a*s+r*s,y+b*s);g.arc(x+a*s,y+b*s,r*s,0,TAU);}g.rect(x-s*.5,y,s*.88,s*.28);g.fill();g.globalAlpha=1;};

/* ---------- icone ---------- */
const GUSTI={fragola:['#ff8fb3','#fff'],menta:['#8fe0b8','#5b3a2a'],limone:['#ffe45e','#e8a800'],cioccolato:['#9a6440','#5b3420'],panna:['#fff6e6','#e8384f'],mirtillo:['#93a6ff','#4d3fae']};
function pallina(g,x,y,r,k,a=1){const[c,d]=GUSTI[k];g.save();g.globalAlpha=a;g.translate(x,y);g.scale(r/40,r/40);
  g.beginPath();g.arc(0,0,38,Math.PI,0);for(let i=0;i<4;i++)g.arc(28.5-i*19,2,9.5,0,Math.PI);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=6;g.stroke();
  /* un segno diverso per gusto, così non conta solo il colore */
  g.fillStyle=g.strokeStyle=d;g.lineWidth=5;g.lineCap='round';
  if(k==='fragola')for(const[a,b]of[[-16,-10],[2,-22],[16,-8]]){ell(g,a,b,3,5);g.fill();}
  if(k==='menta')for(const[a,b]of[[-20,-10],[-3,-24],[10,-6],[22,-14]])g.fillRect(a-4,b-3,9,6);
  if(k==='limone'){g.beginPath();g.arc(2,-10,12,Math.PI,0);g.closePath();g.stroke();}
  if(k==='cioccolato'){g.beginPath();g.moveTo(-24,-8);g.lineTo(-12,-20);g.lineTo(0,-8);g.lineTo(12,-20);g.lineTo(24,-8);g.stroke();}
  if(k==='panna'){circ(g,0,-20,8,d);}
  if(k==='mirtillo')for(const[a,b]of[[-14,-12],[4,-22],[14,-6]])circ(g,a,b,5,d);
  g.globalAlpha=a*.55;g.fillStyle='#fff';ell(g,-20,-22,6,9,.6);g.fill();g.restore();}
function cono(g,x,y,h){g.save();g.translate(x,y);g.scale(h/80,h/80);shape(g,'M-32 0H32L0 80Z','#e7a765',6);g.save();g.clip(new Path2D('M-32 0H32L0 80Z'));g.strokeStyle='#b7753a';g.lineWidth=4;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(i*18-30,0);g.lineTo(i*18+30,80);g.moveTo(i*18+30,0);g.lineTo(i*18-30,80);g.stroke();}g.restore();g.beginPath();g.roundRect(-36,-8,72,15,6);g.fillStyle='#f2c088';g.fill();g.strokeStyle=INK;g.lineWidth=5;g.stroke();g.restore();}
/* macchinina vista dall'alto, muso verso destra */
function auto(g,x,y,a,s,c='#ef4f3c'){g.save();g.translate(x,y);g.rotate(a);g.scale(s/50,s/50);g.fillStyle=INK;for(const[p,q]of[[-26,-25],[14,-25],[-26,17],[14,17]]){g.beginPath();g.roundRect(p,q,16,8,3);g.fill();}
  g.beginPath();g.roundRect(-42,-20,84,40,14);g.fillStyle=c;g.fill();g.strokeStyle=INK;g.lineWidth=5;g.stroke();g.beginPath();g.roundRect(-20,-14,32,28,7);g.fillStyle='#fff';g.fill();g.fillStyle='#8fd3e8';g.beginPath();g.roundRect(8,-13,10,26,4);g.fill();circ(g,37,-11,4,'#ffe45e');circ(g,37,11,4,'#ffe45e');g.restore();}
function cuccia(g,x,y,s){g.save();g.translate(x,y);g.scale(s/100,s/100);shape(g,'M-36-4V38H36V-4Z','#ffd76a',6);shape(g,'M-48 2L0-42L48 2L38 8L0-26L-38 8Z','#ef4f3c',6);g.beginPath();g.moveTo(-16,38);g.lineTo(-16,14);g.arc(0,14,16,Math.PI,0);g.lineTo(16,38);g.closePath();g.fillStyle='#5a3a2a';g.fill();g.stroke();g.restore();}
Object.assign(ART,{
 gelato(g){cono(g,0,2,44);pallina(g,-9,-2,17,'fragola');pallina(g,10,-3,17,'menta');pallina(g,0,-22,18,'limone');},
 traccia(g){g.lineCap='round';for(const[c,w]of[[INK,30],[ROAD,20]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-32,30);g.bezierCurveTo(30,34,-34,-24,30,-26);g.stroke();}g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([7,8]);g.stroke();g.setLineDash([]);auto(g,-12,8,-.7,25);},
 corsa(g){shape(g,'M-18-2L4-44L26-2Z','#ff8a2b',5);g.fillStyle='#fff';g.fillRect(-7,-20,22,8);g.beginPath();g.roundRect(-26,-4,60,12,4);g.fillStyle='#ff8a2b';g.fill();g.lineWidth=5;g.strokeStyle=INK;g.stroke();g.lineCap='round';g.lineWidth=6;g.strokeStyle='#2f6fd0';g.setLineDash([9,10]);g.beginPath();g.arc(4,26,46,Math.PI*1.08,Math.PI*1.45);g.stroke();g.setLineDash([]);g.strokeStyle=INK;g.beginPath();g.moveTo(-44,34);g.lineTo(44,34);g.stroke();},
 labirinto(g){g.lineCap=g.lineJoin='round';for(const[c,w]of[[INK,22],[GRASS,13]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-36,36);g.lineTo(-36,-34);g.lineTo(34,-34);g.lineTo(34,30);g.moveTo(-10,36);g.lineTo(-10,-8);g.lineTo(8,-8);g.stroke();}cuccia(g,13,20,36);},
 calzino(g){shape(g,'M-14-40H14V6Q34 14 32 28Q28 40 10 36L-8 28Q-16 22-14 6Z','#8fa8ff',6);g.fillStyle='#fff';g.fillRect(-11,-28,22,7);g.fillRect(-11,-13,22,7);}
});

/* ================= gelato al volo =================
   7-9 anni: si prendono tutte le palline, in 60 secondi, evitando i calzini. 10+: si segue l'ordine mostrato. */
function gelato(E,V){
  const facile=E.L===2,PIENO=5;let tempo=60,palline=0;const gusti=Object.keys(GUSTI),B=bits();let coni=0,vite=3,x=.5,tx=.5,vx=0,ordine=[],presi=0,palle=[],nato=.6,festa=0,scossa=0,dir=0,ultimo=0;
  const nuovo=()=>{if(facile){ordine=[];presi=0;return say();}const n=Math.min(3+Math.floor(coni/2),5);ordine=Array.from({length:n},()=>pick(gusti));presi=0;say();};
  const punti=()=>E.status(`${errori(vite)}<strong>${Math.ceil(tempo)} s</strong><strong>${palline} ${palline===1?'pallina':'palline'}</strong>`);
  const say=()=>{if(facile){E.title('Prendi tutte le palline!');return punti();}E.title('Prendi le palline in ordine!');E.status(`${errori(vite)}<strong>${coni} ${coni===1?'cono':'coni'}</strong>`);};
  const mis=()=>{const H=V.H,k=Math.min(H*.25/275,V.W*.3/235);return{k,r:Math.min(H*.05,V.W*.075),base:H-10-k*262,ch:Math.min(H*.12,V.W*.18)};};
  let avviso=0;const fine=()=>E.end(facile?{n:palline,unit:palline===1?'pallina presa':'palline prese',star:palline>=25,hint:'Con 25 palline vinci',riga:`Coni riempiti: ${coni}`}:{n:coni,unit:coni===1?'cono completo':'coni completi',star:coni>=3,hint:'Con 3 coni vinci'});
  const cima=m=>m.base-m.ch*.72-presi*m.r*1.25;
  nuovo();
  return{get stato(){return{x,palle,serve:facile?'tutte':ordine[presi],coni,vite,W:V.W};},
    move(p){tx=clamp(p.x/V.W,.08,.92);},down(p){tx=clamp(p.x/V.W,.08,.92);},key(k,on){if(k==='ArrowLeft')dir=on?-1:dir<0?0:dir;if(k==='ArrowRight')dir=on?1:dir>0?0:dir;},
    step(dt){const m=mis();B.step(dt);if(dir)tx=clamp(tx+dir*dt*.9,.08,.92);const ox=x;x+=(tx-x)*(1-Math.exp(-dt*14));vx+=((x-ox)/dt-vx)*.15;scossa=Math.max(0,scossa-dt);if(avviso>0&&(avviso-=dt)<=0)E.title('Prendi tutte le palline!');
      if(facile){festa=Math.max(0,festa-dt);tempo-=dt;punti();if(tempo<=0)return fine();}else if(festa>0){festa-=dt;if(festa<=0){festa=0;nuovo();}return;}
      const liv=facile?(60-tempo)*.0042:coni*.05;nato-=dt;if(nato<=0){nato=Math.max(.42,(facile?.95:.82)-liv);const q=Math.random();let k=facile?(q<.13?'calzino':pick(gusti)):q<.44?ordine[presi]:q<.58?'calzino':pick(gusti);let nx;do nx=rnd(.1,.9);while(Math.abs(nx-ultimo)<.14);ultimo=nx;palle.push({k,x:nx,y:-m.r*2,v:(.3+liv*.9)*rnd(.9,1.12),a:rnd(0,6)});}
      const cy=cima(m);
      for(const b of palle.slice()){const py=b.y;b.y+=b.v*V.H*dt;b.a+=dt*2;
        if(py<cy&&b.y>=cy&&Math.abs(b.x-x)*V.W<m.r*1.75){palle.splice(palle.indexOf(b),1);
          if(facile&&b.k!=='calzino'){ordine.push(b.k);presi++;palline++;E.tone(440+presi*70,.12,{to:600+presi*70});B.add(x*V.W,cy,6,[GUSTI[b.k][0]]);
            if(presi===PIENO){coni++;festa=.7;E.tada();B.add(x*V.W,cima(m),22,['#ffc629','#ef4f3c','#3f8be8','#fff'],240);ordine=[];presi=0;}}
          else if(b.k===ordine[presi]){presi++;E.tone(440+presi*90,.14,{to:640+presi*90});B.add(x*V.W,cy,6,[GUSTI[b.k][0]]);
            if(presi===ordine.length){coni++;festa=1.1;palle=[];E.tada();E.title('Cono perfetto!','si');B.add(x*V.W,cima(m),26,['#ffc629','#ef4f3c','#3f8be8','#fff'],260);E.status(`${errori(vite)}<strong>${coni} ${coni===1?'cono':'coni'}</strong>`);}}
          else{vite--;scossa=.4;E.no();B.add(b.x*V.W,cy,14,[GUSTI[b.k]?.[0]||'#8fa8ff']);say();E.title(b.k==='calzino'?'Un calzino? Che schifo!':'Non era il gusto giusto!','ma');
            if(facile)avviso=1.1;if(vite<=0)return fine();}}
        else if(b.y>V.H+m.r*2)palle.splice(palle.indexOf(b),1);}},
    draw(g){const{W,H,t}=V,m=mis(),X=x*W+(scossa?Math.sin(t*60)*5:0);
      const s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#a9def2');s.addColorStop(1,'#e6f6fa');g.fillStyle=s;g.fillRect(0,0,W,H);nuvola(g,W*.72,H*.16,W*.12);nuvola(g,W*.4,H*.32,W*.09);
      const q=Math.min(W*.16,H*.2);for(let i=0;i<6;i++)casetta(g,W*(i+.5)/6,H*.88,q,['#ef4f3c','#2f6fd0','#16918d'][i%3]);g.fillStyle=GRASS;g.fillRect(0,H*.87,W,H);
      /* ordine da comporre, solo per i più grandi */
      if(!facile){
      const rr=Math.min(24,W*.05),bh=rr*(ordine.length*1.25+3.4);g.fillStyle='#fff';g.beginPath();g.roundRect(10,10,rr*3.6,bh,14);g.fill();cono(g,10+rr*1.8,10+bh-rr*2.1,rr*1.75);
      ordine.forEach((k,i)=>{const yy=10+bh-rr*2.4-i*rr*1.25;pallina(g,10+rr*1.8,yy,rr*(i===presi&&!festa?1+.09*Math.sin(t*9):1),k,i<presi?1:i===presi?1:.45);});
      if(!festa&&presi<ordine.length){const yy=10+bh-rr*2.7-presi*rr*1.25;g.fillStyle='#ef4f3c';g.beginPath();g.moveTo(10+rr*3.15,yy);g.lineTo(10+rr*4.1,yy-rr*.5);g.lineTo(10+rr*4.1,yy+rr*.5);g.fill();}
      }
      for(const b of palle){if(b.k==='calzino'){g.save();g.translate(b.x*W,b.y);g.rotate(Math.sin(b.a)*.5);g.scale(m.r/34,m.r/34);ART.calzino(g);g.restore();}else pallina(g,b.x*W,b.y,m.r,b.k);}
      const up=festa?Math.abs(Math.sin(festa*9))*H*.05:0;g.fillStyle='rgba(35,38,77,.25)';ell(g,X,H-9,m.k*80,m.k*12);g.fill();
      buddy(g,E,X,H-12-up,m.k,{t,happy:festa?1:.6,armL:2.75,armR:2.75,walk:Math.abs(vx)>.12,look:{x:clamp(vx,-1,1),y:-1},sad:scossa>0});
      const lean=clamp(-vx*.5,-.35,.35);cono(g,X,m.base-m.ch*.72-up,m.ch);for(let i=0;i<presi;i++)pallina(g,X+lean*m.r*(i+1)*.8,m.base-m.ch*.78-up-i*m.r*1.25,m.r,ordine[i]);B.draw(g);}};
}

/* ================= segui la strada ================= */
/* contorni in un quadrato 100x100; c = curva morbida, altrimenti spigoli */
const FORME={
 onda:{n:'Un’onda',c:1,open:1,p:[[4,60],[18,28],[34,34],[46,66],[60,72],[74,38],[96,34]]},
 cuore:{n:'Un cuore',c:1,f:'#ff4f7a',p:[[50,92],[24,68],[6,42],[12,16],[32,10],[50,28],[68,10],[88,16],[94,42],[76,68]]},
 casa:{n:'Una casetta',f:'#ffd76a',p:[[50,94],[14,94],[14,46],[4,46],[50,6],[96,46],[86,46],[86,94]]},
 pesce:{n:'Un pesce',c:1,f:'#5fb8ea',p:[[4,50],[22,26],[46,20],[68,38],[82,30],[96,16],[91,50],[96,84],[82,70],[68,62],[46,80],[22,74]]},
 stella:{n:'Una stella',f:'#ffc629',p:Array.from({length:10},(_,i)=>{const a=Math.PI/2+i*Math.PI/5,r=i%2?22:48;return[50+Math.cos(a)*(i%2?r:r),52+Math.sin(a)*r];}).map(([x,y])=>[x,104-y])},
 gatto:{n:'Un gatto',f:'#ff9d4d',c:1,p:[[50,92],[22,84],[7,62],[8,36],[12,8],[34,22],[50,19],[66,22],[88,8],[92,36],[93,62],[78,84]]},
 osso:{n:'Un osso',f:'#fff3d6',c:1,p:[[50,60],[28,61],[20,78],[6,72],[9,54],[4,38],[14,25],[27,38],[50,41],[73,38],[86,25],[96,38],[91,54],[94,72],[80,78],[72,61]]},
 spirale:{n:'Una spirale',c:1,open:1,p:Array.from({length:19},(_,i)=>{const a=i*.62,r=6+i*2.35;return[50+Math.cos(a)*r,50+Math.sin(a)*r];}).reverse()}
};
function percorso(f){const P=f.p,n=P.length,out=[],N=f.open?n-1:n;for(let i=0;i<N;i++){const at=k=>f.open?P[clamp(k,0,n-1)]:P[(k+n)%n],[a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];for(let j=0;j<40;j++){const t=j/40;out.push(f.c?[0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t**3)):[b[0]+(c[0]-b[0])*t,b[1]+(c[1]-b[1])*t]);}}out.push(f.open?P[n-1]:P[0]);
  /* punti alla stessa distanza: un passo ogni unità */
  const q=[out[0]];let prev=out[0],left=1;for(const p of out.slice(1)){let d=Math.hypot(p[0]-prev[0],p[1]-prev[1]);while(d>=left){const k=left/d;prev=[prev[0]+(p[0]-prev[0])*k,prev[1]+(p[1]-prev[1])*k];q.push(prev);d-=left;left=1;}left-=d;prev=p;}return q;}
function traccia(E,V){
  const giri=E.L===2?['onda','cuore','casa','pesce','stella']:['pesce','stella','gatto','osso','spirale'],B=bits();let n=0,f,P,kx=1,ky=1,i=0,bene=0,voti=[],presa=false,fine=0,car,ang=0,fuori=false,punta=null,avviso=0;const frecce=new Set();
  const largo=()=>(E.L===2?9:7)-n*(E.L===2?.45:.35);   // metà strada
  const box=()=>{const m=14,s=Math.min((V.W-m*2)/(100*kx+largo()*2),(V.H-m*2)/(100*ky+largo()*2));return{s,x:V.W/2-50*kx*s,y:V.H/2-50*ky*s};};
  const carica=()=>{f=FORME[giri[n]];const alto=V.H/V.W;ky=clamp(alto,1,f.open&&f!==FORME.spirale?1.9:1.32);kx=clamp(1/alto,1,f===FORME.onda?2:1.3);if(alto>1.2&&f===FORME.onda)P=percorso({...f,p:f.p.map(([x,y])=>[50+(y-50)*1.75,x*ky])});else P=percorso({...f,p:f.p.map(([x,y])=>[x*kx,y*ky])});i=0;bene=0;presa=false;car=P[0].slice();const a=P[3];ang=Math.atan2(a[1]-car[1],a[0]-car[0]);E.title(n?'Trascina la macchinina!':'Trascina la macchinina sulla strada!');stato();};
  const pct=()=>i?Math.round(bene/i*100):100;
  const stato=()=>E.status(`<strong>Strada ${n+1} di ${giri.length}</strong><strong>${pct()}% in strada</strong>`);
  const inUn=p=>{const b=box();return[(p.x-b.x)/b.s,(p.y-b.y)/b.s];};
  carica();
  return{get stato(){return{P,i,n,box:box(),fine};},
    down(p){if(fine)return;const u=inUn(p);if(Math.hypot(u[0]-car[0],u[1]-car[1])<Math.max(13,34/box().s)){presa=true;punta=u;E.tone(300,.08);}else{E.title('Parti dalla macchinina!','ma');avviso=1.2;}},
    move(p){if(presa)punta=inUn(p);},up(){presa=false;},
    key(k,on){if(!k.startsWith('Arrow'))return;on?frecce.add(k):frecce.delete(k);if(!frecce.size)presa=false;},
    step(dt){B.step(dt);if(avviso>0&&(avviso-=dt)<=0)E.title('Trascina la macchinina!');
      if(fine>0){fine-=dt;if(fine<=0){fine=0;if(++n>=giri.length){const m=Math.round(voti.reduce((a,b)=>a+b)/voti.length);return E.end({n:m,unit:'% in strada',star:m>=80,hint:'Con 80% vinci',max:100});}carica();}return;}
      if(frecce.size){const f=k=>frecce.has(k)?1:0,dx=f('ArrowRight')-f('ArrowLeft'),dy=f('ArrowDown')-f('ArrowUp'),v=38*dt/(Math.hypot(dx,dy)||1);presa=true;punta=[car[0]+dx*v,car[1]+dy*v];}
      if(!presa||!punta)return;const w=largo();
      /* il dito si segue a piccoli passi, così un movimento veloce non salta le curve */
      const d=Math.hypot(punta[0]-car[0],punta[1]-car[1]),passi=Math.min(60,Math.ceil(d));for(let k=0;k<passi&&!fine;k++){
        const r=1/(passi-k),q=[car[0]+(punta[0]-car[0])*r,car[1]+(punta[1]-car[1])*r];let best=i,bd=1e9;for(let j=Math.max(0,i-8);j<=Math.min(P.length-1,i+7);j++){const e=Math.hypot(P[j][0]-q[0],P[j][1]-q[1]);if(e<bd-1e-6){bd=e;best=j;}}
        if(bd>w*2.3){if(!avviso)E.title('Torna sulla strada!','ma');avviso=.8;break;}
        car=q;const out=bd>w*.86;if(out&&!fuori)E.tone(150,.12,{to:110,type:'square',v:.06});if(out&&Math.random()<.2){const b=box();B.add(b.x+q[0]*b.s,b.y+q[1]*b.s,2,['#4f9a35','#8a5a3c'],90);}fuori=out;
        if(best>i){if(!out)bene+=best-i;i=best;}
        const a=P[Math.min(i+3,P.length-1)],z=P[Math.max(0,Math.min(i+3,P.length-1)-5)],na=Math.atan2(a[1]-z[1],a[0]-z[0]);ang+=Math.atan2(Math.sin(na-ang),Math.cos(na-ang))*.3;
        if(i>=P.length-2){fine=1.7;presa=false;voti.push(pct());E.tada();E.title(`${f.n}: ${pct()}%!`,'si');const b=box();B.add(b.x+car[0]*b.s,b.y+car[1]*b.s,30,['#ffc629','#ef4f3c','#3f8be8','#fff'],240);}}
      stato();},
    draw(g){const b=box(),w=largo(),{t}=V;g.fillStyle=GRASS;g.fillRect(0,0,V.W,V.H);g.fillStyle='#6fc244';for(let y=0;y<V.H;y+=56)for(let x=(y/56%2)*40;x<V.W;x+=80)g.fillRect(x,y,18,5);
      g.save();g.translate(b.x,b.y);g.scale(b.s,b.s);const L=new Path2D();P.forEach((p,k)=>L[k?'lineTo':'moveTo'](p[0],p[1]));if(!f.open)L.closePath();
      if(fine&&f.f){g.globalAlpha=clamp((1.7-fine)*2.5,0,1);g.fillStyle=f.f;g.fill(L);g.globalAlpha=1;}
      g.lineJoin=g.lineCap='round';for(const[c,l]of[[INK,w*2+2.6],[KERB,w*2+1.4],[ROAD,w*2-.6]]){g.strokeStyle=c;g.lineWidth=l;g.stroke(L);}
      g.strokeStyle='#fff';g.lineWidth=.8;g.setLineDash([3,3.4]);g.stroke(L);g.setLineDash([]);
      const D=new Path2D();P.slice(0,i+1).forEach((p,k)=>D[k?'lineTo':'moveTo'](p[0],p[1]));g.strokeStyle='#ffc629';g.lineWidth=2.4;g.stroke(D);
      /* traguardo a scacchi */
      const e=P[P.length-1],z=P[P.length-4],ea=Math.atan2(e[1]-z[1],e[0]-z[0]);g.save();g.translate(e[0],e[1]);g.rotate(ea);const sz=w*2/6;for(let r=0;r<6;r++)for(let c=0;c<2;c++){g.fillStyle=(r+c)%2?'#fff':INK;g.fillRect(c*1.8-1.8+(f.open?0:-3),-w+r*sz,1.8,sz);}g.restore();
      if(!presa&&!fine){g.strokeStyle='#fff';g.lineWidth=1;g.globalAlpha=.9;g.beginPath();g.arc(car[0],car[1],w*1.05+Math.sin(t*6)*1.4,0,TAU);g.stroke();g.globalAlpha=1;
        const h=P[Math.min(i+Math.round(w*1.8)+4,P.length-1)],h0=P[Math.min(i+Math.round(w*1.8)+1,P.length-2)],ha=Math.atan2(h[1]-h0[1],h[0]-h0[0]);g.save();g.translate(h[0],h[1]);g.rotate(ha);g.fillStyle='#ffc629';g.beginPath();g.moveTo(3.6,0);g.lineTo(-2,-3.4);g.lineTo(-2,3.4);g.fill();g.restore();}
      auto(g,car[0],car[1],ang+(fuori&&presa?Math.sin(t*50)*.12:0),w*.94);g.restore();B.draw(g);
      const k=Math.min(V.W,V.H)*.16/275;buddy(g,E,V.H>V.W?k*125:V.W-k*130,V.H-6,k,{t,happy:fine?1:.5,armL:fine?2.4:.25,armR:fine?2.4:.25,sad:fuori&&presa});}};
}

/* ================= corsa a ostacoli ================= */
function corsa(E,V){
  const B=bits();let y=0,vy=0,m=0,v=0,vite=3,ferito=0,ost=[],biscotti=0,prossimo=1.5,salto=0,giu=false,passo=0;
  const S=()=>Math.min(V.H,V.W*1.05),X0=()=>V.W*(V.W>V.H?.2:.24),terra=()=>V.H*.8;
  const TIPI={cono:[.1,.13],scatola:[.13,.13],pozza:[.22,.02],siepe:[.2,.12]};
  const stato=()=>E.status(`${errori(vite)}<strong>${Math.floor(m)} m</strong><strong>${biscotti} ${biscotti===1?'biscotto':'biscotti'}</strong>`);
  const jump=()=>{salto=.13;giu=true;};E.title('Tocca per saltare!');stato();
  return{get stato(){return{ost,X:X0(),S:S(),v,y,vite,m};},down:jump,up(){giu=false;},key(k,on){if(k===' '||k==='ArrowUp'){if(on)jump();else giu=false;}},
    step(dt){B.step(dt);const s=S(),x0=X0(),vm=Math.min(1.75*s,(V.W-x0)/.72);v=Math.min(vm,s*((E.L===2?.72:.86)+m*(E.L===2?.0016:.0024)));passo+=dt*v/s;m+=v*dt/s*5;ferito=Math.max(0,ferito-dt);salto-=dt;
      if(y===0&&salto>0){vy=2.35*s;salto=0;E.tone(330,.16,{to:620});}
      if(y>0||vy>0){vy-=(giu&&vy>0?5.6:8.6)*s*dt;y+=vy*dt;if(y<=0){y=0;vy=0;B.add(x0,terra(),4,['#d9dde6'],60);}}
      prossimo-=dt;if(prossimo<=0){const k=pick(m<60?['cono','scatola','pozza']:Object.keys(TIPI)),doppio=m>150&&Math.random()<.22&&k==='cono';ost.push({k,x:V.W+s*.2,w:TIPI[k][0]*(doppio?1.9:1),h:TIPI[k][1],doppio});if(Math.random()<.5)ost.push({k:'biscotto',x:V.W+s*.2+(Math.random()<.5?0:s*.45),y:rnd(.3,.44),w:.1,h:.1});prossimo=rnd(1.15,2.1)*(E.L===2?1.05:.92);}
      for(const o of ost.slice()){o.x-=v*dt;if(o.x<-s*.3){ost.splice(ost.indexOf(o),1);continue;}
        const dx=Math.abs(o.x-x0);if(o.k==='biscotto'){if(dx<s*.12&&Math.abs(y+s*.17-o.y*s)<s*.19){ost.splice(ost.indexOf(o),1);biscotti++;m+=5;E.tone(700,.12,{to:1200});B.add(o.x,terra()-o.y*s,8,['#ffc629']);}continue;}
        if(!ferito&&!o.preso&&dx<(o.w*.5+.055)*s&&y<o.h*s*.8){o.preso=1;vite--;ferito=1.4;E.no();B.add(x0,terra()-s*.1,12,o.k==='pozza'?['#5fb8ea','#fff']:['#ff8a2b','#fff']);stato();E.title({pozza:'Splash!',siepe:'Ahi, la siepe!'}[o.k]||'Bum!','ma');if(vite<=0)return E.end({n:Math.floor(m),unit:'metri',star:m>=200,hint:'Con 200 metri vinci',riga:`Biscotti raccolti: ${biscotti}`});Incorporato.later(()=>E.title('Tocca per saltare!'),900);}}
      stato();},
    draw(g){const{W,H,t}=V,s=S(),T=terra(),d=passo*s;const sk=g.createLinearGradient(0,0,0,T);sk.addColorStop(0,'#8fd3e8');sk.addColorStop(1,'#e6f6fa');g.fillStyle=sk;g.fillRect(0,0,W,H);
      for(let i=0;i<4;i++)nuvola(g,((i*W*.4-d*.06)%(W*1.6)+W*1.6)%(W*1.6)-W*.2,H*(.12+.1*(i%2)),s*.2);
      g.fillStyle='#8fcf7a';g.beginPath();g.moveTo(0,T);for(let x=0;x<=W+20;x+=20)g.lineTo(x,T-s*.2-Math.sin((x+d*.15)/s*3)*s*.07);g.lineTo(W,T);g.fill();
      const c=s*.36,n=Math.ceil(W/c)+2,off=d*.45;for(let i=0;i<n;i++){const j=Math.floor(off/c)+i,x=i*c-off%c;if(j%4===3)albero(g,x,T-s*.05,s*.26);else casetta(g,x,T-s*.05,s*(.2+.05*(j%3)),['#ef4f3c','#2f6fd0','#16918d','#ffc629'][(j*7)%4]);}
      g.fillStyle=GRASS;g.fillRect(0,T-s*.06,W,H);g.fillStyle=KERB;g.fillRect(0,T-s*.025,W,s*.02);g.fillStyle=ROAD;g.fillRect(0,T-s*.008,W,s*.15);g.fillStyle=KERB;g.fillRect(0,T+s*.142,W,s*.016);g.fillStyle='#fff';const q=s*.2;for(let x=-(d%q);x<W;x+=q)g.fillRect(x,T+s*.06,q*.5,s*.014);
      for(const o of ost){g.save();if(o.k==='biscotto'){g.restore();g.save();g.translate(o.x,T-o.y*s+Math.sin(t*5+o.x/90)*4);g.scale(s*.0013,s*.0013);ART.biscotto(g);g.restore();continue;}g.translate(o.x,T+s*.03);g.lineJoin='round';const z=s/600;g.scale(z,z);g.strokeStyle=INK;g.lineWidth=6;
        const conoS=()=>{shape(g,'M-19 0L0-78L19 0Z','#ff8a2b',6);g.fillStyle='#fff';g.fillRect(-11,-40,22,13);g.beginPath();g.roundRect(-31,-9,62,13,5);g.fillStyle='#ff8a2b';g.fill();g.stroke();};
        if(o.k==='cono'){if(o.doppio){g.translate(-28,0);conoS();g.translate(56,0);conoS();}else conoS();}
        if(o.k==='scatola'){g.beginPath();g.roundRect(-38,-76,76,76,5);g.fillStyle='#e2ab6c';g.fill();g.stroke();g.fillStyle='#c98d4e';g.fillRect(-8,-73,16,70);}
        if(o.k==='pozza'){ell(g,0,8,66,15);g.fillStyle='#5fb8ea';g.fill();g.stroke();g.fillStyle='#d8f5ff';ell(g,-18,4,20,4);g.fill();}
        if(o.k==='siepe'){for(const a of[-40,0,40])circ(g,a,-34,33,INK);for(const a of[-40,0,40])circ(g,a,-34,27,'#3fa34d');g.fillStyle='#3fa34d';g.fillRect(-58,-30,116,30);g.strokeRect(-61,-20,122,20);g.fillRect(-58,-26,116,24);for(const[a,b]of[[-34,-42],[6,-30],[36,-46]])circ(g,a,b,6,'#ff4f7a');}g.restore();}
      const k=s*.33/275,x=X0();g.fillStyle='rgba(35,38,77,.3)';ell(g,x,T+s*.035,k*(80-y/s*70),k*13);g.fill();
      if(!ferito||Math.floor(t*12)%2)buddy(g,E,x,T+s*.03-y-(y?0:Math.abs(Math.sin(t*15))*s*.018),k,{t,walk:!y,happy:ferito?0:.7,sad:ferito>.8,armL:y?2.3:.6+Math.sin(t*15)*.5,armR:y?2.3:.6-Math.sin(t*15)*.5,look:{x:1,y:y?-.4:0},tilt:.06,air:!!y});B.draw(g);}};
}

/* ================= labirinto ================= */
function labirinto(E,V){
  const B=bits(),MIS=E.L===2?[3,4,5]:[5,6,7];let n=0,C,R,open,p,da,a,k=1,tempo=0,fine=0,mira=null,tasti=new Set(),biscotti,deco,visti,presa=0;
  const id=(x,y)=>y*C+x,D=[[1,0],[0,1],[-1,0],[0,-1]];
  const carica=()=>{const corto=MIS[n],q=V.H>V.W?V.H/V.W:V.W/V.H,lungo=Math.round(corto*clamp(q,1.1,E.L===2?2:1.9));[C,R]=V.H>V.W?[corto,lungo]:[lungo,corto];open=Array.from({length:C*R},()=>[0,0,0,0]);const st=[[0,0]],seen=new Set([0]);
    /* la cuccia è sempre in fondo a una strada chiusa: non si deve mai attraversarla per prendere un biscotto */
    while(st.length){const[x,y]=st[st.length-1],o=id(x,y)===C*R-1?undefined:mix([0,1,2,3]).find(d=>{const X=x+D[d][0],Y=y+D[d][1];return X>=0&&Y>=0&&X<C&&Y<R&&!seen.has(id(X,Y));});if(o===undefined){st.pop();continue;}const X=x+D[o][0],Y=y+D[o][1];open[id(x,y)][o]=1;open[id(X,Y)][(o+2)%4]=1;seen.add(id(X,Y));st.push([X,Y]);}
    p=[0,0];da=a=p;k=1;visti=new Set([0]);const ciechi=[];open.forEach((o,i)=>{if(i&&i!==C*R-1&&o.reduce((s,v)=>s+v)===1)ciechi.push(i);});const altri=mix(open.map((_,i)=>i).filter(i=>i>1&&i!==C&&i!==C*R-1&&!ciechi.includes(i)));biscotti=new Set([...mix(ciechi),...altri].slice(0,2));deco=Array.from({length:(C+1)*(R+1)},()=>rint(0,5));E.title('Porta il tuo amico alla cuccia!');};
  const cel=()=>{const s=Math.min((V.W-16)/C,(V.H-16)/R);return{s,x:(V.W-s*C)/2,y:(V.H-s*R)/2};};
  const vai=d=>{const o=open[id(p[0],p[1])];if(d<0||!o[d])return false;da=p;a=p=[p[0]+D[d][0],p[1]+D[d][1]];k=0;return true;};
  let raccolte=0,ultimoS=-1;const stato=()=>{const s=Math.floor(tempo);if(s===ultimoS)return;ultimoS=s;E.status(`<strong>Labirinto ${n+1} di 3</strong><strong>${s} s</strong><strong>${raccolte} ${raccolte===1?'biscotto':'biscotti'}</strong>`);};
  carica();stato();
  return{get stato(){return{p,C,R,open,k,fine,n,biscotti};},down(q){mira=q;},move(q){if(mira)mira=q;},up(){mira=null;},key(t,on){on?tasti.add(t):tasti.delete(t);},
    step(dt){B.step(dt);if(fine>0){fine-=dt;if(fine<=0){fine=0;if(++n>2){const s=Math.round(tempo);return E.end({n:s,unit:'secondi',star:true,meno:true,riga:`Biscotti raccolti: ${raccolte}, ognuno toglie 3 secondi`});}carica();ultimoS=-1;stato();}return;}
      tempo+=dt;stato();if(k<1){k=Math.min(1,k+dt/.13);if(k<1)return;visti.add(id(p[0],p[1]));if(biscotti.delete(id(p[0],p[1]))){raccolte++;tempo=Math.max(0,tempo-3);E.tone(700,.12,{to:1200});ultimoS=-1;}
        if(p[0]===C-1&&p[1]===R-1){fine=1.4;E.tada();E.title('Eccoci a casa!','si');const c=cel();B.add(c.x+(p[0]+.5)*c.s,c.y+(p[1]+.5)*c.s,30,['#ffc629','#ef4f3c','#3f8be8','#fff'],240);return;}}
      const t=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].findIndex(x=>tasti.has(x));if(t>=0){vai(t);return;}
      if(mira){const c=cel(),dx=(mira.x-c.x)/c.s-p[0]-.5,dy=(mira.y-c.y)/c.s-p[1]-.5,h=dx>0?0:2,w=dy>0?1:3;const q=Math.abs(dx)>Math.abs(dy)?[[h,dx],[w,dy]]:[[w,dy],[h,dx]];for(const[d,z]of q)if(Math.abs(z)>.5&&vai(d)){if(++presa%2)E.tone(260,.04,{v:.04});break;}}},
    draw(g){const c=cel(),s=c.s,{t}=V;g.fillStyle='#6fc244';g.fillRect(0,0,V.W,V.H);g.save();g.translate(c.x,c.y);g.fillStyle=GRASS;g.beginPath();g.roundRect(-6,-6,s*C+12,s*R+12,18);g.fill();
      const L=new Path2D();for(let y=0;y<R;y++)for(let x=0;x<C;x++){const o=open[id(x,y)],X=(x+.5)*s,Y=(y+.5)*s;L.moveTo(X,Y);L.lineTo(X+.01,Y);if(o[0]){L.moveTo(X,Y);L.lineTo(X+s,Y);}if(o[1]){L.moveTo(X,Y);L.lineTo(X,Y+s);}}
      g.lineCap=g.lineJoin='round';for(const[col,l]of[['#4f9a35',.74],[KERB,.68],[ROAD,.58]]){g.strokeStyle=col;g.lineWidth=l*s;g.stroke(L);}
      g.strokeStyle='#ffffff90';g.lineWidth=Math.max(1.5,s*.03);g.lineCap='butt';g.setLineDash([s*.12,s*.13]);g.stroke(L);g.setLineDash([]);
      /* dove si è già passati */
      for(const i of visti)circ(g,(i%C+.5)*s,(Math.floor(i/C)+.5)*s,s*.07,'#ffc629');
      for(let y=0;y<=R;y++)for(let x=0;x<=C;x++){const e=deco[y*(C+1)+x],X=clamp(x*s,s*.06,C*s-s*.06),Y=clamp(y*s,s*.1,R*s-s*.02)+s*.12;if(e<2)albero(g,X,Y,s*.3);else if(e<5)casetta(g,X,Y,s*.25,['#ef4f3c','#2f6fd0','#16918d'][e-2]);}
      for(const i of biscotti){g.save();g.translate((i%C+.5)*s,(Math.floor(i/C)+.5)*s+Math.sin(t*4+i)*2);g.scale(s*.0046,s*.0046);ART.biscotto(g);g.restore();}
      cuccia(g,(C-.5)*s,(R-.5)*s-s*.04,s*.66);const e=k*k*(3-2*k),x=(da[0]+(a[0]-da[0])*e+.5)*s,y=(da[1]+(a[1]-da[1])*e+.5)*s,kk=s*.66/330;
      g.fillStyle='rgba(35,38,77,.3)';ell(g,x,y+s*.27,kk*80,kk*14);g.fill();buddy(g,E,x,y+s*.27-(fine?Math.abs(Math.sin(fine*9))*s*.15:0),kk,{t,walk:k<1,happy:fine?1:.5,armL:fine?2.4:.25,armR:fine?2.4:.25,look:{x:(a[0]-da[0])*.9,y:(a[1]-da[1])*.9}});g.restore();B.draw(g);}};
}

/* ---------- motore: tela, tempo, comandi ---------- */
const GIOCHI={gelato,traccia,corsa,labirinto};let attivo=null;
function run(id,cv,E){stop();const g=cv.getContext('2d'),V={W:300,H:300,t:0},me={};let last=0;attivo=me;
  const size=()=>{const D=Math.min(devicePixelRatio||1,2);V.W=Math.max(120,cv.clientWidth);V.H=Math.max(120,cv.clientHeight);const w=Math.round(V.W*D),h=Math.round(V.H*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}g.setTransform(D,0,0,D,0,0);};size();
  const end=E.end;let finito=false;E.end=o=>{finito=true;end(o);};const G=me.G=GIOCHI[id](E,V);me.V=V;
  const at=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
  cv.onpointerdown=e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch{}G.down?.(at(e));};cv.onpointermove=e=>G.move?.(at(e));cv.onpointerup=cv.onpointercancel=()=>G.up?.();
  const key=on=>e=>{if(!/^Arrow|^ $/.test(e.key))return;const paused=Incorporato.pausa;if(!paused)e.preventDefault();if(on&&(paused||e.repeat))return;G.key?.(e.key,on);};me.kd=key(true);me.ku=key(false);addEventListener('keydown',me.kd);addEventListener('keyup',me.ku);
  const loop=t=>{if(attivo!==me||finito)return;requestAnimationFrame(loop);if(Incorporato.pausa){last=t;return;}const dt=clamp((t-last)/1000,.001,.034);last=t;V.t+=dt;size();G.step(dt);if(!finito){g.lineCap=g.lineJoin='round';G.draw(g);}};requestAnimationFrame(t=>{last=t;loop(t);});}
function stop(){if(!attivo)return;removeEventListener('keydown',attivo.kd);removeEventListener('keyup',attivo.ku);attivo=null;}
/** Releases every key of the running game, as if the player had lifted all the fingers. */
function releaseKeys(){for(const k of['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '])attivo?.G.key?.(k,false);}
window.Azione={GIOCHI,run,stop,releaseKeys,get cur(){return attivo;}};
}
