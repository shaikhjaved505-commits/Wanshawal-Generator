/* विवाह नोंदणी अर्ज (नमुना ड व इ) — मूळ ऑफलाइन अर्जातील रचना व छपाई कोड */
(function(){
"use strict";
const EMBLEM = "data:image/png;base64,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";
const PW=612, PH=792;
const FONT='"Noto Sans Devanagari","Mukta","Nirmala UI",sans-serif';
const INK='#000';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

let S={}; const IMGS={};
const MRN='०१२३४५६७८९';
const mr=s=>String(s).replace(/[0-9]/g,d=>MRN[d]);
let wh='';
for(let i=1;i<=3;i++){
  wh+=`<details class="w" ${i===1?'open':''}><summary>साक्षीदार ${mr(i)}</summary><div class="grid">
  <label class="f c3"><span>नाव (इंग्रजीत) <span class="en">Name</span></span><input data-k="wit${i}_en"></label>
  <label class="f c3"><span>नांव (मराठीत) <span class="en">आपोआप भरते</span></span><input data-k="wit${i}_mr"></label>
  <label class="f c3"><span>आधार क्रमांक</span><input data-k="wit${i}_uid" inputmode="numeric" maxlength="14" placeholder="१२ अंक"></label>
  <label class="f c3"><span>विवाहित जोडप्याशी नाते (असल्यास)</span><input data-k="wit${i}_rel"></label>
  <label class="f c6"><span>पत्ता <span class="en">वराच्या पत्त्याप्रमाणे भरते</span></span><input data-k="wit${i}_addr"></label>
  <label class="f c6"><span>व्यवसाय आणि कार्यालयाचा पत्ता</span><input data-k="wit${i}_occ"></label>
  <div class="f c6"><span style="font-weight:500;font-size:15px">फोटो</span>
  <div class="photo"><div class="thumb" data-thumb="wit${i}_photo"></div><input type="file" accept="image/*" data-photo="wit${i}_photo"><button type="button" data-clearphoto="wit${i}_photo">काढा</button></div></div>
  </div></details>`;
}


/* ---------- helpers ---------- */
const v=k=>(S[k]||'').toString().trim();
const digits=k=>v(k).replace(/\D/g,'').slice(0,12);
function dp(iso){ if(!iso) return null; const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso); return m?{y:m[1],m:m[2],d:m[3]}:null; }
const dmy=iso=>{const p=dp(iso); return p?`${p.d}/${p.m}/${p.y}`:'';};
function ageOn(dob,on){
  const a=dp(dob), b=dp(on); if(!a||!b) return null;
  let y=+b.y-+a.y, m=+b.m-+a.m; if(+b.d<+a.d) m--; if(m<0){y--;m+=12;}
  return y<0?null:{y,m};
}
const join=(...a)=>a.filter(Boolean).join(' ');
function fullEn(p){ return join(v(p+'_name_en'),v(p+'_fat_en'),v(p+'_sur_en')); }
function fullMr(p){ return join(v(p+'_name_mr'),v(p+'_fat_mr'),v(p+'_sur_mr')) || fullEn(p); }

/* ---------- typed recreation of the printed form (all coords in pt, y = baseline) ---------- */
const FE='"Carlito","Tiro Devanagari Marathi",sans-serif';
const FM='"Noto Sans Devanagari","Carlito",sans-serif';
const TOK={};
const FMB='"Noto Sans Devanagari","Carlito",sans-serif';
const FA='"Arimo","Noto Sans Devanagari",sans-serif';
const FAM='"Noto Sans Devanagari","Arimo",sans-serif';
const EMB=new Image(); EMB.src=EMBLEM;

function drawStatic(g,p){
  g.fillStyle='#000'; g.strokeStyle='#000'; g.textBaseline='alphabetic';
  const t=(x,y,s,font,size,o={})=>{
    g.font=(o.w?o.w+' ':'')+size+'px '+font;
    if(o.j){ // justify between x and o.j
      const words=s.split(' '); const tw=words.reduce((a,w)=>a+g.measureText(w).width,0);
      const gap=(o.j-x-tw)/(words.length-1); let cx=x; g.textAlign='left';
      for(const w of words){ g.fillText(w,cx,y); cx+=g.measureText(w).width+gap; }
      return;
    }
    g.textAlign=o.a==='c'?'center':o.a==='r'?'right':'left'; g.fillText(s,x,y); g.textAlign='left';
  };
  const E=(x,y,s,o={})=>t(x,y,s,FE,o.size||11,o);
  const EB=(x,y,s,o={})=>t(x,y,s,FE,o.size||11,{...o,w:'bold'});
  const M=(x,y,s,o={})=>t(x,y,s,FM,o.size||10.3,o);
  const rec=(key,x,y,s,font,size,words,w)=>{ t(x,y,s,font,size,{w}); TOK[key]=words.map(wd=>{ const i=s.indexOf(wd); const x0=x+g.measureText(s.slice(0,i)).width; return {x0,x1:x0+g.measureText(wd).width,y:y-size*0.3}; }); };
  const MB=(x,y,s,o={})=>t(x,y,s,FMB,o.size||10.5,{...o,w:'600'});
  const A=(x,y,s,o={})=>t(x,y,s,FA,o.size||11.2,o);
  const AM=(x,y,s,o={})=>t(x,y,s,FAM,o.size||12.2,o);
  const col=(x,y)=>E(x,y,':');
  const dots=(x0,x1,y,step=2.75,r=0.5)=>{ y+=0.8; for(let x=x0+r;x<=x1-r;x+=step){ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } };
  const ln=(x0,x1,y,w=0.75)=>{ g.lineWidth=w; g.beginPath(); g.moveTo(x0,y); g.lineTo(x1,y); g.stroke(); };
  const rc=(x0,y0,x1,y1,w=0.9)=>{ g.lineWidth=w; g.strokeRect(x0,y0,x1-x0,y1-y0); };
  const bx=(x0,x1,y0,y1,n=12,w=0.8)=>{ rc(x0,y0,x1,y1,w); const bw=(x1-x0)/n; g.lineWidth=w*0.9; for(let i=1;i<n;i++){ g.beginPath(); g.moveTo(x0+bw*i,y0); g.lineTo(x0+bw*i,y1); g.stroke(); } };
  const field=(x,y,x1,yd)=>{ col(x,y); dots(x+4,x1,yd); };

  if(p===0){
    EB(321.5,45,'FORM ‘D’  /  नमुना ‘ड’',{a:'c',size:10.5});
    EB(321.5,60,'MEMORANDUM OF MARRIAGE',{a:'c',size:12});
    MB(321.5,74,'विवाहाचे ज्ञापन',{a:'c',size:12});
    E(321.5,88.5,'[See Section 6 and rule 5 / पहा कलम ६ आणि नियम ५]',{a:'c',size:10.5});

    E(95,116,'1.'); E(109,116,'Date of Marriage'); M(109,129,'विवाहाचा दिनांक'); field(296,116,460,114.8); col(296,129);
    EB(95,153,'2.'); E(109,153,'Place of Marriage ( With full Particulars)'); M(109,166,'विवाहाचे ठिकाण (संपूर्ण तपशिलासह)'); field(296,153,463,152); col(296,166);
    E(95,189.5,'3.'); E(109,189.5,'Personal law according to which the'); field(296,189.5,463,188.2);
    E(113,203,'marriage between the parties was solemnized'); M(109,216.5,'पक्षकारांमधील विवाह ज्या व्यक्तिगत कायद्यान्वये :'); M(109,229.5,'विधी संपन्न झाला तो कायदा');

    E(95,268,'4.'); EB(109,268,'Details of Husband / वराची संपुर्ण माहिती');
    E(116,294,'a)'); E(132,294,'Full Name of'); E(132,307.5,'the Husband');
    ln(197,272.5,297.8); ln(295.5,381,297.8); ln(410,485.5,297.5);
    E(234.5,307,'Surname',{a:'c',size:8}); E(338,307,'Name',{a:'c',size:8}); E(447.5,307,'Father Name',{a:'c',size:8});
    M(125,328,'पतीचे संपूर्ण'); M(125,341,'नांव');
    ln(197.5,272.5,330); ln(297.8,381.2,329.5); ln(405.8,489.5,329.2);
    M(234.8,340,'आडनाव',{a:'c',size:8}); M(339.5,340,'नाव',{a:'c',size:8}); M(447.6,340,'वडिलांचे नाव',{a:'c',size:8});
    rc(503,265,572,332.5); E(537.5,301,'Photo of',{a:'c',size:10.5}); E(537.5,315,'Husband',{a:'c',size:10.5});
    E(128,358.5,'UID No.',{size:10.5}); M(128,369.5,'आधार क्र.',{size:8});
    bx(191.2,410.8,348,371.5);
    rc(504.5,348.8,572.5,379); E(538.5,367,'Thumb',{a:'c',size:10.5});

    E(113,397,'b)'); E(130,397,'Other Name/s (if any) Which the'); field(297,397,464,394.2);
    E(130,410.5,'husband known'); M(130,425,'पतीला दुसऱ्या नावाने (कोणतेही असल्यास) :'); dots(308.8,469.8,421.2);
    M(130,437.5,'ओळखत असल्यास ते नांव / ती नावे');
    E(113,461,'c)'); E(130,461,'Religion (i) By Birth'); field(297,461,464,458.2);
    E(170,474.5,'(ii) By adoption (if any)'); field(297,474.5,465,471.8);
    M(130,497.5,'धर्म ( १ ) जन्माने'); col(299,497.5);
    M(152,511,'( २ ) दुसरा धर्म स्वीकारला असल्यास (कोणताही असल्यास) :');
    E(114,535,'d)'); E(130,535,'Age as on the date of'); col(299,535); dots(305,372,531.2); E(376,534,'Years'); dots(403,452,531.2); E(452.5,534,'Months');
    E(130,549,'Solemnization of marriage');
    M(130,562,'विवाह विधी ज्या तारखेस संपन्न'); col(299,562); dots(302,372,559.8); M(380,561,'वर्ष'); dots(397,457.5,559); M(462,561,'महिना');
    M(130,575.5,'झाला असेल त्या तारखेस असलेले वय');
    E(115,599,'e)'); E(131,599,'Occupation along with'); field(299,599,466,595.2);
    E(131,612.5,'Office address.'); M(131,625.5,'व्यवसाय कार्यालयाच्या पत्त्यासह'); field(299,625.5,465,622.8);
    EB(115,650,'f)'); E(132,650,'Status at the time of marriage'); col(300,650); rec('hE',333.5,647,'Unmarried / Widower / Divorced',FE,11,['Unmarried','Widower','Divorced']);
    M(132,662,'विवाहाच्या वेळची स्थिती'); col(300,662); rec('hM',334,660,'अविवाहीत / विधुर / घटस्फोटित',FM,10.3,['अविवाहीत','विधुर','घटस्फोटित']);
    E(115,686,'g)'); E(132,686,'Full address of the husband'); field(300,686,467.5,681.5);
    M(132,699,'पतीचा संपूर्ण पत्ता'); field(300,699,466.2,695.2);
    E(116,722,'h)'); E(133,722,'Signeture of the Husband'); field(301,722,467.8,718);
    E(133,735.5,'With date'); M(133,749,'पतीची तारखेस स्वाक्षरी'); col(302,749);
  }

  if(p===1){
    E(95,44.5,'5.'); EB(122,44.5,'Details of Wife / वधुची संपुर्ण माहिती');
    E(113,57.5,'a)'); E(129,57.5,'Full Name of'); E(129,71,'the Wife');
    ln(198,273,63.2); ln(296,383.8,63.6); ln(410.8,486.5,64.2);
    E(235.5,72,'Surname',{a:'c',size:8.5}); E(340,73,'Name',{a:'c',size:8.5}); E(448.6,74,'Father Name',{a:'c',size:8.5});
    M(125,90,'पत्नीचे संपूर्ण'); M(125,103,'नांव');
    ln(197.8,273,94.6); ln(297.8,381.2,95.2); ln(406.2,490.5,96);
    M(235.4,105,'आडनाव',{a:'c',size:8}); M(339.5,105.5,'नाव',{a:'c',size:8}); M(448.4,106,'वडिलांचे नाव',{a:'c',size:8});
    rc(507,55.5,572.5,123); E(539.8,93.5,'Photo of',{a:'c',size:10.5}); E(539.8,107.5,'Wife',{a:'c',size:10.5});
    rc(507,129.8,572.5,160.5); E(539.8,156,'Thumb',{a:'c',size:10.5});
    E(128,123,'UID No.',{size:10.5}); M(128,134,'आधार क्र.',{size:8});
    bx(191.2,411,112.8,135.8);
    E(115,160.5,'b)'); E(128,160.5,'Other names /s (if any) by'); field(297,160.5,464,159.5);
    E(128,174,'Which the wife is known'); M(128,187.5,'पत्नीला दुसऱ्या नावाने (काणतेही असल्यास):'); dots(304,462.2,186.8);
    M(128,200,'ओळखत असल्यास ते नांव / नावे');
    E(113,224.5,'c)'); E(128,224.5,'Religion (i) By Birth'); field(297,224.5,463.8,223.8);
    E(167,238.5,'(ii) By adoption (if any)');
    M(128,251.5,'धर्म'); M(162,251.5,'( १ ) जन्माने'); field(297,251.5,467,251.2);
    M(162,265.5,'( २ ) इतर धर्म स्वीकारला असल्यास (कोणताही असल्यास) :');
    E(111,289,'d)'); E(128,289,'Age as on the date of'); col(297,289); dots(303,357,286.8); E(359.5,289,'Years'); dots(386,434,286.8); E(438,290,'Months');
    E(128,303.5,'Solemnization of marriage');
    M(128,316.5,'विवाह विधी ज्या तारखेस संपन्न'); col(297,316.5); dots(302,357,315.2); M(362,316,'वर्ष'); dots(381,432.2,315.5); M(437,316.5,'महिना');
    M(128,329.5,'झाला असेल त्या तारखेस असलेले वय');
    E(111,350,'e)'); E(131,350,'Status at the time of marriage'); col(297,350); rec('wE',329.5,349.5,'Unmarried / Widow / Divorced',FE,11,['Unmarried','Widow','Divorced']);
    M(128,362.5,'विवाहाच्या वेळची स्थिती'); col(297,362.5); rec('wM',334,362,'अविवाहीत / विधवा / घटस्फोटीत',FM,10.3,['अविवाहीत','विधवा','घटस्फोटीत']);
    E(111,382.5,'f)'); E(128,382.5,'Full address of the wife before'); field(297,382.5,463.2,381);
    E(128,396,'of at the time of marriage'); M(128,409.5,'विवाहाच्या पूर्वीचा अथवा वेळचा'); field(297,409.5,466.5,408.5);
    M(128,422.5,'पत्नीचा पुर्ण पत्ता');
    E(111,443.5,'g)'); E(128,443.5,'Signeture of the wife with date'); field(297,443.5,463.2,442);
    M(128,456.5,'पत्नीची तारखेस स्वाक्षरी'); field(297,456.5,466.2,455.8);
    E(93,480,'6.'); EB(128,480,'Witness / साक्षीदार');
    witness(1,{y:503.5,dn:502.2,mr:527,dm:525.8,uid:[228.2,472.5,539.5,562.2],uy:550,ad:577.5,dad:576,pa:600.5,dpa:599.2,oc:624.5,doc:623,om:648,dom:646.2,re:670.5,rm:684,drm:682.2,sg:707.5,dsg:705.5,sm:720.5,
      nx1:486.5,mx1:474,ax1:479,pax1:479.5,ox1:424.2,omx1:422.5,sx1:424.2,ph:[491,518.5,563.2,585],th:[491,588.8,563.2,623]});
  }

  if(p===2){
    witness(2,{y:45.5,dn:44.5,mr:65.5,dm:64.5,uid:[230.2,474.5,74.2,96],uy:83,ad:112.5,dad:111.2,pa:126,dpa:125,oc:146,doc:144.8,om:160,dom:158.5,re:180,dre:178.8,rm:194,sg:207.5,dsg:206,sm:220.5,
      nx1:488.8,mx1:476.2,ax1:480.8,pax1:481.5,ox1:426,omx1:424.2,rx1:425.8,sx1:425.8,ph:[492.5,58.5,565.2,126.5],th:[492.5,130.2,565.2,164.8]});
    witness(3,{y:240,dn:238.8,mr:259.5,dm:258.2,uid:[229.2,474,272,293.5],uy:282,ad:309.5,dad:308.8,pa:323.5,dpa:322.5,oc:343,doc:342.5,om:357.5,dom:356.2,re:376.5,dre:375.8,rm:390.5,sg:404,dsg:402.5,sm:417,
      nx1:488,mx1:475.5,ax1:480,pax1:480.8,ox1:425.2,omx1:423.8,rx1:425.2,sx1:425.5,ph:[492,251.8,564.8,319.2],th:[492,323,564.8,357.5]});
    E(95,437.5,'7.'); E(128,437.5,'Priest / पुरोहित');
    E(132,451.5,'a) Name of the Priest'); field(263,451.5,516.2,449.8); M(142,464.5,'पुरोहिताचे नांव'); col(263,464.5);
    E(132,478.5,'b) Full Address'); field(263,478.5,516,476.8); M(137,491.5,'पूर्ण पत्ता'); col(263,491.5);
    E(132,506,'c) Religion  /  धर्म'); field(263,506,516,503.8);
    E(132,522.5,'d) Age  /  वय'); field(263,522.5,392,520.5);
    E(132,539,'e) Signature with date'); field(263,539,392,536.8); M(142,551.5,'तारखेसह स्वाक्षरी'); col(263,551.5);
    E(95,566,'8. Documents presented along with this Memorandum :');
    E(128,579.5,'1)'); dots(143.8,266,577.8); E(330,579.5,'4)'); dots(344,466,577);
    E(128,600,'2)'); dots(140,264,598.2); E(330,600,'5)'); dots(344,466,597.2);
    E(128,621,'3)'); dots(140,264,619); E(330,621,'6)'); dots(344,466,618.2);
    rec('nr',96,648,'❖ सदर विवाहाची नोद वराकडे / वधुकडे करण्यात आलेली नाही (नको असलेले खोडावे)',FMB,10.6,['वराकडे','वधुकडे'],'600');
    E(95,668,'9. Date of  Submission to registrar'); field(297,668,426.5,665.8);
    M(107,680.5,'निबंधकाकडे सादर केल्याचा दिनांक'); col(297,680.5);
    t(95,698.5,'N.B. :',FE,9.8,{w:'bold'});
    E(123,698.5,'Any person making any statement or declaration in the memorandum which is false in any material particular or',{size:9.8,j:551});
    E(95,710,'submits any documents which he/she known or has reason to believe to be false shall be liable for penal action under',{size:9.8,j:551});
    E(95,721.5,'section 12',{size:9.8});
    t(95,733,'टिप :',FM,9.8,{w:'bold'});
    M(118,733,'कोणत्याही व्यक्तीने ज्ञापनामध्ये केलेले विधान किंवा प्रतिज्ञापत्र जे खोटे असेल अथवा सादर केलेला कोणताही दस्तऐवज, जे खोटे',{size:9.6,j:551});
    M(95,745,'असल्याचे त्याला / तिला माहित असेल अथवा जे खोटे असल्याचे मानण्यास कारण असेल, तो / ती व्यक्ती कलम १२ अन्वये दंडनीय',{size:9.6,j:551});
    M(95,757,'कारवाईस पात्र ठरेल.',{size:9.6});
  }

  if(p===3){
    rc(52.5,23.5,563,768.5,1.4);
    rc(81.8,33.5,140,99.2); AM(110.9,63,'वराचा',{a:'c',size:10}); AM(110.9,78.5,'फोटो',{a:'c',size:10});
    rc(468,34.2,526.2,100.2); AM(497.1,63.5,'वधुचा',{a:'c',size:10}); AM(497.1,79,'फोटो',{a:'c',size:10});
    if(EMB.complete && EMB.naturalWidth) g.drawImage(EMB,294.2,34.5,33.6,43);
    t(312,93.5,'महाराष्ट्र शासन',FMB,15.5,{a:'c',w:'600'});
    t(312,110.5,'GOVERNMENT OF MAHARASHTRA',FA,9.6,{a:'c',w:'bold'});
    AM(149,127.5,'विवाह नोंदणी कार्यालय',{size:13.5}); dots(280,476.2,125.5,3.1,0.55);
    A(146,150.5,'Marriage Registion Office'); dots(272,480,149.5,3.1,0.55);
    AM(149,172,'तालुका',{size:13.5}); dots(181.2,271,170.2,3.1,0.55); AM(278,172,'जिल्हा',{size:13.5}); dots(313.2,397,170.2,3.1,0.55); AM(397.5,172,', महाराष्ट्र, भारत',{size:13.5});
    A(146,195,'Taluka'); dots(186,252,193.2,3.1,0.55); A(256,195,'District'); dots(293,381,193.2,3.1,0.55); A(381.2,195,', Maharashtra, India');
    ln(88.5,522,202,1.2);
    t(312,215.5,'नमुना-‘इ’/Form ‘E’',FMB,9.6,{a:'c',w:'600'});
    t(312,238,'विवाह नोंदणीचे प्रमाणपत्र',FMB,19.5,{a:'c',w:'600'});
    t(312,259,'Certificate of Registration of Marriage',FA,13.6,{a:'c',w:'bold'});
    AM(312,271.5,'[पहा कलम ६(१) आणि नियम ५/See Section 6(1) and Rule 5]',{a:'c',size:7.6});
    AM(93,300.5,'प्रमाणित करण्यात येते की, पतीचे नांव'); dots(277,537.5,298.3,3.1,0.55);
    AM(93,319.5,'आधार'); AM(139,319.5,'क्र.'); bx(165.8,327.5,311,324,12,0.8); AM(337,319.5,'राहणार :'); dots(380,538,316.6,3.1,0.55);
    dots(94.8,216.8,335.8,3.1,0.55); AM(223,338,'आणि पत्नीचे नांव :'); dots(315,538,335.3,3.1,0.55);
    AM(93,357,'आधार'); AM(139,357,'क्र.'); bx(163.8,325.8,347,359.8,12,0.8); AM(339,357,'राहणार'); dots(378,538.8,353.8,3.1,0.55);
    dots(94.2,216,372.8,3.1,0.55); AM(220,375,'यांचा विवाह दिनांक'); dots(306,333,372.8,3.1,0.55); AM(335,375,'/'); dots(340,356,372.8,3.1,0.55); AM(358.5,375,'/२०'); dots(377.5,398.5,372.8,3.1,0.55); AM(401.5,375,'रोजी'); dots(435,538.8,372.5,3.1,0.55);
    dots(94.5,216.2,392,3.1,0.55); AM(222,394,'(ठिकाणी) येथे विधी संपन्न झाला. त्याची महाराष्ट्र विवाह मंडळाचे',{j:539});
    AM(93,412.5,'विनियमन आणि विवाह नोंदणी अधिनियम, १९९८ अन्वये ठेवण्यात आलेल्या नोंदवही च्या खंड',{j:539});
    AM(93,431,'क्रमांक'); dots(126,150,428.8,3.1,0.55); AM(157,431,'च्या अनुक्रमांक'); dots(224,272,428.8,3.1,0.55); AM(279,431,'वर दिनांक'); dots(326,347,428.8,3.1,0.55); AM(349.5,431,'/'); dots(355,374,428.8,3.1,0.55); AM(377,431,'/२०'); dots(396,417,428.8,3.1,0.55); AM(424.5,431,'रोजी माझ्याकडून नोंदणी',{j:539});
    AM(93,449.5,'करण्यात आली आहे.');
    A(93,484.5,'Certified that  Marriage between, Husband’s name:'); dots(353,538,482.2,2.9,0.5);
    A(93,500,'UID'); A(125,500,'No.'); bx(152,314,489,502,12,0.8); A(323,500,'Residing at'); dots(382,538,497,2.9,0.5);
    dots(94,252.5,513,2.9,0.5); A(261,515,'and  Wife’s  name'); dots(352.5,540,511.8,2.9,0.5);
    A(93,530,'UID'); A(125,530,'No.'); bx(151.3,313.3,519,532.5,12,0.8); A(321,530,'Residing at'); dots(380,538,527.3,2.9,0.5);
    dots(94,357,543,2.9,0.5); A(359,545,'Solemnized  on'); dots(438,459.5,543,2.9,0.5); A(460.5,545,'/'); dots(464.5,482.5,543,2.9,0.5); A(483.5,545,'/20'); dots(502,523,543,2.9,0.5); A(532,545,'at');
    dots(94,300,558,2.9,0.5); A(301,560,'(place) is Registered by me on'); dots(456,479.5,558,2.9,0.5); A(480.5,560,'/'); dots(484.5,505,558,2.9,0.5); A(506,560,'/20'); dots(524.5,540,558,2.9,0.5);
    A(93,575,'at Serial No:'); dots(162,200,573.3,2.9,0.5); A(205,575,'of  Volume'); dots(264,307.5,573.3,2.9,0.5); A(313,575,'of register of Marriages maintained under the',{j:541});
    A(93,590.5,'Maharashtra Regulation of Marriage Bureaus and Registration of Marriages Act,1998.');
    g.lineWidth=0.9; g.beginPath(); g.ellipse(289,701,40,22.5,0,0,7); g.stroke();
    t(289,705,'SEAL',`"Times New Roman","Tinos",serif`,9.5,{a:'c'});
    A(95,705,'Place:'); A(95,719.5,'Date  :');
    A(393.5,688.5,'Signature'); A(394.5,702.5,'Registrar of Marriages'); A(393.5,717,'Marriage Office,'); dots(474,532,713.8,2.9,0.5);
  }

  function witness(n,c){
    const P=n===1?1:2;
    E(95,c.y,n+')'); E(128,c.y,'i) Name'); field(297,c.y,c.nx1,c.dn);
    M(138,c.mr,'नांव'); field(297,c.mr,c.mx1,c.dm);
    E(n===1?133:134,c.uy,'UID No.',{size:10.5}); M(n===1?133:134,c.uy+11,'आधार क्र.',{size:8});
    bx(...c.uid);
    rc(c.ph[0],c.ph[1],c.ph[2],c.ph[3]); const cx=(c.ph[0]+c.ph[2])/2, cy=(c.ph[1]+c.ph[3])/2;
    E(cx,cy-9.5,'Photo of',{a:'c',size:10.5}); E(cx,cy+4.5,'Witness',{a:'c',size:10.5}); E(cx,cy+18,String(n),{a:'c',size:10.5});
    rc(c.th[0],c.th[1],c.th[2],c.th[3]); E((c.th[0]+c.th[2])/2,(c.th[1]+c.th[3])/2+4,'Thumb',{a:'c',size:10.5});
    E(127,c.ad,'ii) Adress'); field(297,c.ad,c.ax1,c.dad);
    M(142,c.pa,'पत्ता'); field(297,c.pa,c.pax1,c.dpa);
    E(127,c.oc,'iii) Occupation and office address'); field(297,c.oc,c.ox1,c.doc);
    M(142,c.om,'व्यवसाय आणि कार्यालयाचा पत्ता'); field(297,c.om,c.omx1,c.dom);
    E(127,c.re,'iv) Relation (if any)'); col(297,c.re); if(c.dre!==undefined) dots(301,c.rx1,c.dre);
    M(142,c.rm,'विवाहीत जोडप्याशी असलेले नाते (कोणतेही असल्यास) :'); if(c.drm!==undefined) dots(362,485.5,c.drm);
    E(127,c.sg,'v) Signature with date'); field(297,c.sg,c.sx1,c.dsg);
    M(142,c.sm,'तारखेसह स्वाक्षरी'); col(297,c.sm);
  }
}

/* ---------- layout spec: page coords in points, y = baseline from top ---------- */
const DY=-1.3;
function adj(s){ let [x,y,w]=s; if(x>=295&&x<=311){ x+=5; w-=5; } return [x,y+DY,w]; }
function T(p,x,y,w,val,keys,o={}){ return {t:'flow',p,segs:[adj([x,y,w])],val,keys,size:o.size||9.5,align:o.align||'left'}; }
function C(p,cx,y,w,val,keys,o={}){ return {t:'flow',p,segs:[[cx-w/2,y+DY,w]],val,keys,size:o.size||9.5,align:'center'}; }
function F(p,segs,val,keys,o={}){ return {t:'flow',p,segs:segs.map(adj),val,keys,size:o.size||9.5,align:'left'}; }
function B(p,x0,x1,y0,y1,val,keys){ return {t:'boxes',p,x0,x1,y0,y1,val,keys}; }
function X(p,x0,x1,y,on,keys){ return {t:'strike',p,x0,x1,y,on,keys}; }
function K(p,tok,i,on,keys){ return {t:'strike',p,tok,i,on,keys}; }
function P(p,x0,y0,x1,y1,key){ return {t:'photo',p,x0,y0,x1,y1,key,keys:[key]}; }

function items(){
  const L=[];
  const md=dp(S.mDate);
  const hA=ageOn(S.h_dob,S.mDate), wA=ageOn(S.w_dob,S.mDate);
  const st=(k,i)=>S[k]!==undefined && S[k]!=='' && String(S[k])!==String(i);
  /* page 1 — Form D, husband */
  L.push(T(0,300,113,160,dmy(S.mDate),['mDate']));
  L.push(F(0,[[300,150.5,165],[300,163.5,165]],v('mPlace'),['mPlace'],{size:9}));
  L.push(T(0,300,186.5,166,v('pLaw'),['pLaw'],{size:9}));
  L.push(C(0,234.5,295.5,78,v('h_sur_en'),['h_sur_en']));
  L.push(C(0,338,295.5,88,v('h_name_en'),['h_name_en']));
  L.push(C(0,447.5,295.5,78,v('h_fat_en'),['h_fat_en']));
  L.push(C(0,234.8,327.5,78,v('h_sur_mr'),['h_sur_mr']));
  L.push(C(0,339.5,327.5,86,v('h_name_mr'),['h_name_mr']));
  L.push(C(0,447.6,327.5,84,v('h_fat_mr'),['h_fat_mr']));
  L.push(B(0,191.2,410.8,348,371.5,digits('h_uid'),['h_uid']));
  L.push(F(0,[[300,392.5,164],[310,419.5,160]],v('h_other'),['h_other']));
  L.push(T(0,300,456.5,165,v('h_rel_birth'),['h_rel_birth']));
  L.push(T(0,300,470,165,v('h_rel_adopt'),['h_rel_adopt']));
  L.push(C(0,338,529.5,62,hA?String(hA.y):'',['h_dob','mDate']));
  L.push(C(0,428,529.5,50,hA?String(hA.m):'',['h_dob','mDate']));
  L.push(C(0,336,558,64,hA?mr(hA.y):'',['h_dob','mDate']));
  L.push(C(0,427,558,56,hA?mr(hA.m):'',['h_dob','mDate']));
  L.push(F(0,[[300,593.5,166],[301,621,164]],v('h_occ'),['h_occ']));
  [[333.5,388,382.5,403],[392.5,440,382.5,403],[444,484,410,463]];
  [0,1,2].forEach(i=>{ const on=st('h_status',i); L.push(K(0,'hE',i,on,['h_status'])); L.push(K(0,'hM',i,on,['h_status'])); });
  L.push(F(0,[[300,680,167],[301,693.5,166]],v('h_addr'),['h_addr']));
  L.push(P(0,503,265,572,332.5,'h_photo'));
  /* page 2 — wife + witness 1 */
  L.push(C(1,235.5,61,78,v('w_sur_en'),['w_sur_en']));
  L.push(C(1,340,61,88,v('w_name_en'),['w_name_en']));
  L.push(C(1,448.6,61,78,v('w_fat_en'),['w_fat_en']));
  L.push(C(1,235.4,93,78,v('w_sur_mr'),['w_sur_mr']));
  L.push(C(1,339.5,93,86,v('w_name_mr'),['w_name_mr']));
  L.push(C(1,448.4,93,84,v('w_fat_mr'),['w_fat_mr']));
  L.push(B(1,191.2,411,112.8,135.8,digits('w_uid'),['w_uid']));
  L.push(F(1,[[300,158,164],[266,185,196]],v('w_other'),['w_other']));
  L.push(T(1,300,222,164,v('w_rel_birth'),['w_rel_birth']));
  L.push(T(1,405,264.5,135,v('w_rel_adopt'),['w_rel_adopt']));
  L.push(C(1,330,286.5,52,wA?String(wA.y):'',['w_dob','mDate']));
  L.push(C(1,410,286.5,46,wA?String(wA.m):'',['w_dob','mDate']));
  L.push(C(1,330,311.5,52,wA?mr(wA.y):'',['w_dob','mDate']));
  L.push(C(1,407,311.5,48,wA?mr(wA.m):'',['w_dob','mDate']));
  [0,1,2].forEach(i=>{ const on=st('w_status',i); L.push(K(1,'wE',i,on,['w_status'])); L.push(K(1,'wM',i,on,['w_status'])); });
  L.push(F(1,[[300,379.5,164],[306,407,160]],v('w_addr'),['w_addr']));
  L.push(P(1,507,55.5,572.5,123,'w_photo'));
  /* witnesses */
  const W=[
    {p:1,n:[300,500.5,186],m:[306,524,168],u:[228.2,472.5,539.5,562.2],a:[[300,574.5,178],[306,597.5,172]],o:[[300,621.5,124],[300,644.5,122]],r:[367,680.5,118],ph:[491,518.5,563.2,585]},
    {p:2,n:[300,43,188],m:[308,63,168],u:[230.2,474.5,74.2,96],a:[[300,109.5,180],[308,123.5,173]],o:[[300,143,126],[300,157,124]],r:[300,177,126],ph:[492.5,58.5,565.2,126.5]},
    {p:2,n:[299,237,188],m:[307,256.5,168],u:[229.2,474,272,293.5],a:[[300,307,180],[308,321,172]],o:[[300,341,125],[300,354.5,124]],r:[300,374,125],ph:[492,251.8,564.8,319.2]}
  ];
  W.forEach((w,i)=>{ const k='wit'+(i+1);
    L.push(T(w.p,...w.n,v(k+'_en'),[k+'_en']));
    L.push(T(w.p,...w.m,v(k+'_mr'),[k+'_mr']));
    L.push(B(w.p,...w.u,digits(k+'_uid'),[k+'_uid']));
    L.push(F(w.p,w.a,v(k+'_addr'),[k+'_addr']));
    L.push(F(w.p,w.o,v(k+'_occ'),[k+'_occ'],{size:9}));
    L.push(T(w.p,...w.r,v(k+'_rel'),[k+'_rel']));
    L.push(P(w.p,...w.ph,k+'_photo'));
  });
  /* priest, documents, submission — page 3 */
  L.push(T(2,266,448,250,v('pr_name'),['pr_name']));
  L.push(T(2,266,475,250,v('pr_addr'),['pr_addr'],{size:9}));
  L.push(T(2,266,502,250,v('pr_rel'),['pr_rel']));
  L.push(T(2,266,519,126,v('pr_age'),['pr_age']));
  const D=[[145,578],[142,599],[142,620],[346,578],[346,598.5],[346,619.5]];
  D.forEach((d,i)=>L.push(T(2,d[0],d[1],121,v('doc'+(i+1)),['doc'+(i+1)],{size:8.5})));
  L.push(K(2,'nr',0,S.notReg==='vadhu',['notReg']));
  L.push(K(2,'nr',1,S.notReg==='var',['notReg']));
  L.push(T(2,300,664,126,dmy(S.subDate),['subDate']));
  /* page 4 — certificate */
  L.push(T(3,283,124.5,192,v('off_name'),['off_name']));
  L.push(T(3,276,147,204,v('off_name'),['off_name']));
  L.push(C(3,226,168.5,88,v('off_taluka'),['off_taluka']));
  L.push(C(3,355,168.5,82,v('off_district'),['off_district']));
  L.push(C(3,218,191,64,v('off_taluka'),['off_taluka']));
  L.push(C(3,337,191,88,v('off_district'),['off_district']));
  L.push(P(3,81.8,33.5,140,99.2,'h_photo'));
  L.push(P(3,468,34.2,526.2,100.2,'w_photo'));
  const hN=['h_name_mr','h_fat_mr','h_sur_mr','h_name_en','h_fat_en','h_sur_en'], wN=hN.map(k=>k.replace('h_','w_'));
  L.push(T(3,279,296.5,258,fullMr('h'),hN));
  L.push(B(3,165.8,327.8,311,324,digits('h_uid'),['h_uid']));
  L.push(F(3,[[386,315,152],[96,334.5,120]],v('h_addr'),['h_addr'],{size:9}));
  L.push(T(3,317,334,221,fullMr('w'),wN));
  L.push(B(3,163.8,325.8,347,359.8,digits('w_uid'),['w_uid']));
  L.push(F(3,[[381,352.5,157],[96,371.5,134]],v('w_addr'),['w_addr'],{size:9}));
  L.push(C(3,319.5,372.8,24,md?mr(md.d):'',['mDate'],{size:9.5}));
  L.push(C(3,348,372.8,15,md?mr(md.m):'',['mDate'],{size:9.5}));
  L.push(C(3,388,372.8,20,md?mr(md.y.slice(2)):'',['mDate'],{size:9.5}));
  L.push(F(3,[[437,371.5,101],[96,390.5,120]],v('mPlace'),['mPlace'],{size:9}));
  const rd=dp(S.reg_date);
  L.push(C(3,138,429,22,mr(v('reg_vol')),['reg_vol'],{size:9.5}));
  L.push(C(3,248,429,46,mr(v('reg_serial')),['reg_serial'],{size:9.5}));
  L.push(C(3,336.5,429,19,rd?mr(rd.d):'',['reg_date'],{size:9.5}));
  L.push(C(3,364.5,429,18,rd?mr(rd.m):'',['reg_date'],{size:9.5}));
  L.push(C(3,406.5,429,20,rd?mr(rd.y.slice(2)):'',['reg_date'],{size:9.5}));
  L.push(T(3,355,480.5,183,fullEn('h'),hN.slice(3)));
  L.push(B(3,152,314,489,502,digits('h_uid'),['h_uid']));
  L.push(F(3,[[388,496,150],[96,512,156]],v('h_addr'),['h_addr'],{size:9}));
  L.push(T(3,354,510.5,185,fullEn('w'),wN.slice(3)));
  L.push(B(3,151.3,313.3,519,532.5,digits('w_uid'),['w_uid']));
  L.push(F(3,[[386,526,152],[96,541.5,258]],v('w_addr'),['w_addr'],{size:9}));
  L.push(C(3,448.7,542.5,20,md?md.d:'',['mDate'],{size:8.5}));
  L.push(C(3,473.5,542.5,17,md?md.m:'',['mDate'],{size:8.5}));
  L.push(C(3,512.5,542.5,20,md?md.y.slice(2):'',['mDate'],{size:8.5}));
  L.push(F(3,[[96,557,203]],v('mPlace'),['mPlace'],{size:9}));
  L.push(C(3,467.7,558,22,rd?rd.d:'',['reg_date'],{size:8.5}));
  L.push(C(3,494.7,558,19,rd?rd.m:'',['reg_date'],{size:8.5}));
  L.push(C(3,532.2,558,15,rd?rd.y.slice(2):'',['reg_date'],{size:8.5}));
  L.push(C(3,181,574,34,v('reg_serial'),['reg_serial'],{size:8.5}));
  L.push(C(3,285.5,574,38,v('reg_vol'),['reg_vol'],{size:8.5}));
  L.push(T(3,132,704,140,rd?v('off_taluka'):'',['off_taluka','reg_date'],{size:9}));
  L.push(T(3,132,718.5,100,rd?dmy(S.reg_date):'',['reg_date'],{size:9}));
  L.push(T(3,474,716,62,v('off_taluka'),['off_taluka'],{size:8.5}));
  return L;
}

/* ---------- text layout ---------- */
function layout(ctx,text,segs,force){
  const words=text.split(/\s+/).filter(Boolean); const out=[]; let i=0;
  for(const [x,y,w] of segs){
    let line='';
    while(i<words.length){
      const t=line?line+' '+words[i]:words[i];
      if(ctx.measureText(t).width<=w){ line=t; i++; }
      else { if(!line && force){ line=words[i]; i++; } break; }
    }
    out.push([x,y,w,line]);
  }
  if(i<words.length){ if(!force) return null; out[out.length-1][3]=join(out[out.length-1][3],words.slice(i).join(' ')); }
  return out;
}
function fit(ctx,it){
  const text=it.val; if(!text) return null;
  for(let s=it.size;s>=5;s-=0.25){
    ctx.font=`700 ${s}px ${FONT}`;
    const r=layout(ctx,text,it.segs,false); if(r) return {s,lines:r};
  }
  ctx.font=`700 5px ${FONT}`; return {s:5,lines:layout(ctx,text,it.segs,true)};
}
function drawItem(ctx,it){
  ctx.fillStyle=INK; ctx.strokeStyle=INK;
  if(it.t==='flow'){
    const f=fit(ctx,it); if(!f) return;
    ctx.font=`700 ${f.s}px ${FONT}`; ctx.textBaseline='alphabetic';
    for(const [x,y,w,line] of f.lines){
      if(!line) continue;
      if(it.align==='center'){ ctx.textAlign='center'; ctx.fillText(line,x+w/2,y); }
      else { ctx.textAlign='left'; ctx.fillText(line,x+1,y); }
    }
    ctx.textAlign='left';
  } else if(it.t==='boxes'){
    if(!it.val) return;
    const n=12, bw=(it.x1-it.x0)/n, h=it.y1-it.y0, s=Math.min(h*0.62,11);
    ctx.font=`700 ${s}px ${FONT}`; ctx.textAlign='center'; ctx.textBaseline='middle';
    [...it.val].forEach((d,i)=>ctx.fillText(d,it.x0+bw*(i+.5),it.y0+h/2+0.5));
    ctx.textAlign='left'; ctx.textBaseline='alphabetic';
  } else if(it.t==='strike'){
    if(!it.on) return; const r=TOK[it.tok]&&TOK[it.tok][it.i]; if(!r) return;
    ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(r.x0-1.5,r.y); ctx.lineTo(r.x1+1.5,r.y); ctx.stroke();
  }
}
function drawPhoto(ctx,it){
  const img=IMGS[it.key]; if(!img) return;
  const pad=1.2, x=it.x0+pad, y=it.y0+pad, w=it.x1-it.x0-2*pad, h=it.y1-it.y0-2*pad;
  const r=Math.max(w/img.width,h/img.height), sw=w/r, sh=h/r;
  ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,x,y,w,h);
}
function bbox(it){
  if(it.t==='flow') return it.segs.map(([x,y,w])=>[x,y-it.size-1,w,it.size*1.5]);
  if(it.t==='boxes') return [[it.x0,it.y0,it.x1-it.x0,it.y1-it.y0]];
  if(it.t==='strike'){ const r=TOK[it.tok]&&TOK[it.tok][it.i]; return r?[[r.x0-2,r.y-6,r.x1-r.x0+4,12]]:[]; }
  if(it.t==='photo') return [[it.x0,it.y0,it.x1-it.x0,it.y1-it.y0]];
  return [];
}

