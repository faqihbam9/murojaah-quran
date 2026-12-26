const APP='muroj-app-0f885f2c',TEKS='muroj-teks',FILES=['./','index.html','manifest.webmanifest','ikon-192.png','ikon-512.png','akun.json','kelola.html','kelola.webmanifest','kelola-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('muroj-app-')&&x!==APP).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  if(u.origin===location.origin){
    // halaman: ambil yang terbaru dulu (daftar akun ikut terbaru), pakai simpanan bila tanpa internet
    const k=u.origin+u.pathname;
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(APP).then(c=>c.put(k,y)))}return x}).catch(async()=>await caches.match(k)||(r.mode==='navigate'?caches.match('index.html'):Response.error())));
  }else if(['cdn.jsdelivr.net','fonts.googleapis.com','fonts.gstatic.com'].includes(u.host)){
    e.respondWith(caches.open(TEKS).then(async c=>{const h=await c.match(r,{ignoreSearch:u.host==='cdn.jsdelivr.net'});if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')e.waitUntil(c.put(r,x.clone()));return x}));
  }
});
