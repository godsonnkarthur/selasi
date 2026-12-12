// Selasi's Market service worker: app shell works offline, updates arrive as soon as you are online.
const V='selasi-v2';
const SHELL=['./','index.html','admin.html','style.css','products.js','firebase-config.js','pwa.js','check.html','logo.jpg','manifest.webmanifest','admin.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/admin-icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const keep=(r,res)=>{if(res&&res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  e.respondWith(fetch(r).then(res=>keep(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));return}
 if(/(^|\.)gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname)){
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>keep(r,res))))}
});
