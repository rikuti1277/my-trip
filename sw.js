const C="trip-v2",A=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET")return;
 if(u.hostname.endsWith("googleapis.com")||u.hostname.endsWith("firebaseio.com"))return;
 if(u.hostname==="www.gstatic.com"){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})));return}
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))))});
self.addEventListener("push",e=>{
 let d={};try{const j=e.data.json();d=j.data||j.notification||j}catch(_){}
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cl=>{
  if(cl.some(c=>c.visibilityState==="visible"))return;
  return self.registration.showNotification(d.title||"みんなの旅プラン",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",tag:d.tag||"trip",data:{url:d.url||"./"}})}))});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(cl=>{
  for(const c of cl){if("focus" in c)return c.focus()}
  return self.clients.openWindow(e.notification.data.url||"./")}))});