/* डॅशबोर्ड: कोणत्या ग्राहकाचे कोणते प्रमाणपत्र/अर्ज कधी तयार केले; महिन्यानुसार संख्या; Excel व PDF अहवाल. */
(function(){
const MON=["जानेवारी","फेब्रुवारी","मार्च","एप्रिल","मे","जून","जुलै","ऑगस्ट","सप्टेंबर","ऑक्टोबर","नोव्हेंबर","डिसेंबर"];
const dg=s=>String(s==null?"":s).replace(/[०-९]/g,c=>"०१२३४५६७८९".indexOf(c));
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mask=a=>{a=dg(a).replace(/\D/g,"");return a.length>=4?"XXXX XXXX "+a.slice(-4):a};
const pd=t=>{const m=dg(t).match(/(\d{1,2})\D+(\d{1,2})\D+(\d{4})/);return m?{d:+m[1],m:+m[2],y:+m[3]}:null};
const F={y:"",m:"",f:"",q:"",aad:false};

/* सर्व नोंदी: प्रत्येक (ग्राहक × अर्ज × दिनांक) = एक ओळ */
function rows(){const o=[];
 recs.forEach(r=>{(r.d.hist||[]).forEach(e=>{const p=pd(e.t);if(!p)return;(e.f||[]).forEach(f=>o.push({t:e.t,p,ts:p.y*10000+p.m*100+p.d,f,u:e.u||"",id:r.id,
  name:CUST.title(r)||"",mob:dg(r.d.mobile||""),vil:r.d.vil||"",tal:r.d.tal||"",dist:r.d.dist||"",caste:r.d.caste||"",ad:dg(r.d.ad||"")}))})});
 return o.sort((a,b)=>b.ts-a.ts)}
const ok=x=>(!F.y||x.p.y==F.y)&&(!F.m||x.p.m==F.m)&&(!F.f||x.f==F.f)&&(!F.q||[x.name,x.mob,x.vil,x.tal].join(" ").toLowerCase().includes(F.q.toLowerCase()));

/* ---- Excel (.xlsx) – स्वतःचा छोटा लेखक, बाहेरची लायब्ररी नको ---- */
const te=new TextEncoder();
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=~0;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(~c)>>>0}})();
function zip(files){const parts=[],cen=[];let off=0;const u16=n=>[n&255,(n>>8)&255],u32=n=>[n&255,(n>>8)&255,(n>>16)&255,(n>>24)&255];
 files.forEach(([name,str])=>{const nb=te.encode(name),db=te.encode(str),c=CRC(db);
  const h=[0x50,0x4b,3,4,...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),...u16(0)];
  parts.push(new Uint8Array(h),nb,db);
  cen.push(new Uint8Array([0x50,0x4b,1,2,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),nb);
  off+=h.length+nb.length+db.length});
 const cl=cen.reduce((s,x)=>s+x.length,0);
 return new Blob([...parts,...cen,new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cl),...u32(off),0,0])],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"})}
