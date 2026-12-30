"use strict";var ParentsArea=(()=>{var te=Object.defineProperty;var ze=Object.getOwnPropertyDescriptor;var Ge=Object.getOwnPropertyNames;var Ke=Object.prototype.hasOwnProperty;var Ze=(e,t)=>{for(var n in t)te(e,n,{get:t[n],enumerable:!0})},Ve=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Ge(t))!Ke.call(e,a)&&a!==n&&te(e,a,{get:()=>t[a],enumerable:!(o=ze(t,a))||o.enumerable});return e};var Xe=e=>Ve(te({},"__esModule",{value:!0}),e);var At={};Ze(At,{createParentsArea:()=>Lt,isAppLaunch:()=>Be});function je(){try{return window.localStorage}catch{return null}}function Ye(){let e=new Date,t=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${n}`}function he(e){return{document,storage:je(),now:()=>performance.now(),getDay:Ye,random:()=>Math.random(),navigate:t=>location.assign(t),maxStepMs:5e3,assets:e}}function D(e,t,n,o){let a=e.ownerDocument.createElement("dialog");a.className=t,a.setAttribute("aria-label",n),e.append(a);let r=!1;function c(){r&&(r=!1,o())}return a.addEventListener("close",()=>{a.open||c()}),{element:a,open(){r||(a.showModal(),r=!0)},close(){c(),r||a.close()}}}var ne="data-hold-ring";function U(e,t){let n=new AbortController,o,a,r=!1,c=!1,d=-1/0;function p(){clearTimeout(o),a?.cancel(),r=!1,c=!1}function x(){p(),r=!0,o=setTimeout(()=>c=!0,2e3);let i=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;a=e.querySelector(`[${ne}]`)?.animate?.([{strokeDashoffset:100},{strokeDashoffset:0}],{duration:2e3,easing:i?"steps(4, end)":"linear",fill:"forwards"})}function y(){let i=c;d=performance.now(),p(),i&&t()}function f(i,u){e.addEventListener(i,u,{signal:n.signal})}function b(i){return i.key==="Enter"||i.key===" "}return f("pointerdown",i=>{let u=i.target;u.hasPointerCapture?.(i.pointerId)&&u.releasePointerCapture(i.pointerId),x()}),f("pointerup",y),f("pointerleave",p),f("pointercancel",p),f("blur",p),f("contextmenu",i=>i.preventDefault()),f("keydown",i=>{b(i)&&(i.preventDefault(),i.repeat||x())}),f("keyup",i=>{b(i)&&(i.preventDefault(),y())}),f("click",()=>{!r&&performance.now()-d>=700&&t()}),()=>{n.abort(),p()}}var be=`<svg viewBox="0 0 46 46" style="display:block;width:46px;height:46px;margin:auto" aria-hidden="true" focusable="false">
  <g transform="translate(9 8)"><path d="M8 13 V9 a6 6 0 0 1 12 0 V13" fill="none" stroke="#26292E" stroke-width="3.4"/><rect x="4" y="13" width="20" height="14" rx="4" fill="#26292E"/><circle cx="14" cy="20" r="2.6" fill="#F6C944"/></g>
  <rect ${ne} x="2.5" y="2.5" width="41" height="41" rx="10" fill="none" stroke="#1F7A8C" stroke-width="4" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
</svg>`,$=`<svg class="cube-stack" viewBox="44 58 184 170" aria-hidden="true" focusable="false"><g stroke="#26292E" stroke-width="4" stroke-linejoin="round">
  <path d="M46 150 L58 140 H130 L118 150 Z" fill="#F79A86"/><path d="M118 150 L130 140 V212 L118 224 Z" fill="#9C2F1E"/><rect x="46" y="150" width="72" height="74" fill="#C8402A"/>
  <path d="M140 150 L152 140 H224 L212 150 Z" fill="#8CCBD6"/><path d="M212 150 L224 140 V212 L212 224 Z" fill="#165B69"/><rect x="140" y="150" width="72" height="74" fill="#1F7A8C"/>
  <path d="M92 72 L104 62 H176 L164 72 Z" fill="#FDEDB8"/><path d="M164 72 L176 62 V134 L164 146 Z" fill="#C2962A"/><rect x="92" y="72" width="72" height="74" fill="#F6C944"/>
  <g fill="#fff" stroke-width="6" paint-order="stroke" font-family="'Parents Fredoka', system-ui, sans-serif" font-weight="700" font-size="52" text-anchor="middle"><text x="128" y="128">L</text><text x="82" y="206">A</text><text x="176" y="206">B</text></g></g></svg>`,we="M77.9 110.6 C56.0 115.2 58.5 104.4 68.8 97.7 C66.9 74.2 79.8 49.2 100.1 34.5 C98.6 22.9 110.4 22.2 120.7 28.2 C167.8 22.7 237.6 34.9 278.0 56.3 C292.2 54.4 303.3 59.3 293.5 69.5 C303.1 90.8 298.0 118.9 279.4 139.8 C284.8 150.2 279.5 161.0 261.6 147.8 C204.4 148.0 124.0 131.4 77.9 110.6 Z",ye=[0,4,8,12,16,20].map(e=>`<path d="${we}" transform="translate(0 ${e})"/>`).join(""),ve='<path d="M-25 6 Q-27 -34 0 -34 Q27 -34 25 6 Q24 32 0 32 Q-24 32 -25 6 Z" fill="#C8402A" stroke-width="5"/><path d="M-15 4 Q-17 -23 0 -23 Q17 -23 15 4 Q14 22 0 22 Q-14 22 -15 4 Z" fill="#F79A86" stroke-width="3.5"/><path d="M-9 -8 H9 M-10 2 H10 M-8 12 H8" fill="none" stroke="#9C2F1E" stroke-width="3.5"/>',ke=`<svg class="warning-cube" viewBox="0 0 250 250" aria-hidden="true" focusable="false">
  <ellipse cx="128" cy="236" rx="82" ry="9" fill="#26292E" opacity=".22"/>
  <g stroke="#26292E" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <path d="M100 182 V222 M150 182 V222" stroke-width="17"/><path d="M100 182 V222 M150 182 V222" stroke="#F6C944" stroke-width="9"/>
    <path d="M80 234 q0 -17 18 -17 q15 0 15 17 Z M137 234 q0 -17 15 -17 q18 0 18 17 Z" fill="#C8402A"/>
    <path d="M16 122 C2 108 14 102 26 110 Q48 98 72 108 L86 146 L72 188 Q48 198 26 187 C12 194 2 186 14 174 Q0 148 16 122 Z" fill="#9BD5DF"/><path d="M27 121 Q34 124 38 131 M26 177 Q33 174 40 176" fill="none" stroke="#3E8796" stroke-width="3.5"/>
    <g fill="#26292E" stroke="#26292E"><path d="M80 128 Q40 122 38 150" fill="none" stroke-width="18"/><circle cx="39" cy="157" r="14" stroke="none"/></g>
    <path d="M66 62 L86 44 H204 L184 62 Z" fill="#FDEDB8"/><path d="M184 62 L204 44 V164 L184 184 Z" fill="#C2962A"/><rect x="66" y="62" width="118" height="122" fill="#F6C944"/>
    <g fill="#F6C944" stroke="#F6C944"><path d="M80 128 Q40 122 38 150" fill="none" stroke-width="10"/><circle cx="39" cy="157" r="10" stroke="none"/></g>
    <g fill="#26292E" stroke="#26292E"><path d="M200 124 Q229 124 230 88" fill="none" stroke-width="18"/><circle cx="230" cy="76" r="15" stroke="none"/><circle cx="218" cy="71" r="9" stroke="none"/></g><g fill="#F6C944" stroke="#F6C944"><path d="M200 124 Q229 124 230 88" fill="none" stroke-width="10"/><circle cx="230" cy="76" r="11" stroke="none"/><circle cx="218" cy="71" r="5" stroke="none"/></g>
    <g fill="#fff" stroke-width="3.5"><ellipse cx="104" cy="98" rx="13" ry="15"/><ellipse cx="148" cy="98" rx="13" ry="15"/></g>
    <path d="M113 124 Q126 136 139 124" fill="none"/>
    <text x="126" y="175" fill="#fff" stroke-width="6" paint-order="stroke" font-family="'Parents Fredoka', system-ui, sans-serif" font-weight="700" font-size="42" text-anchor="middle">L</text>
  </g>
  <circle cx="106" cy="101" r="6" fill="#26292E"/><circle cx="150" cy="101" r="6" fill="#26292E"/>
  <path d="M90 96 Q104 78 118 96 Z M134 96 Q148 78 162 96 Z" fill="#E3B02F" stroke="#26292E" stroke-width="3.5" stroke-linejoin="round"/>
  <circle cx="86" cy="120" r="7" fill="#F79A86"/><circle cx="166" cy="120" r="7" fill="#F79A86"/>
</svg>`,Ee=`<svg class="rest-cube" viewBox="0 0 340 260" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
  <ellipse cx="163" cy="214" rx="98" ry="24" fill="#0B3A44" opacity=".5"/>
  <g stroke="#26292E" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
    <g fill="#26292E">${ye}</g><g fill="#5DA7B6" stroke="none">${ye}</g>
    <path d="${we}" fill="#9BD5DF" stroke-width="3"/>
    <path d="M140.8 49.2 Q133.7 40.6 119.8 35.9 M166.4 46.5 Q163.3 40.5 154.8 35.0 M250.0 73.1 Q262.8 67.0 276.0 67.9 M254.5 95.9 Q266.3 95.2 278.0 100.3" fill="none" stroke="#3E8796" stroke-width="3.5"/><path d="M181.3 35.5 Q217.6 39.1 252.0 50.9" fill="none" stroke="#D8F1F4" stroke-width="6"/>
    <g class="rest-breathe">
      <path d="M112.6 98.7 Q70.7 82.7 64.3 140.7" fill="none" stroke-width="19"/><circle cx="63.04575451609668" cy="149.6308431469072" r="14.5" fill="#26292E" stroke="none"/><path d="M112.6 98.7 Q70.7 82.7 64.3 140.7" fill="none" stroke="#F6C944" stroke-width="11"/><circle cx="63.04575451609668" cy="149.6308431469072" r="10.5" fill="#F6C944" stroke="none"/>
      <path d="M80.3 131.2 L212.4 158.6 L205.5 233.0 L91.5 207.1 Z" fill="#DDAA33"/>
      <path d="M212.4 158.6 L238.6 64.9 L229.1 143.5 L205.5 233.0 Z" fill="#B98A22"/>
      <path d="M80.3 131.2 L212.4 158.6 L238.6 64.9 L120.7 43.3 Z" fill="#F6C944"/>
      <path d="M228.1 121.5 Q277.8 123.2 261.3 182.4" fill="none" stroke-width="19"/><circle cx="258.8033552728266" cy="191.49848877197485" r="14.5" fill="#26292E" stroke="none"/><path d="M228.1 121.5 Q277.8 123.2 261.3 182.4" fill="none" stroke="#F6C944" stroke-width="11"/><circle cx="258.8033552728266" cy="191.49848877197485" r="10.5" fill="#F6C944" stroke="none"/>
      <path d="M131.3 70.7 Q138.9 83.8 155.3 75.3 M184.5 80.8 Q193.2 94.2 209.2 85.5" fill="none" stroke-width="5"/>
      <ellipse cx="163.3" cy="95.6" rx="6.5" ry="6" fill="#9C2F1E" stroke-width="3.5"/>
      <g stroke="none" fill="#F79A86"><ellipse cx="121.4" cy="84.6" rx="8" ry="6"/><ellipse cx="208.2" cy="101.4" rx="8" ry="6"/></g>
      <path d="M149.7 108.7 L142.0 128.9 L161.5 132.8" fill="none" stroke-width="15"/><path d="M149.7 108.7 L142.0 128.9 L161.5 132.8" fill="none" stroke="#fff" stroke-width="8"/>
    </g>
    <path d="M116.2 191.0 L102.9 212.4 M178.2 204.7 L176.0 229.0" fill="none" stroke-width="22"/><path d="M116.2 191.0 L102.9 212.4 M178.2 204.7 L176.0 229.0" fill="none" stroke="#F6C944" stroke-width="14"/>
    <g transform="translate(98.6 221.5) rotate(-10) scale(.8)">${ve}</g><g transform="translate(175.2 239.2) rotate(10) scale(.8)">${ve}</g>
  </g>
  <g fill="#FDEDB8" stroke="#26292E" stroke-width="5" stroke-linejoin="round" paint-order="stroke" font-family="'Parents Fredoka', system-ui, sans-serif" font-weight="700"><text class="rest-z" x="227" y="36" font-size="26">z</text><text class="rest-z" x="247" y="16" font-size="34">z</text><text class="rest-z" x="273" y="-6" font-size="42">z</text></g>
</svg>`;function Me(e){return e===0?null:e*6e4}function oe(e){return e<=5?6e4:(e<=10?2:3)*6e4}function I(e,t=0){return{day:e,dailyMinutes:t,playedMs:0,limitMs:Me(t),warningMs:oe(t),isResting:!1}}function Te(e,t,n){let o=n===e.day?e:{...e,...I(n,e.dailyMinutes)};switch(t.type){case"tick":{if(o.isResting)return o;let a=o.playedMs+t.elapsedMs,r=o.limitMs!==null&&a>=o.limitMs+3e5;return{...o,playedMs:a,isResting:r}}case"break":return L(o)==="finishing"?{...o,isResting:!0}:o;case"choose-time":{let a=Me(t.minutes);return{...o,dailyMinutes:t.minutes,limitMs:a,warningMs:oe(t.minutes),isResting:a!==null&&o.playedMs>=a}}case"add-time":return{...o,limitMs:o.playedMs+t.minutes*6e4,warningMs:oe(t.minutes),isResting:!1};case"remove-limit":return{...o,limitMs:null,isResting:!1}}}function L({isResting:e,limitMs:t,playedMs:n,warningMs:o}){return e?"resting":t===null?"free":n>=t?"finishing":n>=t-o?"warning":"playing"}var Je=["https:","mailto:"];function Q(e,t){try{let{protocol:n,origin:o,href:a}=new URL(e);return n==="http:"&&o===t||Je.includes(n)?a:void 0}catch{return}}var ae={3:"tre",4:"quattro",5:"cinque",6:"sei",7:"sette",8:"otto",9:"nove",12:"dodici",13:"tredici",14:"quattordici",15:"quindici",16:"sedici",17:"diciassette",18:"diciotto",19:"diciannove"},l={padlockLabel:"Area genitori, tieni premuto per 2 secondi",forParents:"Per i genitori",close:"Chiudi",eraseDigit:"Cancella l\u2019ultima cifra",confirmAnswer:"OK",question:(e,t)=>`Quanto fa ${e} per ${t}?`,areaTitle:"Area genitori",moreTimeTitle:"Ancora un po\u2019 di tempo",addTenMinutes:"10 minuti in pi\xF9",addThirtyMinutes:"30 minuti in pi\xF9",noLimitToday:"Senza limite per oggi",dailyTime:"Tempo di gioco al giorno",timerOff:"Spento",otherTime:"Altro",minutes:e=>`${e} min`,lessTime:"5 minuti in meno",moreTime:"5 minuti in pi\xF9",playedToday:e=>e===1?"Oggi: 1 minuto giocato":`Oggi: ${e} minuti giocati`,exportData:"Esporta",importData:"Importa",writeToMara:"Scrivi a Mara",website:"Sito",savedDataTitle:e=>`Che cosa viene salvato \xB7 versione ${e}`,savedDataWithTimer:"I progressi e il tempo di gioco restano su questo dispositivo. Non vengono inviati a nessuno.",savedData:"I progressi restano su questo dispositivo. Non vengono inviati a nessuno.",timeAlmostOver:"Tra poco scade il tempo e questo gioco riposa!",firstNotice:"Per i genitori. Puoi scegliere un tempo di gioco nell\u2019area genitori: tieni premuto il lucchetto per 2 secondi.",gotIt:"Ho capito",restTitle:"Per oggi abbiamo finito.",restFarewell:"Ci vediamo domani!",workNotSaved:"Il lavoro non \xE8 stato salvato. Sblocca per salvarlo."};var ie=[0,10,20,30,60],tt=15,Se=5,nt=5,ot=120,at=[{label:l.writeToMara,url:"mailto:mara.melchiori@gmail.com"},{label:l.website,url:"https://maramelchiori.it/"}],it=[{label:l.addTenMinutes,event:{type:"add-time",minutes:10}},{label:l.addThirtyMinutes,event:{type:"add-time",minutes:30}},{label:l.noLimitToday,event:{type:"remove-limit"}}],rt=`<header class="area-header">${$}<h2>${l.areaTitle}</h2><button type="button" class="close-button" aria-label="${l.close}">\u2715</button></header>
  <div class="area-body">
    <section class="area-unlock"><h3>${l.moreTimeTitle}</h3><div class="area-choices"></div></section>
    <div class="area-game"></div>
    <section class="area-actions"></section>
    <details class="area-data"><summary></summary><p></p></details>
  </div>`,st=`<h3>${l.dailyTime}</h3>
  <div class="area-chips" role="group" aria-label="${l.dailyTime}"></div>
  <div class="area-stepper"><output></output></div>
  <p class="area-played"></p>`;function _(e,t,n,o=""){let a=e.createElement("button");return a.type="button",a.className=o,a.textContent=t,a.addEventListener("click",n),a}function lt(e,{label:t,url:n}){let o=Q(n);if(!o)return console.warn(`Parents area: link not shown, only https: and mailto: addresses are allowed: ${n}`),[];let a=e.createElement("a");return a.className="area-row",a.href=o,a.target="_blank",a.rel="noopener noreferrer",a.textContent=t,[a]}function re(e){try{return e(),!0}catch(t){return console.error(t),!1}}function ct(e,t,n){let o=e.createElement("section");o.className="area-time",o.innerHTML=st;let a=o.querySelector(".area-stepper"),r=a.querySelector("output"),c=o.querySelector(".area-played"),d=!1;function p(){let{dailyMinutes:i,playedMs:u}=t();d||=!ie.includes(i),f.forEach((M,k)=>M.setAttribute("aria-pressed",String(!d&&ie[k]===i))),b.setAttribute("aria-pressed",String(d)),a.hidden=!d,r.textContent=l.minutes(i),c.textContent=l.playedToday(Math.floor(u/6e4))}function x(i,u){d=u,n({type:"choose-time",minutes:i})}function y(i,u,M){let k=_(e,i,()=>{let v=t().dailyMinutes+M;x(Math.min(ot,Math.max(nt,v)),!0)});return k.setAttribute("aria-label",u),k}let f=ie.map(i=>_(e,i?l.minutes(i):l.timerOff,()=>x(i,!1))),b=_(e,l.otherTime,()=>x(t().dailyMinutes||tt,!0));return o.querySelector(".area-chips").append(...f,b),r.before(y("\u2212",l.lessTime,-Se)),r.after(y("+",l.moreTime,Se)),{element:o,refresh:p,reset(){d=!1}}}function Le(e,t){let{options:n}=t,o=e.ownerDocument,a=!1,r=D(e,"area",l.areaTitle,()=>{a=!1,t.onClosed()}),{element:c}=r;c.innerHTML=rt;let d=h=>c.querySelector(h),p=d(".close-button"),x=d(".area-body"),y=d(".area-unlock"),f=d(".area-game"),b=d(".area-data"),i=n.timer?ct(o,()=>t.getTime(),h=>{t.onEvent(h),E()}):void 0;i&&y.after(i.element),d(".area-choices").append(...it.map(({label:h,event:w})=>_(o,h,()=>{t.onEvent(w),r.close()})));let{backup:u}=n,M=u?[_(o,l.exportData,()=>re(()=>u.onExport()),"area-row"),_(o,l.importData,()=>re(()=>u.onImport()),"area-row")]:[],k=[...n.links??[],...at].flatMap(h=>lt(o,h));d(".area-actions").append(...M,...k),d("summary").textContent=l.savedDataTitle(n.version),d(".area-data p").textContent=n.savedDataText??(n.timer?l.savedDataWithTimer:l.savedData),p.addEventListener("click",()=>r.close()),c.addEventListener("cancel",h=>{h.target===c&&(h.preventDefault(),r.close())});function v(){f.replaceChildren();for(let h of n.sections??[]){let w=o.createElement("section"),S=o.createElement("h3"),O=o.createElement("div");S.textContent=h.title,O.className="area-content",w.dataset.section=h.id,w.append(S,O),f.append(w),re(()=>h.render(O))||w.remove()}}function T(){return L(t.getTime())==="resting"}function E(){let h=T();!h&&y.contains(e.activeElement)&&p.focus({preventScroll:!0}),y.style.visibility=h?"":"hidden",i?.refresh()}return{open(){a||(i?.reset(),b.open=!1,y.hidden=!T(),E(),r.open(),a=!0,v(),x.scrollTop=0,p.focus())},update:E,close:()=>r.close(),isOpen:()=>a}}function De(e,t){return Array.from({length:t-e+1},(n,o)=>e+o)}var Ae=De(3,9),dt=De(12,19);function Ce(e,t,n){let a=(e==="small"?Ae:dt).flatMap(r=>Ae.map(c=>({text:l.question(ae[r],ae[c]),answer:r*c}))).filter(r=>r.text!==n?.text);return a[Math.floor(t()*a.length)]}var pt=3,ft=3,ut=["1","2","3","4","5","6","7","8","9"],mt=[...ut.map(e=>`<button type="button" data-key="${e}">${e}</button>`),`<button type="button" data-key="erase" class="gate-erase" aria-label="${l.eraseDigit}">\u232B</button>`,'<button type="button" data-key="0">0</button>',`<button type="button" data-key="ok" class="gate-ok">${l.confirmAnswer}</button>`].join("");function Pe(e,t){let n,o,a=0,r=!1,c=D(e,"gate",l.forParents,()=>{r=!1,n=void 0,t.onClosed()}),{element:d}=c;d.innerHTML=`<button type="button" data-key="close" class="close-button" aria-label="${l.close}">\u2715</button>
    <div class="gate-problem">${$}<p class="gate-label">${l.forParents}</p><p class="gate-question" tabindex="-1"></p><output class="gate-answer"></output></div>
    <div class="gate-keys">${mt}</div>`;let p=d.querySelector(".gate-question"),x=d.querySelector(".gate-answer");function y(){o=Ce(t.difficulty,()=>t.random(),o),p.textContent=o.text,x.textContent=""}function f(){let i=x.textContent;if(!(!n||!i))if(Number(i)===o?.answer){let u=n;n=void 0;try{u()}finally{n||c.close()}}else++a===ft?c.close():(y(),p.focus())}function b(i){let u=x.textContent??"";i==="close"?c.close():i==="ok"?f():i==="erase"?x.textContent=u.slice(0,-1):u.length<pt&&(x.textContent=u+i)}return d.addEventListener("click",i=>{let u=i.target.closest("button")?.dataset.key;u&&b(u)}),d.addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(/^\d$/.test(i.key))b(i.key);else if(i.key==="Backspace")b("erase");else if(i.key==="Enter"&&!(i.target instanceof HTMLButtonElement))f();else return;i.preventDefault()}}),d.addEventListener("cancel",i=>{i.preventDefault(),c.close()}),{ask(i){r||(n=i,a=0,y(),c.open(),r=!0,p.focus(),t.onOpened())},close:()=>c.close(),isOpen:()=>r}}function Re(e,t){let n=D(e,"notice",l.forParents,t),{element:o}=n;return o.innerHTML=`<p>${l.firstNotice}</p><button type="button">${l.gotIt}</button>`,o.querySelector("button").addEventListener("click",()=>n.close()),o.addEventListener("cancel",a=>{a.preventDefault(),n.close()}),n}var gt={"box-sizing":"border-box",width:"52px",height:"52px",padding:"0",border:"3px solid #26292E","border-radius":"15px",background:"#F6C944","touch-action":"none","user-select":"none","-webkit-user-select":"none","-webkit-touch-callout":"none"};function q(e){e.innerHTML=be,e.setAttribute("aria-label",l.padlockLabel);for(let[t,n]of Object.entries(gt))e.style.setProperty(t,n,"important")}function _e(e,t){let n=!1,o=D(e,"rest",l.restTitle,()=>{n&&o.open()}),{element:a}=o;a.innerHTML=`<div class="rest-room" hidden><picture><source media="(orientation: landscape)"><img alt=""></picture><div class="rest-dusk"></div></div>
    <div class="rest-message"><h2>${l.restTitle}</h2><p>${l.restFarewell}</p><p class="rest-not-saved">${l.workNotSaved}</p></div>
    <div class="rest-stage">${Ee}</div>
    <button type="button" class="rest-lock"></button>`;let r=a.querySelector(".rest-room"),c=a.querySelector("source"),d=a.querySelector("img"),p=a.querySelector(".rest-not-saved"),x=a.querySelector(".rest-lock");d.addEventListener("load",()=>r.hidden=!1),d.addEventListener("error",()=>r.hidden=!0),q(x),U(x,()=>t.onUnlock()),a.addEventListener("cancel",f=>f.preventDefault());function y(){d.hasAttribute("src")||(c.srcset=t.images.landscape,d.src=t.images.portrait)}return{open(f){y(),p.hidden=f,n=!0,o.open()},close(){n=!1,o.close()},isOpen:()=>n}}var xt=/^\d{4}-\d{2}-\d{2}$/;function z(e){return typeof e=="number"&&Number.isFinite(e)&&e>=0}function ht(e){return z(e)&&e<=120&&e%5===0}function yt(e){if(typeof e!="object"||e===null)return!1;let t=e;return t.version===1&&typeof t.isNoticeSeen=="boolean"&&typeof t.day=="string"&&xt.test(t.day)&&ht(t.dailyMinutes)&&z(t.playedMs)&&(t.limitMs===null||z(t.limitMs))&&z(t.warningMs)&&typeof t.isResting=="boolean"}function vt(e){try{let t=JSON.parse(e);return yt(t)?t:null}catch{return null}}function Oe(e,t,n){let o=`${t}:parents`,a=()=>({version:1,isNoticeSeen:!1,...I(n())}),r=a(),c=!1;function d(){let p;try{p=e?.getItem(o)}catch{return}if(typeof p=="string")return vt(p)??a()}return{read(){return c||(r=d()??r),r},write(p){r=p;try{e?.setItem(o,JSON.stringify(p)),c=!1}catch{c=!0}}}}var Fe=`:host {
  --ink: #26292E;
  --red: #C8402A;
  --teal: #1F7A8C;
  --teal-dark: #165B69;
  --yellow: #F6C944;
  --cream: #FFF6E3;
  --paper: #FFFDF7;
  --line: #E6D8B8;
  --title-font: 'Parents Fredoka', system-ui, sans-serif;
  --text-font: 'Parents Nunito', system-ui, sans-serif;
}

dialog {
  box-sizing: border-box;
  color: var(--ink);
  font: 400 16px/1.3 var(--text-font);
  letter-spacing: normal;
  text-transform: none;
  text-align: center;
}

dialog *,
dialog *::before,
dialog *::after {
  box-sizing: border-box;
}

dialog p {
  margin: 0;
}

dialog button {
  min-width: 48px;
  min-height: 48px;
  margin: 0;
  padding: 0;
  border: 3px solid var(--ink);
  border-radius: 14px;
  background: var(--paper);
  color: var(--ink);
  font: 600 24px/1 var(--title-font);
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

dialog button:focus-visible {
  outline: 3px solid var(--teal-dark);
  outline-offset: 2px;
}

dialog button:active {
  translate: 0 2px;
}

dialog .close-button {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #fff;
  font-size: 22px;
}

.gate {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  margin: 0;
  padding: calc(20px + env(safe-area-inset-top, 0px)) calc(22px + env(safe-area-inset-right, 0px)) calc(20px + env(safe-area-inset-bottom, 0px)) calc(22px + env(safe-area-inset-left, 0px));
  border: 0;
  background: var(--cream);
  overflow: auto;
  -webkit-user-select: none;
  user-select: none;
}

.gate[open] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.gate .close-button {
  top: calc(12px + env(safe-area-inset-top, 0px));
  right: calc(12px + env(safe-area-inset-right, 0px));
}

.gate-problem {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-top: auto;
}

.gate .cube-stack {
  width: 84px;
  flex: none;
}

.gate-label {
  margin-top: 4px;
  color: #5B5547;
  font-size: 14px;
}

.gate .gate-question {
  max-width: 12em;
  margin: 8px 0 12px;
  font: 600 25px/1.25 var(--title-font);
  text-wrap: balance;
}

.gate-question:focus {
  outline: none;
}

.gate-answer {
  display: block;
  width: 120px;
  height: 54px;
  border: 3px solid var(--ink);
  border-radius: 14px;
  background: #fff;
  font: 600 30px/48px var(--title-font);
}

.gate-keys {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
  width: 100%;
  max-width: 296px;
  margin-bottom: auto;
}

.gate-keys button {
  height: 56px;
}

.gate-keys .gate-erase {
  background: #F79A86;
}

.gate-keys .gate-ok {
  background: var(--teal);
  color: #fff;
}

@media (orientation: portrait) and (max-height: 540px) {
  .gate {
    padding-top: calc(8px + env(safe-area-inset-top, 0px));
    padding-bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  }

  .gate[open] {
    gap: 8px;
  }

  .gate .cube-stack {
    width: 56px;
  }

  .gate-keys {
    gap: 8px;
  }

  .gate-keys button {
    height: 48px;
  }
}

@media (orientation: landscape) and (max-height: 520px) {
  .gate {
    padding: calc(8px + env(safe-area-inset-top, 0px)) calc(64px + env(safe-area-inset-right, 0px)) calc(8px + env(safe-area-inset-bottom, 0px)) calc(64px + env(safe-area-inset-left, 0px));
  }

  .gate[open] {
    flex-direction: row;
    justify-content: center;
    gap: 20px;
  }

  .gate-problem {
    flex: 1 1 0;
    max-width: 300px;
    margin-block: auto;
  }

  .gate-keys {
    flex: 1 1 0;
    max-width: 260px;
    margin-block: auto;
    gap: 8px;
  }

  .gate-keys button {
    height: 52px;
  }

  .gate .cube-stack {
    width: 64px;
  }
}

.area {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: var(--paper);
  overflow: hidden;
  overflow-wrap: anywhere;
  text-align: left;
}

.area[open] {
  display: flex;
  flex-direction: column;
}

.area [hidden] {
  display: none;
}

.area h2,
.area h3 {
  margin: 0;
  font-family: var(--title-font);
  font-weight: 600;
}

.area h2 {
  flex: 1;
  font-size: 23px;
  line-height: 1.2;
}

.area h3 {
  margin-bottom: 10px;
  font-size: 17px;
}

.area-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: calc(12px + env(safe-area-inset-top, 0px)) calc(16px + env(safe-area-inset-right, 0px)) 12px calc(16px + env(safe-area-inset-left, 0px));
  border-bottom: 3px solid var(--ink);
  background: var(--yellow);
}

.area .cube-stack {
  width: 62px;
  flex: none;
}

.area .close-button {
  position: static;
  flex: none;
}

.area-body {
  flex: 1;
  min-height: 0;
  padding: 0 env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
  overflow: hidden auto;
  overscroll-behavior: contain;
}

.area-body > * {
  max-width: 560px;
  margin-inline: auto;
}

.area section {
  padding: 15px 16px;
  border-bottom: 2px solid var(--line);
}

.area-choices,
.area-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 8px;
}

