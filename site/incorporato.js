/* Top-Pet dentro un altro gioco (Top Pop Ville). Si attiva con index.html#incorporato in un iframe dello stesso sito.
   Il gioco che ospita decide specie, vestiti e giochi e conserva lo stato: qui localStorage non si usa mai.
   Messaggi e formato: integrazione/PROTOCOLLO.md. Va caricato prima degli altri file. */
{
const ATTIVO=location.hash==='#incorporato'&&parent!==window,V=1,O=location.origin;
/* null = tutto permesso (versione del Lab) */
const C={specie:null,vestiti:null,giochi:null};
window.Catalogo={C,ok:(t,id)=>!C[t]||C[t].includes(id),prima:()=>C.specie?.[0]||'gatto'};
const manda=(type,o={})=>parent.postMessage({type:'top-pet:'+type,version:V,...o},O);
let gioco=null,timer=0,aperto=false,ultimo=null;
const copia=s=>JSON.parse(JSON.stringify(s));
const Incorporato=window.Incorporato={attivo:ATTIVO,pausa:false,
  /* salvataggi raccolti: al massimo uno ogni 400 ms */
  salva(s){ultimo=s;if(!aperto||timer)return;timer=setTimeout(()=>{timer=0;manda('state',{state:copia(ultimo)});},400);},
  chiudi(){if(!aperto)return;clearTimeout(timer);timer=0;aperto=false;gioco.ferma();manda('close',{state:copia(gioco.stato())});},
  /** Like setTimeout, but the time spent in a pause does not count. */
  later(f,ms){const since=performance.now();setTimeout(()=>{const left=Incorporato.pausa?ms:ms-(performance.now()-since);if(left>0)Incorporato.later(f,left);else f();},Math.min(ms,100));},
  /* chiamato da game.js quando è pronto a ricevere lo stato */
  pronto(g){gioco=g;let n=0;const catalog=g.catalogo();const ciao=()=>{if(aperto||n++>40)return;manda('ready',{catalog});setTimeout(ciao,500);};ciao();}};
if(ATTIVO){document.documentElement.classList.add('incorporato');
  addEventListener('message',e=>{const m=e.data;if(e.origin!==O||e.source!==parent||!m||typeof m.type!=='string'||!m.type.startsWith('top-pet:'))return;
    if(m.version!==V)return manda('error',{code:'version',expected:V});
    if(m.type==='top-pet:open'){if(!gioco||!Array.isArray(m.species))return manda('error',{code:'open'});
      const tutto=gioco.catalogo(),scegli=(a,b)=>Array.isArray(a)?b.filter(x=>a.includes(x)):null;
      C.specie=scegli(m.species,tutto.species);C.vestiti=scegli(m.wear,tutto.wear);C.giochi=scegli(m.games,tutto.games);
      document.documentElement.classList.toggle('riduci',!!m.reducedMotion);Incorporato.pausa=false;aperto=true;
      try{gioco.apri(m);}catch(err){aperto=false;console.error(err);manda('error',{code:'state'});}}
    if(m.type==='top-pet:key')window.Cornice?.tasto(m.key,!!m.down);
    if(m.type==='top-pet:pause')Incorporato.pausa=!!m.on;
    if(m.type==='top-pet:close')Incorporato.chiudi();});
  addEventListener('pagehide',()=>{if(aperto)manda('state',{state:copia(gioco.stato())});});}
}
