# Ruko
Free, private, offline-capable scam checker for messages, links and UPI QR codes. No server, no API, no cost.

## Run on your computer
1. Install VS Code (code.visualstudio.com). In it, install the "Live Server" extension.
2. Right-click the ZIP > Extract All. In VS Code: File > Open Folder > pick the `ruko` folder that contains index.html.
3. Right-click index.html > Open with Live Server.
4. Press "Try an example". You should see a red "Stop" result.
Optional tests: install Node.js LTS (nodejs.org), open Terminal in VS Code, run `node test.js`.

## Put it online (GitHub Pages)
1. Make a free account at github.com. Click + > New repository, name it `ruko`, choose Public, create.
2. Click "uploading an existing file", drag in all files from INSIDE the ruko folder, Commit changes.
3. Settings > Pages > Source: Deploy from a branch > main, / (root) > Save.
4. After a few minutes your public link is https://YOUR-USERNAME.github.io/ruko/

## Install on Android
Open the link in Chrome > menu > Install app (or Add to Home screen). After installing, select a message > Share > Ruko.

## Fixes
- 404: index.html must be at the top level of the repository; wait a few minutes.
- Old version showing: reload twice.
- Offline, share and install need the https link (or Live Server for offline), not a double-clicked file.
- QR reading needs a browser with BarcodeDetector, such as Chrome on Android.
- `node` not recognised: restart VS Code after installing Node.js.

## Limits
Pattern-based, mostly English. It can miss scams or flag genuine messages. Never treat a result as proof of safety.

## Chrome extension
1. Open chrome://extensions and turn on Developer mode.
2. Load unpacked > choose the `extension` folder.
3. Refresh any open web page, select 8 or more characters, press the Ruko button. Or right-click > Check with Ruko.
Chrome's own pages, the Web Store and the built-in PDF viewer are not supported.

### Optional fact-check key
console.cloud.google.com > new project > enable "Fact Check Tools API" > Credentials > Create API key (restrict it to that API). Paste it in Ruko settings (click the extension icon). Never put the key in the code or on GitHub.
Without a key, the button opens a Google search. Selected text leaves your device only when you press "Find fact-checks".
