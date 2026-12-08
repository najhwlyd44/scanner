const V='abozain-v1';
const CORE=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const LIBS=['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js','https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/worker.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(CORE);await Promise.all(LIBS.map(u=>fetch(u).then(r=>r.ok&&c.put(u,r)).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const same=u.origin===location.origin;
  const lib=/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|unpkg\.com|tessdata|projectnaptha/.test(u.hostname+u.href);
  if(!same&&!lib)return;
  if(r.mode==='navigate'||(same&&u.pathname.endsWith('/index.html'))){
    e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put('./',cp));return x}).catch(()=>caches.match('./')));return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})));
});
