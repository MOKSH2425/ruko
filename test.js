const a=require("./engine.js"),assert=require("assert");
const t=[["Share OTP with our officer immediately","stop"],["You are under digital arrest. CBI case against you","stop"],["Install this wedding invite.apk","wait"],["upi://pay?pa=x@ybl&pn=Cashback&am=999","stop"],["तुरंत अपना OTP बताएं","stop"],["अपना OTP किसी को न बताएं","none"],["તમારો OTP મોકલો, ખાતું બંધ થશે","stop"],["તમારો OTP કોઈને ન આપો","none"],["upi://pay?pa=shop@okaxis&pn=Shop","wait"],["http://sbi-kyc.top/login","stop"],["123456 is your OTP. Do not share OTP with anyone.","none"],["Lunch at 1 tomorrow?","none"],["https://www.amazon.in/orders","none"]];
for(const[m,l]of t)assert.strictEqual(a(m).level,l,m+" -> "+JSON.stringify(a(m)));
console.log(t.length+" tests passed");