/* ---------- English → Marathi names ---------- */
const DICT=Object.fromEntries(`rahul राहुल|suresh सुरेश|ramesh रमेश|mahesh महेश|ganesh गणेश|rajesh राजेश|dinesh दिनेश|santosh संतोष|sachin सचिन|sandeep संदीप|sandip संदीप|sanjay संजय|vijay विजय|ajay अजय|anil अनिल|sunil सुनील|amol अमोल|akash आकाश|aakash आकाश|vikas विकास|prakash प्रकाश|nitin नितीन|kiran किरण|sagar सागर|swapnil स्वप्नील|pravin प्रवीण|praveen प्रवीण|nilesh निलेश|yogesh योगेश|mangesh मंगेश|umesh उमेश|vishal विशाल|rohit रोहित|amit अमित|sumit सुमित|ashok अशोक|dattatray दत्तात्रय|dattatraya दत्तात्रय|balasaheb बाळासाहेब|bhausaheb भाऊसाहेब|annasaheb अण्णासाहेब|raosaheb रावसाहेब|dnyaneshwar ज्ञानेश्वर|dnyandev ज्ञानदेव|vitthal विठ्ठल|pandurang पांडुरंग|shivaji शिवाजी|sambhaji संभाजी|raju राजू|babu बाबू|balu बाळू|ram राम|rama रामा|shankar शंकर|kailas कैलास|kailash कैलास|eknath एकनाथ|tukaram तुकाराम|namdev नामदेव|baban बबन|bapu बापू|appa अप्पा|nana नाना|dada दादा|bhagwan भगवान|laxman लक्ष्मण|lakshman लक्ष्मण|maruti मारुती|narayan नारायण|govind गोविंद|gopal गोपाळ|krishna कृष्णा|mohan मोहन|madhukar मधुकर|sudhakar सुधाकर|prabhakar प्रभाकर|dilip दिलीप|deepak दीपक|dipak दीपक|vinod विनोद|manoj मनोज|ravi रवी|ravindra रवींद्र|rajendra राजेंद्र|mahendra महेंद्र|jitendra जितेंद्र|narendra नरेंद्र|surendra सुरेंद्र|shrikant श्रीकांत|shashikant शशिकांत|ramdas रामदास|haridas हरिदास|sopan सोपान|arjun अर्जुन|bharat भरत|uttam उत्तम|vasant वसंत|popat पोपट|kishor किशोर|kishore किशोर|nandkumar नंदकुमार|abhijeet अभिजीत|abhijit अभिजीत|aniket अनिकेत|omkar ओंकार|onkar ओंकार|tushar तुषार|shubham शुभम|saurabh सौरभ|pratik प्रतीक|prashant प्रशांत|hanumant हनुमंत|siddharth सिद्धार्थ|mahadev महादेव|somnath सोमनाथ|bhimrao भीमराव|nivrutti निवृत्ती|sitaram सीताराम|ankush अंकुश|satish सतीश|sharad शरद|vaibhav वैभव|akshay अक्षय|mukund मुकुंद|kartik कार्तिक|nitesh नितेश|ritesh रितेश|mukesh मुकेश|kunal कुणाल|vivek विवेक|ashish आशिष|avinash अविनाश|sudhir सुधीर|ajit अजित|anand आनंद|arun अरुण|balaji बालाजी|datta दत्ता|gajanan गजानन|hari हरी|jagdish जगदीश|keshav केशव|madhav माधव|manohar मनोहर|nagnath नागनाथ|pradeep प्रदीप|pradip प्रदीप|raghunath रघुनाथ|ranjit रणजित|sudam सुदाम|vishnu विष्णू|yashwant यशवंत|
alim आलिम|shaikh शेख|sheikh शेख|shaik शेख|khan खान|pathan पठाण|sayyad सय्यद|syed सय्यद|sayed सय्यद|inamdar इनामदार|mohammad मोहम्मद|mohammed मोहम्मद|muhammad मुहम्मद|ahmed अहमद|ahmad अहमद|imran इम्रान|irfan इरफान|salim सलीम|saleem सलीम|salman सलमान|javed जावेद|jameel जमील|jamil जमील|rashid रशीद|rafiq रफिक|shakil शकील|shakeel शकील|sajid साजिद|wasim वसीम|waseem वसीम|nasir नासिर|ismail इस्माईल|yusuf युसूफ|ayub अय्युब|abdul अब्दुल|aziz अजीज|karim करीम|rahim रहीम|rahman रहमान|rehman रहमान|ali अली|akbar अकबर|amir आमिर|aamir आमिर|asif आसिफ|arif आरिफ|sohail सोहेल|faisal फैसल|hasan हसन|hussain हुसेन|husain हुसेन|kasim कासिम|qasim कासिम|nadim नदीम|nadeem नदीम|zakir जाकीर|shahid शाहिद|sharif शरीफ|siraj सिराज|babar बाबर|mustafa मुस्तफा|iqbal इकबाल|mehboob मेहबूब|mahebub मेहबूब|anwar अन्वर|tausif तौसिफ|touseef तौसिफ|fatima फातिमा|ayesha आयेशा|aisha आयेशा|shabana शबाना|shahin शाहीन|shaheen शाहीन|rukhsar रुखसार|nazia नाझिया|nazneen नाजनीन|parveen परवीन|parvin परवीन|rubina रुबीना|sana सना|heena हिना|hina हिना|salma सलमा|reshma रेश्मा|yasmin यास्मिन|yasmeen यास्मिन|tabassum तबस्सुम|sultana सुलताना|farheen फरहीन|afreen आफरीन|khatoon खातून|begum बेगम|bano बानो|sayra सायरा|saira सायरा|shama शमा|firdous फिरदौस|nusrat नुसरत|nikhat निखत|qureshi कुरेशी|quraishi कुरैशी|attar अत्तार|bagwan बागवान|tamboli तांबोळी|mulla मुल्ला|mujawar मुजावर|momin मोमीन|ansari अन्सारी|siddiqui सिद्दीकी|kazi काझी|qazi काझी|
pooja पूजा|puja पूजा|priyanka प्रियंका|priya प्रिया|sonali सोनाली|swati स्वाती|sneha स्नेहा|snehal स्नेहल|rupali रूपाली|dipali दीपाली|deepali दीपाली|vaishali वैशाली|ashwini अश्विनी|archana अर्चना|kavita कविता|sunita सुनीता|anita अनिता|savita सविता|manisha मनीषा|sarika सारिका|shital शीतल|sheetal शीतल|komal कोमल|pallavi पल्लवी|prajakta प्राजक्ता|rani राणी|radha राधा|lakshmi लक्ष्मी|laxmi लक्ष्मी|sita सीता|gita गीता|geeta गीता|jyoti ज्योती|mayuri मयुरी|neha नेहा|nikita निकिता|pratiksha प्रतीक्षा|rohini रोहिणी|shubhangi शुभांगी|supriya सुप्रिया|tejaswini तेजस्विनी|ujwala उज्ज्वला|varsha वर्षा|yogita योगिता|aarti आरती|arti आरती|ankita अंकिता|bhagyashree भाग्यश्री|dhanashree धनश्री|kajal काजल|madhuri माधुरी|monika मोनिका|nanda नंदा|parvati पार्वती|renuka रेणुका|sangita संगीता|sangeeta संगीता|shraddha श्रद्धा|sakshi साक्षी|sayali सायली|shweta श्वेता|trupti तृप्ती|usha उषा|vandana वंदना|kalpana कल्पना|mangal मंगल|chhaya छाया|sushma सुषमा|rekha रेखा|meena मीना|mina मीना|asha आशा|suman सुमन|shobha शोभा|sunanda सुनंदा|komal कोमल|
patil पाटील|pawar पवार|jadhav जाधव|shinde शिंदे|more मोरे|kale काळे|kadam कदम|chavan चव्हाण|gaikwad गायकवाड|deshmukh देशमुख|kulkarni कुलकर्णी|joshi जोशी|deshpande देशपांडे|mane माने|salunkhe साळुंखे|salunke साळुंके|bhosale भोसले|bhosle भोसले|thorat थोरात|sawant सावंत|mohite मोहिते|nikam निकम|kamble कांबळे|waghmare वाघमारे|gawali गवळी|gavali गवळी|sonawane सोनवणे|sonavane सोनवणे|sonwane सोनवणे|wagh वाघ|kshirsagar क्षीरसागर|munde मुंडे|dhas धस|bhise भिसे|bangar बांगर|gite गिते|ghuge घुगे|sanap सानप|nagargoje नागरगोजे|karad कराड|khade खाडे|ware वारे|lokhande लोखंडे|shelke शेळके|shelar शेलार|mali माळी|raut राऊत|kharat खरात|bhalerao भालेराव|ingle इंगळे|ingale इंगळे|landge लांडगे|avhad आव्हाड|awhad आव्हाड|sangle सांगळे|kendre केंद्रे|phad फड|solanke सोळंके|tidke तिडके|jagtap जगताप|gore गोरे|chaudhari चौधरी|choudhari चौधरी|chitrakar चित्रकार|ghadge घाडगे|dongre डोंगरे|jagdale जगदाळे|kokate कोकाटे|mhaske म्हस्के|nimbalkar निंबाळकर|pande पांडे|pandit पंडित|rathod राठोड|sathe साठे|shirsat शिरसाट|suryawanshi सूर्यवंशी|suryavanshi सूर्यवंशी|tambe तांबे|thakur ठाकूर|yadav यादव|bansode बनसोडे|borade बोराडे|gholap घोलप|kapse कापसे|magar मगर|nalawade नलावडे|sable साबळे|tupe तुपे|ubale उबाळे|ingole इंगोले|wankhede वानखेडे|deshmane देशमाने|katke कटके|dhakne ढाकणे|kute कुटे|kakade काकडे|lad लाड|sonar सोनार|kumbhar कुंभार|sutar सुतार|lohar लोहार|gavhane गव्हाणे|navale नवले|nawale नवले|
kumar कुमार|rao राव|bai बाई|devi देवी|saheb साहेब|shri श्री|smt श्रीमती`.split('|').map(x=>x.trim().split(' ')).filter(a=>a.length===2));
const TV=[['aa','आ','ा'],['ai','ऐ','ै'],['au','औ','ौ'],['ee','ई','ी'],['ii','ई','ी'],['oo','ऊ','ू'],['uu','ऊ','ू'],['a','अ',''],['i','इ','ि'],['u','उ','ु'],['e','ए','े'],['o','ओ','ो']];
const TC=[['ksh','क्ष'],['chh','छ'],['dny','ज्ञ'],['kh','ख'],['gh','घ'],['ch','च'],['jh','झ'],['th','थ'],['dh','ध'],['ph','फ'],['bh','भ'],['sh','श'],['k','क'],['g','ग'],['c','क'],['j','ज'],['t','त'],['d','द'],['n','न'],['p','प'],['b','ब'],['m','म'],['y','य'],['r','र'],['l','ल'],['v','व'],['w','व'],['s','स'],['h','ह'],['z','झ'],['f','फ'],['q','क'],['x','क्स']];
const isV=c=>'aeiou'.includes(c);
function trRules(w){
  let i=0,out='',pc=false;
  while(i<w.length){
    const v=TV.find(([e])=>w.startsWith(e,i));
    if(v){
      const end=i+v[0].length>=w.length;
      if(pc){ let m=v[2]; if(end&&v[0]==='i') m='ी'; if(end&&v[0]==='u') m='ू'; out+=m; }
      else out+=v[1];
      i+=v[0].length; pc=false; continue;
    }
    const c=TC.find(([e])=>w.startsWith(e,i));
    if(c){
      const nx=w[i+c[0].length];
      if((c[0]==='n'||c[0]==='m') && !pc && i>0 && nx && !isV(nx) && !'yhnm'.includes(nx)){ out+='ं'; i++; continue; }
      if(pc) out+='्';
      out+=c[1]; i+=c[0].length; pc=true; continue;
    }
    out+=w[i]; i++; pc=false;
  }
  return out;
}
function toMr(s){
  s=(s||'').trim(); if(!s) return '';
  const k=s.toLowerCase();
  if(S._tr && S._tr[k]) return S._tr[k];
  return s.split(/([^A-Za-z]+)/).map(p=>/^[A-Za-z]+$/.test(p)?(DICT[p.toLowerCase()]||trRules(p.toLowerCase())):p).join('');
}

