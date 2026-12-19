/* सर्व नमुन्यांची व्याख्या. need = त्या नमुन्याला लागणारी माहिती. */
const VTAGS=["टी.सी. (TC)","जात (Cast)","फेरफार","7/12","खासरा","नमुना 33","नमुना 34"],ALLT=[...TAGS,...VTAGS];
const vtree=()=>cur.d.forms.includes("vansh")&&cur.d.same===false&&cur.tree2?cur.tree2:cur.tree;
/* भरलेली माहिती ठळक, रिकामी असल्यास हाताने लिहिण्यासाठी रेघ */
const v=(x,w=30)=>x?`<b>${esc(x)}</b>`:`<span class="bl" style="min-width:${w}mm"></span>`;
const g=(d,m,f,both)=>[both,m,f][d.apg||0];
const fyears=d=>{const m=dg(d.date).match(/(\d{1,2})\D+(\d{4})\s*$/),n=new Date();let mo=m?+m[1]:n.getMonth()+1,y=m?+m[2]:n.getFullYear();const e=mo>=4?y:y-1;return[3,2,1].map(k=>(e-k)+"-"+(e-k+1))};
const sign=(d,label,name)=>`<div class="ft n"><div>दिनांक : ${esc(d.date)}<br>ठिकाण : ${v(d.place,25)}</div><div class="c">${label}<br><br>${name?`<b>${esc(name)}</b>`:""}</div></div>`;

function incomePage(d){const Y=fyears(d),one=d.years==1,inc=[d.inc1,d.inc2,d.inc3];
 return `<div class="dbl"><p class="c"><b>स्वयंघोषणापत्र</b></p><p class="c"><b>(उत्पन्नाच्या दाखल्यासाठी ${one?"एक वर्ष":"तीन वर्ष"})</b></p>
<div class="lh"><p class="in">यात मी ${g(d,"श्री","श्रीमती","श्री / श्रीमती")} ${v(d.name,80)} वय वर्ष ${v(d.age,15)}</p>
<p>धंदा ${v(d.occ)} राहणार ${v(d.vil,40)} ता. ${v(d.tal,20)} जिल्हा ${v(d.dist,20)}</p>
<p>लाभार्थ्याचे नाव :- ${v(d.benName,65)} नाते ${v(d.benRel,35)}</p>
<p>यांचे नावे उत्पन्न दाखला मिळणे बाबत.</p>
<p class="in">कारणे स्वयंघोषणापत्र लिहुण ${g(d,"देतो","देते","देतो")} की, वरील ठिकाणचा रहीवासी असून वरील अनुसरून खालील पुरावे जोडले आहेत यात ${d.ration?esc(d.ration):"केशरी/पिवळे/पांढरे"} रेशनकार्ड आहेत. आधार क्रमांक ${v(d.ad,55)} माझ्या कुटुंबाचे सर्व मार्गाने सन ${Y[2]} या आर्थिक वर्षाचे सर्व मागाने मिळणारे वार्षि उत्पन्न ${v(d.inc3,35)} रूपये इतके आहे. व याकरीता सदरचे स्वयंघोषणापत्र लिहुण दिले आहे. वरील प्रमाणे माहिती खरी व बरोबर असून खोटे निघाल्यास भारीतय दंड संहित: कायदा कलम 199/200 प्रमाणे होणाऱ्या शिक्षेस व दंडास पात्र राहीन याची मला जाणीव आहे.</p>
${(one?[2]:[0,1,2]).map(i=>`<p style="margin-left:12mm">सन ${Y[i]} रूपये ${v(inc[i],40)}</p>`).join("")}
<div class="ft n"><div>दिनांक : ${esc(d.date)}<br>ठिकाण : ${v(d.place,25)}</div><div class="c">सही / अंगठा<br>-------------------------------</div></div></div></div>`}

