const C='aff-v50';const F=['index.html','404.html','stories.html','storybook.html','interactive-storybook.html','riddles.html','math.html','facts.html','music.html','videos.html','games.html','parents.html','printables.html','explore.html','library.html','ai.html','draw.html','adventure.html','tshirts.html','free-sample.html','gifts.html','reading-passport.html','reading-passport-en.html','gifts/story.html','gifts/coloring-star.svg','gifts/coloring-duck.svg','gifts/arabic-letters.html','gifts/english-letters.html','gifts/numbers.html','gifts/puzzle.html','gifts/activity-week.html','gifts/gift-card.html','gifts/kindness-coupons.html','gifts/coloring-felfel-gift.svg','gifts/coloring-cat-school.svg','gifts/coloring-elephant-balloon.svg','gifts/coloring-owl-book.svg','gifts/coloring-rabbit-carrot.svg','gifts/coloring-penguin-newyear.svg','gifts/coloring-rocket-stars.svg','gifts/coloring-turtle-backpack.svg','gifts/tracing-arabic.html','gifts/tracing-english.html','gifts/tracing-numbers.html','gifts/name-tracing.html','gifts/maze-pack.html','gifts/crossword.html','gifts/count-match.html','gifts/storybook-sample.html','letters.html','blog.html','story-walking-library-ar.html','story-walking-library-en.html','manifest.json','assets/kids.css?v=20261223g','assets/kids.js?v=20261224a','images/hero.svg','og-image.svg','favicon.svg','favicon.ico','privacy.html','assets/consent.js?v=20261224a','assets/kids-assistant.js?v=20261224a','assets/article.css?v=20261223e','assets/article.js?v=20261223e'];
/* Per-file precache: one missing file must not fail the whole install
   (cache.addAll is atomic). Exact versioned script/style URLs above match
   the URLs the pages reference; offline matching also ignores ?v=. */
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 let url;try{url=new URL(e.request.url)}catch(err){return}
 if(url.origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).then(res=>{
  if(res&&res.ok){let cl=res.clone();caches.open(C).then(c=>c.put(e.request,cl))}
  return res}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>{
   if(r)return r;
   if(e.request.mode==='navigate')return caches.match('404.html',{ignoreSearch:true}).then(x=>x||caches.match('index.html',{ignoreSearch:true}));
   return new Response('',{status:504,statusText:'Offline'})})))});