/* ---------- fields that fill themselves from another field (editable) ---------- */
const FOLLOW={ h_occ:['h_addr'], w_addr:['h_addr'] };
for(const p of ['h','w']) for(const f of ['sur','name','fat']) FOLLOW[`${p}_${f}_mr`]=[`${p}_${f}_en`,toMr];
for(let i=1;i<=3;i++){ FOLLOW[`wit${i}_mr`]=[`wit${i}_en`,toMr]; FOLLOW[`wit${i}_addr`]=['h_addr']; FOLLOW[`wit${i}_occ`]=['h_addr']; }
const DEFAULTS={ off_name:'ग्रामपंचायत कार्यालय पिंपळनेर', off_taluka:'बीड', off_district:'बीड' };
const derived=k=>{ const f=FOLLOW[k]; return f[1]?f[1](S[f[0]]):(S[f[0]]||''); };
function setField(k,val){
  S[k]=val; const el=document.querySelector(`[data-k="${k}"]`); if(el && el.type!=='radio' && el!==document.activeElement) el.value=val;
}
function propagate(src,seen=new Set([src])){
  for(const t in FOLLOW){
    if(FOLLOW[t][0]!==src || seen.has(t) || S._m[t]) continue;
    seen.add(t); setField(t,derived(t)); propagate(t,seen);
  }
}
function ages(){
  for(const p of ['h','w']){
    const a=ageOn(S[p+'_dob'],S.mDate), el=$('#'+p+'_age');
    if(!S[p+'_dob']){ el.textContent=''; continue; }
    if(!S.mDate){ el.textContent='वय मोजण्यासाठी विवाहाचा दिनांक भरा'; el.className='age warn'; continue; }
    if(!a){ el.textContent='जन्म दिनांक विवाहानंतरचा आहे – तपासा'; el.className='age warn'; continue; }
    const low=(p==='h'&&a.y<21)||(p==='w'&&a.y<18);
    el.className='age'+(low?' warn':'');
    el.textContent=`विवाहाच्या दिवशी वय: ${mr(a.y)} वर्षे ${mr(a.m)} महिने`+(low?' – कायदेशीर किमान वयापेक्षा कमी':'');
  }
}
function uidCheck(el){
  const d=el.value.replace(/\D/g,'');
  el.setCustomValidity(d && d.length!==12 ? 'आधार क्रमांक १२ अंकी असावा' : '');
  el.style.borderColor = d && d.length!==12 ? 'var(--seal)' : '';
}
function canvasBytes(c,type,q){ return new Promise(res=>c.toBlob(b=>b.arrayBuffer().then(a=>res(new Uint8Array(a))),type,q)); }
async function fontsReady(){
  const fams=['400 10px "Carlito"','700 10px "Carlito"','400 10px "Arimo"','700 10px "Arimo"','400 10px "Tiro Devanagari Marathi"','400 10px "Noto Sans Devanagari"','500 10px "Noto Sans Devanagari"','600 10px "Noto Sans Devanagari"','700 10px "Noto Sans Devanagari"'];
  try{ await Promise.all(fams.map(f=>document.fonts.load(f,'अक्ष Aa1'))); }catch(e){}
  await document.fonts.ready;
}
function renderPage(p,SC,withPhotos){
  const c=document.createElement('canvas'); c.width=Math.round(PW*SC); c.height=Math.round(PH*SC);
  const g=c.getContext('2d'); g.setTransform(SC,0,0,SC,0,0); g.fillStyle='#fff'; g.fillRect(0,0,PW,PH);
  drawStatic(g,p);
  for(const it of items().filter(i=>i.p===p)){ if(it.t==='photo'){ if(withPhotos) drawPhoto(g,it); } else drawItem(g,it); }
  return c;
}
async function buildPdf(){
  const {PDFDocument}=window.PDFLib;
  await fontsReady();
  const doc=await PDFDocument.create();
  doc.setTitle('Memorandum of Marriage - Form D');
  const SC=4.5, all=items();
  for(let p=0;p<4;p++){
    const page=doc.addPage([PW,PH]);
    const c=renderPage(p,SC,false);
    const png=await doc.embedPng(await canvasBytes(c,'image/png'));
    page.drawImage(png,{x:0,y:0,width:PW,height:PH});
    for(const it of all){
      if(it.p!==p || it.t!=='photo' || !IMGS[it.key]) continue;
      const pad=1.2, w=it.x1-it.x0-2*pad, h=it.y1-it.y0-2*pad, R=6;
      const pc=document.createElement('canvas'); pc.width=Math.round(w*R); pc.height=Math.round(h*R);
      const pg=pc.getContext('2d'); pg.setTransform(R,0,0,R,0,0);
      drawPhoto(pg,{...it,x0:-pad,y0:-pad,x1:w+pad,y1:h+pad});
      const jpg=await doc.embedJpg(await canvasBytes(pc,'image/jpeg',.9));
      page.drawImage(jpg,{x:it.x0+pad,y:PH-(it.y0+pad)-h,width:w,height:h});
    }
  }
  return await doc.save();
}
function fileName(){
  const a=(v('h_sur_en')||v('h_name_en')||'var').replace(/[^\w\-]+/g,'_'), b=(v('w_sur_en')||v('w_name_en')||'vadhu').replace(/[^\w\-]+/g,'_');
  return `Vivah-Nondani-${a}-${b}.pdf`;
}
const FORM="\n\n<fieldset>\n  <legend>१. विवाहाची माहिती <small>Marriage details</small></legend>\n  <div class=\"grid\">\n    <label class=\"f c2\"><span class=\"lbl\"><span>विवाहाचा दिनांक <span class=\"en\">Date of marriage</span></span></span><input type=\"date\" data-k=\"mDate\"></label>\n    <label class=\"f c4\"><span class=\"lbl\"><span>विवाहाचे ठिकाण (संपूर्ण तपशील) <span class=\"en\">Place</span></span></span><input data-k=\"mPlace\" placeholder=\"उदा. मंगल कार्यालय, गाव, तालुका, जिल्हा\"></label>\n    <label class=\"f c6\"><span class=\"lbl\"><span>कोणत्या व्यक्तिगत कायद्यानुसार विवाह झाला <span class=\"en\">Personal law</span></span></span><input data-k=\"pLaw\" list=\"laws\" placeholder=\"यादीतून निवडा किंवा लिहा\"></label>\n  </div>\n</fieldset>\n\n<fieldset id=\"fs-h\">\n  <legend>२. वराची माहिती <small>Husband</small></legend>\n  <div class=\"grid\">\n    <div class=\"sub\">नाव इंग्रजीत</div>\n    <label class=\"f c2\"><span>आडनाव <span class=\"en\">Surname</span></span><input data-k=\"h_sur_en\"></label>\n    <label class=\"f c2\"><span>नाव <span class=\"en\">Name</span></span><input data-k=\"h_name_en\"></label>\n    <label class=\"f c2\"><span>वडिलांचे नाव <span class=\"en\">Father</span></span><input data-k=\"h_fat_en\"></label>\n    <div class=\"sub\">नाव मराठीत – इंग्रजी नावावरून आपोआप भरते, हवे तर बदला</div>\n    <label class=\"f c2\"><span>आडनाव</span><input data-k=\"h_sur_mr\"></label>\n    <label class=\"f c2\"><span>नाव</span><input data-k=\"h_name_mr\"></label>\n    <label class=\"f c2\"><span>वडिलांचे नाव</span><input data-k=\"h_fat_mr\"></label>\n    <label class=\"f c3\"><span>आधार क्रमांक <span class=\"en\">UID</span></span><input data-k=\"h_uid\" inputmode=\"numeric\" maxlength=\"14\" placeholder=\"१२ अंक\"></label>\n    <label class=\"f c3\"><span>इतर नाव (असल्यास)</span><input data-k=\"h_other\"></label>\n    <label class=\"f c3\"><span>धर्म – जन्माने</span><select data-k=\"h_rel_birth\"><option value=\"\">निवडा</option><option>हिंदू</option><option>मुस्लिम</option><option>बौद्ध</option><option>जैन</option><option>शीख</option><option>ख्रिश्चन</option><option>पारशी</option><option>इतर</option></select></label>\n    <label class=\"f c3\"><span>धर्म – स्वीकारलेला (असल्यास)</span><input data-k=\"h_rel_adopt\"></label>\n    <label class=\"f c3\"><span>जन्म दिनांक <span class=\"en\">वय आपोआप मोजले जाईल</span></span><input type=\"date\" data-k=\"h_dob\"></label>\n    <div class=\"f c3\" style=\"align-self:end\"><div class=\"age\" id=\"h_age\"></div></div>\n    <label class=\"f c6\"><span>व्यवसाय व कार्यालयाचा पत्ता <span class=\"en\">पत्त्याप्रमाणेच भरते, बदलू शकता</span></span><input data-k=\"h_occ\"></label>\n    <div class=\"f c6\"><span style=\"font-weight:500;font-size:15px\">विवाहाच्या वेळची स्थिती</span>\n      <div class=\"radios\">\n        <label><input type=\"radio\" name=\"h_status\" data-k=\"h_status\" value=\"0\">अविवाहीत</label>\n        <label><input type=\"radio\" name=\"h_status\" data-k=\"h_status\" value=\"1\">विधुर</label>\n        <label><input type=\"radio\" name=\"h_status\" data-k=\"h_status\" value=\"2\">घटस्फोटित</label>\n      </div></div>\n    <label class=\"f c6\"><span>वराचा संपूर्ण पत्ता</span><textarea data-k=\"h_addr\" rows=\"2\"></textarea></label>\n    <div class=\"f c6\"><span style=\"font-weight:500;font-size:15px\">वराचा फोटो</span>\n      <div class=\"photo\"><div class=\"thumb\" data-thumb=\"h_photo\"></div><input type=\"file\" accept=\"image/*\" data-photo=\"h_photo\"><button type=\"button\" data-clearphoto=\"h_photo\">काढा</button></div></div>\n  </div>\n</fieldset>\n\n<fieldset id=\"fs-w\">\n  <legend>३. वधूची माहिती <small>Wife</small></legend>\n  <div class=\"grid\">\n    <div class=\"sub\">नाव इंग्रजीत</div>\n    <label class=\"f c2\"><span>आडनाव <span class=\"en\">Surname</span></span><input data-k=\"w_sur_en\"></label>\n    <label class=\"f c2\"><span>नाव <span class=\"en\">Name</span></span><input data-k=\"w_name_en\"></label>\n    <label class=\"f c2\"><span>वडिलांचे नाव <span class=\"en\">Father</span></span><input data-k=\"w_fat_en\"></label>\n    <div class=\"sub\">नाव मराठीत – इंग्रजी नावावरून आपोआप भरते, हवे तर बदला</div>\n    <label class=\"f c2\"><span>आडनाव</span><input data-k=\"w_sur_mr\"></label>\n    <label class=\"f c2\"><span>नाव</span><input data-k=\"w_name_mr\"></label>\n    <label class=\"f c2\"><span>वडिलांचे नाव</span><input data-k=\"w_fat_mr\"></label>\n    <label class=\"f c3\"><span>आधार क्रमांक <span class=\"en\">UID</span></span><input data-k=\"w_uid\" inputmode=\"numeric\" maxlength=\"14\" placeholder=\"१२ अंक\"></label>\n    <label class=\"f c3\"><span>इतर नाव (असल्यास)</span><input data-k=\"w_other\"></label>\n    <label class=\"f c3\"><span>धर्म – जन्माने</span><select data-k=\"w_rel_birth\"><option value=\"\">निवडा</option><option>हिंदू</option><option>मुस्लिम</option><option>बौद्ध</option><option>जैन</option><option>शीख</option><option>ख्रिश्चन</option><option>पारशी</option><option>इतर</option></select></label>\n    <label class=\"f c3\"><span>धर्म – स्वीकारलेला (असल्यास)</span><input data-k=\"w_rel_adopt\"></label>\n    <label class=\"f c3\"><span>जन्म दिनांक <span class=\"en\">वय आपोआप मोजले जाईल</span></span><input type=\"date\" data-k=\"w_dob\"></label>\n    <div class=\"f c3\" style=\"align-self:end\"><div class=\"age\" id=\"w_age\"></div></div>\n    <div class=\"f c6\"><span style=\"font-weight:500;font-size:15px\">विवाहाच्या वेळची स्थिती</span>\n      <div class=\"radios\">\n        <label><input type=\"radio\" name=\"w_status\" data-k=\"w_status\" value=\"0\">अविवाहीत</label>\n        <label><input type=\"radio\" name=\"w_status\" data-k=\"w_status\" value=\"1\">विधवा</label>\n        <label><input type=\"radio\" name=\"w_status\" data-k=\"w_status\" value=\"2\">घटस्फोटीत</label>\n      </div></div>\n    <label class=\"f c6\"><span>विवाहापूर्वीचा / वेळचा वधूचा पूर्ण पत्ता <span class=\"en\">वराच्या पत्त्याप्रमाणे भरते, बदलू शकता</span></span><textarea data-k=\"w_addr\" rows=\"2\"></textarea></label>\n    <div class=\"f c6\"><span style=\"font-weight:500;font-size:15px\">वधूचा फोटो</span>\n      <div class=\"photo\"><div class=\"thumb\" data-thumb=\"w_photo\"></div><input type=\"file\" accept=\"image/*\" data-photo=\"w_photo\"><button type=\"button\" data-clearphoto=\"w_photo\">काढा</button></div></div>\n  </div>\n</fieldset>\n\n<fieldset id=\"fs-wit\">\n  <legend>४. साक्षीदार <small>Witnesses</small></legend>\n  <div id=\"witnesses\"></div>\n</fieldset>\n\n<fieldset>\n  <legend>५. पुरोहित <small>Priest</small></legend>\n  <div class=\"grid\">\n    <label class=\"f c4\"><span>पुरोहिताचे नाव</span><input data-k=\"pr_name\"></label>\n    <label class=\"f c2\"><span>वय</span><input data-k=\"pr_age\" inputmode=\"numeric\"></label>\n    <label class=\"f c4\"><span>पूर्ण पत्ता</span><input data-k=\"pr_addr\"></label>\n    <label class=\"f c2\"><span>धर्म</span><input data-k=\"pr_rel\"></label>\n  </div>\n</fieldset>\n\n<fieldset>\n  <legend>६. कागदपत्रे व सादरीकरण <small>Documents</small></legend>\n  <p class=\"note\">ज्ञापनासोबत जोडलेली कागदपत्रे (यादीतून निवडा किंवा स्वतः लिहा).</p>\n  <div class=\"grid\">\n    <label class=\"f c3\"><span>१)</span><input data-k=\"doc1\" list=\"docs\"></label>\n    <label class=\"f c3\"><span>४)</span><input data-k=\"doc4\" list=\"docs\"></label>\n    <label class=\"f c3\"><span>२)</span><input data-k=\"doc2\" list=\"docs\"></label>\n    <label class=\"f c3\"><span>५)</span><input data-k=\"doc5\" list=\"docs\"></label>\n    <label class=\"f c3\"><span>३)</span><input data-k=\"doc3\" list=\"docs\"></label>\n    <label class=\"f c3\"><span>६)</span><input data-k=\"doc6\" list=\"docs\"></label>\n    <label class=\"f c6\"><span>“सदर विवाहाची नोंद वराकडे / वधुकडे करण्यात आलेली नाही”</span>\n      <select data-k=\"notReg\">\n        <option value=\"\">काहीही खोडू नका</option>\n        <option value=\"var\">फक्त वराकडे नोंद नाही (“वधुकडे” खोडा)</option>\n        <option value=\"vadhu\">फक्त वधुकडे नोंद नाही (“वराकडे” खोडा)</option>\n      </select></label>\n    <label class=\"f c3\"><span>निबंधकाकडे सादर केल्याचा दिनांक</span><input type=\"date\" data-k=\"subDate\"></label>\n  </div>\n</fieldset>\n\n<fieldset>\n  <legend>७. प्रमाणपत्रावरील कार्यालयीन माहिती <small>ऐच्छिक</small></legend>\n  <p class=\"note\">कार्यालय, तालुका व जिल्हा आधीच भरलेले आहेत – गरज असल्यास बदला. खंड, अनुक्रमांक व नोंदणी दिनांक सहसा निबंधक भरतात.</p>\n  <div class=\"grid\">\n    <label class=\"f c6\"><span>विवाह नोंदणी कार्यालय <span class=\"en\">Registration office</span></span><input data-k=\"off_name\"></label>\n    <label class=\"f c3\"><span>तालुका</span><input data-k=\"off_taluka\"></label>\n    <label class=\"f c3\"><span>जिल्हा</span><input data-k=\"off_district\"></label>\n    <label class=\"f c2 half\"><span>खंड क्रमांक <span class=\"en\">Volume</span></span><input data-k=\"reg_vol\"></label>\n    <label class=\"f c2 half\"><span>अनुक्रमांक <span class=\"en\">Serial</span></span><input data-k=\"reg_serial\"></label>\n    <label class=\"f c2\"><span>नोंदणी दिनांक</span><input type=\"date\" data-k=\"reg_date\"></label>\n  </div>\n</fieldset>\n\n";
const LISTS="<datalist id=\"laws\">\n  <option value=\"The Hindu Marriage Act, 1955\">\n  <option value=\"Muslim Personal Law (Shariat) Application Act, 1937\">\n  <option value=\"The Special Marriage Act, 1954\">\n  <option value=\"The Indian Christian Marriage Act, 1872\">\n  <option value=\"The Parsi Marriage and Divorce Act, 1936\">\n  <option value=\"Anand Marriage Act, 1909\">\n</datalist>\n<datalist id=\"docs\">\n  <option value=\"वर-वधू आधार कार्ड\">\n  <option value=\"वयाचा पुरावा (जन्म दाखला / शाळा सोडल्याचा दाखला)\">\n  <option value=\"लग्नपत्रिका\">\n  <option value=\"रहिवासी पुरावा\">\n  <option value=\"लग्नाचे फोटो\">\n  <option value=\"साक्षीदारांचे आधार कार्ड\">\n  <option value=\"पुरोहित / काझी यांचे प्रमाणपत्र\">\n  <option value=\"प्रतिज्ञापत्र\">\n  <option value=\"ग्रामपंचायत / नगरपालिका दाखला\">\n</datalist>\n\n";

