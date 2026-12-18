/* दृश्ये: माहिती भरा (पूर्ण स्क्रीन) → पूर्वावलोकन/प्रिंट → डॅशबोर्ड. खाली/वर कायम बटणे. */
(function(){
const B=document.body;
function mk(id){const d=document.createElement("div");d.id=id;document.body.append(d);return d}
const fb=mk("fbar");
function btn(t,cls,fn){const b=document.createElement("button");b.textContent=t;b.className=cls||"";b.onclick=fn;return b}
window.setView=x=>{
 const v=x=="dash"?"dash":"split";VIEW=v;B.classList.remove("v-split","v-dash");B.classList.add("v-"+v);
 fb.innerHTML="";
 if(v=="split")fb.append(btn("🖨 PDF / प्रिंट","",()=>doPrint()),btn("📊 डॅशबोर्ड","g",()=>DASH.open()));
 else fb.append(btn("← माहिती भरा","g",()=>setView("split")));
 if(v=="split"){buildEd();render()}else scrollTo(0,0);
};
/* ---- डावा (माहिती) भाग ओढून रुंद / अरुंद करा ---- */
const rz=mk("rz");let w=+localStorage.getItem("edw")||560;
const setW=n=>{w=Math.max(380,Math.min(Math.round(innerWidth*.7),n));document.documentElement.style.setProperty("--edw",w+"px")};setW(w);
rz.title="ओढून रुंदी बदला";
rz.onpointerdown=e=>{e.preventDefault();rz.setPointerCapture(e.pointerId);rz.onpointermove=ev=>setW(ev.clientX);rz.onpointerup=()=>{rz.onpointermove=null;try{localStorage.setItem("edw",w)}catch(x){}}};
setView("split");
})();
