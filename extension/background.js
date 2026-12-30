chrome.runtime.onInstalled.addListener(()=>chrome.contextMenus.create({id:"ruko",title:"Check with Ruko",contexts:["selection","link"]}));
chrome.contextMenus.onClicked.addListener((i,tab)=>chrome.tabs.sendMessage(tab.id,{text:i.linkUrl||i.selectionText}).catch(()=>{}));
chrome.action.onClicked.addListener(()=>chrome.runtime.openOptionsPage());
chrome.runtime.onMessage.addListener((m,s,send)=>{(async()=>{
 const{key}=await chrome.storage.local.get("key");if(!key)return send({nokey:true});
 try{const r=await fetch("https://factchecktools.googleapis.com/v1alpha1/claims:search?pageSize=3&query="+encodeURIComponent(m.query)+"&key="+encodeURIComponent(key));
 if(!r.ok)throw 0;send({claims:(await r.json()).claims||[]})}catch(e){send({error:true})}
})();return true});