function landlessPage(d){
 return `<div class="sp"><p class="c"><b>शपथपत्र</b></p><p><b>प्रति,</b></p><p><b>मा. तहसीलदार साहेब,</b></p><p><b>${v(d.tal,25)}.</b></p>
<p class="in" style="margin-top:10mm">मी खाली सही ${g(d,"करणारा","करणारी","करणारा")} ${v(d.name,60)}, राहणार ${v(d.vil)}, तालुका ${v(d.tal,20)}, जिल्हा ${v(d.dist,20)}, ह्याद्वारे नम्र विनंतीपूर्वक शपथपूर्वक जाहीर करीत आहे की</p>
<ol><li>माझ्या नावावर कोणतीही शेती जमीन, घर, प्लॉट किंवा इतर कोणत्याही प्रकारची मालमत्ता नाही.</li><li>मी संपूर्णपणे भूमिहीन आहे.</li><li>मी दिलेली माहिती खरी व बरोबर आहे. जर माझ्या निवेदनात काही खोटे आढळले तर त्याची संपूर्ण जबाबदारी माझी राहील.</li></ol>
<p>म्हणूनच, मी हे शपथपत्र स्वेच्छेने व कोणत्याही दबावाशिवाय तयार करून सही करीत आहे.</p>
<p style="margin-top:14mm">दिनांक : ${v(d.date,25)}<br>ठिकाण : ${v(d.place,25)}</p>
<p style="text-align:right;margin-top:6mm">स्वाक्षरी : ____________________</p></div>`}

function namePage(d){const nw=d.newName||d.name,N=()=>v(nw,50),A=()=>v(d.name,50),addr=`${v(d.vil)} ता.जि. ${v(d.dist,20)}`;
 return `<h3 class="ttl"><u>नावात बदल राजपत्र काढण्यासाठी शपथपत्र</u></h3>
<p class="in">मी नामे ${g(d,"श्री","श्रीमती","श्री / श्रीमती")} ${A()} वय ${v(d.age,12)} वर्षे धंदा ${v(d.occ,25)} राहणार ${addr} मी सत्य प्रतिज्ञेवर लिहूण ${g(d,"देतो","देते","देतो / तेकी")} मी वरील पत्त्यावरील रहिवासी असून महाराष्ट्र राज्यात ${g(d,"कायमचा","कायमची","कायमचा / कायमची")} रहीवासी आहे. मी सदरील प्रतिज्ञापत्र हे मी स्वत: नामे ${A()} राहणार ${addr} स्वत:च्या / मुलाच्या नावात दुरूस्ती असल्या कामी सदरील प्रतिज्ञापत्र लिहूण देत आहे. माझे / मुलाच्या / मुलीच्या नविन नावामध्ये तफावत असून दोन्ही नावाची व्यक्ती एकच असून ते स्वत: मी आहे ${N()} <i>व</i> ${v(d.altName,50)} हे नाव वेगवेगळे असलेतरी दोन्ही नावाची व्यक्ती एकच असून यात कोणताही एक खोटारडे पणा नाही. तरी मला भविष्यात <b>${esc(nw)} हेच नाव वापरायचे आहे</b>.</p>
<p class="in">तरी सदरील प्रतिज्ञापत्र हे मला भविष्यात दोन नावांचा त्रास होवू नये म्हणून सदरील प्रतिज्ञापत्र नावात बदल साठी लिहूण देत आहे.</p>
<p class="in">वरील संपुर्ण माहीती चुकीची अथवा खोटी आढळयास भा.द.वी. कलम 199,200 नुसार होणाऱ्या शिक्षेस मी पात्र राहील याची मला पुर्ण जाणीव आहे.</p>
${sign(d,"सही",nw)}`}

/* जात वैधता वंशावळ: नाव / (पुरावे) / नाते */
function vn(n,C){const r=n.rel||auto(n,C.PM,C.H),hd=n.h||n.tags.includes("प्रमाणपत्र धारक"),t=n.tags.filter(x=>x!="प्रमाणपत्र धारक").map(x=>x=="टी.सी. (TC)"?"TC":x=="जात (Cast)"?"Cast":x);
 const l=[esc(n.name),t.length?`(${t.map(esc).join(", ")})`:"",hd?"<b>प्रमाणपत्र धारक</b>":esc(r)].filter(Boolean).join("<br>");
 return `<li><div class="${n.bold||hd?"b":""}">${l}</div>${n.ch.length?`<ul>${n.ch.map(c=>vn(c,C)).join("")}</ul>`:""}</li>`}
