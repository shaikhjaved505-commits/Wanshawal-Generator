const TAGS=["निर्गम","टी.सी.","आधार","जात प्रमाणपत्र","जात वैधता प्रमाणपत्र","खरेदीखत","मयत"];
const BOLDT=["जात वैधता प्रमाणपत्र","प्रमाणपत्र धारक"];
const RELS=["पणजोबा","पंजोबा","आजोबा","चु. आजोबा","वडील","चुलते","चु. चुलते","भाऊ","चुलत भाऊ","चुलत बहीण","चु.चु. बहीण","बहीण","स्वतः","मुलगा","मुलगी"];
const DR=["पंजोबा","आजोबा","वडील","भाऊ"];
const WH=[["माझे मुला / मुली / स्वत:","माझे मुला / मुलेचे स्वत: चे","मुला / मुली / स्वत: (मूळ फॉरमॅट)"],["माझे मुला","माझे मुलाचे","मुलगा"],["माझे मुली","माझे मुलीचे","मुलगी"],["स्वत:","स्वत:चे","स्वतः"]];
const KEY="vanshavali_v1",$=i=>document.getElementById(i);
const uid=()=>Math.random().toString(36).slice(2,9);
const N=(name="",rel="",tags=[],bold=false)=>({id:uid(),name,rel,tags,bold,ch:[]});
const today=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return p(d.getDate())+"/"+p(d.getMonth()+1)+"/"+d.getFullYear()};
const blank=()=>({id:uid(),d:{office:"बीड",caste:"",name:"",age:"",occ:"",vil:"",dist:"बीड",place:"बीड",date:today(),whom:0,scale:1},tree:N("","पंजोबा",[],true)});
const h=(t,p={},...k)=>{const e=document.createElement(t);Object.assign(e,p);k.flat().filter(Boolean).forEach(c=>e.append(c));return e};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let recs=[],cur;
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.recs&&s.recs.length){recs=s.recs;cur=recs.find(r=>r.id==s.cur)||recs[0]}}catch(e){}
if(!cur){cur=blank();recs=[cur]}
const TL=["बीड","आष्टी","पाटोदा","शिरूर कासार","गेवराई","माजलगाव","वडवणी","धारूर","केज","अंबाजोगाई","परळी"],PRE={dist:["बीड"],office:TL,place:TL,vil:TL},HL=["caste","occ","vil","dist","office","place"];
const dg=s=>String(s==null?"":s).replace(/[०-९]/g,c=>"०१२३४५६७८९".indexOf(c));const hk=k=>({apv:"vil",apo:"occ"}[k]||k);
let HI={};try{HI=JSON.parse(localStorage.getItem("vanshavali_hist"))||{}}catch(e){}
function dls(){const b=$("dls");b.innerHTML="";HL.forEach(k=>b.append(h("datalist",{id:"dl_"+k},[...new Set([...(HI[k]||[]),...(PRE[k]||[])])].map(x=>h("option",{value:x})))))}
function rem(k,v){k=hk(k);v=(v||"").trim();if(!v||!HL.includes(k))return;HI[k]=[v,...(HI[k]||[]).filter(x=>x!=v)].slice(0,40);try{localStorage.setItem("vanshavali_hist",JSON.stringify(HI))}catch(e){}dls()}
function fi(k){const i=h("input",{id:"f_"+k,value:cur.d[k]||"",oninput:e=>{cur.d[k]=e.target.value;draw()},onchange:e=>rem(k,e.target.value)});if(HL.includes(hk(k)))i.setAttribute("list","dl_"+hk(k));return i}
const fl=(l,k)=>[h("label",{textContent:l}),fi(k)];
dls();
function save(){try{localStorage.setItem(KEY,JSON.stringify({recs,cur:cur.id}))}catch(e){}}
function reid(n){n.id=uid();n.ch.forEach(reid)}
function tn(n){
 const r=n.rel||auto(n,CT.PM,CT.H),t=[r?`(${esc(r)})`:"",...(n.h&&!n.tags.includes("प्रमाणपत्र धारक")?["प्रमाणपत्र धारक"]:[]).concat(n.tags).map(x=>`<span class="${BOLDT.includes(x)?"b":""}">(${esc(x)})</span>`)].filter(Boolean).join(" ");
 return `<li><div class="${n.bold?"b":""}">${esc(n.name)}${t?"<br>"+t:""}</div>${n.ch.length?`<ul>${n.ch.map(tn).join("")}</ul>`:""}</li>`}
