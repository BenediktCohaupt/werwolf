// Offline-Start: App-Dateien zuerst aus dem Netz, ohne Verbindung aus dem Cache.
// Bei JEDER Änderung die Version hochzählen, sonst sehen Geräte die alte App.
const APP='ww-app-v1';
const IMG=['werwolf','dorfbewohner','seherin','hexe','jaeger','amor','dieb','maedchen','leibwaechter','alte','suendenbock','dorfdepp','floetenspieler','hauptmann','rueckseite','tod','nacht','tag','siegdorf','siegwolf'].map(n=>`img/${n}.png`);
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','index.html','spiel.js','qr.js','manifest.webmanifest','icon-192.png',...IMG])).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ww-app-')&&x!==APP).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(APP).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