function n3Pages(d){const t=vtree(),C=ctx(t);
 return[`<p class="c"><b>नमुना - 3 -<br>नियम 4 (1)<br>दावाकर्त्यांचे / पालकाचे शपथपत्र<br>(दिवाणी प्रक्रिया संहिता 1908 (नियम - 4) (आदेश 18)</b></p>
<p class="in" style="margin-top:6mm">मी ${v(d.name,60)} श्री ${v(d.fa,60)} यांचा ${g(d,"मुलगा","मुलगी","मुलगा / मुलगी")} वय ${v(d.age,12)} वर्षे व्यवसाय, ${v(d.occ,25)} पत्ता ${v(d.vil,45)} तहसील ${v(d.tal,20)} जिल्हा ${v(d.dist,20)} राज्य ${v(d.state||"महाराष्ट्र")} येथील रहीवासी असून पुढीलप्रमाणे दृढपुर्वक याद्वारे कथन ${g(d,"करतो","करते","करतो / करते")}</p>
<p>2 <span style="display:inline-block;width:8mm"></span>मी याद्वारे माझ्या कुटुंबाची व नातेवाईकांची वंशावळ देत आहे. ती पुढील प्रमाणे आहे.</p>
<div class="tw" style="--s:${d.scale}"><p class="c"><b>वंशावळ</b></p><div class="tree"><ul>${vn(t,C)}</ul></div></div><p style="text-align:right;margin-top:8mm">P. T. O.</p>`,
 `<p>3 <span style="display:inline-block;width:8mm"></span>दावा केलेल्या जातीच्या पुष्ठयर्थ करावयाची अन्य संबंधित सादर निवेदने किंवा कोणतेही आवश्यक स्पष्टीकरणे, तसेच असल्यास, त्या जातीची समाजशास्त्रीय व (मानववंशशास्त्रीय वंशावळ व मानववंशशास्त्रीय नातेसंबंध) वांशिक विशेष लक्षणे : ${esc(d.traits||"नाही")}</p>
<p class="in">माझ्या माहिती प्रमाणे आणि समजुतीप्रमाणे या अर्जातील आणि या शपथपत्रातील माहिती खरी व अचूक आहे.</p>
<div class="ft n"><div>ठिकाण : ${v(d.place,25)}<br>दिनांक : ${v(d.date,25)}</div><div class="c">सही<br><br><b>${esc(d.name)}</b></div></div>`]}

function n17Page(d){const ap=d.apn||d.name;
 return `<p class="c"><b>नमुना क्रमांक 17 (नियम 14)</b></p><p class="c"><b>जात पडताळणीसाठी केलेल्या अर्जासोबत सादर करावयाचे शपथपत्र</b></p>
<p class="in">मी ${v(d.name,60)}, वय ${v(d.age,12)} वर्ष, धंदा - ${v(d.occ,25)}, रा. ${v(d.vil,45)} ता. जि. ${v(d.dist,20)} आज दिनांक ${v(d.date,25)} रोजी शपथेवर कथन ${g(d,"करतो","करते","करतो")} की, स्वत: / माझा मुलगा / मुलगी नामे ${v(ap,60)} यास / हीस उपविभागीय अधिकारी ${v(d.office,20)} जिल्हा ${v(d.dist,20)} यांनी दिनांक ${v(d.certDate,25)} रोजी दिलेला ${v(d.caste,20)} जातीचा दाखला क्रमांक ${v(d.certNo,45)} च्या जात पडताळणीसाठी अर्ज करीत आहे. अर्जासोबत जोडलेली सर्व कागदपत्रे व पुरावे मी संबंधीत सक्षम प्रधिकाऱ्याकडुन प्राप्त करून घेतलेली असून ती कागदपत्रे खरी व योग्य मार्गाने मिळवलेली आहेत. त्यामध्ये कोणत्याही प्रकारची फेरफार / दुरूस्ती / बदल केलेला नाही. ती खोटी अथवा नकली नाहीत. हे मी सत्य प्रतिज्ञेवर लिहूण ${g(d,"देतो","देते","देतो")}.</p>
<p style="margin-left:12mm;text-align:justify">माझ्या वडीलांच्या बाजूकडील कोणत्याही नातंवाईकांचे जातीचे प्रमाणपत्र समिती कडून कधीही अवैध ठरलेले नाही.</p>
<p style="margin-left:12mm;text-align:justify">तसेच मी यापुर्वी महाराष्ट्रातील कोणत्याही जात प्रमाणपत्र पडताळणी समिती कडून अर्ज केला नव्हाता व माझे जात प्रमाणपत्र अवैध झाले आहे अशी बाब नाही.</p>
<p style="text-align:justify">अर्जासोबत जोडलेली कागदपत्रे आणि पुरावे खोटे अथवा बनावट आढळल्यास मी त्यास जबाबदार असून त्यासाठी भारतीय दंड विधान कायद्यानुसार लागू होणाऱ्या शिक्षेस मी पात्र राहील याची मला जाणीव आहे.</p>
<p class="in" style="margin-top:4mm">मी वर नमुद केलेली माहीती सत्य व खरी आहे. म्हणून हे शपथपत्र करीत आहे.</p>
<div class="ft n"><div>ठिकाण :- ${v(d.place,25)}<br>दिनांक :- ${v(d.date,25)}</div><div class="c">शपथपत्र करणाऱ्याची सही<br><br><b>${esc(d.name)}</b></div></div>`}