function draw(){
 CT=ctx();const d=cur.d;{const m=dg(d.date).match(/(\d{4})\s*$/),y=m?+m[1]:new Date().getFullYear(),b=dg(d.by).trim();if(/^\d{4}$/.test(b)){d.age=String(y-b);const a=$("f_age");if(a)a.value=d.age}}save();const w=WH[d.whom],c=`<b>${esc(d.caste)}</b>`;
 $("pg").innerHTML=`<p class="c"><b><u>:: शपथपत्र ::</u></b></p>
<p style="margin-top:6mm">प्रति,</p><p style="margin-left:14mm"><b>मा. उपविभागीय अधिकारी साहेब,</b></p>
<p style="margin-left:14mm">उपविभागीय कार्यालय ${esc(d.office)}</p>
<p style="margin-left:14mm;padding-left:22mm;text-indent:-22mm">अर्जदार :- <b><u>${esc(d.caste)} या जातीचे जात प्रमाणपत्र मिळणेसाठी रक्त नातेसंबंधातील वंशावळी बाबतचे शपथपत्र</u></b></p>
<p><b>महोदय,</b></p>
<p class="in">मी <b>${esc(d.name)}</b> वय - ${esc(d.age)} वर्षे व्यवसाय - <b>${esc(d.occ)}</b> राहणार <b>${esc(d.vil)}</b> ता.जि. <b>${esc(d.dist)}</b> शपथेवर सत्य शपथपत्र लिहुण देतो की, मला ${w[0]} ${c} या जातीचे जात प्रमाणपत्र काढायचे आहे.</p>
<div class="tw" style="--s:${d.scale}"><h3>वंशावळ</h3><div class="tree"><ul>${tn(cur.tree)}</ul></div></div>
<p class="in">वरील प्रमाणे माझे रक्त नातेसंबंधातील वंशावळी ही ${w[1]} ${c} या जातीचे जात प्रमाणपत्र तयार करून मिळणे करीता हे शपथपत्र देत आहे.</p>
<p class="in">करीता हे रक्त नातेसंबंधातील वंशावळी बाबत शपथपत्र लिहुन दिले असून यामध्ये दर्शविलेली वंशावळ ही सत्य व बरोबर असून यामध्ये काही असत्य आढळुन आल्यास त्यास मी भा.द.बी. संहिता कलम 199 / 200 नुसार होणाऱ्या कायदेशीर कार्यवाहीस्तव पात्र राहील.</p>
<p class="in">करीता हे रक्तनातेसंबंधातील वंशावळी बाबतचे हे शपथपत्र.</p>
<div class="ft"><div>ठिकाण :- ${esc(d.place)}<br>दिनांक :- ${esc(d.date)}</div><div>प्रतिज्ञक<br>${esc(d.name)}</div></div>`;page2(d);fit()}
const RG=[["वरची पिढी",["पणजोबा","पंजोबा","आजोबा","चु. आजोबा","चु.चु. आजोबा"]],["वडिलांची पिढी",["वडील","आई","चुलते","चु. चुलते","आत्या"]],["प्रमाणपत्र धारकाची पिढी",["स्वतः","भाऊ","बहीण","चुलत भाऊ","चुलत बहीण","चु.चु. भाऊ","चु.चु. बहीण"]],["खालची पिढी",["मुलगा","मुलगी","पुतण्या"]]];
const ALLR=RG.flatMap(g=>g[1]);
function paths(){const m={};(function f(n,p){m[n.id]=p.concat(n);n.ch.forEach(c=>f(c,m[n.id]))})(cur.tree,[]);return m}
function holder(){let H;(function f(n){if(n.h&&!H)H=n;n.ch.forEach(f)})(cur.tree);return H}
let CT={};function ctx(){return{H:holder(),PM:paths()}}
function auto(n,PM,H){if(!H||n===H)return"";const ph=PM[H.id],px=PM[n.id];let l=0;while(l<ph.length&&l<px.length&&ph[l]===px[l])l++;
 const a=ph.length-l,b=px.length-l,f=n.f,pre=k=>k>0?"चु.".repeat(k)+" ":"";
 if(!b)return a==1&&f?"आई":["","वडील","आजोबा","पंजोबा"][a]||"पूर्वज";
 if(!a)return"पाल्य";
 if(a==b)return a>3?"नातेवाईक":(["","","चुलत ","चु.चु. "][a])+(f?"बहीण":"भाऊ");
 if(a-b==1)return pre(a-2)+(f?"आत्या":"चुलते");
 if(a-b==2)return pre(a-2)+(f?"आजी":"आजोबा");
 if(a==1&&b==2)return f?"पुतणी":"पुतण्या";
 return"नातेवाईक"}
