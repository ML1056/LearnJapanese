// Réseau d'abord (tes mises à jour arrivent), cache si hors ligne
const C='jg1',F=['./','index.html','Jisho.json','Kanji_Lv1.json','manifest.json','icon.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
self.onfetch=e=>{if(e.request.method!='GET')return;e.respondWith(
 fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:true})))};
