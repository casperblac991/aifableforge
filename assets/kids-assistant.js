/* Felfel — safe kids & parents assistant for AI Fable Forge.
   Asks the shared MindWeave AI service (site=fable, child-safety policy
   on the server) and always answers locally if the network/AI is down.
   No personal information is asked for or stored. */
(() => {
  'use strict';
  if (window.__fableAssistantLoaded) return;
  window.__fableAssistantLoaded = true;

  const ar = (document.documentElement.lang || 'ar').startsWith('ar');
  const text = ar
    ? { title: 'فلفل 🦊 مساعد الأطفال والأهل', subtitle: 'اسأل عن قصة، لغز، حساب، رسم أو الذكاء الاصطناعي. لا تشارك معلوماتك الشخصية أبداً!', placeholder: 'اكتب سؤالك يا بطل…', send: 'إرسال', greeting: 'مرحباً يا بطل! أنا فلفل 🦊 كل شيء هنا مجاني وآمن. اسألني: شنو نقرأ؟ شنو نلعب؟ أو شنو هو الذكاء الاصطناعي؟', loading: 'فلفل كيفكّر…', open: 'مساعد فلفل', close: 'إغلاق',
        chips: ['عاوني في الواجب خطوة خطوة', 'شنو نقرأ اليوم؟', 'شنو هو الذكاء الاصطناعي؟', 'بغيت لغزاً'] }
    : { title: 'Felfel 🦊 Kids & Parents Assistant', subtitle: 'Ask about a story, riddle, maths, drawing or AI. Never share personal information!', placeholder: 'Write your question, hero…', send: 'Send', greeting: 'Hello hero! I am Felfel 🦊 Everything here is free and safe. Ask me: what should I read? What should I play? Or what is AI?', loading: 'Felfel is thinking…', open: 'Felfel assistant', close: 'Close',
        chips: ['Help me with homework step by step', 'What should I read today?', 'What is AI?', 'I want a riddle'] };

  function localAnswer(q) {
    const s = String(q || '').toLowerCase();
    if (/اسمي|عمري|عنواني|مدرستي|رقم هاتفي|my name|my address|my school|my phone/.test(s)) {
      return ar ? 'توقف يا بطل 🦊 لا تشارك معلوماتك الشخصية على الإنترنت أبداً، وقل لأمك أو أبيك أو شخص كبير تثق به. هيا نلعب بأمان: قصة في stories.html أو لغز في riddles.html!'
                : 'Stop, hero 🦊 Never share personal information online, and tell a parent or trusted adult. Let us play safely: a story at stories.html or a riddle at riddles.html!';
    }
    if (/واجب|واجبات|مدرسة|درس|مذاكرة|تفوق|homework|school|study/.test(s)) return ar ? 'هيا نحل الواجب معاً خطوة خطوة بلا غش 🦊 قل لي أولاً: شنو فهمت من الدرس؟ نشرح بمثال سهل، نعطيك تلميحاً صغيراً، وتجرب أنت. طريقة فلفل: اقرأ بصوت عالٍ، علّم الكلمات المهمة، اشرح لشخص آخر، تدرّب 10 دقائق، وراجع غداً. تدريب: math.html وstories.html وriddles.html!' : 'Let us do homework together step by step, no cheating 🦊 Tell me first: what did you understand? We explain with an easy example, I give a small hint, and you try. Felfel method: read aloud, underline key words, explain to someone, practise 10 minutes, review tomorrow. Practise: math.html, stories.html, riddles.html!';
    if (/قصة|قصص|نقرأ|story|read/.test(s)) return ar ? 'عندنا قصص جميلة مجانية في stories.html 📖 اختر قصة واقرأها، وبعدها اسألني عن معناها!' : 'We have lovely free stories at stories.html 📖 Pick one, read it, then ask me what it means!';
    if (/لغز|أحجية|riddle/.test(s)) return ar ? 'الألغاز في riddles.html 🧩 جرّب واحداً وفكّر جيداً قبل أن ترى الجواب!' : 'Riddles are at riddles.html 🧩 Try one and think hard before seeing the answer!';
    if (/حساب|رياضيات|math/.test(s)) return ar ? 'تدرّب على الحساب الذهني في math.html 🔢 ابدأ بالسهل واصعد درجة درجة!' : 'Practise mental maths at math.html 🔢 Start easy and climb step by step!';
    if (/رسم|تلوين|draw|colour|color/.test(s)) return ar ? 'ارسم ولوّن في draw.html 🎨 عندنا ثعلب وقلعة وصاروخ وقطة!' : 'Draw and colour at draw.html 🎨 We have a fox, castle, rocket and cat!';
    if (/ذكاء|روبوت|بوت|وكيل|robot|agent|\bai\b/.test(s)) return ar ? 'تعلّم الذكاء الاصطناعي والروبوتات في أكاديمية AI: ai.html 🤖 دروس بسيطة وآمنة للأطفال!' : 'Learn about AI and robots in the AI Academy: ai.html 🤖 Simple, safe lessons for kids!';
    if (/سعر|شراء|دفع|price|buy|pay/.test(s)) return ar ? 'كل شيء في AI Fable Forge مجاني، بلا تسجيل وبلا إعلانات 🌟 للأهل: صفحة parents.html فيها كل المعلومات.' : 'Everything on AI Fable Forge is free, with no sign-up and no ads 🌟 Parents: see parents.html for details.';
    if (/سلام|مرحب|hello|hi\b/.test(s)) return text.greeting;
    return ar ? 'أنا فلفل 🦊 أقدر أساعدك تختار: قصة stories.html، لغز riddles.html، حساب math.html، رسم draw.html، أو أكاديمية الذكاء الاصطناعي ai.html. كل شيء مجاني وآمن، وبلا معلومات شخصية!'
              : 'I am Felfel 🦊 I can help you choose: a story (stories.html), riddle (riddles.html), maths (math.html), drawing (draw.html), or the AI Academy (ai.html). Everything is free and safe, with no personal information!';
  }

  const style = document.createElement('style');
  style.textContent = `
    .fb-ai-toggle{position:fixed;z-index:9998;bottom:22px;inset-inline-end:22px;width:60px;height:60px;border:0;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;box-shadow:0 14px 34px rgba(236,72,153,.4);font-size:28px;cursor:pointer}
    .fb-ai-panel{position:fixed;z-index:9999;bottom:94px;inset-inline-end:22px;width:min(390px,calc(100vw - 28px));height:min(560px,calc(100vh - 120px));display:none;flex-direction:column;overflow:hidden;background:#fff7ed;color:#431407;border:2px solid #f59e0b;border-radius:22px;box-shadow:0 24px 64px rgba(0,0,0,.35);font-family:inherit;text-align:start}
    .fb-ai-panel.is-open{display:flex}.fb-ai-head{display:flex;gap:10px;padding:16px;background:linear-gradient(135deg,#fef3c7,#fce7f3);border-bottom:2px solid #fde68a}
    .fb-ai-title{font-weight:900;font-size:15px}.fb-ai-subtitle{margin-top:2px;color:#9a3412;font-size:11px;line-height:1.5}
    .fb-ai-close{margin-inline-start:auto;width:29px;height:29px;border:1px solid #f59e0b;border-radius:8px;background:#fff;color:#9a3412;cursor:pointer}
    .fb-ai-messages{display:flex;flex:1;flex-direction:column;gap:10px;overflow:auto;padding:14px}
    .fb-ai-message{max-width:86%;padding:10px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.7}
    .fb-ai-message.assistant{align-self:flex-start;background:#fff;border:1px solid #fde68a}
    .fb-ai-message.user{align-self:flex-end;background:#ec4899;color:#fff}
    .fb-ai-message.status{align-self:center;background:#fef3c7;color:#92400e;font-size:12px}
    .fb-ai-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 0;background:#fff7ed}
    .fb-ai-chip{border:1px solid #f59e0b;background:#fff;color:#9a3412;border-radius:999px;padding:6px 10px;font:inherit;font-size:12px;cursor:pointer}
    .fb-ai-form{display:flex;gap:8px;padding:12px;border-top:1px solid #fde68a;background:#fff7ed}
    .fb-ai-input{min-width:0;flex:1;padding:10px 11px;border:1px solid #f59e0b;border-radius:10px;background:#fff;color:#431407;font:inherit;font-size:14px;outline:none}
    .fb-ai-send{padding:9px 12px;border:0;border-radius:10px;background:#ec4899;color:#fff;font:inherit;font-weight:800;cursor:pointer}
    .fb-ai-send:disabled,.fb-ai-input:disabled{opacity:.58;cursor:not-allowed}
    @media(max-width:520px){.fb-ai-toggle{bottom:16px;inset-inline-end:16px}.fb-ai-panel{bottom:84px;inset-inline-end:14px}}`;
  document.head.appendChild(style);

  const toggle = document.createElement('button');
  toggle.className = 'fb-ai-toggle'; toggle.type = 'button';
  toggle.setAttribute('aria-label', text.open); toggle.textContent = '🦊';

  const panel = document.createElement('section');
  panel.className = 'fb-ai-panel'; panel.setAttribute('aria-label', text.title);
  panel.innerHTML = `
    <div class="fb-ai-head"><div><div class="fb-ai-title"></div><div class="fb-ai-subtitle"></div></div>
    <button class="fb-ai-close" type="button" aria-label="${text.close}">×</button></div>
    <div class="fb-ai-messages" aria-live="polite"></div>
    <div class="fb-ai-chips">${text.chips.map((q) => `<button class="fb-ai-chip" type="button">${q}</button>`).join('')}</div>
    <form class="fb-ai-form"><input class="fb-ai-input" maxlength="600" autocomplete="off"><button class="fb-ai-send" type="submit"></button></form>`;
  panel.querySelector('.fb-ai-title').textContent = text.title;
  panel.querySelector('.fb-ai-subtitle').textContent = text.subtitle;
  panel.querySelector('.fb-ai-input').placeholder = text.placeholder;
  panel.querySelector('.fb-ai-send').textContent = text.send;
  document.body.append(panel, toggle);

  const messages = panel.querySelector('.fb-ai-messages');
  const form = panel.querySelector('.fb-ai-form');
  const input = panel.querySelector('.fb-ai-input');
  const send = panel.querySelector('.fb-ai-send');
  let history = [];

  function addMessage(role, content, extra = '') {
    const el = document.createElement('div');
    el.className = `fb-ai-message ${role} ${extra}`.trim();
    el.textContent = content;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
  }
  addMessage('assistant', text.greeting);

  toggle.addEventListener('click', () => {
    panel.classList.toggle('is-open');
    if (panel.classList.contains('is-open')) input.focus();
  });
  panel.querySelector('.fb-ai-close').addEventListener('click', () => panel.classList.remove('is-open'));
  panel.querySelectorAll('.fb-ai-chip').forEach((chip) => chip.addEventListener('click', () => {
    input.value = chip.textContent;
    form.requestSubmit();
  }));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    addMessage('user', question);
    const status = addMessage('assistant', text.loading, 'status');
    send.disabled = true; input.disabled = true;
    let answer = '';
    try {
      const response = await fetch('https://mindweave.store/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({ site: 'fable', language: ar ? 'ar' : 'en', message: question, history: history.slice(-6) }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.answer) answer = data.answer;
    } catch { /* local fallback below */ }
    if (!answer) answer = localAnswer(question);
    status.remove();
    addMessage('assistant', answer);
    history.push({ role: 'user', content: question }, { role: 'assistant', content: answer });
    history = history.slice(-12);
    send.disabled = false; input.disabled = false; input.focus();
  });
})();