function many(arr,at){const v=prompt("नावे स्वल्पविरामाने (उदा. शकील, महंमद, जमील)");if(!v)return;arr.splice(at==null?arr.length:at,0,...v.split(",").map(x=>x.trim()).filter(Boolean).map(x=>N(x,"")));buildEd();draw()}
function tpl(){const k=(a=[],o={})=>Object.assign(N(),{ch:a},o);return k([k([k([k([],{f:1}),k(),k([],{h:true})]),k([k(),k()]),k()]),k([k([k([],{f:1})])])],{bold:true})}
function wr(){const d=cur.d,w=[];if(!d.name)w.push("प्रतिज्ञकाचे नाव नाही");if(!d.caste)w.push("जात लिहिली नाही");if(!CT.H)w.push("प्रमाणपत्र धारक निवडला नाही");if(!d.age)w.push("प्रतिज्ञकाचे वय / जन्म वर्ष नाही");let e=0;(function f(n){if(!n.name.trim())e++;n.ch.forEach(f)})(cur.tree);if(e)w.push(e+" व्यक्तींची नावे रिकामी");return w}
function fit(){
 const d=cur.d,pg=$("pg"),tw=pg.querySelector(".tw"),tr=tw&&tw.querySelector(".tree");if(!tr)return;
 const t=h("div",{style:"position:absolute;visibility:hidden;height:100mm"});document.body.append(t);const pm=t.offsetHeight/100;t.remove();
 const lim=((d.paper=="L"?356:297)-3)*pm,bad=()=>pg.lastElementChild.getBoundingClientRect().bottom-pg.getBoundingClientRect().top+14*pm>lim||tr.firstElementChild.getBoundingClientRect().width>tr.clientWidth+1;
 let s=+d.scale||1;while(bad()&&s>.3){s=Math.round((s-.03)*100)/100;tw.style.setProperty("--s",s)}}
