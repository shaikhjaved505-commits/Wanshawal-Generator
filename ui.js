/* रचना, हलकी ॲनिमेशन व आवाज (ऑफलाइन, कोणतीही फाईल लागत नाही) */
(function(){
let on=true;try{on=localStorage.getItem("vanshavali_sound")!=="0"}catch(e){}
let ac=null,last=0;
const ctx=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state=="suspended")ac.resume();return ac}catch(e){return null}};
function tone(f,t0,d,type,vol,f2){const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;
 o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.12,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02)}
const SND={
 click:()=>tone(620,0,.07,"triangle",.09,420),
 on:()=>{tone(520,0,.08,"sine",.11);tone(780,.06,.1,"sine",.11)},
 off:()=>{tone(620,0,.08,"sine",.1);tone(400,.06,.1,"sine",.1)},
 pick:()=>tone(900,0,.09,"sine",.1,1200),
 key:()=>tone(1500+Math.random()*300,0,.03,"square",.025),
 del:()=>tone(220,0,.16,"sawtooth",.1,90),
 done:()=>{const bell=(f,t,v)=>{[[1,1],[2.01,.35],[3.02,.18],[4.2,.08]].forEach(([m,a])=>tone(f*m,t,1.6/m**.4,"sine",v*a))};
  bell(784,0,.3);bell(1175,.18,.3);bell(1568,.38,.26)},
 page:()=>tone(330,0,.12,"sine",.07,520)};
/* फक्त प्रिंट / PDF नंतरचा आवाज चालतो; इतर सर्व आवाज बंद */
window.SFX=(n)=>{if(on&&n=="done")SND.done()};

document.addEventListener("click",e=>{const el=e.target.closest("button,select");if(!el||el.id=="snd")return;
 SFX(el.classList.contains("r")?"del":/PDF|प्रिंट|डाउनलोड/.test(el.textContent)?"done":"click")},true);
document.addEventListener("change",e=>{const t=e.target;if(t.type=="checkbox"||t.type=="radio")SFX(t.checked?"on":"off")},true);
document.addEventListener("pointerdown",e=>{if(e.target.closest("#sg"))SFX("pick")},true);
document.addEventListener("keydown",e=>{const t=e.target;if(t.tagName!="INPUT"&&t.tagName!="TEXTAREA")return;const n=Date.now();if(n-last>45&&e.key.length==1){last=n;SFX("key")}},true);

/* आवाज चालू/बंद बटण */
const b=document.createElement("button");b.id="snd";b.type="button";
const sync=()=>{b.textContent=on?"🔊 आवाज चालू":"🔇 आवाज बंद";b.title="आवाज चालू / बंद"};
b.onclick=()=>{on=!on;try{localStorage.setItem("vanshavali_sound",on?"1":"0")}catch(e){}sync();if(on)SND.done()};sync();document.body.append(b);

/* निवडलेल्या अर्जांचा संच बदलला की पाने हलकेच उमटतात (टायपिंगच्या वेळी नाही) */
let sig=[...document.querySelectorAll("#pv .page")].map(p=>p.id).join();const rr=window.render;
if(typeof rr=="function")window.render=function(){rr.apply(this,arguments);
 const s=[...document.querySelectorAll("#pv .page")].map(p=>p.id).join();
 if(s!==sig){sig=s;if(s){document.querySelectorAll("#pv .page").forEach((p,i)=>{p.style.animationDelay=Math.min(i,6)*70+"ms";p.classList.add("in")});SFX("page");
  setTimeout(()=>document.querySelectorAll("#pv .page.in").forEach(p=>p.classList.remove("in")),900)}}};
})();
