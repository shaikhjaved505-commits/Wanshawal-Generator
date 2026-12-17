/* मराठी नाव लायब्ररी + इंग्रजी → मराठी टायपिंग (ऑफलाइन; कोणतीही माहिती बाहेर पाठवली जात नाही) */
(function(){
/* नवीन नावे हवी असल्यास खालील यादीत रिकामी जागा देऊन जोडा */
const LIB=`
अजय अनिल अमोल अशोक अर्जुन अरुण अविनाश अक्षय अभिजीत अभिषेक अंकुश अंगद आकाश आदित्य आनंद आप्पा ओंकार उत्तम उमेश उद्धव एकनाथ कचरू कल्याण कान्हु किरण किसन कृष्णा केशव कैलास कोंडाजी गणेश गजानन गंगाधर गोरख गोविंद गौतम चंद्रकांत चंद्रभान चांगदेव जगन्नाथ जनार्दन ज्ञानेश्वर ज्ञानदेव तात्याराम तुकाराम तुळशीराम त्रिंबक दत्ता दत्तात्रय दादाराव दामोदर दिगंबर दिलीप दिनकर दीपक देविदास धनराज धनंजय धर्मराज धोंडीबा नवनाथ नरहरी नामदेव नारायण निलेश नितीन पंडित पांडुरंग पांडू पवन प्रकाश प्रदीप प्रमोद प्रल्हाद प्रशांत पुंडलिक बजरंग बबन बबनराव बळीराम बाजीराव बापू बापूराव बाबासाहेब बाबुराव बालाजी बाळासाहेब बाळू भगवान भरत भाऊसाहेब भागवत भानुदास भास्कर भिमराव भीमा भैरवनाथ मधुकर मनोज मल्हारी महादेव महेश माणिक माधव मारुती मुकुंद मुरलीधर मोतीराम मोहन यशवंत युवराज योगेश रघुनाथ रमेश रविंद्र राजू राजेंद्र राजाराम राधाकिसन रामचंद्र रामदास रामभाऊ रामराव रावसाहेब रोहित रोहिदास लक्ष्मण लहू विकास विक्रम विजय विठ्ठल विनायक विनोद विलास विश्वनाथ विष्णू शंकर शहादेव शरद शशिकांत शांताराम शिवाजी शिवराम शेषराव श्रीकांत श्रीराम श्रीरंग सचिन संजय संतोष संताजी संदीप सतीश समाधान सखाराम सदाशिव साईनाथ सागर सुग्रीव सुदाम सुधाकर सुनील सुभाष सुरेश सोपान सोमनाथ सौरभ स्वप्नील हनुमंत हरिभाऊ हरिदास हरीष हिरामण ऋषिकेश वसंत वामन वैभव शुभम तुषार प्रतीक प्रथमेश सोहम आर्यन अथर्व वेदांत
अनिता अर्चना अश्विनी अलका अंजना अंकिता आशा आरती इंदुबाई उषा उज्वला उर्मिला कमल कल्पना कविता कांता कांचन किरण कौसल्या गंगुबाई गयाबाई गीता गोदावरी चंद्रकला छाया जयश्री जनाबाई ज्योती तारामती तुळसा त्रिवेणी दीपाली दुर्गा द्रौपदी धोंडाबाई नंदा नंदिनी निर्मला नीता पल्लवी पार्वती पुष्पा पूजा प्रतिभा प्रतिक्षा प्रियंका भागिरथी भारती मंगल मंगला मंदा मनीषा मथुरा माधुरी मीना मीरा मुक्ता यमुना रंजना राधा राणी रुक्मिणी रेखा रेणुका रोहिणी लता लक्ष्मी ललिता लिलाबाई वंदना वर्षा विजया विद्या वैशाली वैष्णवी शकुंतला शारदा शालिनी शांता शीतल शोभा सखुबाई संगीता संध्या सरला सरस्वती सविता साक्षी सारिका सावित्री सीता सुनंदा सुनिता सुमन सुरेखा सुवर्णा सोनाली स्नेहा स्वाती हिराबाई श्रद्धा श्रुती समृद्धी
शेख सय्यद पठाण खान काझी शकील महंमद जमील कादर गुलाब सादीया समीर तनवीर तहेनियत उजैर उमैर अब्दुल अहमद अली अकबर अख्तर अन्सार अनिस अय्युब असलम अशफाक अफसर अफरोज अझहर अजीम अतिक आतार आदिल आसिफ आरिफ इब्राहिम इरफान इम्रान इलियास इस्माईल इस्राईल उस्मान एजाज करीम कलीम खलील खालेद खाजा गफार गौस चांद जावेद जाकेर जाफर जुबेर जुनेद तय्यब तौफीक दस्तगीर नईम नजीर नदीम नवाज नसीर निसार नूर फारुख फिरोज फैयाज बशीर बाबा बाबामिया बिलाल मकसूद मजहर मंजूर महबूब मुक्तार मुजीब मुनीर मुबारक मुश्ताक मुस्तफा मोईन मोहसीन युनूस युसूफ रईस रफिक रशीद रहीम रहमान रियाज रिजवान लतीफ वसीम वाजेद शफीक शब्बीर शमीम शरीफ शहबाज शाकेर शाहरुख शेरखान सलमान सलीम साबेर सादिक सादेक सिकंदर सिराज सुभान सुलतान सोहेल हनीफ हबीब हमीद हसन हुसेन हारुण अमान अयान रेहान अर्शद मिया साहेब बी
आयेशा आसमा आफरीन अमीना अंजुम कौसर खातुन खैरुन जमीला जरीना झाकिया तबस्सुम तस्लीम नसरीन नजमा नाजीया निकहत परवीन फरजाना फातिमा फरहाना बिस्मिल्ला मुमताज मेहरुन रजिया रुखसाना रुबीना रेश्मा शबाना शमीना शहनाज शाहीन सईदा सना सबा समिना सलमा साजेदा सानिया सायरा सुरय्या हसीना हीना बेगम बानो बी
घोडेराव काळे दुबाले पवार पाटील जाधव शिंदे गायकवाड मोरे चव्हाण देशमुख कदम सानप मुंडे आंधळे केंद्रे गित्ते दराडे नागरगोजे बडे खाडे ढाकणे तांदळे घुले आघाव सोळंके डोंगरे थोरात भोसले साळुंके सूर्यवंशी राठोड आडे कांबळे वाघमारे सरवदे साबळे ओव्हाळ निकाळजे मस्के म्हस्के गवळी माने राऊत कुलकर्णी जोशी देशपांडे शेळके तावरे गोरे घोलप काकडे खंडागळे जोगदंड धस धोंडे पंडित क्षीरसागर नवले येवले उगले औटे खेडकर गर्जे जगताप लांडे वाघ होळकर कोकाटे शिरसाट सोनवणे बनसोडे भालेराव तरकसे वीर चौरे डोईफोडे मिसाळ राख सांगळे फड गुट्टे कराड
कुणबी मराठा वंजारी धनगर माळी तेली कोळी महार मातंग चांभार बंजारा लमाण वडार कैकाडी पारधी सुतार लोहार सोनार कुंभार न्हावी शिंपी धोबी गुरव गोसावी जंगम लिंगायत बौद्ध मुस्लिम आतार तांबोळी बागवान कुरेशी पिंजारी मणियार शिकलगार फकीर मोमीन
बीड आष्टी पाटोदा शिरूर कासार गेवराई माजलगाव वडवणी धारूर केज अंबाजोगाई परळी पिंपळनेर रामगाव नाथापुर लिंबारूई देवी नेकनूर चौसाळा पाली राजुरी नवगण तलवाडा सिरसाळा महाराष्ट्र तालुका जिल्हा
शेती मोलमजुरी मजुरी कामगार शिक्षण व्यवसाय नोकरी गृहिणी धंदा व्यापार सेवानिवृत्त ड्रायव्हर
वडील आई आजोबा आजी पंजोबा चुलते आत्या भाऊ बहीण मुलगा मुलगी स्वतः पत्नी पती पुतण्या पुतणी मामा मावशी
निर्गम आधार फेरफार खासरा नमुना जात प्रमाणपत्र वैधता खरेदीखत मयत उतारा नक्कल धारक नाही
`;
const WORDS=[...new Set(LIB.split(/\s+/).filter(Boolean))];
const C={क:"k",ख:"kh",ग:"g",घ:"gh",ङ:"n",च:"ch",छ:"chh",ज:"j",झ:"jh",ञ:"n",ट:"t",ठ:"th",ड:"d",ढ:"dh",ण:"n",त:"t",थ:"th",द:"d",ध:"dh",न:"n",प:"p",फ:"f",ब:"b",भ:"bh",म:"m",य:"y",र:"r",ल:"l",व:"v",श:"sh",ष:"sh",स:"s",ह:"h",ळ:"l"};
const V={अ:"a",आ:"a",इ:"i",ई:"i",उ:"u",ऊ:"u",ए:"e",ऐ:"ai",ओ:"o",औ:"au",ऋ:"ru",ऑ:"o",ॲ:"a"};
const M={"ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","े":"e","ै":"ai","ो":"o","ौ":"au","ृ":"ru","ॉ":"o","ॅ":"a"};
function roman(w){let o="";const a=[...w.replace(/क्ष/g,"क्श").replace(/ज्ञ/g,"द्न्य")];
 for(let i=0;i<a.length;i++){const c=a[i],n=a[i+1];
  if(C[c]){o+=C[c];if(n=="्")i++;else if(M[n]){o+=M[n];i++}else if(n=="़")i++;else o+="a"}
  else if(V[c])o+=V[c];else if(M[c])o+=M[c];else if(c=="ं"||c=="ँ")o+=/[पफबभम]/.test(n||"")?"m":"n";else if(c=="ः")o+="h"}
 return o}
const norm=s=>s.toLowerCase().replace(/[^a-z]/g,"").replace(/w/g,"v").replace(/ee/g,"i").replace(/oo/g,"u").replace(/ph/g,"f").replace(/q/g,"k").replace(/z/g,"j").replace(/x/g,"ks").replace(/sh+/g,"s").replace(/chh/g,"ch").replace(/([tdkgbjp])h/g,"$1").replace(/(.)\1+/g,"$1").replace(/ai|ei|ay(?![aeiou])/g,"e").replace(/au|ou/g,"o").replace(/ao$/,"av");
const skel=s=>s.slice(0,1)+s.slice(1).replace(/a/g,"");

/* लायब्ररीत नसलेल्या शब्दासाठी नियमानुसार रूपांतर */
const CM=[["dny","ज्ञ"],["gy","ज्ञ"],["ksh","क्ष"],["chh","छ"],["shh","ष"],["kh","ख"],["gh","घ"],["ch","च"],["jh","झ"],["Th","ठ"],["Dh","ढ"],["th","थ"],["dh","ध"],["ph","फ"],["bh","भ"],["sh","श"],["k","क"],["g","ग"],["j","ज"],["z","ज"],["T","ट"],["D","ड"],["N","ण"],["L","ळ"],["t","त"],["d","द"],["n","न"],["p","प"],["f","फ"],["b","ब"],["m","म"],["y","य"],["r","र"],["l","ल"],["v","व"],["w","व"],["s","स"],["h","ह"],["q","क"],["c","क"],["x","क्स"]];
const VM=[["aa","आ","ा"],["ai","ऐ","ै"],["au","औ","ौ"],["ee","ई","ी"],["ii","ई","ी"],["oo","ऊ","ू"],["uu","ऊ","ू"],["a","अ",""],["A","आ","ा"],["i","इ","ि"],["I","ई","ी"],["u","उ","ु"],["U","ऊ","ू"],["e","ए","े"],["o","ओ","ो"]];
function translit(w){
 if(!/[DTNL]/.test(w.slice(1)))w=w.toLowerCase();else w=w[0].toLowerCase()+w.slice(1);
 let o="",i=0,cons=false;
 const at=(list,p)=>list.find(x=>w.startsWith(x[0],p));
 while(i<w.length){
  const c=at(CM,i);
  if(c){const j=i+c[0].length;
   if((w[i]=="n"||w[i]=="m")&&c[0].length==1&&o&&!cons){const nx=at(CM,j);if(nx&&!/^[yrnmhvw]/.test(nx[0])){o+="ं";i=j;continue}}
   if(cons)o+="्";o+=c[1];cons=true;i=j;continue}
  const v=at(VM,i);
  if(v){const j=i+v[0].length;if(cons){o+=(v[0]=="a"&&j==w.length&&w.length>2)?"ा":v[2]}else o+=v[1];cons=false;i=j;continue}
  o+=w[i];cons=false;i++}
 return o}

let learned=[];try{learned=JSON.parse(localStorage.getItem("vanshavali_names"))||[]}catch(e){}
let IDX=[];
function index(){IDX=[...new Set([...learned,...WORDS])].map(w=>{const n=norm(roman(w));return{w,n,s:skel(n),f:skel(n.replace(/a$/,""))}})}
index();
function learn(text){let ch=false;String(text||"").split(/[\s,.()\/-]+/).forEach(w=>{if(w.length>1&&/^[ऀ-ॣ]+$/.test(w)&&!WORDS.includes(w)&&!learned.includes(w)){learned.unshift(w);ch=true}});
 if(ch){learned=learned.slice(0,800);try{localStorage.setItem("vanshavali_names",JSON.stringify(learned))}catch(e){}index()}}
function suggest(word){
 if(/[ऀ-ॿ]/.test(word))return{list:IDX.filter(x=>x.w.startsWith(word)&&x.w!=word).slice(0,6).map(x=>x.w),sel:-1};
 const n=norm(word),s=skel(n),endA=/a$/i.test(word);if(!n)return{list:[],sel:-1};
 const rank=x=>x.n==n?0:x.s==s?(/a$/.test(x.n)==endA?1:2):x.f==s?3:x.n.startsWith(n)?4:(s.length>1&&x.s.startsWith(s))?5:9;
 const hit=IDX.map(x=>[rank(x),x]).filter(a=>a[0]<9).sort((a,b)=>a[0]-b[0]||a[1].n.length-b[1].n.length);
 const lit=translit(word),list=hit.slice(0,5).map(a=>a[1].w);
 if(!list.includes(lit))list.push(lit);
 const sel=hit.length&&hit[0][0]<=2?0:list.indexOf(lit);
 return{list,sel}}

/* ---- UI ---- */
let on=true;try{on=localStorage.getItem("vanshavali_translit")!=="0"}catch(e){}
const box=document.createElement("div");box.id="sg";let tgt=null,cur=null,busy=false;
const digits=s=>s.replace(/[०-९]/g,c=>"०१२३४५६७८९".indexOf(c));
function hide(){box.style.display="none";tgt=cur=null}
function wordAt(el,end){const m=el.value.slice(0,end).match(/(?:[A-Za-z]+|[ऀ-ॿ]+)$/);return m?{start:end-m[0].length,end,word:m[0]}:null}
function put(el,w,text){
 el.value=el.value.slice(0,w.start)+text+el.value.slice(w.end);
 const p=w.start+text.length+(el.value.length>w.start+text.length&&/[\s,.]/.test(el.value[w.start+text.length])?1:0);
 try{el.setSelectionRange(p,p)}catch(e){}
 busy=true;el.dispatchEvent(new Event("input",{bubbles:true}));busy=false}
function show(el){
 const w=wordAt(el,el.selectionStart);if(!w||w.word.length<(/[a-z]/i.test(w.word)?1:2))return hide();
 const r=suggest(w.word);if(!r.list.length)return hide();
 tgt=el;cur={...w,...r};render()}
function render(){
 box.innerHTML="";cur.list.forEach((t,i)=>{const d=document.createElement("div");d.textContent=t;if(i==cur.sel)d.className="on";
  d.onpointerdown=e=>{e.preventDefault();const el=tgt;put(el,cur,t);learn(t);hide()};box.append(d)});
 const b=tgt.getBoundingClientRect();box.style.display="flex";box.style.left=Math.max(4,Math.min(b.left,innerWidth-box.offsetWidth-4))+"px";
 box.style.top=(b.bottom+box.offsetHeight+4>innerHeight?b.top-box.offsetHeight-2:b.bottom+2)+"px"}
function commit(){if(tgt&&cur&&cur.sel>=0&&/^[A-Za-z]+$/.test(cur.word))put(tgt,cur,cur.list[cur.sel]);hide()}

document.addEventListener("input",e=>{
 const el=e.target;if(busy||!(el.tagName=="TEXTAREA"||el.tagName=="INPUT"&&["text","search",""].includes(el.getAttribute("type")||"")))return;
 if(/[०-९]/.test(el.value)){const p=el.selectionStart;el.value=digits(el.value);el.setSelectionRange(p,p)}
 if(!on||!el.dataset.mr)return;
 const p=el.selectionStart,last=el.value[p-1];
 if(last&&/[\s,.)\/-]/.test(last)){
  const w=wordAt(el,p-1);
  if(w&&/^[A-Za-z]+$/.test(w.word)){const r=(cur&&tgt===el&&cur.word==w.word)?cur:suggest(w.word);if(r.sel>=0){put(el,w,r.list[r.sel])}}
  return hide()}
 show(el)},true);
document.addEventListener("keydown",e=>{
 if(!cur||e.target!==tgt)return;
 if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();const n=cur.list.length;cur.sel=((cur.sel<0?(e.key=="ArrowDown"?-1:0):cur.sel)+(e.key=="ArrowDown"?1:-1)+n)%n;render()}
 else if(e.key=="Enter"||e.key=="Tab"){if(cur.sel>=0){if(e.key=="Enter")e.preventDefault();put(tgt,cur,cur.list[cur.sel]);hide()}}
 else if(e.key=="Escape"){e.preventDefault();hide()}},true);
document.addEventListener("focusout",e=>{if(e.target===tgt)commit();if(e.target.dataset&&e.target.dataset.mr)learn(e.target.value)},true);
addEventListener("scroll",()=>hide(),true);
document.body.append(box);

window.MR={translit,suggest,digits,key:s=>String(s||"").split(/\s+/).filter(Boolean).map(w=>norm(/[\u0900-\u097f]/.test(w)?roman(w):w).replace(/a/g,"")).join(" "),
 get on(){return on},set on(v){on=v;hide();try{localStorage.setItem("vanshavali_translit",v?"1":"0")}catch(e){}},
 text:s=>on?s.replace(/[A-Za-z]+/g,w=>{const r=suggest(w);return r.sel>=0?r.list[r.sel]:w}):s};
})();
