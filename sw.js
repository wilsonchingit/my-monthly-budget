'use strict';
const EXPECTED='https://wilsonchingit.github.io/my-monthly-budget/';
const SCOPE=self.registration.scope;
const PREFIX='my-budget-70-production-'+SCOPE+'-';
const CACHE=PREFIX+'3';
const ASSETS=['index.html','manifest.json','icon-192.png','icon-512.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{if(SCOPE!==EXPECTED)throw Error('Production scope mismatch');const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{if(SCOPE!==EXPECTED)throw Error('Production scope mismatch');for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request;if(SCOPE!==EXPECTED||req.method!=='GET'||!req.url.startsWith(SCOPE))return;const u=new URL(req.url);if(req.mode==='navigate'&&(u.pathname===new URL(SCOPE).pathname||u.pathname===new URL(ASSETS[0]).pathname)){event.respondWith((async()=>{try{const response=await fetch(req,{cache:'no-cache'});if(response.ok)return response;throw Error('Navigation failed')}catch(err){const hit=await (await caches.open(CACHE)).match(ASSETS[0]);if(hit)return hit;throw err}})());return}if(ASSETS.includes(req.url)){event.respondWith((async()=>{const hit=await (await caches.open(CACHE)).match(req);return hit||fetch(req)})())}});