/* ---------- वेबसाईटशी जोडणी ---------- */
let onChange=()=>{}, active=null;
function use(state){
  S=state; for(const k in IMGS) delete IMGS[k];
  if(!S.subDate){ const t=new Date(); S.subDate=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0'); }
  for(const k in DEFAULTS) if(S[k]===undefined) S[k]=DEFAULTS[k];
  S._m=S._m||{}; S._tr=S._tr||{};
  for(const k in FOLLOW){ if(S._m[k]===undefined) S._m[k]=!!(S[k] && S[k]!==derived(k)); }
  for(const k in FOLLOW){ if(!S._m[k] && !S[k]) S[k]=derived(k); }
  for(const k of Object.keys(S)) if(k.endsWith('_photo') && S[k]){ const i=new Image(), st=S; i.onload=()=>{ if(S===st){ IMGS[k]=i; onChange(); } }; i.src=S[k]; }
}
let current=null;
function setState(state){ if(state!==current){ current=state; use(state); } }

function loadImg(src){ return new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=src; }); }
function setThumb(k){ const t=$(`[data-thumb="${k}"]`); if(t) t.style.backgroundImage=S[k]?`url(${S[k]})`:''; }
const MRKEY=/(_mr|_addr|_occ|_other|_rel|_adopt)$|^(mPlace|pr_name|pr_addr|pr_rel|doc\d|off_)/;

