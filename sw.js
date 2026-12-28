// Keeps the app itself on the device. Online: newest version. Offline or slow: the saved one.
const C='ams-app';const wait=ms=>new Promise(r=>setTimeout(r,ms));
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(refresh())});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function refresh(){const r=await fetch('./',{cache:'no-cache'});if(!r.ok)throw 0;const t=await r.clone().text(),c=await caches.open(C);const app=t.match(/app\.[0-9a-f]+\.js/);if(!app)throw 0;for(const f of[app[0],'icon.png','manifest.webmanifest'])if(!await c.match(f)){const q=await fetch(f);if(!q.ok)throw 0;await c.put(f,q)}await c.put('./',r.clone());const k=(await c.keys()).filter(q=>/app\.[0-9a-f]+\.js/.test(q.url));for(const q of k.slice(0,-3))if(!q.url.endsWith(app[0]))await c.delete(q);return r}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),root=new URL('./',self.registration.scope);if(e.request.method!='GET'||u.origin!=root.origin||!u.pathname.startsWith(root.pathname))return;
  if(e.request.mode=='navigate'){const net=refresh().catch(()=>null);e.waitUntil(net);e.respondWith((async()=>{const old=await(await caches.open(C)).match('./');const r=await(old?Promise.race([net,wait(4000)]):net);return r||old||fetch(e.request)})());return}
  if(!u.pathname.includes('/data/'))e.respondWith((async()=>await(await caches.open(C)).match(u.origin+u.pathname)||fetch(e.request))())});