.area-choices button,
.area-content button {
  padding: 4px 16px;
  font-size: 16px;
}

.area-chips {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 10px;
}

.area-chips button {
  border-width: 2.5px;
  border-radius: 12px;
  background: #fff;
  font-size: 16px;
}

.area-chips button[aria-pressed='true'] {
  background: var(--teal);
  color: #fff;
}

.area-stepper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-bottom: 10px;
}

.area-stepper output {
  min-width: 5em;
  font: 600 20px/1 var(--title-font);
  text-align: center;
}

.area-played,
.area-data {
  color: #5B5547;
  font-size: 14px;
}

.area .area-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 48px;
  padding: 7px 0;
  border: 0;
  background: none;
  color: var(--ink);
  font: 700 16px/1.3 var(--text-font);
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}

.area-row::after {
  content: '\u203A';
}

.area-row:focus-visible,
.area-data summary:focus-visible {
  outline: 3px solid var(--teal-dark);
  outline-offset: 2px;
}

.area-data {
  padding: 0 16px 8px;
}

.area-data summary {
  min-height: 48px;
  padding: 14px 0;
  line-height: 20px;
  cursor: pointer;
}

.area-data p {
  margin-top: 8px;
}

.area-content label {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px 12px;
  min-height: 48px;
  font-weight: 700;
}

