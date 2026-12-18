/* दृश्ये: माहिती भरा (पूर्ण स्क्रीन) → पूर्वावलोकन/प्रिंट → डॅशबोर्ड. खाली/वर कायम बटणे. */
(function(){
const B=document.body;
function mk(id){const d=document.createElement("div");d.id=id;document.body.append(d);return d}
const fb=mk("fbar"),tb=mk("tbar");
function btn(t,cls,fn){const b=document.createElement("button");b.textContent=t;b.className=cls||"";b.onclick=fn;return b}
window.setView=v=>{
 VIEW=v;B.classList.remove("v-entry","v-prev","v-dash");B.classList.add("v-"+v);
 [fb,tb].forEach(x=>x.innerHTML="");
 const bar=x=>{
  if(v=="entry")x.append(btn("✔ जतन करा व पूर्वावलोकन","",()=>{draw();setView("prev")}),btn("🖨 PDF / प्रिंट","g",()=>doPrint()),btn("📊 डॅशबोर्ड","g",()=>DASH.open()));
  else if(v=="prev")x.append(btn("✎ माहिती बदला","g",()=>setView("entry")),btn("🖨 PDF / प्रिंट","",()=>doPrint()),btn("📊 डॅशबोर्ड","g",()=>DASH.open()));
  else x.append(btn("← माहिती भरा","g",()=>setView("entry")));};
 bar(fb);if(v=="prev")bar(tb);
 if(v=="prev"){render();$("pv").scrollTop=0}
 if(v=="entry"){buildEd();$("ed").scrollTop=0}
 if(v=="dash")scrollTo(0,0);
};
setView("entry");
})();
