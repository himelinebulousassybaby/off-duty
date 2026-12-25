// Chỉ giữ bản đã mã hóa. Mất mạng vẫn mở được app; video luôn tải mới.
const C='od-2',SHELL=['./','manifest.webmanifest','icon-192.png','icon-180.png','tuong.webp','logo.webp'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const keep=async(k,r)=>{if(r.ok){const c=await caches.open(C);await c.put(k,r.clone());const a=await c.keys();if(a.length>320)for(const x of a.filter(x=>/\.jpg\.enc$/.test(x.url)).slice(0,80))await c.delete(x)}return r};
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.mp4\.enc$/.test(u.pathname))return;
const k=e.request.mode==='navigate'?new URL('./',registration.scope).href:u.origin+u.pathname;
if(/\.jpg\.enc$|\.png$|\.webp$/.test(u.pathname))return e.respondWith(caches.match(k).then(h=>h||fetch(e.request).then(r=>keep(k,r))));
e.respondWith(fetch(e.request).then(r=>keep(k,r)).catch(async()=>await caches.match(k)||Response.error()))});
