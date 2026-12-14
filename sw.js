/* Service worker minimal : rend la web app installable et garde l'interface en cache (les données restent en ligne). */
const V='202612142000';const SHELL=['./','index.html','config.js','shim.js','app.js','web.js','logo.png','icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open('crm-'+V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=='crm-'+V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('crm-'+V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'./#avis';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.focus();if('navigate' in c)c.navigate(url).catch(()=>{});return}}return self.clients.openWindow(url)}))});
