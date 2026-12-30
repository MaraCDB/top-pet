/* Cornice al computer (telefono o console, a scelta) e comandi della console: croce, A = conferma o salto, B = indietro. */
{
const $=i=>document.getElementById(i),B=document.body,DENTRO=/^#(console|incorporato)$/.test(location.hash),LARGO=matchMedia('(min-width:1120px) and (min-height:560px) and (hover:hover) and (pointer:fine)');
let scelta='telefono';try{scelta=localStorage.getItem('toppet.cornice')||scelta;}catch{}
function cornice(){if(DENTRO)return;const c=LARGO.matches&&scelta==='console';B.classList.toggle('scelta',LARGO.matches);B.classList.toggle('console',c);B.classList.toggle('cornice',c);for(const b of $('cambia').children)b.ariaPressed=String(b.dataset.c===(c?'console':'telefono'));}
for(const b of $('cambia').children)b.onclick=()=>{scelta=b.dataset.c;try{localStorage.setItem('toppet.cornice',scelta);}catch{}cornice();b.blur();};
LARGO.onchange=cornice;cornice();
if(!DENTRO){const FUORI=matchMedia('(min-width:760px) and (min-height:560px) and (hover:hover) and (pointer:fine)'),framed=matchMedia('(min-width:560px) and (min-height:560px) and (hover:hover) and (pointer:fine)'),INTERO=matchMedia('(display-mode:fullscreen),(display-mode:standalone)'),buttons=document.querySelectorAll('.fullscreen');
  const posto=()=>{(framed.matches?B:$('home')).prepend($('fullscreen'),$('padlock'));(FUORI.matches?B:$('home')).prepend($('lab'));const off=!document.fullscreenEnabled||!!document.fullscreenElement||INTERO.matches;for(const b of buttons)b.hidden=off||(framed.matches&&b.id!=='fullscreen');};
  for(const b of buttons)b.onclick=()=>document.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});
  FUORI.onchange=framed.onchange=INTERO.onchange=posto;document.addEventListener('fullscreenchange',posto);posto();$('lab').hidden=false;}
/* dentro un altro gioco: disposizione orizzontale o verticale secondo la forma del riquadro */
if(DENTRO){const forma=()=>B.classList.toggle('console',innerWidth>innerHeight);addEventListener('resize',forma);forma();}

/* ---------- croce e pulsanti ---------- */
let qui=null;const segna=e=>{qui?.classList.remove('fuoco');qui=e;if(e){e.classList.add('fuoco');e.focus({preventScroll:true});e.scrollIntoView({block:'nearest'});}};
const vede=e=>!!e&&!e.hidden&&e.getClientRects().length>0;
/* lo strato in primo piano: finestra, gioco, stanza o home */
const strato=()=>vede($('panel'))?$('panel'):vede($('board'))?$('board'):vede($('play'))?$('play'):$('home');
const tasti=()=>[...strato().querySelectorAll('button,input')].filter(e=>vede(e)&&!e.disabled);
function muovi(k){const T=tasti();if(!T.length)return;if(!qui||!T.includes(qui))return segna(T.find(e=>e.matches('#go,#a-pappa,#c-0,#g-gelato,.wear button'))||T[0]);
  const a=qui.getBoundingClientRect(),x=a.left+a.width/2,y=a.top+a.height/2,[dx,dy]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];let best=null,bd=1e9;
  for(const e of T){if(e===qui)continue;const r=e.getBoundingClientRect(),u=r.left+r.width/2-x,v=r.top+r.height/2-y,av=u*dx+v*dy,lato=Math.abs(u*dy+v*dx);if(av<6)continue;const d=av+lato*2.2;if(d<bd){bd=d;best=e;}}if(best)segna(best);}
const indietro=()=>{const p=strato(),b=p===$('panel')?p.querySelector('#gNo,#wOk,#pNo'):p===$('board')?$('bX'):p===$('play')?$('bHome'):window.Incorporato?.attivo?$('bCasa'):null;b?.click();segna(null);};
const manda=(t,k)=>dispatchEvent(new KeyboardEvent(t,{key:k}));
const gioco=()=>window.Azione?.cur&&vede($('az')),premuti=new Set();
/* un tasto della console: ArrowUp, ArrowDown, ArrowLeft, ArrowRight, a, b */
function tasto(k,giu){if(!/^(Arrow(Up|Down|Left|Right)|a|b)$/.test(k))return;const t=k==='a'?' ':k;
  if(!giu){if(premuti.delete(k))manda('keyup',t);return;}
  if(k==='b')return indietro();if(gioco()){if(!premuti.has(k)){premuti.add(k);manda('keydown',t);}return;}
  if(k!=='a')return muovi(k);if(qui&&tasti().includes(qui))qui.click();else muovi('ArrowRight');}
/** Releases the console keys that are still held. */
const releaseKeys=()=>{for(const k of premuti)tasto(k,false);};
window.Cornice={tasto,releaseKeys};
for(const b of document.querySelectorAll('[data-k]')){b.onpointerdown=e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch{}tasto(b.dataset.k,true);};b.onpointerup=b.onpointercancel=()=>tasto(b.dataset.k,false);}
/* anche le frecce della tastiera spostano la scelta, quando non c'è un gioco d'azione */
addEventListener('keydown',e=>{if(!e.isTrusted||Incorporato.pausa||!/^Arrow/.test(e.key)||window.Azione?.cur||e.target.matches?.('input'))return;e.preventDefault();muovi(e.key);});
addEventListener('pointerdown',e=>{if(e.isTrusted&&!e.target.closest?.('[data-k]'))segna(null);},true);
}