function page2(d){
 const pv=$("pv").style,L=d.paper=="L";pv.setProperty("--mt",(+d.mt||14)+"mm");pv.setProperty("--pw",L?"216mm":"210mm");pv.setProperty("--ph",L?"356mm":"297mm");
 $("ps").textContent="@page{size:"+(L?"216mm 356mm":"A4")+";margin:0}";
 const wb=$("warn");if(wb)wb.textContent=wr().join(" • ");
 const g=$("pg2");g.style.display=d.f2===false?"none":"";if(d.f2===false)return;
 const H=CT.H,hp=H?CT.PM[H.id]:[],pa=hp.length>1?hp[hp.length-2]:null,u=v=>v?esc(v):"-------------",y=+(String(d.date||"").match(/(\d{4})\s*$/)||[0,new Date().getFullYear()])[1];
 const ag=d.age;
 const gi=d.apg||0,gt=["मुलगा / मुलगी","मुलगा","मुलगी"][gi],vb=["करतो / करते","करतो","करते"][gi],nm=d.name||"";
 g.innerHTML=`<div style="font-size:10pt;border-bottom:3px double #000;padding-bottom:1mm">शासन निर्णय क्रमांक: प्रसुधा १६१४/३४५/प्र.क्र.७१/१८-अ</div>
<div style="display:flex;justify-content:space-between;margin-top:8mm"><div style="flex:1;text-align:center;padding-top:3mm"><p><b>प्रपत्र-अ</b></p><p style="margin-top:8mm"><b>स्वयंघोषणापत्र</b></p></div><div class="ph">अर्जदाराचा फोटो</div></div>
<p class="in" style="margin-top:14mm;line-height:2.2">मी <b>${u(nm)}</b> श्री. <b>${u(d.fa)}</b> यांचा ${gt} वय <b>${u(ag)}</b> वर्ष, आधार क्रमांक (असल्यास) <b>${u(dg(d.ad))}</b> व्यवसाय <b>${u(d.occ)}</b> राहणार <b>${u(d.vil)}</b> याद्वारे घोषित ${vb} की, वरील सर्व माहिती माझ्या व्यक्तीगत माहिती व समजूतीनुसार खरी आहे. सदर माहिती खोटी आढळून आल्यास, भारतीय दंड संहिता अन्वये आणि / किंवा संबंधित कायदयानुसार माझ्यावर खटला भरला जाईल व त्यानुसार मी शिक्षेस पात्र राहीन याची मला पूर्ण जाणीव आहे.</p>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12mm 6mm;margin-top:20mm"><div>ठिकाण :- ${esc(d.place)}</div><div>अर्जदाराची सही <span class="sg"></span></div><div>दिनांक :- ${esc(d.date)}</div><div>अर्जदाराचे नाव :- ${esc(nm)}</div></div>`}
function relEd(n){
 const cu=n.rel&&!ALLR.includes(n.rel);
 const ci=h("input",{value:cu?n.rel:"",placeholder:"नाते टाइप करा",style:"display:"+(cu?"block":"none"),oninput:e=>{n.rel=e.target.value;draw()}});
 const s=h("select",{onchange:e=>{const v=e.target.value;if(v=="__o"){ci.style.display="block";n.rel=ci.value;ci.focus()}else{ci.style.display="none";n.rel=v}draw()}},
  h("option",{value:"",textContent:"आपोआप (धारकावरून)"+(auto(n,CT.PM,CT.H)?" – "+auto(n,CT.PM,CT.H):"")}),
  RG.map(([g,a])=>{const o=h("optgroup",{label:g});a.forEach(x=>o.append(h("option",{value:x,textContent:x,selected:n.rel==x})));return o}),
  h("option",{value:"__o",textContent:"इतर (टाइप करा)…",selected:cu}));
 return h("div",{style:"flex:1;display:flex;flex-direction:column;gap:4px"},s,ci)}
function nodeEd(n,par,dp){
 const rf=()=>{buildEd();draw()},box=h("div",{className:"nd"});
 const i=par?par.ch.indexOf(n):-1;
 const nm=h("input",{value:n.name,placeholder:"नाव",oninput:e=>{n.name=e.target.value;draw()}});
 const rl=relEd(n);
 const tg=h("div",{className:"tags"},TAGS.map(t=>h("label",{},h("input",{type:"checkbox",checked:n.tags.includes(t),onchange:e=>{n.tags=e.target.checked?[...n.tags,t]:n.tags.filter(x=>x!=t);draw()}}),t)));
 const cu=h("input",{value:n.tags.filter(x=>!TAGS.includes(x)).join(", "),placeholder:"इतर शेरा (स्वल्पविरामाने)",oninput:e=>{n.tags=n.tags.filter(x=>TAGS.includes(x)).concat(e.target.value.split(",").map(s=>s.trim()).filter(Boolean));draw()}});
 const ck=(l,k,rs)=>h("label",{className:"bd",style:"display:inline-flex;gap:3px;margin-right:10px"},h("input",{type:"checkbox",checked:!!n[k],onchange:e=>{if(k=="h"&&e.target.checked)(function z(m){m.h=false;m.ch.forEach(z)})(cur.tree);n[k]=e.target.checked;if(rs)rf();else draw()}}),l);
 const bd=h("div",{},ck("नाव ठळक","bold"),ck("स्त्री","f",1),ck("प्रमाणपत्र धारक","h",1));
 const mv=d=>()=>{const j=i+d;if(j<0||j>=par.ch.length)return;[par.ch[i],par.ch[j]]=[par.ch[j],par.ch[i]];rf()};
 const hi=(k,ph)=>{const x=h("input",{value:n[k]||"",placeholder:ph,oninput:e=>{n[k]=e.target.value;draw()}});if(k=="oc"){x.setAttribute("list","dl_occ");x.onchange=e=>rem("occ",e.target.value)}return x};
 
 box.append(h("div",{className:"row"},nm,rl),tg,cu,bd,h("div",{className:"row"},
  h("button",{className:"g",textContent:"+ मूल",onclick:()=>{n.ch.push(N("",""));rf()}}),h("button",{className:"g",textContent:"+ अनेक मूल",onclick:()=>many(n.ch)}),
  par&&h("button",{className:"g",textContent:"+ भाऊ/बहीण",onclick:()=>{par.ch.splice(i+1,0,N("",n.rel));rf()}}),
  par&&h("button",{className:"g",textContent:"+ अनेक भाऊ/बहीण",onclick:()=>many(par.ch,i+1)}),par&&h("button",{className:"g",textContent:"←",onclick:mv(-1)}),par&&h("button",{className:"g",textContent:"→",onclick:mv(1)}),
  par&&h("button",{className:"r",textContent:"✕",onclick:()=>{par.ch.splice(i,1);rf()}})));
 n.ch.forEach(c=>box.append(nodeEd(c,n,dp+1)));return box}
