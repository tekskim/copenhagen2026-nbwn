const C='cph-v17';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png','map.pmtiles','lib/leaflet.css','lib/MarkerCluster.css','lib/leaflet.markercluster.js','lib/leaflet.js','lib/pmtiles.js','lib/protomaps-leaflet.js','land.json','img/ama.jpg','img/chb.jpg','img/chr.jpg','img/des.jpg','img/gly.jpg','img/ill.jpg','img/kas.jpg','img/lou.jpg','img/mar.jpg','img/nyh.jpg','img/rad.jpg','img/ros.jpg','img/run.jpg','img/str.jpg','img/tiv.jpg','img/vfk.jpg','img/vue.jpg','img/kai.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return; // 인터넷 지도 타일은 캐시하지 않는다
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
