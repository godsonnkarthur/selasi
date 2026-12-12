// Registers the service worker and shows install help (Android prompt, iPhone instructions) and an offline notice.
(()=>{
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const name=document.title.includes('Admin')?'Selasi Admin':'Selasi’s Market';
const dismissed=()=>{try{return Date.now()-(+localStorage.getItem('pwa-x')||0)<6048e5}catch(e){return false}};
const dismiss=()=>{try{localStorage.setItem('pwa-x',Date.now())}catch(e){}};
const place=el=>{const t=document.querySelector('.top');t?t.after(el):document.body.prepend(el)};
let dp=null,box=null;
function show(html,withInstall,force){if(force&&box){box.remove();box=null}if(box||standalone||(!force&&dismissed()))return;box=document.createElement('div');box.className='inst';
 box.innerHTML=`<span>${html}</span>${withInstall?'<button id="pwaI">Install</button>':''}<button id="pwaX" aria-label="Close">✕</button>`;place(box);
 box.querySelector('#pwaX').onclick=()=>{dismiss();box.remove();box=null};
 const i=box.querySelector('#pwaI');if(i)i.onclick=async()=>{if(!dp)return;dp.prompt();await dp.userChoice;dp=null;box.remove();box=null}}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;show('📲 Install '+name+' on your phone for faster ordering',true)});
addEventListener('appinstalled',()=>{if(box){box.remove();box=null}});
if(ios&&!standalone)addEventListener('load',()=>setTimeout(()=>show('📲 Install '+name+': tap <b>Share</b> ⬆️ then <b>Add to Home Screen</b>',false),1500));
const ib=document.querySelectorAll('#instBtn');
if(!standalone)ib.forEach(b=>{b.style.display='';b.onclick=()=>{if(dp){dp.prompt();return}
 show(ios?'📲 On iPhone: tap <b>Share</b> ⬆️ in Safari, then <b>Add to Home Screen</b>':'📲 Tap your browser menu ⋮ then <b>Install app</b> or <b>Add to Home screen</b>',false,true);scrollTo(0,0)}});
const off=document.createElement('div');off.className='inst off';off.style.display='none';off.innerHTML='<span>📡 You are offline. Saved items are shown; ordering needs internet.</span>';place(off);
const net=()=>{off.style.display=navigator.onLine?'none':'flex'};addEventListener('online',net);addEventListener('offline',net);net();
})();
