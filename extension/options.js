chrome.storage.local.get("key").then(x=>k.value=x.key||"");
s.onclick=async()=>{await chrome.storage.local.set({key:k.value.trim()});m.textContent="Saved"};
