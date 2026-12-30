(()=>{
const L={en:{n:"English",stop:"Stop. This looks like a scam.",wait:"Wait. Check this first.",none:"No known scam signs found.",adv:"This is not proof it is true or safe. Verify with an official source.",fact:"Find fact-checks",say:"Read aloud",none2:"No matching fact-check found. That does not make it true.",rel:"Related fact-checks. Read them to see if they match.",err:"Could not load. Check your key and internet."},
hi:{n:"हिन्दी",stop:"रुकिए। यह धोखा लगता है।",wait:"ठहरिए। पहले जाँच लें।",none:"धोखे का कोई जाना-पहचाना संकेत नहीं मिला।",adv:"यह सच या सुरक्षित होने का सबूत नहीं है। आधिकारिक स्रोत से जाँचें।",fact:"फ़ैक्ट-चेक खोजें",say:"सुनें",none2:"कोई मिलता फ़ैक्ट-चेक नहीं मिला। इससे बात सच साबित नहीं होती।",rel:"मिलते-जुलते फ़ैक्ट-चेक। पढ़कर मिलान करें।",err:"लोड नहीं हुआ। की और इंटरनेट जाँचें।"},
gu:{n:"ગુજરાતી",stop:"અટકો. આ છેતરપિંડી લાગે છે.",wait:"થોભો. પહેલા તપાસો.",none:"છેતરપિંડીના કોઈ જાણીતા સંકેત મળ્યા નથી.",adv:"આ સાચું કે સુરક્ષિત હોવાનો પુરાવો નથી. સત્તાવાર સ્ત્રોતથી તપાસો.",fact:"ફેક્ટ-ચેક શોધો",say:"સાંભળો",none2:"કોઈ ફેક્ટ-ચેક મળ્યું નથી. તેથી વાત સાચી સાબિત થતી નથી.",rel:"મળતાં ફેક્ટ-ચેક. વાંચીને સરખાવો.",err:"લોડ ન થયું. કી અને ઇન્ટરનેટ તપાસો."}};
const T={"Police or agency threat":["पुलिस या एजेंसी की धमकी","પોલીસ કે એજન્સીની ધમકી"],"Asks for a secret code":["गुप्त कोड माँगता है","ગુપ્ત કોડ માંગે છે"],"Wants you to install something":["ऐप इंस्टॉल करवाना चाहता है","એપ ઇન્સ્ટોલ કરાવવા માંગે છે"],"PIN or scan to receive money":["पैसे पाने के लिए पिन या स्कैन","પૈસા મેળવવા પિન કે સ્કેન"],"Promises easy returns":["आसान मुनाफ़े का वादा","સહેલા નફાનું વચન"],"Too-easy job offer":["बहुत आसान कमाई का ऑफ़र","બહુ સહેલી કમાણીની ઑફર"],"Surprise prize":["अचानक इनाम","અચાનક ઇનામ"],"Threatens to cut a service":["सेवा बंद करने की धमकी","સેવા બંધ કરવાની ધમકી"],"Rushes you":["जल्दी करवाता है","ઉતાવળ કરાવે છે"],"Demands secrecy":["बात छिपाने को कहता है","વાત છુપાવવા કહે છે"],"Relative needing money":["रिश्तेदार के नाम पर पैसे","સગાના નામે પૈસા"],"Shortened link":["छोटा किया गया लिंक","ટૂંકી કરેલી લિંક"],"Disguised web address":["छिपाया गया वेब पता","છુપાવેલું વેબ સરનામું"],"Unusual web ending":["असामान्य वेब पता","અસામાન્ય વેબ સરનામું"],"Not encrypted":["असुरक्षित लिंक","અસુરક્ષિત લિંક"],"Possible copycat website":["नकली वेबसाइट हो सकती है","નકલી વેબસાઇટ હોઈ શકે"],"This sends money FROM you":["इससे आपके पैसे जाएँगे","આનાથી તમારા પૈસા જશે"],"Payment dressed up as a reward":["इनाम के नाम पर भुगतान","ઇનામના નામે ચુકવણી"]};
const host=document.createElement("div"),root=host.attachShadow({mode:"open"});host.id="ruko-host";
host.style.cssText="all:initial;position:fixed;right:16px;bottom:16px;z-index:2147483647";
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const btn=(t,f)=>{const b=el("button",t);b.onclick=f;return b};
const css=`div.p{width:min(340px,90vw);max-height:75vh;overflow:auto;background:#fff;color:#1b1f5e;border-radius:18px;box-shadow:0 8px 40px #0006;font:15px/1.45 system-ui}.h{padding:16px;color:#fff;background:#3d5a80;font-size:20px;font-weight:700}.stop{background:#d7263d}.wait{background:#ffb627;color:#1b1f5e}.b{padding:12px 16px}button{font:600 14px system-ui;margin:4px 6px 4px 0;padding:8px 12px;border-radius:99px;border:2px solid #1b1f5e;background:#fff;color:#1b1f5e;cursor:pointer}mark{background:#ffe29a}a{color:#1b1f5e}`;
function show(...n){if(!host.isConnected)document.documentElement.append(host);root.replaceChildren(el("style",css),...n)}
function close(){speechSynthesis.cancel();host.remove()}
function panel(text,lang){
 lang=lang||(/[\u0A80-\u0AFF]/.test(text)?"gu":/[\u0900-\u097F]/.test(text)?"hi":"en");
 const s=L[lang],r=analyze(text),p=el("div","","p"),b=el("div","","b"),out=el("div"),title=f=>lang=="en"?f.title:T[f.title][lang=="hi"?0:1];
 p.setAttribute("role","dialog");p.append(el("div",s[r.level],"h "+r.level),b);
 r.found.forEach(f=>{const d=el("p");d.append(el("b",title(f)));if(lang=="en")d.append(el("br"),f.why);if(f.hit)d.append(el("br"),el("mark",f.hit));b.append(d)});
 b.append(el("p",s.adv),
 btn(s.fact,()=>{const q=text.slice(0,200);chrome.runtime.sendMessage({query:q},x=>{
  if(!x||x.error)return out.replaceChildren(el("p",s.err));
  if(x.nokey)return window.open("https://www.google.com/search?q="+encodeURIComponent("fact check "+q),"_blank","noopener");
  out.replaceChildren(el("p",x.claims.length?s.rel:s.none2));
  x.claims.forEach(c=>(c.claimReview||[]).slice(0,1).forEach(v=>{if(!/^https?:/.test(v.url))return;const a=el("a",(v.publisher?.name||"")+": "+(v.textualRating||""));a.href=v.url;a.target="_blank";a.rel="noopener";const d=el("p",c.text||"");d.append(el("br"),a);out.append(d)}))})}),
 btn(s.say,()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance([s[r.level],...r.found.map(title),s.adv].join(". "));u.lang=lang+"-IN";speechSynthesis.speak(u)}));
 Object.keys(L).filter(k=>k!=lang).forEach(k=>b.append(btn(L[k].n,()=>panel(text,k))));
 b.append(btn("✕",close),out);show(p);
}
document.addEventListener("mouseup",e=>{if(e.composedPath().includes(host))return;setTimeout(()=>{const t=String(getSelection()).trim();if(t.length<8){if(root.querySelector(".go"))close();return}if(root.querySelector(".p"))return;const b=btn("✋ Ruko",()=>panel(t.slice(0,3000)));b.className="go";show(b)},10)});
document.addEventListener("keydown",e=>{if(e.key=="Escape")close()});
chrome.runtime.onMessage.addListener(m=>{if(m.text)panel(m.text.slice(0,3000))});
})();
