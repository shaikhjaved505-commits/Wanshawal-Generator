/* नवीन अर्ज (सेवा) जोडा: नमुना बघून मजकूर लिहा, जागी {{नाव}} अशी खूण द्या → यादीत येतो, छापला जातो.
   अर्ज साठवण: या ब्राउझरमध्ये + (लॉगिन मोडमध्ये) ढगात सर्व स्टाफसाठी. नमुना फाईल साठवली जात नाही (फक्त बघण्यासाठी). */
(function(){
const LK="custom_forms_v1";
const KEYS={"नाव":"name","वडिलांचे नाव":"fa","वय":"age","जन्म वर्ष":"by","धंदा":"occ","गाव":"vil","तालुका":"tal","जिल्हा":"dist","मोबाईल":"mobile","आधार":"ad","ठिकाण":"place","दिनांक":"date","जात":"caste"};
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let list=[];try{list=JSON.parse(localStorage.getItem(LK))||[]}catch(e){}
const CF=window.CF={list,onSave:null};
const keyOf=l=>KEYS[l]||"x_"+l;
const labels=b=>{const s=[];(String(b).match(/\{\{[^}]+\}\}/g)||[]).forEach(m=>{const l=m.slice(2,-2).trim();if(l&&!s.includes(l))s.push(l)});return s};
const needOf=t=>{const n=["mobile"];labels(t.body).forEach(l=>{const k=KEYS[l];if(!k)return;if(k=="age")n.push("by");n.push(k)});return n};

/* छपाईसाठी पाने: '---' ओळ = नवे पान; '# ' = मध्यभागी ठळक शीर्षक */
CF.pages=(t,d)=>{
 const out=String(t.body).split(/\n\s*-{3,}\s*\n/).map(pg=>pg.split("\n").map(line=>{
  if(!line.trim())return '<p style="margin:0">&nbsp;</p>';
  const hd=/^#\s+/.test(line);line=line.replace(/^#\s+/,"");
  const html=E(line).replace(/\{\{([^}]+)\}\}/g,(m,l)=>v(d[keyOf(l.trim())],35));
  return hd?`<p class="c"><b>${html}</b></p>`:`<p class="${line.length>60?"in":""}">${html}</p>`}).join(""));
 if(t.sig!==false&&out.length)out[out.length-1]+=sign(d,"सही / अंगठा",d.name);
 return out};
/* मुख्य यादीसाठी जास्तीचे रकाने (नेहमीच्या यादीत नसलेले) */
CF.extras=S=>{const o=[],seen=new Set();list.filter(t=>S.includes(t.id)).forEach(t=>labels(t.body).forEach(l=>{if(KEYS[l]||seen.has(l))return;seen.add(l);o.push(["x_"+l,l])}));return o};
CF.attach=()=>{for(let i=FORMS.length-1;i>=0;i--)if(FORMS[i].custom)FORMS.splice(i,1);
 list.forEach(t=>FORMS.push({id:t.id,title:t.title,custom:true,need:needOf(t),page:d=>CF.pages(t,d)}))};
const persist=()=>{try{localStorage.setItem(LK,JSON.stringify(list))}catch(e){}if(CF.onSave)CF.onSave(list)};
CF.set=a=>{list.length=0;a.forEach(x=>list.push(x));try{localStorage.setItem(LK,JSON.stringify(list))}catch(e){}CF.attach();if(window.buildEd){buildEd();draw()}};
CF.remove=id=>{const t=list.find(x=>x.id==id);if(!t||!confirm("\""+t.title+"\" हा अर्ज यादीतून काढायचा?"))return;
 list.splice(list.indexOf(t),1);persist();cur.d.forms=cur.d.forms.filter(x=>x!=id);CF.attach();buildEd();draw()};

CF.edit=id=>{
 const old=list.find(x=>x.id==id),t=old?{...old}:{id:"c"+Math.random().toString(36).slice(2,8),title:"",sig:true,
  body:"# शपथपत्र\nमी {{नाव}}, वय {{वय}} वर्षे, राहणार {{गाव}} ता. {{तालुका}} जि. {{जिल्हा}} येथे शपथेवर लिहून देतो की, ...\nवरील माहिती सत्य व खरी आहे.\n"};
 const ov=h("div",{id:"cfm"}),card=h("div",{className:"cfc"});
 const ti=h("input",{value:t.title,placeholder:"अर्जाचे नाव (उदा. रहिवासी स्वयंघोषणापत्र)"}),
  ta=h("textarea",{value:t.body,rows:16,spellcheck:false}),
  sg=h("input",{type:"checkbox",checked:t.sig!==false}),
  view=h("div",{className:"cfv"},h("p",{className:"hint",textContent:"नमुना फाईल (PDF / फोटो) निवडा – ती इथे बाजूला दिसेल. ती साठवली जात नाही."}));
 const ins=s=>{const a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText(s,a,b,"end");ta.focus()};
 const chips=h("div",{className:"cfch"},Object.keys(KEYS).map(l=>h("button",{type:"button",textContent:l,onclick:()=>ins("{{"+l+"}}")})),
  h("button",{type:"button",className:"nw",textContent:"＋ नवा रकाना",onclick:()=>{const l=(prompt("रकान्याचे नाव (उदा. भाडे रक्कम)")||"").trim().replace(/[{}]/g,"");if(l)ins("{{"+l+"}}")}}));
 const fin=h("input",{type:"file",accept:"application/pdf,image/*",onchange:ev=>{const f=ev.target.files[0];if(!f)return;const u=URL.createObjectURL(f);view.innerHTML="";
  view.append(f.type=="application/pdf"?h("iframe",{src:u}):h("img",{src:u}))}});
 const close=()=>ov.remove();
 card.append(h("h3",{textContent:id?"अर्ज बदला":"＋ नवीन अर्ज जोडा"}),
  h("div",{className:"cfg"},
   h("div",{},h("label",{textContent:"१) अर्जाचे नाव"}),ti,
    h("label",{textContent:"२) अर्जाचा मजकूर (नमुना बघून टाइप / पेस्ट करा)"}),ta,
    h("p",{className:"hint",textContent:"बदलणाऱ्या जागी खालील बटण दाबा – ती जागा ग्राहकाच्या माहितीने आपोआप भरेल. '# ' ने सुरू होणारी ओळ = शीर्षक. '---' ओळ = नवे पान. मोठी ओळ = परिच्छेद."}),chips,
    h("label",{className:"bd tl"},sg," खाली दिनांक / ठिकाण / सही आपोआप जोडा")),
   h("div",{},h("label",{textContent:"नमुना फाईल (पाहण्यासाठी)"}),fin,view)),
  h("div",{className:"row"},
   h("button",{className:"g",textContent:"रद्द",onclick:close}),
   h("button",{textContent:"जतन करा व निवडा",onclick:()=>{
    t.title=ti.value.trim();t.body=ta.value;t.sig=sg.checked;
    if(!t.title){alert("अर्जाचे नाव लिहा");ti.focus();return}
    if(!t.body.trim()){alert("अर्जाचा मजकूर लिहा");ta.focus();return}
    const i=list.findIndex(x=>x.id==t.id);if(i>=0)list[i]=t;else list.push(t);
    persist();CF.attach();if(!cur.d.forms.includes(t.id))cur.d.forms.push(t.id);close();buildEd();draw()}})));
 ov.append(card);document.body.append(ov);ti.focus()};
})();