/* माहिती भरण्याचा फॉर्म container मध्ये तयार करा */
function mount(box,state,change){
  setState(state); onChange=change;
  box.innerHTML=FORM+LISTS; $('#witnesses',box).innerHTML=wh;
  const USE={}; for(const it of items()) for(const k of it.keys){ (USE[k]=USE[k]||new Set()).add(it.p); }
  $$('[data-k]',box).forEach(el=>{
    const k=el.dataset.k;
    if(el.type==='radio') el.checked=String(S[k])===el.value; else if(S[k]!==undefined) el.value=S[k];
    if(el.type!=='radio' && el.type!=='date' && el.tagName!=='SELECT' && MRKEY.test(k)) el.dataset.mr=1;
    const chk=()=>{ if(!k.endsWith('_uid')) return; const d=el.value.replace(/\D/g,''); el.style.borderColor = d && d.length!==12 ? '#b00' : ''; };
    chk();
    const on=()=>{
      if(el.type==='radio'){ if(el.checked) S[k]=el.value; } else S[k]=el.value;
      if(FOLLOW[k]) S._m[k] = el.value!=='' && el.value!==derived(k);
      if(FOLLOW[k] && el.value===''){ S[k]=derived(k); }
      propagate(k); chk(); ages(); onChange();
    };
    el.addEventListener('input',on); el.addEventListener('change',on);
    el.addEventListener('focus',()=>{ active=k; onChange(); const u=USE[k]; if(u){ const pg=document.querySelectorAll('.page.f-vivah')[Math.min(...u)]; if(pg) pg.scrollIntoView({block:'nearest'}); } });
    el.addEventListener('blur',()=>{ if(FOLLOW[k] && el.value===''){ el.value=S[k]||''; } });
  });
  $$('[data-photo]',box).forEach(inp=>{
    const k=inp.dataset.photo; setThumb(k);
    inp.addEventListener('change',async()=>{
      const f=inp.files&&inp.files[0]; if(!f) return; const st=S;
      try{
        const url=URL.createObjectURL(f); const img=await loadImg(url); URL.revokeObjectURL(url);
        const m=420, r=Math.min(1,m/Math.max(img.width,img.height));   /* लहान आकार: ब्राउझरची साठवण मर्यादित असते */
        const c=document.createElement('canvas'); c.width=Math.round(img.width*r); c.height=Math.round(img.height*r);
        const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); g.drawImage(img,0,0,c.width,c.height);
        st[k]=c.toDataURL('image/jpeg',.85); const done=await loadImg(st[k]); if(S!==st) return;
        IMGS[k]=done; setThumb(k); onChange();
      }catch(e){ alert('हा फोटो उघडता आला नाही. JPG किंवा PNG फोटो निवडा.'); }
    });
  });
  $$('[data-clearphoto]',box).forEach(b=>b.addEventListener('click',()=>{
    const k=b.dataset.clearphoto; delete S[k]; delete IMGS[k]; setThumb(k);
    const i=$(`[data-photo="${k}"]`); if(i) i.value=''; onChange();
  }));
  ages();
}
/* चार पानांचे canvas, दिलेल्या divs मध्ये */
function paint(divs,state,SC,hl){
  setState(state);
  divs.forEach((div,p)=>{
    const c=renderPage(p,SC,true);
    if(hl && active){ const g=c.getContext('2d'); g.fillStyle='rgba(232,150,30,.35)';
      for(const it of items()) if(it.p===p && it.keys.includes(active)) for(const r of bbox(it)) g.fillRect(...r); }
    div.replaceChildren(c);
  });
}
function warnings(state){
  setState(state); const w=[];
  if(!fullEn('h')&&!fullMr('h')) w.push('वराचे नाव नाही'); if(!fullEn('w')&&!fullMr('w')) w.push('वधूचे नाव नाही');
  if(!S.mDate) w.push('विवाहाचा दिनांक नाही');
  const h=ageOn(S.h_dob,S.mDate), b=ageOn(S.w_dob,S.mDate);
  if(h&&h.y<21) w.push('वराचे वय कायदेशीर किमान वयापेक्षा कमी'); if(b&&b.y<18) w.push('वधूचे वय कायदेशीर किमान वयापेक्षा कमी');
  for(const k of ['h_uid','w_uid','wit1_uid','wit2_uid','wit3_uid']){ const d=(S[k]||'').replace(/\D/g,''); if(d&&d.length!==12){ w.push('आधार क्रमांक १२ अंकी नाही'); break; } }
  return w;
}
async function download(state){
  setState(state);
  const bytes=await buildPdf(), a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})); a.download=fileName();
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
function fontsLoaded(cb){ fontsReady().then(cb); EMB.addEventListener('load',cb); }
window.VIVAH={mount,paint,warnings,download,fontsLoaded,name:s=>[s.h_name_mr,s.h_sur_mr].filter(Boolean).join(' ')};
})();