const FORMS=[
 {id:"vansh",title:"वंशावळ शपथपत्र – जात प्रमाणपत्रासाठी",need:["mobile","caste","name","by","age","occ","vil","dist","office","place","date","whom"],page:vanshPages},
 {id:"prapatra",title:"प्रपत्र-अ स्वयंघोषणापत्र",need:["mobile","name","apg","fa","by","age","ad","occ","vil","place","date"],page:d=>[prapatraPage(d)]},
 {id:"n3",title:"नमुना 3 – वंशावळ शपथपत्र (जात वैधता)",need:["mobile","name","apg","fa","by","age","occ","vil","tal","dist","state","traits","place","date"],page:n3Pages},
 {id:"n17",title:"नमुना 17 – शपथपत्र (जात पडताळणी)",need:["mobile","caste","name","apg","by","age","occ","vil","dist","office","apn","certDate","certNo","place","date"],page:d=>[n17Page(d)]},
 {id:"income",title:"उत्पन्न दाखला स्वयंघोषणापत्र",need:["mobile","name","apg","by","age","occ","vil","tal","dist","ad","benName","benRel","ration","years","inc","place","date"],page:d=>[incomePage(d)]},
 {id:"landless",title:"भूमिहीन शपथपत्र (तहसीलदार)",need:["mobile","name","apg","vil","tal","dist","place","date"],page:d=>[landlessPage(d)]},
 {id:"namechange",title:"नावात बदल (राजपत्र) शपथपत्र",need:["mobile","name","apg","altName","newName","by","age","occ","vil","dist","place","date"],page:d=>[namePage(d)]},
 {id:"vivah",title:"विवाह नोंदणी अर्ज (नमुना 'ड') व प्रमाणपत्र",need:["mobile"],page:()=>["","","",""]}];
if(window.CF)CF.attach();

/* जुन्या जतन केलेल्या फाईल्स */
function fix(r){const d=r.d;if(!Array.isArray(d.forms))d.forms=[];if(!d.vivah)d.vivah={};if(d.tal==null)d.tal="बीड"}

/* फक्त निवडलेले नमुने तयार करा */
function render(sp){if(VIEW=="dash")return;VSPLIT=!!sp;const d=cur.d,L=d.paper=="L",pv=$("pv");
 pv.style.setProperty("--mt",(+d.mt||14)+"mm");pv.style.setProperty("--pw",L?"216mm":"210mm");pv.style.setProperty("--ph",L?"356mm":"297mm");
 $("ps").textContent="@page{size:"+(L?"216mm 356mm":"A4")+";margin:0}";
 pv.innerHTML=FORMS.filter(f=>d.forms.includes(f.id)).flatMap(f=>f.page(d).map((x,i)=>`<div class="page f-${f.id}" id="pg_${f.id}${i||""}">${x}</div>`)).join("")||'<p class="hint">डावीकडून प्रपत्र निवडा.</p>';
 pv.querySelectorAll(".page:not(.f-vivah)").forEach(fit);
 if(!sp&&pv.querySelector("#pg_vansh[data-ov]"))return render(true);
 paintVivah(2,true);
 const wb=$("warn");if(wb)wb.textContent=(saveFail?["⚠ माहिती जतन होत नाही (साठवण भरली) – Backup घ्या व जुन्या फाईल्स हटवा"]:[]).concat(wr()).join(" • ")}
function paintVivah(scale,hl){const v=[...document.querySelectorAll(".page.f-vivah")];if(v.length)VIVAH.paint(v,cur.d.vivah,scale,hl)}
/* प्रिंटसाठी उच्च रिझोल्यूशन */
addEventListener("beforeprint",()=>paintVivah(4,false));addEventListener("afterprint",()=>paintVivah(2,true));


/* सुरुवात */
recs.forEach(fix);
/* वेबसाईट उघडताना कोणताही अर्ज आधीच निवडलेला नसतो */
recs.forEach(r=>r.d.forms=[]);
buildEd();draw();VIVAH.fontsLoaded(()=>paintVivah(2,true));
