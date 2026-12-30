(function(root){
const R=[
[/digital\s*arrest|arrest\s*warrant|money\s*launder|(cbi|ed|police|customs|narcotics|trai)\b.{0,60}(case|arrest|parcel|block|video)|(parcel|courier).{0,50}(drugs|seized|illegal)|गिरफ्तार|ડિજિટલ અરેસ્ટ|ધરપકડ/i,55,"Police or agency threat","No agency arrests anyone over a video call. Hang up."],
[/(?<!(not|never)\s)\b(share|send|tell|forward|batao|bhejo)\b.{0,25}\b(otp|pin|cvv|password)\b|(ओटीपी|OTP|पिन).{0,20}(?<!(न|नहीं|मत)\s)(बताएं|बताइए|भेजें|भेजो)|(ઓટીપી|OTP|પિન).{0,20}(?<!(ન|નહીં|ના)\s)(જણાવો|મોકલો|આપો)/i,50,"Asks for a secret code","Real banks and companies never ask for your OTP, PIN or CVV."],
[/\.apk\b|install.{0,30}(app|file)|anydesk|teamviewer|quicksupport/i,45,"Wants you to install something","Unknown apps and screen-sharing tools can read your OTPs and control your phone."],
[/(enter|put|daalo).{0,20}pin.{0,30}(receive|refund|cashback)|(receive|refund|cashback).{0,40}(upi\s*pin|scan)/i,55,"PIN or scan to receive money","You never need a UPI PIN or a scan to receive money."],
[/(guaranteed|assured|daily|double).{0,30}(return|profit|income|money)|(stock|trading|crypto).{0,30}(tips|group|vip)/i,35,"Promises easy returns","Guaranteed profit is a classic investment trap."],
[/(part[\s-]*time|work from home).{0,60}(job|earn|₹|rs)|(like|rate|review).{0,30}(video|hotel).{0,30}(earn|₹|rs)/i,40,"Too-easy job offer","Task scams pay a little first, then ask you to deposit."],
[/(lottery|lucky draw|you('ve| have)? won|kbc|prize|free gift)/i,30,"Surprise prize","You cannot win a draw you never entered."],
[/(kyc|pan|aadhaar|account|sim|electricity|power).{0,60}(block|suspend|expire|disconnect|deactivat|cut)/i,30,"Threatens to cut a service","Check in the official app or bill, not through this message."],
[/immediately|urgent|within \d+\s*(min|hour)|today only|tonight|last chance|turant|तुरंत|તરત|તાત્કાલિક/i,15,"Rushes you","Pressure is meant to stop you from checking."],
[/(don'?t|do not) (tell|inform|disconnect)|keep (this )?(secret|confidential)/i,35,"Demands secrecy","Scammers isolate you. Tell someone you trust."],
[/(new number|phone (broke|lost)).{0,120}(send|transfer|pay|money)|(mom|dad|papa|mummy).{0,80}(urgent|send).{0,30}money/i,40,"Relative needing money","Call the person on their old number first. Voices can be faked too."]];
 R.push(
[/(केवाईसी|KYC|खाता|बिजली|सिम).{0,40}(बंद|ब्लॉक|कट)|(કેવાયસી|KYC|ખાતું|વીજળી|સિમ).{0,40}(બંધ|બ્લોક|કપા)/i,30,"Threatens to cut a service","Check in the official app or bill."],
[/लॉटरी|इनाम|લોટરી|ઇનામ/,30,"Surprise prize","You cannot win a draw you never entered."],
[/घर बैठे.{0,30}कमा|ઘરે બેઠા.{0,30}કમા/,40,"Too-easy job offer","Task scams pay a little, then ask for a deposit."]);
const brands={sbi:"sbi.co.in",hdfc:"hdfcbank.com",icici:"icicibank.com",paytm:"paytm.com",amazon:"amazon.in",flipkart:"flipkart.com",indiapost:"indiapost.gov.in"};
function link(raw,add){
 let u;try{u=new URL(/^https?:/i.test(raw)?raw:"https://"+raw)}catch(e){return}
 const h=u.hostname.toLowerCase();
 if(/^(bit\.ly|tinyurl\.com|t\.co|cutt\.ly|is\.gd|rb\.gy)$/.test(h))add(25,"Shortened link","It hides where you will really land: "+h);
 if(/^\d+(\.\d+){3}$/.test(h)||h.includes("xn--")||u.username)add(40,"Disguised web address",h);
 if(/\.(top|xyz|click|loan|buzz|icu|cfd|sbs|rest)$/.test(h))add(25,"Unusual web ending",h);
 if(/^http:/i.test(raw))add(10,"Not encrypted","The link uses http.");
 for(const[b,d]of Object.entries(brands))if(h.split(/[.-]/).includes(b)&&h!==d&&!h.endsWith("."+d)&&!h.endsWith(".bank.in")&&!h.endsWith(".gov.in"))add(40,"Possible copycat website",h+" is not "+d);
}
function analyze(text){
 const t=String(text||"").trim(),found=[];let score=0,pay=null;
 const add=(p,title,why,hit)=>{if(!found.some(f=>f.title===title)){found.push({title,why,hit});score+=p}};
 if(/^upi:\/\//i.test(t)){
  const q=new URLSearchParams(t.split("?")[1]||"");
  pay={name:q.get("pn")||"Name not given",id:q.get("pa")||"ID not given",amount:q.get("am")};
  add(25,"This sends money FROM you","Approving it or entering your PIN pays "+pay.id+(pay.amount?" ₹"+pay.amount:"")+".");
  if(/refund|cashback|prize|reward|receive/i.test(decodeURIComponent(t.replace(/\+/g," "))))add(55,"Payment dressed up as a reward","It talks about receiving, but it takes your money.");
 }else{
  for(const[re,p,a,b]of R){const m=t.match(re);if(m)add(p,a,b,m[0])}
  (t.match(/(https?:\/\/[^\s]+|\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|in|top|xyz|click|loan|buzz|icu|cfd|sbs|rest|ly|net|org|co|gd|gy)\b(\/[^\s]*)?)/gi)||[]).forEach(x=>link(x.replace(/[.,)]+$/,""),add));
 }
 score=Math.min(score,100);
 return{score,found,pay,level:score>=50?"stop":score>=20?"wait":"none"};
}
root.analyze=analyze;if(typeof module!="undefined")module.exports=analyze;
})(this);
