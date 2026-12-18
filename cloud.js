/* लॉगिन + ढगात (Firebase Firestore) माहिती जतन. config नसेल तर स्थानिक मोड. */
(function(){
const cfg=window.FIREBASE_CONFIG;
const sv=document.createElement("div");sv.id="sv";document.body.append(sv);
const set=(t,c)=>{sv.textContent=t;sv.className=c||""};
const C=window.CLOUD={on:false,user:null};
if(!cfg||!cfg.apiKey){set("📴 स्थानिक मोड – माहिती फक्त या ब्राउझरमध्ये","loc");return}
C.on=true;document.body.classList.add("locked");

/* ---- लॉगिन पडदा ---- */
const lg=document.createElement("div");lg.id="lg";
lg.innerHTML='<form><div class="lgt">🔐 लॉगिन</div><p class="lgs">ग्राहक माहिती पाहण्यासाठी लॉगिन करा</p><input id="lg_e" type="email" placeholder="ईमेल" autocomplete="username" required><input id="lg_p" type="password" placeholder="पासवर्ड" autocomplete="current-password" required><button id="lg_b">लॉगिन</button><div id="lg_m" class="lgm"></div><a id="lg_r" href="#">पासवर्ड विसरलात?</a></form>';
document.body.append(lg);
const $=id=>document.getElementById(id),msg=(t,ok)=>{$("lg_m").textContent=t;$("lg_m").className="lgm"+(ok?" ok":"")};
function lock(m){document.body.classList.add("locked");lg.style.display="flex";if(m)msg(m)}
function unlock(){document.body.classList.remove("locked");lg.style.display="none";msg("")}
const ERR={"auth/invalid-credential":"ईमेल किंवा पासवर्ड चुकीचा आहे","auth/wrong-password":"पासवर्ड चुकीचा आहे","auth/user-not-found":"हा ईमेल नोंदवलेला नाही","auth/invalid-email":"ईमेल चुकीचा आहे","auth/too-many-requests":"खूप प्रयत्न झाले. थोड्या वेळाने पुन्हा करा","auth/network-request-failed":"इंटरनेट तपासा","auth/user-disabled":"हे खाते बंद केले आहे"};

/* ---- Firebase लोड ---- */
let F=null;
async function load(){
 if(F)return F;const B="https://www.gstatic.com/firebasejs/10.14.1/";
 const [a,u,f]=await Promise.all([import(B+"firebase-app.js"),import(B+"firebase-auth.js"),import(B+"firebase-firestore.js")]);
 const app=a.initializeApp(cfg);let db;
 try{db=f.initializeFirestore(app,{localCache:f.persistentLocalCache({tabManager:f.persistentMultipleTabManager()})})}catch(e){db=f.getFirestore(app)}
 F={u,f,auth:u.getAuth(app),db};return F}

$("lg").querySelector("form").onsubmit=async e=>{e.preventDefault();$("lg_b").disabled=true;msg("");
 try{const f=await load();await f.u.signInWithEmailAndPassword(f.auth,$("lg_e").value.trim(),$("lg_p").value)}
 catch(x){msg(ERR[x.code]||"लॉगिन झाले नाही. इंटरनेट / माहिती तपासा.")}$("lg_b").disabled=false};
$("lg_r").onclick=async e=>{e.preventDefault();const m=$("lg_e").value.trim();if(!m){msg("आधी वरती ईमेल लिहा");return}
 try{const f=await load();await f.u.sendPasswordResetEmail(f.auth,m);msg("पासवर्ड बदलण्याची लिंक ईमेलवर पाठवली आहे",1)}catch(x){msg(ERR[x.code]||"पाठवता आले नाही")}};

/* ---- माहिती समक्रमण ---- */
let unsub=null,unsubF=null,tm=0,inflight=0;const pend=new Map();
const blankCur=()=>{cur=blank();recs=[cur];buildEd();draw()};
function start(){
 const {collection,onSnapshot,doc,getDoc}=F.f;
 blankCur();syncForms();set("⏳ माहिती लोड होत आहे…","wait");
 unsub=onSnapshot(collection(F.db,"customers"),snap=>{
  snap.docChanges().forEach(ch=>{
   const id=ch.doc.id,i=recs.findIndex(x=>x.id===id);
   if(ch.type==="removed"){if(i>=0&&recs[i]!==cur)recs.splice(i,1);return}
   if(ch.doc.metadata.hasPendingWrites)return;
   let r;try{r=unpack(ch.doc.data().data)}catch(e){return}
   r.id=id;fix(r);r.d.forms=[];r._cloud=true;
   if(i>=0){if(recs[i]===cur)return;r.d.forms=recs[i].d.forms;recs[i]=r}else recs.push(r);
   CUST.base(r)});
  recs=recs.filter(r=>!(r===cur&&false));
  const sb=document.getElementById("csearch");if(sb&&document.activeElement===sb)sb.oninput&&sb.oninput();
  if(!pend.size)set(navigator.onLine?"☁ Cloud-connected ("+recs.filter(CUST.meaningful).length+" ग्राहक)":"📴 ऑफलाइन","ok")},
  err=>set("⚠ माहिती लोड झाली नाही: "+(err.code||""),"err"));
}
function syncForms(){
 const {doc,onSnapshot,setDoc}=F.f,ref=doc(F.db,"config","forms");
 CF.onSave=l=>setDoc(ref,{list:JSON.stringify(l),u:Date.now(),by:C.user.email}).catch(()=>set("⚠ अर्ज जतन झाला नाही","err"));
 unsubF=onSnapshot(ref,s=>{if(s.metadata.hasPendingWrites)return;
  if(!s.exists()){if(CF.list.length)CF.onSave(CF.list);return}
  try{const a=JSON.parse(s.data().list);if(JSON.stringify(a)!==JSON.stringify(CF.list))CF.set(a)}catch(e){}})}
function stop(){if(unsubF){unsubF();unsubF=null}if(unsub){unsub();unsub=null}pend.clear();clearTimeout(tm)}

/* ढगात फोटो साठवले जात नाहीत; रिकामे/डीफॉल्ट मूल्य वगळून डेटा लहान (KB) ठेवला जातो */
function pack(r){const {_cloud,_ph,_phSig,...rest}=r,def=blank().d,d={};
 Object.keys(rest.d).forEach(k=>{if(k==="forms"||k==="date")return;if(JSON.stringify(rest.d[k])===JSON.stringify(def[k]))return;d[k]=rest.d[k]});
 return JSON.stringify({...rest,d},function(k,v){if(Array.isArray(this))return v;
  if(k.endsWith("_photo"))return undefined;if(v===""||v===null||(Array.isArray(v)&&!v.length))return undefined;if((k==="bold"||k==="h")&&v===false)return undefined;return v})}
function unpack(s){const r=JSON.parse(s);r.d=Object.assign(blank().d,r.d);
 const nd=n=>{n.name=n.name||"";n.rel=n.rel||"";n.tags=n.tags||[];n.bold=!!n.bold;n.ch=(n.ch||[]).map(nd);return n};
 if(r.tree)nd(r.tree);if(r.tree2)nd(r.tree2);return r}
C.pack=pack;

C.save=r=>{if(!CUST.meaningful(r))return;pend.set(r.id,r);
 set(navigator.onLine?"⏳ जतन होत आहे…":"📴 ऑफलाइन – नेट आल्यावर जतन होईल","wait");clearTimeout(tm);tm=setTimeout(flush,1000)};
function flush(){
 clearTimeout(tm);if(!F||!C.user||!pend.size)return;
 const {doc,setDoc}=F.f,batch=[...pend.values()];pend.clear();
 batch.forEach(r=>{
  const ps=[setDoc(doc(F.db,"customers",r.id),{data:pack(r),u:Date.now(),by:C.user.email})];
  r._cloud=true;
  inflight++;
  Promise.all(ps).then(()=>{inflight--;if(!pend.size&&!inflight)set("✓ जतन झाले","ok")},e=>{inflight--;set("⚠ जतन झाले नाही ("+(e.code||"त्रुटी")+") – पुन्हा प्रयत्न होईल","err");pend.set(r.id,r);setTimeout(flush,8000)})})}
C.remove=r=>{if(!F||!C.user)return;pend.delete(r.id);const {doc,deleteDoc}=F.f;
 deleteDoc(doc(F.db,"customers",r.id)).catch(()=>{})};
C.logout=()=>{if(pend.size)flush();F.u.signOut(F.auth)};
/* जुनी (स्थानिक) माहिती ढगात चढवा */
function localRecs(){try{return (JSON.parse(localStorage.getItem(KEY))||{}).recs||[]}catch(e){return[]}}
C.localCount=()=>{const ids=new Set(recs.map(r=>r.id));const n=localRecs().filter(r=>r&&r.d&&!ids.has(r.id)&&CUST.meaningful(r)).length;return n||0};
C.importLocal=()=>{const ids=new Set(recs.map(r=>r.id));let n=0;
 localRecs().forEach(r=>{if(!r||!r.d||ids.has(r.id)||!CUST.meaningful(r))return;fix(r);r.d.forms=[];recs.push(r);CUST.base(r);C.save(r);n++});
 buildEd();alert(n+" Customers are being moved to the cloud.")};
addEventListener("beforeunload",e=>{if(pend.size){flush();e.preventDefault();e.returnValue=""}});
addEventListener("online",()=>{if(pend.size)flush();else set("☁ ऑनलाइन","ok")});
addEventListener("offline",()=>set("📴 ऑफलाइन – बदल नेट आल्यावर जतन होतील","wait"));
/* विश्रांतीनंतर आपोआप लॉगआउट: सर्व टॅब मिळून 30 मिनिटे निष्क्रिय (कोणत्याही टॅबमध्ये काम केले तर वेळ वाढतो) */
const IDLE=30*60*1000,LA="seva_last_active";let lastW=0;
const bump=()=>{const n=Date.now();if(n-lastW<3000)return;lastW=n;try{localStorage.setItem(LA,String(n))}catch(e){}};
["pointerdown","keydown","scroll"].forEach(ev=>addEventListener(ev,bump,true));
setInterval(()=>{if(!C.user)return;let t=0;try{t=+localStorage.getItem(LA)||0}catch(e){}if(t&&Date.now()-t>IDLE)C.logout()},20000);

lock();
load().then(f=>{f.u.onAuthStateChanged(f.auth,u=>{
  if(u){C.user=u;unlock();start();if(!localStorage.getItem(LA))bump()}
  else{C.user=null;stop();blankCur();lock()}})})
 .catch(()=>lock("इंटरनेट / Firebase जोडणी तपासा, नंतर पान पुन्हा उघडा"));
})();