const col=i=>{let s="";i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
function sheet(rs,w){return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+w.map((x,i)=>`<col min="${i+1}" max="${i+1}" width="${x}" customWidth="1"/>`).join("")+'</cols><sheetData>'+
 rs.map((r,ri)=>`<row r="${ri+1}">`+r.map((v,ci)=>{const ref=col(ci)+(ri+1),s=ri==0?' s="1"':"";
  return typeof v=="number"?`<c r="${ref}"${s}><v>${v}</v></c>`:`<c r="${ref}"${s} t="inlineStr"><is><t xml:space="preserve">${E(v)}</t></is></c>`}).join("")+"</row>").join("")+'</sheetData></worksheet>'}
function xlsx(sh){const N='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"',R='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
 return zip([["[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sh.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")+'</Types>'],
 ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
 ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8"?><workbook ${N} xmlns:r="${R}"><sheets>`+sh.map((s,i)=>`<sheet name="${E(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")+'</sheets></workbook>'],
 ["xl/_rels/workbook.xml.rels",'<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sh.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join("")+`<Relationship Id="rId${sh.length+1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
 ["xl/styles.xml",`<?xml version="1.0" encoding="UTF-8"?><styleSheet ${N}><fonts count="2"><font><sz val="11"/><name val="Nirmala UI"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Nirmala UI"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B4F8A"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
 ...sh.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheet(s.rows,s.w)])])}

/* गट: महिना × अर्ज */
function agg(list,year){const forms=[...new Set(list.map(x=>x.f))].sort(),ms=Array.from({length:12},()=>({n:0,c:new Set(),f:{}}));
 list.forEach(x=>{if(year&&x.p.y!=year)return;const m=ms[x.p.m-1];if(!m)return;m.n++;m.c.add(x.id);m.f[x.f]=(m.f[x.f]||0)+1});return{forms,ms}}
const stamp=()=>{const d=new Date(),p=n=>String(n).padStart(2,"0");return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())};
function exportXlsx(list,year){
 const H=["क्र.","दिनांक","ग्राहकाचे नाव","मोबाईल","गाव","तालुका","जिल्हा","जात",...(F.aad?["आधार क्रमांक"]:["आधार (झाकलेला)"]),"प्रमाणपत्र / अर्ज","नोंद करणारा"];
 const r1=[H,...list.map((x,i)=>[i+1,x.t,x.name,x.mob,x.vil,x.tal,x.dist,x.caste,F.aad?x.ad:mask(x.ad),x.f,x.u])];
 const a=agg(list,year||new Date().getFullYear()),r2=[["महिना","एकूण प्रमाणपत्रे","एकूण ग्राहक",...a.forms],...a.ms.map((m,i)=>[MON[i],m.n,m.c.size,...a.forms.map(f=>m.f[f]||0)]),["एकूण",a.ms.reduce((s,m)=>s+m.n,0),new Set(list.filter(x=>x.p.y==(year||new Date().getFullYear())).map(x=>x.id)).size,...a.forms.map(f=>a.ms.reduce((s,m)=>s+(m.f[f]||0),0))]];
 const b=xlsx([{name:"सेवा यादी",rows:r1,w:[6,12,28,14,18,14,14,14,18,46,14]},{name:"महिन्यानुसार "+(year||new Date().getFullYear()),rows:r2,w:[14,16,14,...a.forms.map(()=>24)]}]);
 const u=URL.createObjectURL(b),l=document.createElement("a");l.href=u;l.download="सेवा-अहवाल-"+stamp()+".xlsx";document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),3000)}

function exportPdf(){const ps=document.getElementById("ps"),old=ps.textContent;ps.textContent="@page{size:A4 landscape;margin:10mm}";
 document.body.classList.add("p-dash");const done=()=>{document.body.classList.remove("p-dash");ps.textContent=old;removeEventListener("afterprint",done)};
 addEventListener("afterprint",done);const o=document.title;document.title="सेवा अहवाल "+stamp();window.print();document.title=o}

/* ---- पडदा ---- */
function draw(){
 const all=rows(),box=document.getElementById("dash"),years=[...new Set(all.map(x=>x.p.y))].sort((a,b)=>b-a),forms=[...new Set(all.map(x=>x.f))].sort();
 if(!F.y&&years.length)F.y=String(years[0]);
 const list=all.filter(ok),yr=+F.y||new Date().getFullYear(),a=agg(all.filter(x=>(!F.f||x.f==F.f)&&(!F.q||[x.name,x.mob,x.vil,x.tal].join(" ").toLowerCase().includes(F.q.toLowerCase()))),yr);
 const mx=Math.max(1,...a.ms.map(m=>m.n)),now=new Date(),cm=now.getMonth()+1,cy=now.getFullYear();
 const thisM=all.filter(x=>x.p.y==cy&&x.p.m==cm).length,today=all.filter(x=>x.p.y==cy&&x.p.m==cm&&x.p.d==now.getDate()).length;
 const sel=(k,opts,ph)=>`<select data-k="${k}"><option value="">${ph}</option>${opts.map(([v,t])=>`<option value="${E(v)}"${String(F[k])==String(v)?" selected":""}>${E(t)}</option>`).join("")}</select>`;
 const shown=list.slice(0,300);
 box.innerHTML=`<div class="dh"><h1>📊 सेवा डॅशबोर्ड</h1><div class="dbt"><button id="dx">⬇ Excel</button><button id="dp" class="g">⬇ PDF / प्रिंट</button></div></div>
 <div class="dnote">ही माहिती प्रिंट / PDF केलेल्या नोंदींवरून येते (प्रत्येक ग्राहकासाठी एका दिवशी एक अर्ज एकदाच मोजला जातो).</div>
 <div class="dk"><div><b>${all.length}</b><span>एकूण नोंदी</span></div><div><b>${new Set(all.map(x=>x.id)).size}</b><span>एकूण ग्राहक</span></div><div><b>${thisM}</b><span>या महिन्यात</span></div><div><b>${today}</b><span>आज</span></div></div>
 <div class="df no-p">${sel("y",years.map(y=>[y,y]),"सर्व वर्षे")}${sel("m",MON.map((m,i)=>[i+1,m]),"सर्व महिने")}${sel("f",forms.map(f=>[f,f]),"सर्व अर्ज")}<input data-k="q" type="search" placeholder="🔍 नाव / मोबाईल / गाव" value="${E(F.q)}"><label class="bd tl"><input type="checkbox" data-k="aad"${F.aad?" checked":""}> Excel मध्ये पूर्ण आधार क्रमांक</label></div>
 <h2>महिन्यानुसार (${yr})</h2>
 <div class="dm">${a.ms.map((m,i)=>`<div class="mc"><div class="mb" style="height:${Math.round(m.n/mx*100)}%"><i>${m.n||""}</i></div><span>${MON[i].slice(0,3)}</span></div>`).join("")}</div>
 <div class="dt"><table><tr><th>महिना</th><th>एकूण</th><th>ग्राहक</th>${a.forms.map(f=>`<th>${E(f)}</th>`).join("")}</tr>${a.ms.map((m,i)=>`<tr><td>${MON[i]}</td><td><b>${m.n}</b></td><td>${m.c.size}</td>${a.forms.map(f=>`<td>${m.f[f]||""}</td>`).join("")}</tr>`).join("")}
 <tr class="tot"><td>एकूण</td><td>${a.ms.reduce((s,m)=>s+m.n,0)}</td><td></td>${a.forms.map(f=>`<td>${a.ms.reduce((s,m)=>s+(m.f[f]||0),0)}</td>`).join("")}</tr></table></div>
 <h2>ग्राहकनिहाय नोंदी (${list.length})</h2>
 <div class="dt"><table><tr><th>क्र.</th><th>दिनांक</th><th>ग्राहक</th><th>मोबाईल</th><th>गाव</th><th>तालुका</th><th>प्रमाणपत्र / अर्ज</th><th>नोंद करणारा</th></tr>
 ${shown.map((x,i)=>`<tr><td>${i+1}</td><td>${E(x.t)}</td><td>${E(x.name)}</td><td>${E(x.mob)}</td><td>${E(x.vil)}</td><td>${E(x.tal)}</td><td>${E(x.f)}</td><td>${E(x.u)}</td></tr>`).join("")||'<tr><td colspan="8" class="em">अजून नोंदी नाहीत. अर्ज प्रिंट / PDF केल्यावर इथे दिसतील.</td></tr>'}</table>
 ${list.length>shown.length?`<p class="hint">पहिल्या ${shown.length} नोंदी दाखवल्या; Excel मध्ये सर्व ${list.length} येतील.</p>`:""}</div>`;
 box.querySelectorAll("[data-k]").forEach(el=>{const k=el.dataset.k;el[k=="q"?"oninput":"onchange"]=()=>{F[k]=el.type=="checkbox"?el.checked:el.value;if(k=="aad")return;const pos=el.selectionStart;draw();if(k=="q"){const n=box.querySelector('[data-k="q"]');n.focus();n.setSelectionRange(pos,pos)}}});
 box.querySelector("#dx").onclick=()=>exportXlsx(list,+F.y||0);box.querySelector("#dp").onclick=exportPdf}
window.DASH={open(){setView("dash");draw()}};
})();
