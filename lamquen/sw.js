const CACHE='lamquen-v1';
const CORE=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./vid/vid-pushup.webp", "./vid/vid-shouldertap.webp", "./img/bridge-A.webp", "./img/bridge-B.webp", "./img/doorrow-A.webp", "./img/doorrow-B.webp", "./img/kneelpush-A.webp", "./img/kneelpush-B.webp", "./img/pushup-A.webp", "./img/pushup-B.webp", "./img/rocking-A.webp", "./img/rocking-B.webp", "./img/rocking-C.webp", "./img/shouldertap-A.webp", "./img/shouldertap-B.webp", "./img/squat-A.webp", "./img/squat-B.webp", "./img/towelcurl-A.webp", "./img/towelcurl-B.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lamquen-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  // network first for the page (to get updates), fall back to cache offline
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res})));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>m)))}
});