.area-content input[type='range'] {
  width: 100%;
  min-width: 0;
  height: 48px;
  margin: 0;
  accent-color: var(--teal);
}

@media (orientation: landscape) and (max-height: 520px) {
  .area-header {
    padding-top: calc(6px + env(safe-area-inset-top, 0px));
    padding-bottom: 6px;
  }

  .area .cube-stack {
    width: 48px;
  }
}

.warning {
  --cube-width: min(170px, 44vw, 40vh);
  box-sizing: border-box;
  position: fixed;
  z-index: 2147483647;
  left: calc(6px + env(safe-area-inset-left, 0px));
  right: calc(14px + env(safe-area-inset-right, 0px));
  bottom: calc(14px + env(safe-area-inset-bottom, 0px));
  display: flex;
  align-items: flex-end;
  color: var(--ink);
  font: 500 16px/1.3 var(--title-font);
  letter-spacing: normal;
  text-align: left;
  text-transform: none;
  pointer-events: none;
}

.warning-cube {
  width: var(--cube-width);
  flex: none;
}

.warning-bubble {
  box-sizing: border-box;
  max-width: 260px;
  min-width: 0;
  margin: 0 0 calc(var(--cube-width) * 0.54) 3px;
  padding: 12px;
  border: 3px solid var(--ink);
  border-radius: 18px;
  background: #fff;
}