function buildEd(){
 CT=ctx();const e=$("ed"),st=e.scrollTop;e.innerHTML="";
 const sel=h("select",{onchange:ev=>{cur=recs.find(r=>r.id==ev.target.value);buildEd();draw()}},recs.map(r=>h("option",{value:r.id,selected:r===cur,textContent:(r.d.name||"नवीन")+(r.d.caste?" – "+r.d.caste:"")})));
 const imp=h("input",{type:"file",accept:".json",style:"display:none",onchange:ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(t=>{try{JSON.parse(t).recs.forEach(r=>{if(!recs.find(x=>x.id==r.id))recs.push(r)});buildEd();draw()}catch(x){alert("फाईल चुकीची आहे")}})}});
 e.append(h("button",{textContent:"🖨 PDF / प्रिंट",style:"width:100%;font-size:16px;padding:10px",onclick:()=>{const w=wr();if(w.length&&!confirm("सूचना:\n• "+w.join("\n• ")+"\n\nतरीही प्रिंट करायचे?"))return;const o=document.title;document.title="वंशावळ - "+(cur.d.name||"");window.print();document.title=o}}),
  h("p",{className:"hint",textContent:"प्रिंट विंडोत Destination = Save as PDF, Margins = None निवडा."}),
  h("div",{id:"warn",className:"hint",style:"color:#b00;margin-top:6px"}),h("h2",{textContent:"ग्राहक / फाईल"}),sel,
  h("div",{className:"row"},
   h("button",{className:"g",textContent:"+ नवीन",onclick:()=>{cur=blank();recs.push(cur);buildEd();draw()}}),
   h("button",{className:"g",textContent:"कॉपी",onclick:()=>{const c=JSON.parse(JSON.stringify(cur));c.id=uid();reid(c.tree);cur=c;recs.push(c);buildEd();draw()}}),
   h("button",{className:"r",textContent:"हटवा",onclick:()=>{if(!confirm("ही फाईल हटवायची?"))return;recs=recs.filter(r=>r!==cur);if(!recs.length)recs=[blank()];cur=recs[0];buildEd();draw()}})),
  h("div",{className:"row"},
   h("button",{className:"g",textContent:"Backup (JSON)",onclick:()=>{const a=h("a",{href:URL.createObjectURL(new Blob([JSON.stringify({recs})],{type:"application/json"})),download:"vanshavali-backup.json"});a.click()}}),
   h("button",{className:"g",textContent:"Restore",onclick:()=>imp.click()}),imp),
  h("h2",{textContent:"शपथपत्राची माहिती"}));
 [["जात (उदा. आतार)","caste"],["प्रतिज्ञक / अर्जदाराचे नाव","name"],["जन्म वर्ष (उदा. 1985) – वय आपोआप येईल","by"],["वय","age"],["वडिलांचे नाव (प्रपत्र-अ साठी)","fa"],["आधार क्रमांक (प्रपत्र-अ साठी)","ad"],["व्यवसाय","occ"],["राहणार (गाव)","vil"],["जिल्हा","dist"],["उपविभागीय कार्यालय","office"],["ठिकाण","place"],["दिनांक","date"]].forEach(([l,k])=>
  e.append(h("label",{textContent:l}),fi(k)));
 e.append(h("label",{textContent:"प्रमाणपत्र कोणासाठी"}),h("select",{onchange:ev=>{cur.d.whom=+ev.target.value;draw()}},WH.map((w,i)=>h("option",{value:i,selected:i==cur.d.whom,textContent:w[2]}))),
  h("label",{textContent:"वंशावळ आकार (जास्त नावे असल्यास कमी करा)"}),h("input",{type:"range",min:.5,max:1.4,step:.05,value:cur.d.scale,oninput:ev=>{cur.d.scale=+ev.target.value;draw()}}),
  h("h2",{textContent:"स्वयंघोषणापत्र (प्रपत्र-अ) – अर्जदाराची माहिती"}),
  h("label",{className:"bd"},h("input",{type:"checkbox",checked:cur.d.f2!==false,onchange:ev=>{cur.d.f2=ev.target.checked;draw()}})," हे पान पण छापा"),
  h("p",{className:"hint",textContent:"प्रपत्र-अ मध्ये प्रतिज्ञकाची माहिती (नाव, वडिलांचे नाव, वय, आधार, व्यवसाय, गाव) वरच्या खान्यांतून आपोआप येते."}),
  h("label",{textContent:"प्रपत्र-अ: प्रतिज्ञक"}),h("select",{onchange:ev=>{cur.d.apg=+ev.target.value;draw()}},["मुलगा / मुलगी","मुलगा","मुलगी"].map((t,i)=>h("option",{value:i,selected:i==(cur.d.apg||0),textContent:t}))),
  h("h2",{textContent:"छपाई (स्टॅम्प पेपरसाठी)"}),h("label",{textContent:"कागद"}),h("select",{onchange:ev=>{cur.d.paper=ev.target.value;draw()}},[["A4","A4"],["L","Legal (216×356)"]].map(([v,t])=>h("option",{value:v,selected:(cur.d.paper||"A4")==v,textContent:t}))),
  ...fl("वरचा मार्जिन (मिमी) – डीफॉल्ट 14","mt"),
  h("h2",{textContent:"वंशावळ (वरच्या पिढीपासून खाली)"}),
  h("p",{className:"hint",textContent:"वरचा पूर्वज = पहिला बॉक्स. '+ मूल' ने खालची पिढी, '+ भाऊ/बहीण' ने त्याच पिढीतील व्यक्ती जोडा."}),
  h("button",{className:"g",textContent:"नमुना ४ पिढी वंशावळ भरा (सध्याची पुसली जाईल)",onclick:()=>{if(!confirm("सध्याची वंशावळ पुसून नमुना भरायचा?"))return;cur.tree=tpl();buildEd();draw()}}),nodeEd(cur.tree,null,0));
 e.scrollTop=st}
buildEd();draw();

/* ---- Visitor counter (Abacus free API): every open counts ---- */
(function(){
 const B="https://abacus.jasoncameron.dev",NS="vanshavali-bd-9x4k2m";
 const dt=new Date(),p=n=>String(n).padStart(2,"0"),day=dt.getFullYear()+"-"+p(dt.getMonth()+1)+"-"+p(dt.getDate());
 document.head.append(h("style",{textContent:"#vc{position:fixed;right:12px;bottom:10px;background:#0b4f8a;color:#fff;padding:5px 12px;border-radius:14px;font-size:12px;z-index:9;opacity:.92}@media print{#vc{display:none!important}}"}));
 const el=h("div",{id:"vc",textContent:"👁 एकूण भेटी: …"});document.body.append(el);
 if(!window.fetch)return;
 const op="hit";
 const call=k=>fetch(B+"/"+op+"/"+NS+"/"+k).then(r=>r.ok?r.json():{}).then(j=>j.value==null?null:j.value).catch(()=>null);
 call("total").then(a=>{el.textContent="👁 एकूण भेटी: "+(a==null?"–":a)});
})();
