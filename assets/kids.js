
const T={
ar:{home:"🏠 الرئيسية",stories:"📖 القصص",riddles:"🧩 الأحاجي",math:"🔢 الحساب الذهني",facts:"🌍 معلومات جديدة",music:"🎵 الموسيقى",videos:"🎬 الفيديو",games:"الألعاب",brand:"AI Fable Forge — عالم الأطفال",tag:"قصص مصوّرة تُقرأ بصوت، أحاجي، حساب ذهني، أغانٍ ومعلومات مدهشة — مجاناً وبدون إعلانات مزعجة للأطفال الصغار.",stars:"نجومي",make:"✨ اصنع قصة جديدة",listen:"🔊 اقرأ لي القصة",stop:"⏹ إيقاف الصوت",name:"اسم البطل (اختياري)",age:"العمر",all:"كل الأعمار",share:"شارك",next:"التالي ➜",show:"👀 أظهر الجواب",check:"تحقق",score:"النقاط",play:"▶ شغّل",pause:"⏸ إيقاف",fact:"معلومة اليوم",newfact:"معلومة جديدة",parent:"للأهل: محتوى آمن، بلا تسجيل، بلا شراء داخل الموقع، والنجوم تُحفظ على الجهاز فقط.",sale:"الدومين معروض للبيع $999",correct:"🎉 أحسنت! إجابة صحيحة",wrong:"💪 حاول مرة أخرى، أنت قريب!",bedtime:"🌙 وضع قبل النوم",quiz:"سؤال القصة"},
en:{home:"🏠 Home",stories:"📖 Stories",riddles:"🧩 Riddles",math:"🔢 Mental Math",facts:"🌍 New Facts",music:"🎵 Music",videos:"🎬 Videos",games:"Games",brand:"AI Fable Forge — Kids World",tag:"Illustrated read-aloud stories, riddles, mental math, songs and amazing facts — free, with no annoying ads, for young children.",stars:"My stars",make:"✨ Make a new story",listen:"🔊 Read to me",stop:"⏹ Stop voice",name:"Hero name (optional)",age:"Age",all:"All ages",share:"Share",next:"Next ➜",show:"👀 Show answer",check:"Check",score:"Score",play:"▶ Play",pause:"⏸ Stop",fact:"Fact of the day",newfact:"New fact",parent:"For parents: safe content, no sign-up, no in-app purchases, stars are saved only on this device.",sale:"Domain for sale $999",correct:"🎉 Well done! Correct answer",wrong:"💪 Try again, you are close!",bedtime:"🌙 Bedtime mode",quiz:"Story question"}};
let lang=localStorage.getItem('aff-lang')||'ar';
function t(k){return T[lang][k]||k}
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll('[data-tph]').forEach(e=>e.placeholder=t(e.dataset.tph));
let b=document.getElementById('langBtn');if(b)b.textContent=lang==='ar'?'🇬🇧 English':'🇸🇦 العربية';
if(window.onLang)onLang();}
function toggleLang(){lang=lang==='ar'?'en':'ar';localStorage.setItem('aff-lang',lang);applyLang();}
function stars(){return +localStorage.getItem('aff-stars')||0}
function addStar(n=1){localStorage.setItem('aff-stars',stars()+n);let e=document.getElementById('stars');if(e)e.textContent='⭐ '+stars();}
function header(){document.write(`<header><button class="lang gold" id="langBtn" onclick="toggleLang()"></button><h1 data-t="brand"></h1><p class="tag" data-t="tag"></p><span class="stars" id="stars">⭐ ${stars()}</span> <span data-t="stars"></span><nav>
<a href="index.html" data-t="home"></a><a href="stories.html" data-t="stories"></a><a href="riddles.html" data-t="riddles"></a><a href="math.html" data-t="math"></a><a href="facts.html" data-t="facts"></a><a href="music.html" data-t="music"></a><a href="videos.html" data-t="videos"></a><a href="games.html">🎮 <span data-t="games"></span></a></nav></header>`)}
function footer(){document.write(`<footer><p data-t="parent"></p><p><a href="https://aidreamweaver.store">Weaver</a> · <a href="https://neo-pulse-hub.it.com">NEO</a> · <a href="https://mindweave.store">MindWeave</a> · <span data-t="sale"></span></p></footer>`)}
// Changing illustrated scene: every call = new sky, characters, colors, objects
function scene(seed){let r=(()=>{let s=seed||Math.random()*1e9;return()=> (s=(s*9301+49297)%233280)/233280})();
const skies=[['#1e0a3c','#7c3aed'],['#06283d','#00d4ff'],['#3b0764','#ec4899'],['#052e2b','#34d399'],['#431407','#f59e0b']];
const heroes=['🦊','🐰','🦁','🐢','🦉','🐼','🦄','🐸','🐨','🦋'],places=['🏰','🌳','🚀','⛵','🏝️','🌈','🎡','🏔️'],friends=['🐥','🐿️','🦔','🐠','🦜','🐞'];
let sk=skies[Math.floor(r()*skies.length)],h=heroes[Math.floor(r()*heroes.length)],p=places[Math.floor(r()*places.length)],f=friends[Math.floor(r()*friends.length)];
let starsSvg='';for(let i=0;i<45;i++)starsSvg+=`<circle cx="${r()*800}" cy="${r()*260}" r="${1+r()*2.5}" fill="#fff" opacity="${.4+r()*.6}"/>`;
let trees='';for(let i=0;i<7;i++){let x=40+i*115+r()*40;trees+=`<text x="${x}" y="${400+r()*30}" font-size="${44+r()*30}">🌲</text>`}
return `<svg id="scene" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/>${starsSvg}<circle cx="${90+r()*620}" cy="80" r="42" fill="#ffd166"/><ellipse cx="400" cy="470" rx="520" ry="130" fill="#14532d"/>${trees}<text x="${90+r()*120}" y="330" font-size="120">${p}</text><text x="360" y="385" font-size="130">${h}</text><text x="${560+r()*120}" y="395" font-size="80">${f}</text></svg>`}
function speak(text){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang=lang==='ar'?'ar-SA':'en-US';u.rate=.88;u.pitch=1.05;speechSynthesis.speak(u)}
document.addEventListener('DOMContentLoaded',applyLang);
// ===== ALIVE: sounds, confetti, mascot, daily, progress =====
let AC;function tone(f,d=.15,type='sine',v=.18){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();let o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function sfx(n){if(n==='pop'){tone(520,.12,'square');setTimeout(()=>tone(880,.15),70)}else if(n==='win'){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.25),i*130))}else if(n==='star'){tone(1318,.3,'triangle')}else tone(440,.1)}
function confetti(n=70){const em=['🎉','⭐','🎈','🌟','🎊','💫'];for(let i=0;i<n;i++){let s=document.createElement('span');s.className='confetti';s.textContent=em[i%em.length];s.style.left=Math.random()*100+'vw';s.style.fontSize=(18+Math.random()*26)+'px';s.style.animationDuration=(2+Math.random()*2.5)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),4800)}sfx('win')}
const _addStar=addStar;addStar=function(n=1){_addStar(n);sfx('star');if(stars()%5===0)confetti(50)};
function level(){let s=stars();return s>=50?5:s>=30?4:s>=15?3:s>=5?2:1}
function daySeed(){let d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate()}
function dailyPick(arr){return arr[daySeed()%arr.length]}
function streak(){let today=new Date().toDateString(),last=localStorage.getItem('aff-last'),st=+localStorage.getItem('aff-streak')||0;
if(last!==today){let y=new Date(Date.now()-864e5).toDateString();st=(last===y)?st+1:1;localStorage.setItem('aff-streak',st);localStorage.setItem('aff-last',today)}return st}
const MASCOT_SAY={ar:["أهلاً! أنا فلفل الثعلب 🦊 اضغط عليّ!","اليوم عندنا قصة جديدة! 📖","العب واكسب النجوم ⭐","هل سمعت أغنية اليوم؟ 🎵","أنت بطل رائع! 🌟"],en:["Hi! I'm Pepper the Fox 🦊 Tap me!","A new story today! 📖","Play and earn stars ⭐","Heard today's song? 🎵","You're a great hero! 🌟"]};
function mascotHTML(){return `<div style="text-align:center"><span class="mascot" id="mascot" onclick="mascotTap()">🦊</span><span class="bubble" id="bubble">${dailyPick(MASCOT_SAY[lang])}</span>
<div class="progressbar" style="max-width:460px;margin:10px auto"><div style="width:${Math.min(100,stars()%50*2)}%"></div></div>
<p>⭐ ${stars()} · ${lang==='ar'?'المستوى':'Level'} ${level()} · 🔥 ${streak()} ${lang==='ar'?'أيام متتالية':'day streak'}</p></div>`}
function mascotTap(){sfx('pop');let b=document.getElementById('bubble');b.textContent=MASCOT_SAY[lang][Math.floor(Math.random()*MASCOT_SAY[lang].length)];b.style.animation='none';void b.offsetWidth;b.style.animation='popIn .5s';confetti(18)}
function floaters(){let d=document.createElement('div');d.className='floaters';const em=['🎈','⭐','🦋','🌈','☁️','🫧','🎵'];for(let i=0;i<16;i++){let s=document.createElement('span');s.textContent=em[i%em.length];s.style.left=Math.random()*96+'vw';s.style.animationDuration=(11+Math.random()*14)+'s';s.style.animationDelay=(-Math.random()*14)+'s';d.appendChild(s)}document.body.appendChild(d)}
document.addEventListener('DOMContentLoaded',floaters);
// character voices
const VOICES={fox:{pitch:1.4,rate:.95},owl:{pitch:.8,rate:.8},bunny:{pitch:1.7,rate:1.05},bear:{pitch:.55,rate:.78}};
function speakAs(text,who){speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang=lang==='ar'?'ar-SA':'en-US';let v=VOICES[who]||VOICES.fox;u.pitch=v.pitch;u.rate=v.rate;speechSynthesis.speak(u)}