.warning-extra {
  display: block;
  margin-top: 4px;
}

.notice {
  inset: calc(16px + env(safe-area-inset-top, 0px)) calc(16px + env(safe-area-inset-right, 0px)) calc(16px + env(safe-area-inset-bottom, 0px)) calc(16px + env(safe-area-inset-left, 0px));
  max-width: 340px;
  max-height: calc(100% - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
  margin: auto;
  padding: 22px 20px;
  border: 3px solid var(--ink);
  border-radius: 22px;
  background: var(--cream);
  overflow: auto;
}

.notice[open] {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.notice::backdrop {
  background: rgba(38, 41, 46, 0.55);
}

.notice button {
  flex: none;
  padding: 0 24px;
  background: var(--teal);
  color: #fff;
  font-size: 18px;
}

.rest {
  width: 100%;
  height: 100%;
  max-width: 100%;
  max-height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: #123F4B;
  color: #fff;
  overflow: hidden;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}

.rest[open] {
  display: flex;
  flex-direction: column;
}

.rest-room,
.rest-room img,
.rest-dusk {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.rest-room img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center bottom;
}

.rest-dusk {
  background: linear-gradient(#1B5261 0 calc(82px + env(safe-area-inset-top, 0px)), #9DB4D6 calc(134px + env(safe-area-inset-top, 0px)) 60%, #7F98C4);
  mix-blend-mode: multiply;
}

.rest-message {
  position: relative;
  padding: calc(24px + env(safe-area-inset-top, 0px)) calc(12px + env(safe-area-inset-right, 0px)) 0 calc(12px + env(safe-area-inset-left, 0px));
  text-shadow: 0 1px 4px rgba(11, 58, 68, 0.9);
}

.rest h2 {
  margin: 0;
  font: 600 25px/1.2 var(--title-font);
  text-wrap: balance;
}

.rest-message p {
  margin-top: 4px;
  font: 500 19px/1.3 var(--title-font);
}

.rest-message .rest-not-saved {
  max-width: 300px;
  margin: 10px auto 0;
  padding: 8px 12px;
  border-radius: 14px;
  background: rgba(11, 58, 68, 0.85);
  font: 700 15px/1.35 var(--text-font);
  text-wrap: balance;
}

.rest-stage {
  position: relative;
  flex: 1;
  min-height: 0;
  margin: min(34px, 9vh) calc(12px + env(safe-area-inset-right, 0px)) calc(4vh + env(safe-area-inset-bottom, 0px)) calc(12px + env(safe-area-inset-left, 0px));
}

.rest-cube {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: min(100%, 420px);
  height: min(100%, 42vh);
  margin-inline: auto;
  overflow: visible;
}

.rest-lock {
  position: absolute;
  right: calc(16px + env(safe-area-inset-right, 0px));
  bottom: calc(16px + env(safe-area-inset-bottom, 0px));
}

.rest .rest-lock:focus-visible {
  outline-color: #fff;
}

.rest-breathe {
  animation: rest-breathe 3.6s ease-in-out infinite;
  transform-origin: 170px 210px;
}

.rest-z {
  animation: rest-drift 3.6s ease-in-out infinite;
}

.rest-z + .rest-z {
  animation-delay: 0.5s;
}

.rest-z + .rest-z + .rest-z {
  animation-delay: 1s;
}

@keyframes rest-breathe {
  50% {
    transform: scale(1.025, 0.975);
  }
}

@keyframes rest-drift {
  0%,
  100% {
    opacity: 0.35;
  }

  50% {
    opacity: 1;
    transform: translateY(-5px);
  }
}

@media (orientation: landscape) {
  .rest-message,
  .rest-stage {
    margin-left: 50%;
  }

  .rest-message {
    padding-top: calc(16px + env(safe-area-inset-top, 0px));
    padding-left: 12px;
  }

  .rest-stage {
    margin-right: calc(36px + env(safe-area-inset-right, 0px));
  }

  .rest-dusk {
    background: linear-gradient(#1B5261 0 calc(60px + env(safe-area-inset-top, 0px)), #9DB4D6 calc(112px + env(safe-area-inset-top, 0px)) 60%, #7F98C4);
  }

  .rest h2 {
    font-size: min(25px, 3.5vw);
  }

  .rest-cube {
    height: min(100%, 58vh);
  }
}

@media (orientation: landscape) and (max-height: 380px) {
  .rest-message {
    padding-top: calc(10px + env(safe-area-inset-top, 0px));
  }

  .rest-message p {
    font-size: 16px;
  }

  .rest-message .rest-not-saved {
    margin-top: 6px;
    padding: 6px 10px;
    font-size: 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .rest-breathe,
  .rest-z {
    animation: none;
  }
}
`;var wt=1e4;function Ie(e,t){let n=e.ownerDocument.createElement("div");n.className="warning",n.setAttribute("role","status"),e.append(n);let o;function a(){clearTimeout(o),n.replaceChildren()}function r(){if(n.innerHTML=`${ke}<p class="warning-bubble">${l.timeAlmostOver}</p>`,!t)return;let c=e.ownerDocument.createElement("span");c.className="warning-extra",c.textContent=t,n.querySelector(".warning-bubble").append(c)}return{show(){clearTimeout(o),n.hasChildNodes()||r(),o=setTimeout(a,wt)},hide:a}}var kt=2e3,Et=500,Mt=1,Tt=["click","auxclick","contextmenu","dragstart"];function Ne(e,t){let{document:n,assets:o}=t,a=()=>t.getDay(),r=Oe(t.storage,e.gameId,a),c=new AbortController,d=[],p,x,y=null,f=null,b,i=!1,u=!1,M=!1,k=!1,v=!1,T=n.createElement("parents-area");T.style.display="contents";let E=T.attachShadow({mode:"open"}),h=n.createElement("style");h.textContent=Fe,E.append(h);for(let s of["keydown","keyup"])T.addEventListener(s,m=>m.stopPropagation());n.body.append(T);let w=Pe(E,{difficulty:e.difficulty,random:()=>t.random(),onOpened:W,onClosed:Y}),S=Le(E,{options:e,getTime:ce,onEvent:N,onClosed:Y}),O=Re(E,()=>{u=!1,r.write({...r.read(),isNoticeSeen:!0}),Y()}),C=_e(E,{images:{portrait:o.bedroomPortrait,landscape:o.bedroomLandscape},onUnlock(){w.close(),S.close(),ee()}}),K=Ie(E,e.warningExtraText);function P(s,m){try{return s()}catch(g){return console.error(g),m}}function se(){if(i)return;i=!0;let s=n.defaultView?.FontFace;if(!s)return;let m=[{family:"Parents Fredoka",url:o.fredoka,weight:"300 700"},{family:"Parents Nunito",url:o.nunito,weight:"200 1000"}];for(let{family:g,url:F,weight:Qe}of m)try{let H=new s(g,`url("${F}")`,{weight:Qe});n.fonts.add(H),H.load().catch(qe=>console.warn(qe))}catch(H){console.warn(H)}}function le(s){if(!(!s||!B()||P(()=>e.isMuted?.()??!1,!0)))try{Promise.resolve(new Audio(s).play()).catch(()=>{})}catch(m){console.warn(m)}}function ce(){return e.timer?r.read():I(a())}function N(s){let m=r.read(),g={...m,...Te(m,s,a())};return JSON.stringify(g)!==JSON.stringify(m)&&r.write(g),g}function B(){return n.visibilityState==="visible"}function A(){return w.isOpen()||S.isOpen()||C.isOpen()||u}function R(){if(!e.timer)return;let s=t.now(),m=f===null?0:Math.max(0,Math.min(s-f,t.maxStepMs));f=B()&&!A()?s:null,N({type:"tick",elapsedMs:m})}function We({day:s,limitMs:m}){let g=`${s} ${m}`;g!==b&&(b=g,se(),K.show(),le(e.voice?.warning))}function de(){return[null,n.body,T].includes(n.activeElement)}function Z(){!A()&&!de()&&(y=n.activeElement)}function pe(){A()||(de()&&y?.focus({preventScroll:!0}),y=null)}function fe(s){Z(),C.open(s),W(),v||le(e.voice?.goodbye)}function V(){if(!e.timer)return;S.isOpen()&&S.update();let s=r.read(),m=L(s)==="finishing"&&!A()&&P(()=>e.isAtBreak?.()??!0,!1);if(v)return;m&&(s=N({type:"break"}));let g=L(s);if(g!=="warning"&&g!=="finishing"?K.hide():B()&&!A()&&We(s),g==="resting"){if(A())return;let F=P(()=>e.beforeRest?.()??!0,!1);v||fe(F)}else if(C.isOpen()&&!w.isOpen()&&!S.isOpen()){if(j(),v)return;C.close(),R(),pe()}}function X(){R(),V()}function He(){k||(k=!0,P(()=>e.onPause?.(),void 0))}function j(){k&&(k=!1,P(()=>e.onResume?.(),void 0))}function W(){v||(R(),se(),He())}function Y(){if(v||M)return;R();let s=L(ce());(C.isOpen()?s!=="resting":s==="finishing"||s==="resting")?queueMicrotask(ue):ue()}function ue(){v||(V(),A()||j(),queueMicrotask(pe))}function me(s){s.detail!==0&&(s.preventDefault(),s.stopImmediatePropagation())}function J(){clearTimeout(x),n.removeEventListener("click",me,!0)}function Ue(){J(),n.addEventListener("click",me,!0),x=setTimeout(J,Et)}function ge(s){v||(Z(),w.ask(()=>{try{s()}finally{v||Ue()}}))}function ee(){ge(()=>{M=!0,w.close(),M=!1,S.open(),W()})}function xe(s){ge(()=>{w.close(),v||P(s,void 0)})}function $e(s){let m=Q(s.href,n.location.origin);m?t.navigate(m):console.warn(`Parents area: link not followed, its address is not allowed: ${s.href}`)}if(e.timer){R();let s=r.read();L(s)==="resting"?fe(!0):s.isNoticeSeen||(Z(),u=!0,O.open(),W()),p=setInterval(()=>{B()&&X()},kt),n.addEventListener("visibilitychange",X,{signal:c.signal}),n.defaultView?.addEventListener("pagehide",()=>{X(),f=null},{signal:c.signal})}return{attachEntry(s){v||(q(s),d.push(U(s,ee)))},openArea:ee,guard:xe,guardLink(s){let m=g=>{g.preventDefault();let F=g.type==="auxclick"&&g.button===Mt;(g.type==="click"||F)&&xe(()=>$e(s))};for(let g of Tt)s.addEventListener(g,m)},notifyBreak(){v||!e.timer||(R(),!(A()||L(r.read())!=="finishing")&&(N({type:"break"}),V()))},destroy(){v||(v=!0,clearInterval(p),J(),c.abort(),d.forEach(s=>s()),K.hide(),j(),C.close(),T.remove())}}}function Be(e){let t=`${e}:app`,n=new URLSearchParams(location.search).get("app")==="1";try{return n&&sessionStorage.setItem(t,"1"),n||sessionStorage.getItem(t)==="1"}catch{return n}}var G=document.currentScript?.src||document.baseURI,St={bedroomPortrait:new URL("./bedroom-portrait.webp",G).href,bedroomLandscape:new URL("./bedroom-landscape.webp",G).href,fredoka:new URL("./fredoka.woff2",G).href,nunito:new URL("./nunito.woff2",G).href};function Lt(e){return Ne(e,he(St))}return Xe(At);})();
