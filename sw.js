const C='a2z-v28',CDN='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
const FILES=['./','index.html','auth.js','profile.js','systems.js','ui2.js','ui3.js','hub.js','skin.js','ui4.js','ui5.js','logos.js','logos/bank.png','logos/brac.png','logos/abbank.png','logos/bcb.png','logos/alarafah.png','logos/modhumoti.png','logos/sibl.png','logos/bkash.png','logos/nagad.png','logos/rocket.png','logos/upay.png','logos/city.png','logos/dbbl.png','logos/ucb.png','logos/pubali.png','logos/islami.png','manifest.json','icon-192.png','icon-512.png',CDN];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('a2z-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
// সার্ভারের (Supabase) উত্তর কখনো ক্যাশে রাখা হয় না
if(e.request.method!='GET'||(u.origin!==location.origin&&u.href!==CDN)||u.pathname.endsWith('config.json'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request)))});
