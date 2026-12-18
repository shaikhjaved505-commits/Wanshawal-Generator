/* ग्राहक शोध, निवड (आपोआप भरणे) व सेवा इतिहास */
(function(){
const MRD="०१२३४५६७८९";
const dig=s=>String(s||"").replace(/[०-९]/g,c=>MRD.indexOf(c)).replace(/\D/g,"");
const tx=s=>String(s||"").trim();
const vv=r=>r.d.vivah||{};
const NK=["name","sur_mr","fat_mr","name_mr","sur_en","fat_en","name_en"];
function names(r){const d=r.d,v=vv(r),a=[d.name,d.fa];["h","w"].forEach(p=>["sur_mr","name_mr","fat_mr","sur_en","name_en","fat_en"].forEach(k=>a.push(v[p+"_"+k])));return a.map(tx).filter(Boolean)}
function village(r){const d=r.d,v=vv(r);return[d.vil,v.h_addr,v.w_addr].map(tx).filter(Boolean)}
function mobiles(r){return[dig(r.d.mobile)].filter(Boolean)}
function aadhars(r){const v=vv(r);return[r.d.ad,v.h_uid,v.w_uid].map(dig).filter(Boolean)}
const meaningful=r=>!!(names(r).length||mobiles(r).length||aadhars(r).length||village(r).length);
function title(r){const v=vv(r),d=r.d;if(tx(d.name))return tx(d.name);const j=(...k)=>k.map(x=>tx(v[x])).filter(Boolean).join(" ");
 const h=j("h_name_mr","h_sur_mr")||j("h_name_en","h_sur_en"),w=j("w_name_mr","w_sur_mr")||j("w_name_en","w_sur_en");return[h,w].filter(Boolean).join(" / ")||"नवीन (नाव नाही)"}
const mask=a=>a.length>=12?"XXXX XXXX "+a.slice(-4):a;
const KC=new Map();
const key=s=>{let k=KC.get(s);if(k===undefined){k=MR.key(s);if(KC.size>20000)KC.clear();KC.set(s,k)}return k};
function blob(r){const t=names(r).concat(village(r));return{raw:t.join(" ").toLowerCase(),key:t.map(key).join(" ")}}
function match(r,q){
 const toks=q.toLowerCase().split(/\s+/).filter(Boolean);if(!toks.length)return true;
 const b=blob(r),nums=mobiles(r).concat(aadhars(r));
 return toks.every(t=>{
  if(/^[0-9०-९]+$/.test(t)){const n=dig(t);return nums.some(x=>x.includes(n))}
  const k=key(t);return b.raw.includes(t)||(k&&b.key.includes(k))});
}
const L={};
const snap=r=>{const{_cloud,_ph,_phSig,...c}=r;c.d={...r.d};delete c.d.forms;delete c.d.updated;return JSON.stringify(c)};
function touch(r){const s=snap(r);if(L[r.id]===undefined){L[r.id]=s;return false}if(L[r.id]!==s){L[r.id]=s;r.d.updated=Date.now();return true}return false}
function base(r){L[r.id]=snap(r)}
const isoToday=()=>{const t=new Date(),p=n=>String(n).padStart(2,"0");return t.getFullYear()+"-"+p(t.getMonth()+1)+"-"+p(t.getDate())};

function select(r){
 if(r===cur)return;
 r.d.forms=cur.d.forms.slice();           /* निवडलेले अर्ज तसेच राहतात */
 r.d.date=today();if(r.d.vivah)r.d.vivah.subDate=isoToday();   /* नवीन कामासाठी आजची तारीख */
 cur=r;
 if(window.CLOUD&&CLOUD.on&&CLOUD.loadPhotos)CLOUD.loadPhotos(r);
 buildEd();draw();
}
function log(ids){const d=cur.d,t=today(),f=ids.map(i=>(FORMS.find(x=>x.id==i)||{}).title).filter(Boolean);if(!f.length)return;
 d.hist=d.hist||[];const done=new Set(d.hist.filter(x=>x.t==t).flatMap(x=>x.f)),nf=f.filter(x=>!done.has(x));if(!nf.length)return;
 const e={t,f:nf};if(window.CLOUD&&CLOUD.user&&CLOUD.user.email)e.u=CLOUD.user.email.split("@")[0];
 d.hist.unshift(e);d.hist=d.hist.slice(0,80);save()}

function box(){
 const wrap=h("div",{className:"cs"});
 if(window.CLOUD&&CLOUD.on&&CLOUD.user)wrap.append(h("div",{className:"who"},h("span",{textContent:"👤 "+CLOUD.user.email}),h("button",{className:"g",textContent:"लॉगआउट",onclick:()=>CLOUD.logout()})));
 const inp=h("input",{id:"csearch",type:"search",placeholder:"🔍 नाव / मोबाईल / गाव / आधार लिहा…",autocomplete:"off"});
 const res=h("div",{id:"cres"});let sel=0,list=[];
 const sub=r=>[tx(r.d.vil)||village(r)[0],mobiles(r)[0],aadhars(r)[0]&&mask(aadhars(r)[0]),tx(r.d.caste)].filter(Boolean).join(" · ");
 function show(){
  const q=inp.value.trim();
  let a=recs.filter(r=>r!==cur&&meaningful(r)||r===cur&&meaningful(r)&&q);
  a=q?a.filter(r=>match(r,q)):a.sort((x,y)=>(y.d.updated||0)-(x.d.updated||0));
  list=a.slice(0,12);if(sel>=list.length)sel=0;res.innerHTML="";
  if(!meaningful(cur)&&!q&&!list.length){res.style.display="none";return}
  const head=h("div",{className:"rh",textContent:q?(a.length?a.length+" ग्राहक सापडले"+(a.length>12?" (पहिले १२)":""):"काहीही सापडले नाही"):"अलीकडील ग्राहक"});res.append(head);
  list.forEach((r,i)=>res.append(h("div",{className:"ri"+(i==sel?" on":""),onpointerdown:e=>{e.preventDefault();pick(r)}},h("b",{textContent:title(r)}),h("small",{textContent:sub(r)}))));
  res.style.display="block"}
 function pick(r){res.style.display="none";select(r)}
 inp.oninput=()=>{sel=0;show()};inp.onfocus=show;
 inp.onblur=()=>setTimeout(()=>res.style.display="none",150);
 inp.onkeydown=e=>{if(res.style.display=="none")return;
  if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();if(list.length){sel=(sel+(e.key=="ArrowDown"?1:-1)+list.length)%list.length;show()}}
  else if(e.key=="Enter"&&list[sel]){e.preventDefault();pick(list[sel])}
  else if(e.key=="Escape")res.style.display="none"};
 wrap.append(h("div",{className:"sbox"},inp,res));
 /* सध्याचा ग्राहक */
 const m=meaningful(cur);
 wrap.append(h("div",{className:"curc"},h("span",{className:"lb",textContent:"सध्याचा ग्राहक:"}),h("b",{textContent:m?title(cur):"नवीन (अजून नाव भरलेले नाही)"}),m?h("small",{textContent:sub(cur)}):""));
 if(window.CLOUD&&CLOUD.on&&CLOUD.localCount)wrap.append(h("button",{className:"g",style:"width:100%;margin-top:6px",textContent:"⬆ या ब्राउझरमधील जुनी माहिती ढगात चढवा ("+CLOUD.localCount()+")",onclick:()=>CLOUD.importLocal()}));
 const hs=(cur.d.hist||[]).slice(0,5);
 if(hs.length)wrap.append(h("details",{className:"hist"},h("summary",{textContent:"सेवा इतिहास ("+(cur.d.hist||[]).length+")"}),...hs.map(x=>h("div",{textContent:x.t+" – "+x.f.map(s=>s.split(" – ")[0]).join(", ")}))));
 return wrap}
function adopt(r){if(L[r.id]!==undefined)return;base(r);if(window.CLOUD&&CLOUD.on&&meaningful(r))CLOUD.save(r)}
window.CUST={box,select,touch,base,log,meaningful,title,adopt,
 removed:r=>{delete L[r.id];if(window.CLOUD&&CLOUD.on&&CLOUD.remove)CLOUD.remove(r)},
 refresh:()=>{}};
})();
