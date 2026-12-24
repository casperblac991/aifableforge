
const T={
ar:{sample:"🎁 عيّنة مجانية",gifts:"🎁 هدايا مجانية",footPrint:"🖨️ أوراق طباعة مجانية",footAdv:"🗺️ مغامرة اختر طريقك",footParents:"👨‍👩‍👧 للأهل فقط",footContact:"👨‍👩‍👧 للأهل فقط — للتواصل (الأطفال لا يراسلوننا ولا يشاركون أي معلومات شخصية):",footPrivacy:"🛡️ الخصوصية للأهل",home:"🏠 الرئيسية",stories:"📖 القصص",storybook:"📚 كتاب مصوّر صوتي",riddles:"🧩 الأحاجي",math:"🔢 الحساب الذهني",facts:"🌍 معلومات جديدة",music:"🎵 الموسيقى",videos:"🎬 الفيديو",games:"الألعاب",explore:"🔭 المستكشف",library:"📚 المكتبة المجانية",ai:"🤖 أكاديمية الذكاء الاصطناعي",draw:"🎨 ارسم ولوّن",adventure:"🗺️ اختر طريقك",letters:"✏️ تتبّع الحروف",brand:"AI Fable Forge — منصة لجيل أطفال مستقبل الذكاء الاصطناعي",tag:"منصة لجيل أطفال مستقبل الذكاء الاصطناعي: قصص وأغانٍ وألعاب، ونتعلّم الذكاء الاصطناعي والروبوتات والوكلاء بأمان — مجاناً وبدون إعلانات.",stars:"نجومي",make:"✨ اصنع قصة جديدة",listen:"🔊 اقرأ لي القصة",stop:"⏹ إيقاف الصوت",name:"اسم البطل (اختياري)",age:"العمر",all:"كل الأعمار",share:"شارك",next:"التالي ➜",show:"👀 أظهر الجواب",check:"تحقق",score:"النقاط",play:"▶ شغّل",pause:"⏸ إيقاف",fact:"معلومة اليوم",newfact:"معلومة جديدة",parent:"للأهل: محتوى بلا إعلانات وبلا تسجيل وبلا شراء، والنجوم تُحفظ على الجهاز فقط. مساعد فلفل محادثة: الذكاء الخارجي مطفأ افتراضياً (محلي فقط) ولا يُفعَّل إلا ببوابة الأهل من المساعد أو صفحة الأهل؛ عند التفعيل يُرسل السؤال وحده بلا تاريخ محادثة إلى MindWeave ومزوّد ذكاء اصطناعي خارجي. الروابط الخارجية في أقسام الأهل والمكتبة للكبار وبإشراف الأهل.",correct:"🎉 أحسنت! إجابة صحيحة",wrong:"💪 حاول مرة أخرى، أنت قريب!",bedtime:"🌙 وضع قبل النوم",quiz:"سؤال القصة",quest:"🎯 مهمة اليوم",badges:"🏅 شاراتي",blog:"📝 المدونة",parents:"👨‍👩‍👧 لوحة الأهل",print:"🖨️ أوراق للطباعة",tshirts:"👕 لوّن تيشرتك",path:"🗺️ مسار المغامرة"},
en:{sample:"🎁 Free Sample",gifts:"🎁 Free Gifts",footPrint:"🖨️ Free printables",footAdv:"🗺️ Choose your adventure",footParents:"👨‍👩‍👧 For parents only",footContact:"👨‍👩‍👧 For parents only — contact (children should not email us or share any personal information):",footPrivacy:"🛡️ Privacy for parents",home:"🏠 Home",stories:"📖 Stories",storybook:"📚 Audio Storybook",riddles:"🧩 Riddles",math:"🔢 Mental Math",facts:"🌍 New Facts",music:"🎵 Music",videos:"🎬 Videos",games:"Games",explore:"🔭 Explorer",library:"📚 Free Library",ai:"🤖 AI Academy",draw:"🎨 Draw & Color",adventure:"🗺️ Choose Your Path",letters:"✏️ Trace Letters",brand:"AI Fable Forge — For the AI Future Generation of Kids",tag:"A platform for the AI future generation of kids: stories, songs and games, learning AI, robots and agents safely — free, with no ads.",stars:"My stars",make:"✨ Make a new story",listen:"🔊 Read to me",stop:"⏹ Stop voice",name:"Hero name (optional)",age:"Age",all:"All ages",share:"Share",next:"Next ➜",show:"👀 Show answer",check:"Check",score:"Score",play:"▶ Play",pause:"⏸ Stop",fact:"Fact of the day",newfact:"New fact",parent:"For parents: no ads, no sign-up, no purchases; stars stay on this device only. The Felfel assistant is a chat: external AI is off by default (local only) and only a parent gate in the assistant or on the parents page can enable it; when enabled, only the question itself, with no chat history, is sent to MindWeave and an external AI provider. External links in the parents/library sections are for grown-ups, with parent supervision.",correct:"🎉 Well done! Correct answer",wrong:"💪 Try again, you are close!",bedtime:"🌙 Bedtime mode",quiz:"Story question",quest:"🎯 Daily quest",badges:"🏅 My badges",blog:"📝 Blog",parents:"👨‍👩‍👧 Parent dashboard",print:"🖨️ Printables",tshirts:"👕 Color Your T-Shirt",path:"🗺️ Adventure path"}};
function lsGet(k,d){try{let v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function lsJSON(k,d){try{let v=JSON.parse(lsGet(k,''));return v==null?d:v}catch(e){return d}}
function lsNum(k){let n=parseInt(lsGet(k,'0'),10);return isFinite(n)&&n>0?n:0}
let lang=(function(){try{let q=new URLSearchParams(location.search).get('lang');if(q==='ar'||q==='en')return q}catch(e){}
let v=lsGet('aff-lang','');if(v==='ar'||v==='en')return v;
if(window.AFF_DEFAULT_LANG==='ar'||window.AFF_DEFAULT_LANG==='en')return window.AFF_DEFAULT_LANG;
return 'ar'})();
function t(k){return (T[lang]&&T[lang][k])||T.ar[k]||k}
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll('[data-tph]').forEach(e=>e.placeholder=t(e.dataset.tph));
let b=document.getElementById('langBtn');if(b)b.textContent=lang==='ar'?'🇬🇧 English':'🇸🇦 العربية';
syncStars();markCurrentNav();document.querySelectorAll('header nav a,footer a').forEach(function(a){var href=a.getAttribute('href');if(!href||href.indexOf('://')>-1||href.charAt(0)==='#'||a.hasAttribute('hreflang'))return;var clean=href.split('?')[0];if(clean==='privacy.html')return;if(clean&&clean.slice(-5)!=='.html'&&clean!=='/'&&clean!=='index.html')return;a.setAttribute('href',lang==='en'?clean+'?lang=en':clean)});document.querySelectorAll('.nav-hint').forEach(e=>e.textContent=lang==='ar'?'↔ مرّر لترى كل الأنشطة':'↔ Swipe to see every activity');if(window.onLang)onLang();}
function markCurrentNav(){let page=(location.pathname.split('/').pop()||'index.html');if(page==='')page='index.html';
document.querySelectorAll('header nav a').forEach(a=>{let cur=a.getAttribute('href')===page;
if(cur){a.setAttribute('aria-current','page');try{let nav=a.parentElement;if(nav.scrollWidth>nav.clientWidth){let nr=nav.getBoundingClientRect(),ar=a.getBoundingClientRect();nav.scrollLeft+=(ar.left+ar.width/2)-(nr.left+nr.width/2)}}catch(e){}}else a.removeAttribute('aria-current')})}
function toggleLang(){lang=lang==='ar'?'en':'ar';lsSet('aff-lang',lang);try{history.replaceState(null,'',location.pathname+(lang==='en'?'?lang=en':''))}catch(e){}applyLang();if(window.affApplyMeta)affApplyMeta(lang);}
function stars(){return lsNum('aff-stars')}
function awardOnce(key,n=1){let k='aff-awarded';let a=lsJSON(k,[]);if(!Array.isArray(a))a=[];if(a.includes(key)){syncStars();return false}a.push(key);lsSet(k,JSON.stringify(a.slice(-500)));addStar(n);syncStars();return true}
function syncStars(){try{let s=stars();let e=document.getElementById('stars');if(e)e.textContent='⭐ '+s;
document.querySelectorAll('[data-stars]').forEach(x=>x.textContent=s);
document.querySelectorAll('[data-stars-full]').forEach(x=>x.textContent='⭐ '+s);
if(typeof level==='function')document.querySelectorAll('[data-level]').forEach(x=>x.textContent=level());
if(typeof streak==='function')document.querySelectorAll('[data-streak]').forEach(x=>x.textContent=streak());
if(typeof level==='function'){let lv=level(),bounds=[0,5,15,30,50,100],lo=bounds[lv-1],hi=bounds[lv]||100,pct=Math.min(100,Math.round((s-lo)/Math.max(1,hi-lo)*100));
document.querySelectorAll('[data-level-progress]').forEach(bar=>{bar.setAttribute('aria-valuenow',pct);bar.setAttribute('aria-label',(lang==='ar'?'تقدم المستوى':'Level progress')+' '+pct+'%');let fill=bar.firstElementChild;if(fill)fill.style.width=pct+'%'});
document.querySelectorAll('[data-level-pct]').forEach(x=>x.textContent=pct+'%');
document.querySelectorAll('[data-next-level]').forEach(x=>x.textContent=hi)}
let q=document.getElementById('quest');if(q&&q.innerHTML.trim()&&typeof questHTML==='function')q.innerHTML=questHTML();
let b=document.getElementById('badges');if(b&&b.innerHTML.trim()&&typeof badgesHTML==='function')b.innerHTML=badgesHTML();
let c=document.getElementById('continueBox');if(c&&c.innerHTML.trim()&&typeof continueHTML==='function')c.innerHTML=continueHTML();
}catch(err){}}
function addStar(n=1){lsSet('aff-stars',stars()+(isFinite(n)?n:1));syncStars();}
function header(){document.write(`<header><button class="lang gold" id="langBtn" onclick="toggleLang()"></button><h1 data-t="brand"></h1><p class="tag" data-t="tag"></p><span class="stars" id="stars" aria-live="polite">⭐ ${stars()}</span> <span data-t="stars"></span><nav>
<a href="index.html" data-t="home"></a>
<a href="stories.html" data-t="stories"></a>
<a href="storybook.html" data-t="storybook"></a>
<a href="letters.html" data-t="letters"></a>
<a href="games.html">🎮 <span data-t="games"></span></a>
<a href="music.html" data-t="music"></a>
<a href="free-sample.html" data-t="sample"></a>
<a href="gifts.html" data-t="gifts"></a>
<a href="riddles.html" data-t="riddles"></a>
<a href="math.html" data-t="math"></a>
<a href="facts.html" data-t="facts"></a>
<a href="videos.html" data-t="videos"></a>
<a href="explore.html" data-t="explore"></a>
<a href="ai.html" data-t="ai"></a>
<a href="draw.html" data-t="draw"></a>
<a href="adventure.html" data-t="adventure"></a>
<a href="library.html" data-t="library"></a>
<a href="printables.html" data-t="print"></a>
<a href="tshirts.html" data-t="tshirts"></a>
<a href="blog.html" data-t="blog"></a>
<a href="parents.html" data-t="parents"></a></nav><p class="nav-hint" aria-hidden="true">${lang==='ar'?'↔ مرّر لترى كل الأنشطة':'↔ Swipe to see every activity'}</p></header>`)}
function footer(){document.write(`<footer><p data-t="parent"></p><nav aria-label="كل الأنشطة · All activities" style="display:flex;flex-wrap:wrap;gap:.35em 1em;justify-content:center;line-height:1.7;margin:.6em auto;max-width:980px"><a href="./">الصفحة الرئيسية لأنشطة الأطفال · Kids activities home page</a><a href="stories.html">قصص أطفال مصوّرة قبل النوم · Illustrated bedtime stories for kids</a><a href="storybook.html">كتاب القصص المصوّر الصوتي · Audio illustrated storybook for kids</a><a href="letters.html">تتبّع الحروف العربية والإنجليزية · Trace Arabic and English letters</a><a href="riddles.html">أحاجي وألغاز ذكية للأطفال · Smart riddles and puzzles for kids</a><a href="math.html">ألعاب الحساب الذهني للأطفال · Mental math games for kids</a><a href="facts.html">معلومات مدهشة للأطفال · Amazing facts for kids</a><a href="music.html">أغاني أطفال بالصوت والكلمات · Kids songs with voice and lyrics</a><a href="videos.html">فيديوهات أغاني وقصص آمنة للأطفال · Safe kids song and story videos</a><a href="games.html">ألعاب أطفال متحركة آمنة · Safe animated kids games</a><a href="explore.html">المستكشف الصغير: طبيعة وفضاء · Little Explorer: nature and space</a><a href="library.html">المكتبة المجانية للأطفال والأهل · Free library for kids and parents</a><a href="ai.html">أكاديمية الذكاء الاصطناعي للأطفال · AI Academy for kids</a><a href="draw.html">ارسم ولوّن لوحتك · Draw and colour your picture</a><a href="adventure.html">مغامرة اختر طريقك مع فلفل · Choose-your-path adventure with Felfel</a><a href="tshirts.html">لوّن تيشرتك بتصميمك · Colour your T-shirt with your design</a><a href="printables.html">أوراق طباعة مجانية للأطفال · Free printables for kids</a><a href="gifts.html">هدايا رأس السنة المجانية للوالدين والأطفال · Free New Year gifts for parents and kids</a><a href="parents.html">لوحة الأهل: التقدم والسلامة · Parent dashboard: progress and safety</a><a href="blog.html">مدونة قصص وأنشطة عائلية · Kids stories and family activities blog</a><a href="free-sample.html">عيّنة مجانية: قصة وألغاز للطباعة · Free sample: printable story and puzzles</a><a href="story-walking-library-ar.html" hreflang="ar" lang="ar">قصة «المكتبة التي تمشي» بالعربية</a><a href="story-walking-library-en.html" hreflang="en" lang="en">The Walking Library story in English</a><a href="privacy.html">خصوصية الأطفال والأهل · Privacy for parents and kids</a></nav><p><span data-t="footParents"></span>: <a href="https://aidreamweaver.store" rel="noopener">Weaver</a> · <a href="https://neo-pulse-hub.it.com" rel="noopener">NEO</a> · <a href="https://mindweave.store" rel="noopener">MindWeave</a></p>${document.getElementById('parents-contact')?'':'<p><span data-t="footContact"></span> <a href="mailto:hello@mindweave.store" dir="ltr">hello@mindweave.store</a></p>'}</footer>`)}
// Consistent illustrated scene (same characters/style, varied crops)
function scene(seed){let s=seed||Math.floor(Math.random()*1e9);let pos=['50% 50%','20% 40%','80% 40%','35% 65%','65% 65%','50% 25%'][Math.abs(s)%6];
return `<img src="images/hero.svg" alt="" style="width:100%;aspect-ratio:16/9;object-fit:cover;object-position:${pos};border-radius:16px;display:block">`}
function pickVoice(){try{let vs=speechSynthesis.getVoices()||[];let pref=lang==='ar'?'ar':'en';return vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(pref))||null}catch(e){return null}}
function speechFallback(text){let id='speech-fallback';let box=document.getElementById(id);if(!box){box=document.createElement('p');box.id=id;box.className='feedback';box.setAttribute('role','status');box.setAttribute('aria-live','polite');box.style.cssText='position:fixed;inset-inline:14px;top:calc(12px + env(safe-area-inset-top,0px));z-index:10003;box-sizing:border-box;max-width:560px;margin:auto;background:#fff7ed;color:#431407;border:2px solid #f59e0b;border-radius:16px;padding:12px 16px;font-weight:800;box-shadow:0 12px 32px rgba(0,0,0,.35)';document.body.appendChild(box)}
box.textContent=(lang==='ar'?'🔇 الصوت غير متاح على هذا الجهاز. اقرأ مع شخص كبير: ':'🔇 Voice is not available on this device. Read together: ')+text;clearTimeout(box._t);box._t=setTimeout(()=>box.remove(),7000)}
function speak(text){if(!('speechSynthesis' in window)){speechFallback(text);return}
let run=(retry)=>{speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang=lang==='ar'?'ar-SA':'en-US';let v=retry?null:pickVoice();if(v)u.voice=v;u.rate=.88;u.pitch=1.05;u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled'))return;if(!retry)run(true);else speechFallback(text)};speechSynthesis.speak(u)};
if(speechSynthesis.getVoices().length)run();else{let done=false;let go=()=>{if(!done){done=true;run()}};speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',go,{once:true});setTimeout(go,700)}}
document.addEventListener('DOMContentLoaded',applyLang);
// ===== ALIVE: sounds, confetti, mascot, daily, progress =====
let AC;function tone(f,d=.15,type='sine',v=.18){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();let o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
function sfx(n){if(n==='pop'){tone(520,.12,'square');setTimeout(()=>tone(880,.15),70)}else if(n==='win'){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.25),i*130))}else if(n==='star'){tone(1318,.3,'triangle')}else tone(440,.1)}
function confetti(n=70){const em=['🎉','⭐','🎈','🌟','🎊','💫'];for(let i=0;i<n;i++){let s=document.createElement('span');s.className='confetti';s.textContent=em[i%em.length];s.style.left=Math.random()*100+'vw';s.style.fontSize=(18+Math.random()*26)+'px';s.style.animationDuration=(2+Math.random()*2.5)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),4800)}sfx('win')}
const _addStar=addStar;addStar=function(n=1){_addStar(n);touchStreak();lsSet('aff-acts',lsNum('aff-acts')+1);lsSet('aff-lastact',new Date().toLocaleString());sfx('star');syncStars();if(stars()>0&&stars()%10===0)confetti(50)};
function level(){let s=stars();return s>=50?5:s>=30?4:s>=15?3:s>=5?2:1}
function daySeed(){let d=new Date();return d.getFullYear()*372+(d.getMonth()+1)*31+d.getDate()}
function dailyPick(arr){return arr[daySeed()%arr.length]}
function streak(){let today=new Date().toDateString(),y=new Date(Date.now()-864e5).toDateString(),last=lsGet('aff-last',''),st=lsNum('aff-streak');
return (last===today||last===y)?st:0}
function touchStreak(){let today=new Date().toDateString(),y=new Date(Date.now()-864e5).toDateString(),last=lsGet('aff-last','');
if(last===today)return;lsSet('aff-streak',last===y?lsNum('aff-streak')+1:1);lsSet('aff-last',today)}
const MASCOT_SAY={ar:["أهلاً! أنا فلفل الثعلب 🦊 اضغط عليّ!","اليوم عندنا قصة جديدة! 📖","العب واكسب النجوم ⭐","هل سمعت أغنية اليوم؟ 🎵","أنت بطل رائع! 🌟"],en:["Hi! I'm Felfel the Fox 🦊 Tap me!","A new story today! 📖","Play and earn stars ⭐","Heard today's song? 🎵","You're a great hero! 🌟"]};
function mascotHTML(){return `<div style="text-align:center"><button type="button" class="mascotBtn" onclick="mascotTap()" aria-label="${lang==='ar'?'اضغط على فلفل الثعلب':'Tap Felfel the fox'}"><img class="mascot" id="mascot" src="images/hero.svg" alt="" style="width:170px;height:170px;object-fit:cover;object-position:50% 45%;border-radius:50%;border:5px solid var(--gold)"></button><span class="bubble" id="bubble">${dailyPick(MASCOT_SAY[lang])}</span>
${(()=>{let lv=level(),bounds=[0,5,15,30,50,100],lo=bounds[lv-1],hi=bounds[lv]||100,pct=Math.min(100,Math.round((stars()-lo)/Math.max(1,hi-lo)*100));return `<div class="progressbar" data-level-progress role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${lang==='ar'?'تقدم المستوى':'Level progress'} ${pct}%" style="max-width:460px;margin:10px auto"><div style="width:${pct}%"></div></div><p><span data-level-pct>${pct}%</span> · ${lang==='ar'?'التالي عند':'Next level at'} <span data-next-level>${hi}</span> ⭐</p>`})()}
<p>⭐ <span data-stars>${stars()}</span> · ${lang==='ar'?'المستوى':'Level'} <span data-level>${level()}</span> · 🔥 <span data-streak>${streak()}</span> ${lang==='ar'?'أيام متتالية':'day streak'}</p></div>`}
function mascotTap(){sfx('pop');let b=document.getElementById('bubble');b.textContent=MASCOT_SAY[lang][Math.floor(Math.random()*MASCOT_SAY[lang].length)];b.style.animation='none';void b.offsetWidth;b.style.animation='popIn .5s'}
function floaters(){let d=document.createElement('div');d.className='floaters';d.setAttribute('aria-hidden','true');const em=['🎈','⭐','🦋','🌈','☁️','🫧','🎵'];for(let i=0;i<6;i++){let s=document.createElement('span');s.textContent=em[i%em.length];s.style.left=Math.random()*96+'vw';s.style.animationDuration=(11+Math.random()*14)+'s';s.style.animationDelay=(-Math.random()*14)+'s';d.appendChild(s)}document.body.appendChild(d)}
document.addEventListener('DOMContentLoaded',floaters);
// character voices
const VOICES={fox:{pitch:1.4,rate:.95},owl:{pitch:.8,rate:.8},bunny:{pitch:1.7,rate:1.05},bear:{pitch:.55,rate:.78}};
function speakAs(text,who,retry){if(!('speechSynthesis' in window)){speechFallback(text);return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.lang=lang==='ar'?'ar-SA':'en-US';let v0=retry?null:pickVoice();if(v0)u.voice=v0;let v=VOICES[who]||VOICES.fox;u.pitch=v.pitch;u.rate=v.rate;u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled'))return;if(!retry)speakAs(text,who,true);else speechFallback(text)};speechSynthesis.speak(u)}

// ===== TOP-10 inspired: daily quest, badges, age path, PWA, theme =====
const QUESTS={ar:[["📖 اقرأ قصة","stories.html"],["🎵 اسمع أغنية","music.html"],["🔢 العب حساباً","math.html"],["🧩 حل أحجية","riddles.html"],["🎮 العب لعبة","games.html"],["🌍 تعلّم معلومة","facts.html"],["✏️ تتبّع حرفاً","letters.html"]],
en:[["📖 Read a story","stories.html"],["🎵 Hear a song","music.html"],["🔢 Play math","math.html"],["🧩 Solve a riddle","riddles.html"],["🎮 Play a game","games.html"],["🌍 Learn a fact","facts.html"],["✏️ Trace a letter","letters.html"]]};
function questHTML(){let q=QUESTS[lang],d=daySeed(),items=[q[d%q.length],q[(d+2)%q.length],q[(d+4)%q.length]];
let key='aff-quest-'+new Date().toDateString(),done=lsJSON(key,[]);if(!Array.isArray(done))done=[];
return `<h2>${t('quest')}</h2>`+items.map((it,i)=>`<label class="quest ${done.includes(i)?'done':''}"><input type="checkbox" ${done.includes(i)?'checked':''} onchange="questDone(${i},this.checked)"> <a href="${it[1]}">${it[0]}</a></label>`).join('')+
`<p>${done.length}/3 ${lang==='ar'?'أنجزت اليوم':'done today'} ${done.length===3?'🏆':''}</p>`}
function questDone(i,on){let key='aff-quest-'+new Date().toDateString(),done=lsJSON(key,[]);if(!Array.isArray(done))done=[];
if(on&&!done.includes(i)){done.push(i);awardOnce(key+'-'+i,2);if(done.length===3)confetti(90)}if(!on)done=done.filter(x=>x!==i);
lsSet(key,JSON.stringify(done));let e=document.getElementById('quest');if(e)e.innerHTML=questHTML();syncStars()}
function creditQuestForPage(){try{let page=(location.pathname.split('/').pop()||'index.html');let q=QUESTS[lang],d=daySeed(),items=[q[d%q.length],q[(d+2)%q.length],q[(d+4)%q.length]];let i=items.findIndex(it=>it[1]===page);if(i<0)return false;let key='aff-quest-'+new Date().toDateString(),done=lsJSON(key,[]);if(!Array.isArray(done))done=[];if(done.includes(i))return false;done.push(i);lsSet(key,JSON.stringify(done));awardOnce(key+'-'+i,2);if(done.length===3)confetti(90);let e=document.getElementById('quest');if(e)e.innerHTML=questHTML();syncStars();return true}catch(e){return false}}
const BADGES=[[5,"🌱","البداية","First steps"],[15,"⭐","نجم صاعد","Rising star"],[30,"🏅","بطل القصص","Story hero"],[50,"👑","ملك المغامرات","Adventure king"],[100,"🚀","أسطورة","Legend"]];
function badgesHTML(){return `<h2>${t('badges')}</h2><div class="grid">`+BADGES.map(b=>{let ok=stars()>=b[0];
return `<div class="tile ${ok?'':'locked'}"><div style="font-size:56px">${ok?b[1]:'🔒'}</div><h3>${lang==='ar'?b[2]:b[3]}</h3><p>${b[0]} ⭐</p></div>`}).join('')+'</div>'}
function pathHTML(){let steps=lang==='ar'?[["🌱","2-4","قصص وأغانٍ","stories.html"],["⭐","5-7","أحاجي وحساب","math.html"],["🚀","8-10","تحديات ومعلومات","facts.html"]]:
[["🌱","2-4","Stories & songs","stories.html"],["⭐","5-7","Riddles & math","math.html"],["🚀","8-10","Challenges & facts","facts.html"]];
return `<h2>${t('path')}</h2><div class="path">`+steps.map((s,i)=>`<a class="step s${i}" href="${s[3]}"><span>${s[0]}</span><b>${s[1]}</b><small>${s[2]}</small></a>${i<2?'<div class="trail">•••</div>':''}`).join('')+'</div>'}
/* Service worker registration lives in consent.js (loaded on every page). */
document.addEventListener('DOMContentLoaded',()=>{let l=document.createElement('link');l.rel='manifest';l.href='manifest.json';document.head.appendChild(l);
lsSet('aff-visits',lsNum('aff-visits')+1)});
// ===== ENRICH: every page gets multiple useful sections =====
function enrichPage(){let old=document.getElementById('enrich');if(old)old.remove();let main=document.querySelector('main');if(!main)return;
let ar=lang==='ar';let page=(location.pathname.split('/').pop()||'index.html');
let feats=[['letters.html','✏️','تتبّع الحروف العربية والإنجليزية','Trace Arabic & English letters'],['storybook.html','📚','كتاب قصص مصوّر صوتي','Audio storybook'],['adventure.html','🗺️','مغامرة اختر طريقك','Choose-your-path adventure'],['tshirts.html','👕','لوّن تيشرتك','Color your t-shirt'],['printables.html','🖨️','أوراق طباعة مجانية','Free printables'],['draw.html','🎨','ارسم ولوّن','Draw & color'],['games.html','🎮','ألعاب الذاكرة والبالونات','Memory & balloon games'],['riddles.html','🧩','أحاجي ذكية','Smart riddles'],['math.html','🔢','حساب ذهني','Mental math'],['facts.html','🌍','معلومة جديدة','New fact'],['ai.html','🤖','أكاديمية الذكاء الاصطناعي','AI Academy'],['stories.html','📖','قصص فلفل','Felfel stories'],['music.html','🎵','أغاني الأطفال','Kids songs']].filter(f=>f[0]!==page);
let seed=page.length+daySeed();let picks=[0,1,2,3].map(i=>feats[(seed+i*3)%feats.length]);
let quests=ar?['اقرأ قصة وارسم بطلها','عدّ 10 أشياء حمراء حولك','اطبع ورقة متاهة وحلّها','قلّد صوت حيوان وخمنه مع عائلتك','تتبّع اسمك ثلاث مرات','ابحث عن شكل دائرة ومربع حولك']:['Read a story and draw its hero','Count 10 red things around you','Print a maze sheet and solve it','Imitate an animal sound for your family','Trace your name three times','Find a circle and a square around you'];
let d=document.createElement('section');d.id='enrich';d.className='card';
d.innerHTML=`<h2>${ar?'🌟 المزيد لاستكشافه':'🌟 More to explore'}</h2>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px">${picks.map(f=>`<a class="btn" href="${f[0]}" style="text-decoration:none;text-align:center;margin:0">${f[1]} ${ar?f[2]:f[3]}</a>`).join('')}</div>
<p class="story">🎯 <b>${ar?'تحدي اليوم':'Today challenge'}:</b> ${dailyPick(quests)} <button ${lsJSON('aff-awarded',[]).includes('challenge-'+new Date().toDateString())?'disabled':''} onclick="if(awardOnce('challenge-'+new Date().toDateString(),2))confetti(40);this.disabled=true">${ar?'أنجزته ⭐':'Done ⭐'}</button></p>
<p class="story">🖨️ ${ar?'ورقة طباعة اليوم جاهزة بلا شاشة':'Today printable is ready, screen-free'}: <a href="printables.html">${ar?'اطبع الآن':'Print now'}</a> · 🗺️ <a href="adventure.html">${ar?'ابدأ مغامرة جديدة':'Start a new adventure'}</a></p>`;
main.appendChild(d)}
document.addEventListener('DOMContentLoaded',()=>setTimeout(enrichPage,50));
const _toggleLang=toggleLang;toggleLang=function(){_toggleLang();setTimeout(enrichPage,50)};

// ===== Retention: continue where you left + next adventure (device only, no child data) =====
function trackVisit(){let page=(location.pathname.split('/').pop()||'index.html');if(page==='404.html')return;
 let v=lsJSON('aff-visited',[]);if(!Array.isArray(v))v=[];v=v.filter(x=>x!==page);v.unshift(page);lsSet('aff-visited',JSON.stringify(v.slice(0,8)))}
function continueHTML(){let page=(location.pathname.split('/').pop()||'index.html');let v=lsJSON('aff-visited',[]);if(!Array.isArray(v))v=[];
 let all=[['letters.html','✏️','تتبّع الحروف','Trace letters'],['storybook.html','📚','كتاب القصص المصوّر','Audio storybook'],['stories.html','📖','قصص فلفل','Felfel stories'],['games.html','🎮','الألعاب','Games'],['adventure.html','🗺️','مغامرة اختر طريقك','Choose your path'],['music.html','🎵','الأغاني','Songs'],['math.html','🔢','الحساب الذهني','Mental math'],['draw.html','🎨','ارسم ولوّن','Draw & color'],['riddles.html','🧩','الأحاجي','Riddles'],['explore.html','🔭','المستكشف','Explorer']];
 let last=v.find(x=>x!==page&&all.some(a=>a[0]===x));let next=all.find(a=>a[0]!==page&&!v.includes(a[0]))||all.find(a=>a[0]!==page);
 let ar=lang==='ar';let h='';
 if(last){let a=all.find(x=>x[0]===last);h+=`<p class="story">▶️ <b>${ar?'أكمل من حيث وقفت':'Continue where you left'}:</b> <a href="${a[0]}">${a[1]} ${ar?a[2]:a[3]}</a></p>`}
 if(next)h+=`<p class="story">🚀 <b>${ar?'مغامرتك التالية':'Your next adventure'}:</b> <a href="${next[0]}">${next[1]} ${ar?next[2]:next[3]}</a> · ⭐ <span data-stars>${stars()}</span> · 🔥 <span data-streak>${streak()}</span> ${ar?'أيام متتالية':'day streak'}</p>`;
 return h}
document.addEventListener('DOMContentLoaded',()=>{trackVisit();setTimeout(()=>{let e=document.getElementById('enrich');if(e&&!document.getElementById('continueBox')){let d=document.createElement('div');d.id='continueBox';d.innerHTML=continueHTML();e.prepend(d)}},120)});


// ===== Recorded audio (base64 mp3 in lazy JS assets; works with zero TTS voices) =====
window.AFFAudio=(function(){let cache={},cur=null,curUrl=null,seq=0;
function load(src){if(cache[src])return cache[src];cache[src]=new Promise(function(res,rej){let s=document.createElement('script');s.src=src;s.onload=function(){res(true)};s.onerror=function(){delete cache[src];rej(new Error('audio asset failed to load'))};document.head.appendChild(s)});return cache[src]}
function stop(){seq++;if(cur){try{cur.pause();cur.removeAttribute('src');cur.load()}catch(e){}cur=null}if(curUrl){try{URL.revokeObjectURL(curUrl)}catch(e){}curUrl=null}if('speechSynthesis' in window)try{speechSynthesis.cancel()}catch(e){}}
function playB64(b64,opts){opts=opts||{};stop();let my=++seq;
let bin=atob(b64),bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
curUrl=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
let a=new Audio(curUrl);cur=a;a.preload='auto';try{a.playbackRate=opts.rate||1}catch(e){}
a.onplay=function(){if(my===seq&&opts.onplay)opts.onplay(a)};
a.onpause=function(){if(my===seq&&opts.onpause)opts.onpause(a)};
a.onended=function(){if(my===seq&&opts.onended)opts.onended(a)};
a.onerror=function(){if(my===seq&&opts.onerror)opts.onerror(a)};
a.ontimeupdate=function(){if(my===seq&&opts.ontimeupdate)opts.ontimeupdate(a)};
let pr=a.play();if(pr&&pr.catch)pr.catch(function(){if(my===seq&&opts.onerror)opts.onerror(a)});
return a}
return{load:load,stop:stop,playB64:playB64,current:function(){return cur}}})();
function recordedAudio(kind,lg){let map={'letters-ar':['assets/audio-letters-ar.js?v=20261221j','AFF_AUDIO_LETTERS_AR'],'letters-en':['assets/audio-letters-en.js?v=20261221j','AFF_AUDIO_LETTERS_EN'],'storybook-ar':['assets/audio-storybook-ar.js?v=20261221j','AFF_AUDIO_STORYBOOK_AR'],'storybook-en':['assets/audio-storybook-en.js?v=20261221j','AFF_AUDIO_STORYBOOK_EN']};
let m=map[kind+'-'+lg];if(!m)return Promise.reject(new Error('unknown audio asset'));
if(window[m[1]])return Promise.resolve(window[m[1]]);
return AFFAudio.load(m[0]).then(function(){if(!window[m[1]])throw new Error('audio asset empty');return window[m[1]]})}

// Conversion tracking (parents' purchase / free-sample clicks only; no child data)
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a||(a.classList&&a.classList.contains('book-gift-link'))||typeof gtag!=='function'||!window.__analyticsLoaded)return;var h=a.href||''; /* book-gift links fire their own richer purchase_click inline: skip here so one click = one event */
var ev=a.hasAttribute('data-ga-starter')?'starter_activity_click':(/gumroad\.com\//i.test(h)?'purchase_click':(/free-sample|gifts\.html/i.test(h)?'free_sample_click':(/paypal\.com/i.test(h)?'checkout_click':null)));
if(ev&&window.wnwGaEvent)window.wnwGaEvent(ev,{link_url:h.slice(0,120),page_type:(location.pathname.split('/').pop()||'index').replace(/\.html$/,''),transport_type:'beacon'});});
