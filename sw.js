const C='aff-v31';const F=['index.html','404.html','stories.html','storybook.html','riddles.html','math.html','facts.html','music.html','videos.html','games.html','parents.html','printables.html','explore.html','library.html','ai.html','draw.html','adventure.html','tshirts.html','free-sample.html','gifts.html','gifts/story.html','gifts/coloring-star.svg','gifts/coloring-duck.svg','gifts/arabic-letters.html','gifts/english-letters.html','gifts/numbers.html','gifts/puzzle.html','gifts/activity-week.html','gifts/gift-card.html','gifts/kindness-coupons.html','letters.html','blog.html','story-walking-library-ar.html','story-walking-library-en.html','manifest.json','assets/kids.css','assets/kids.js','images/hero.svg','og-image.svg','favicon.svg','favicon.ico','privacy.html','assets/consent.js','assets/kids-assistant.js','assets/article.css','assets/article.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 let url;try{url=new URL(e.request.url)}catch(err){return}
 if(url.origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).then(res=>{
  if(res&&res.ok){let cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}
  return res}).catch(()=>caches.match(e.request).then(r=>{
   if(r)return r;
   if(e.request.mode==='navigate')return caches.match('404.html').then(x=>x||caches.match('index.html'));
   return new Response('',{status:504,statusText:'Offline'})})))});
