'use strict';
// Only cache this app's static files. Artwork and photos never enter the request cache.
const VERSION='ds-20261227-3';
const PREFIX='doodlesteps:'+self.registration.scope+':';
const KEY=PREFIX+VERSION;
const urls=['./','index.html','style.css','app.js','art.js','prehistoric.js','dogs.js','garden.js','sweets.js','bakery.js','raceday.js','space.js','magic.js','people.js','motors.js','island.js','practice.js','ocean.js','catalog.js','kittens.js','sitting.js','portrait.js','tabby.js','animals.js','nature.js','travel.js','gulf.js','study.js','scenes.js','beginnings.js','structure.js','bahrain.js','img/icon-180.png','img/icon-192.png','img/icon-512.png','img/maskable.png','manifest.webmanifest'].map(s=>new URL(s,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(KEY);
 await Promise.all(urls.slice(1).map(async url=>{
  const r=await fetch(url===urls[1]?urls[0]:url,{cache:'reload',credentials:'same-origin'});
  if(!r.ok||r.redirected||(!url.endsWith('index.html')&&r.headers.get('content-type')?.includes('text/html')))throw Error('Asset missing');
  await cache.put(url,r);
 }));
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==KEY&&k.startsWith(PREFIX))await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);url.search='';url.hash='';
 const index=urls.indexOf(url.href);
 if(index<0)return;
 event.respondWith((async()=>{
  const c=await caches.open(KEY);
  return await c.match(urls[index||1])||fetch(req);
 })());
});
