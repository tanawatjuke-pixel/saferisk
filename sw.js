/* Safe-RISK Stroke. ออกรุ่นใหม่ให้เปลี่ยนเลข CACHE
   ลบเฉพาะแคชที่ขึ้นต้นด้วย saferisk- เพราะ Safe-HERB อยู่โดเมนเดียวกัน */
const CACHE="saferisk-v1.5",FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("saferisk-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==="navigate")return e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put("./index.html",c)))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match("./index.html"))));
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(h=>h||fetch(e.request)))});
