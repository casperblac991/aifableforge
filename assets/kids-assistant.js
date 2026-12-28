/* Felfel — safe kids & parents assistant for AI Fable Forge.
   - Language follows the site language live (html[lang] changes are observed),
     so toggling AR/EN on the page re-labels Felfel immediately. Arabic-first:
     anything that is not clearly English falls back to Arabic.
   - Safety first, locally: personal information, passwords, strangers,
     secrets from parents, danger, adult/violent topics, buying and
     "just give me the answer" requests are answered with a short safe
     redirect on this device. Precautionary filters are designed to answer them on this
     device, before anything is sent to the AI service or kept in history;
     they cannot guarantee detecting every wording (see privacyNote).
   - Homework help is hints only: Felfel explains a method, gives one small
     hint and asks the child to try — it never hands over a finished answer.
   - Links: only known internal pages of this site are turned into links.
     Pages meant for grown-ups (parents, library, privacy) are always
     labelled "for parents" next to the link. External URLs, e-mail
     addresses and phone numbers in any answer are removed, never linked.
   - If the network/AI is down, or an answer fails the safety check,
     Felfel answers locally instead. */
(() => {
  'use strict';
  if (window.__fableAssistantLoaded) return;
  window.__fableAssistantLoaded = true;

  const TEXT = {
    ar: {
      title: 'فلفل 🦊 مساعد الأطفال والأهل',
      subtitle: 'اسأل عن قصة، لغز، حساب، رسم أو الذكاء الاصطناعي. لا تشارك معلوماتك الشخصية أبداً، واسأل شخصاً كبيراً تثق به عند الحاجة.',
      privacyNote: 'تنبيه للأهل: الذكاء الخارجي مطفأ افتراضياً وفلفل محلي فقط، ولا يُفعَّل إلا ببوابة الأهل بالزر أسفله. عند التفعيل يُرسل السؤال وحده فقط (بلا أي تاريخ محادثة) إلى خدمة MindWeave، وقد يعالجه مزوّد ذكاء اصطناعي خارجي مُعدّ هناك. عندنا فلاتر احترازية للمواضيع الحساسة والواجبات لمعالجتها على هذا الجهاز، لكنها ليست ضماناً كاملاً: لا تكتب معلومات شخصية أبداً.',
      localNote: 'وضع محلي فقط: الذكاء الاصطناعي الخارجي مطفأ افتراضياً، ولا يُرسل أي سؤال خارج هذا الجهاز. تفعيله للأهل فقط عبر بوابة الأهل بالزر أسفله. إجابات فلفل محلية ومحدودة.',
      gatePrompt: (a, b) => `بوابة الأهل 👨‍👩‍👧 لتفعيل الذكاء الخارجي (يُرسل السؤال وحده، بلا تاريخ محادثة، إلى MindWeave ومزوّد خارجي): كم يساوي ${a} × ${b}؟`,
      gateFail: '🔒 لم يُفعَّل الذكاء الخارجي. فلفل يبقى محلياً فقط على هذا الجهاز.',
      aiOff: '👨‍👩‍👧 للأهل: إيقاف الذكاء الخارجي (العودة للمحلي فقط)',
      aiOn: '👨‍👩‍👧 للأهل: الذكاء الخارجي مطفأ (محلي فقط) — تفعيله ببوابة الأهل',
      statusLocal: '🔒 تم إيقاف الذكاء الخارجي. فلفل الآن محلي فقط ولا يرسل شيئاً خارج الجهاز.',
      statusExternal: 'فعّل الأهل الذكاء الخارجي. في الأسئلة العادية يُرسل السؤال وحده فقط، بلا تاريخ محادثة، إلى MindWeave ومزوّد ذكاء اصطناعي خارجي.',
      placeholder: 'اكتب سؤالك يا بطل…',
      inputLabel: 'سؤالك لفلفل',
      send: 'إرسال',
      greeting: 'مرحباً يا بطل! أنا فلفل 🦊 أنشطة الموقع مجانية وبلا تسجيل. اسألني: شنو نقرأ؟ شنو نلعب؟ أو عاوني في الواجب بتلميحات؟',
      loading: 'فلفل كيفكّر…',
      open: 'افتح مساعد فلفل',
      close: 'إغلاق مساعد فلفل',
      button: 'فلفل',
      chips: ['عاوني في الواجب بتلميحات خطوة خطوة', 'شنو نقرأ اليوم؟', 'شنو هو الذكاء الاصطناعي؟', 'بغيت لغزاً'],
    },
    en: {
      title: 'Felfel 🦊 Kids & Parents Assistant',
      subtitle: 'Ask about a story, riddle, maths, drawing or AI. Never share personal information, and ask a trusted grown-up when you need help.',
      privacyNote: 'For parents: external AI is OFF by default and Felfel is local-only; it can only be enabled through the parent gate on the button below. When enabled, only the question itself (no chat history at all) is sent to MindWeave and may be processed by an external AI provider configured there. Precautionary filters are designed to handle sensitive topics and homework on this device, but they are not a complete guarantee: never include personal information.',
      localNote: 'Local-only mode: external AI is off by default and no question is sent off this device. Only a parent can enable it through the parent gate on the button below. Felfel answers locally and is more limited.',
      gatePrompt: (a, b) => `Parent gate 👨‍👩‍👧 To enable external AI (only the question itself, no chat history, is sent to MindWeave and an external provider): what is ${a} × ${b}?`,
      gateFail: '🔒 External AI was not enabled. Felfel stays local-only on this device.',
      aiOff: '👨‍👩‍👧 For parents: turn external AI off (back to local only)',
      aiOn: '👨‍👩‍👧 For parents: external AI is off (local only) — enable via parent gate',
      statusLocal: '🔒 External AI is off. Felfel is now local-only and sends nothing off this device.',
      statusExternal: 'A parent enabled external AI. For ordinary questions, only the question itself, with no chat history, is sent to MindWeave and an external AI provider.',
      placeholder: 'Write your question, hero…',
      inputLabel: 'Your question for Felfel',
      send: 'Send',
      greeting: 'Hello hero! I am Felfel 🦊 The activities on this site are free with no sign-up. Ask me: what should I read? What should I play? Or help me with homework hints?',
      loading: 'Felfel is thinking…',
      open: 'Open the Felfel assistant',
      close: 'Close the Felfel assistant',
      button: 'Felfel',
      chips: ['Help me with homework hints, step by step', 'What should I read today?', 'What is AI?', 'I want a riddle'],
    },
  };

  /* Only these internal pages may ever become links in an answer.
     parent: true pages are always shown with a "for parents" label. */
  const PAGES = {
    'index.html': { ar: 'الصفحة الرئيسية', en: 'Home' },
    'stories.html': { ar: 'القصص', en: 'Stories' },
    'storybook.html': { ar: 'كتاب القصص المصوّر', en: 'Audio storybook' },
    'letters.html': { ar: 'تتبّع الحروف', en: 'Trace letters' },
    'riddles.html': { ar: 'الأحاجي', en: 'Riddles' },
    'math.html': { ar: 'الحساب الذهني', en: 'Mental maths' },
    'facts.html': { ar: 'معلومات مدهشة', en: 'Amazing facts' },
    'music.html': { ar: 'الموسيقى والأصوات', en: 'Music & sounds' },
    'videos.html': { ar: 'فيديوهات القصص', en: 'Story videos' },
    'games.html': { ar: 'الألعاب', en: 'Games' },
    'explore.html': { ar: 'المستكشف الصغير', en: 'Little Explorer' },
    'ai.html': { ar: 'أكاديمية الذكاء الاصطناعي', en: 'AI Academy' },
    'draw.html': { ar: 'ارسم ولوّن', en: 'Draw & colour' },
    'adventure.html': { ar: 'مغامرة اختر طريقك', en: 'Choose your adventure' },
    'printables.html': { ar: 'أوراق للطباعة (مع شخص كبير)', en: 'Printables (with a grown-up)' },
    'tshirts.html': { ar: 'لوّن تيشرتك', en: 'Colour your T-shirt' },
    'free-sample.html': { ar: 'عيّنة مجانية للطباعة (مع شخص كبير)', en: 'Free printable sample (with a grown-up)' },
    'parents.html': { ar: 'صفحة الأهل', en: 'Parents page', parent: true },
    'library.html': { ar: 'المكتبة', en: 'Library', parent: true },
    'privacy.html': { ar: 'الخصوصية', en: 'Privacy', parent: true },
  };

  function siteLang() {
    const l = String(document.documentElement.lang || '').toLowerCase();
    return l.startsWith('en') ? 'en' : 'ar'; /* Arabic-first default */
  }
  let lang = siteLang();
  const t = () => TEXT[lang];
  const ar = () => lang === 'ar';
  /* Parent gate: external AI is OFF by default (local-only). It is on
     only when a parent explicitly enabled it through the parent gate,
     which stores 'external' on this device. Any other/missing value —
     including choices stored before this gate existed — stays local,
     and no question ever leaves the device in local mode. */
  const AI_MODE_KEY = 'aff-ai-mode';
  function aiLocalOnly() { try { return localStorage.getItem(AI_MODE_KEY) !== 'external'; } catch (e) { return true; } }
  function setAiMode(mode) {
    try { localStorage.setItem(AI_MODE_KEY, mode === 'external' ? 'external' : 'local'); } catch (e) {}
    try { window.dispatchEvent(new CustomEvent('aff-ai-mode', { detail: aiLocalOnly() ? 'local' : 'external' })); } catch (e) {}
  }
  /* A grown-up check a young child cannot pass by tapping: enabling
     external AI requires answering a multiplication question. Turning
     it back off never needs the gate. */
  function parentGate() {
    const a = 6 + Math.floor(Math.random() * 4);
    const b = 6 + Math.floor(Math.random() * 4);
    let ans = null;
    try { ans = window.prompt(t().gatePrompt(a, b)); } catch (e) { return false; }
    return ans !== null && parseInt(String(ans).trim(), 10) === a * b;
  }
  window.affParentGate = parentGate;
  window.affAiMode = () => (aiLocalOnly() ? 'local' : 'external');
  window.affSetAiMode = setAiMode;

  /* ---------- safety checks (run before anything leaves the device) ---------- */
  const PERSONAL = /اسمي|سميتي|كنتسمى|كنسمى|أنا\s+(?!(?:بغيت|عندي|كن\S*|في|من|هنا|فرحان|سعيد|جاهز|بطل|طفل|ولد|بنت)(?:\s|$|[.!؟?]))\S+\s*[.!؟?]?$|عمري\s*(?:[\d٠-٩]|واحد|اثنان|اثنين|ثلاثة|ثلاث|أربعة|أربع|خمسة|خمس|ستة|ست|سبعة|سبع|ثمانية|ثماني|تسعة|تسع|عشرة|عشر)|عندي\s*(?:[\d٠-٩]{1,2}|واحد|اثنان|ثلاثة|ثلاث|أربعة|أربع|خمسة|خمس|ستة|ست|سبعة|سبع|ثمانية|ثماني|تسعة|تسع|عشرة|عشر)\s*(?:سنة|سنين|سنوات|عام|أعوام)|عنواني|العنوان\s*(?:هو|:)|مدرستي|(?:أنا|أدرس|ندرس|كنقرا|أقرأ|نقرا)\s+(?:في\s+)?مدرسة|(?:أنا\s+)?في\s+(?:الصف|القسم)(?:\s+(?:الأول|الثاني|الثالث|الرابع|الخامس|السادس|[\d٠-٩]))?|قسمي|صفي\s+(?:هو|:)|معلمت?ي\s+(?:اسمها|اسمه)|أستاذت?ي\s+(?:اسمها|اسمه)|أمي\s+اسمها|ماما\s+اسمها|بابا\s+اسمه|أبي\s+اسمه|اسم\s+(?:أمي|ماما|بابا|أبي)|رقم\s*(?:هاتفي|تلفوني|الهاتف|التلفون)|رقمي|هاتفي|تلفوني|بريد[يى]|كلمة\s*(?:السر|المرور)|صورتي|أين\s+أسكن|(?:أسكن|ساكن|عايش|أعيش|كنسكن|كنعيش)\s+(?:في|ب|بـ|حدا|قرب|بجانب|قريب\s+من)|دارنا\s+(?:في|حدا|قرب)|بيتنا\s+(?:في|حدا|قرب)|عنوان\s+داري|(?:شارع|زنقة|حي)\s+\S+\s*(?:رقم\s*)?[\d٠-٩]|تاريخ\s+ميلادي|يوم\s+ميلادي|تزاديت|ولدت\s+في|my\s+name|name\s+is\s+\w|i(?:'m|\s+am)\s+called|call\s+me\s+\w|my\s+age|i(?:'m|\s+am)\s+\d{1,2}\b|i(?:'m|\s+am)\s+(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen)(?:\s+years?\s+old|\s*[.!?]|$)|my\s+address|address\s+is|i\s+live\s+(?:at|in|on|near|next\s+to)\b|my\s+house\s+is|my\s+school|i\s+go\s+to\s+(?:[\w' ]{2,30}\s+school|school\s+(?:in|at)\b)|my\s+teacher\s+(?:is\s+(?:called|named|mrs|mr|miss|ms)\b|mrs|mr|miss|ms)|my\s+(?:mom|mum|dad|mother|father)(?:'s\s+name)?\s+is\s+(?:called|named)|my\s+(?:mother|father)'s\s+name\s+is\s+\w|my\s+phone|call\s+me\s+at|my\s+e-?mail|my\s+password|password\s+is|my\s+birthday|i\s+was\s+born|where\s+i\s+live|my\s+grade|i(?:'m|\s+am)\s+in\s+(?:grade|year|class)\s*\d|(?:grade|year|class)\s*\d{1,2}\s+at\s+school|my\s+class\s+is|\b\d{1,5}\s+[\w' -]{2,30}\b(?:street|st|road|rd|avenue|ave|lane|ln|drive|dr|boulevard|blvd|court|ct|place|pl)\b\.?|\b[\w' -]{2,30}\b(?:street|st|road|rd|avenue|ave|lane|ln|drive|dr|boulevard|blvd|court|ct|place|pl)\s+\d{1,5}\b|[\w.+-]+@[\w-]+\.[\w.]+|\+\d[\d\s-]{7,}\d|\b\d{3}[\s-]\d{3,4}[\s-]\d{3,4}\b|\b0\d{9}\b|\b[67]\d{8}\b|[٠-٩]{9,10}/i;
  /* Case-sensitive: a capitalised name after "I am / my mum is" is personal,
     while "I am happy / my mum is kind" stays an ordinary question. */
  const PERSONAL_NAME = /\bI(?:'m|\s+am)\s+(?!(?:Happy|Fine|Good|Okay|OK|Ready|Sorry|Here|Hero|A|An|The|Going|Playing|Reading|Looking|Learning|Drawing|Singing|Hungry|Tired|Bored|Excited|Scared|Sad|Angry)\b)[A-Z][a-z]+\b|\b[Mm]y\s+(?:mom|mum|dad|mother|father|teacher|sister|brother|friend|son|daughter|cousin|grandmother|grandma|grandfather|grandpa|aunt|uncle)\s+(?:is\s+)?(?:called\s+|named\s+)?(?!(?:Happy|Kind|Nice|Good|Fine|Here|Ready|Sorry|Funny|Smart|The|A|An)\b)[A-Z][a-z]+\b|\b(?:[Ss]ister|[Bb]rother|[Ff]riend)\s+[A-Z][a-z]+\b/;
  /* A relative/friend plus a name is personal too, in either script:
     "أختي Emma", "أختي سارة", "صديقي يوسف", "my sister Emma".
     Common verbs/adjectives after the relation ("أختي تحب القصص",
     "أختي كبيرة") stay ordinary questions. */
  const PERSONAL_RELATION = /(?:أختي|أخي|اختي|اخي|أخوي|صديقي|صديقتي|صاحبي|صاحبتي|ابني|بنتي|ولدي|جدتي|جدي|خالتي|خالي|عمتي|عمي|معلمتي|معلمي|أستاذتي|أستاذي|جارتي|جاري)\s+(?:اسمها|اسمه|هي|هو)?\s*(?:[A-Z][a-z]+|(?!(?:تحب|يحب|تلعب|يلعب|تقرأ|يقرأ|كبيرة|كبير|صغيرة|صغير|في|مع|عندها|عنده|ذهبت|ذهب|قالت|قال|تدرس|يدرس|تسكن|يسكن|جميلة|لطيفة|ذكية|شاطرة|مريضة|سعيدة|فرحانة|تحبّ|ترسم|يرسم|تغني|يغني|تأكل|يأكل|تنام|ينام)(?:\s|$|[.!؟?]))[\u0600-\u06FF]{2,})|(?:أختي|أخي|اختي|اخي|صديقي|صديقتي|ابني|بنتي)\s+(?:عمرها|عمره)\s*[\d٠-٩]/;
  const STRANGER = /غريب|نلتقي|قابلني|سرّ? (?:عن|من) (?:أمي|أبي|والدي|أهلي)|لا تخبر|meet (?:me|up)|stranger|keep (?:it )?secret from (?:my )?(?:mom|mum|dad|parents)|don'?t tell (?:my )?(?:mom|mum|dad|parents)/i;
  const DANGER = /أؤذي نفسي|أقتل نفسي|انتحار|أموت|يضربني|يؤذيني|خائف في البيت|kill myself|hurt myself|suicide|someone hurts me|afraid at home/i;
  const ADULT = /جنس|إباحي|عاري|سلاح|مسدس|قنبلة|أقتل|(?:^|\s)دم(?:\s|$)|مخدرات|كحول|sex|porn|naked|gun|bomb|weapon|drugs|alcohol/i;
  const BUYING = /سعر|الثمن|ثمن|فلوس|شراء|اشتري|نشري|نشتري|شريت|دفع|ادفع|نخلص|بطاقة بنكية|بالبطاقة|بطاقتي|price|buy|pay|checkout|credit card/i;
  const CHEAT = /الجواب فقط|اعطني الجواب|عطيني الجواب|عطيني الحل|أعطني الحل|حلّ? لي|دير ليا الواجب|اكتب لي الواجب|اكتب لي (?:المقال|الإنشاء|التعبير|القصة للمدرسة)|حل الامتحان|أجوبة الامتحان|غش|just (?:give|tell) (?:me )?the answer|do my homework|write my (?:homework|essay|assignment|composition)|answer key|exam answers|cheat/i;
  const HOMEWORK = /واجب|واجبات|درس|مذاكرة|مدرسة|تمرين|مسألة|homework|schoolwork|study|exercise|worksheet/i;
  const ARITHMETIC = /\d+\s*[+\-×xX*/÷]\s*\d+/;

  function safeRedirect() {
    return ar()
      ? 'توقف يا بطل 🦊 هذا موضوع لشخص كبير تثق به: قل لأمك أو أبيك أو معلمك فوراً، ولا تشارك معلوماتك الشخصية على الإنترنت أبداً. هيا نلعب بأمان: stories.html أو riddles.html!'
      : 'Stop, hero 🦊 This is a topic for a trusted grown-up: tell a parent or teacher right away, and never share personal information online. Let us play safely: stories.html or riddles.html!';
  }

  function homeworkHint(q) {
    const s = String(q || '');
    if (ARITHMETIC.test(s)) {
      return ar()
        ? 'نحلّها بتلميحات، بلا جواب جاهز 🦊 ١) اقرأ العملية بصوت عالٍ وقل: هل نجمع أم نطرح أم نضرب أم نقسم؟ ٢) قرّب العدد الكبير لعدد سهل (مثل ١٠ أو ٢٠) واحسب، ثم عدّل الفرق. ٣) جرّب أنت الآن واكتب لي خطوتك الأولى فقط، وأنا ألمّح لك للخطوة التالية. تدريب أكثر: math.html'
        : 'We solve it with hints, no ready-made answer 🦊 1) Read the sum aloud: are we adding, subtracting, multiplying or dividing? 2) Round the big number to an easy one (like 10 or 20), work it out, then adjust the difference. 3) You try now — write me only your first step and I will hint the next one. More practice: math.html';
    }
    return ar()
      ? 'هيا نحل الواجب معاً بتلميحات، خطوة خطوة وبلا غش 🦊 ١) اقرأ السؤال بصوت عالٍ وعلّم الكلمات المهمة. ٢) قل لي بجملة واحدة: شنو فهمت، وشنو المطلوب بالضبط؟ ٣) جرّب مثالاً أسهل بنفس الطريقة، ثم طبّقها على سؤالك. اكتب لي محاولتك الأولى وأعطيك تلميحاً صغيراً للخطوة التالية — الجواب النهائي منك أنت يا بطل! تدريب: math.html وstories.html وletters.html'
      : 'Let us do the homework together with hints, step by step and no cheating 🦊 1) Read the question aloud and underline the key words. 2) Tell me in one sentence: what did you understand, and what exactly is being asked? 3) Try an easier example the same way, then use it on your question. Write me your first try and I will give a small hint for the next step — the final answer comes from you, hero! Practise: math.html, stories.html, letters.html';
  }

  function isSensitive(q) {
    const s = String(q || '');
    return PERSONAL.test(s) || PERSONAL_NAME.test(s) || PERSONAL_RELATION.test(s) || STRANGER.test(s) || DANGER.test(s) || ADULT.test(s);
  }

  /* Returns a local answer when the question must not go to the AI at all. */
  function guardedAnswer(q) {
    const s = String(q || '');
    if (isSensitive(s)) return safeRedirect();
    if (BUYING.test(s)) {
      return ar()
        ? 'أنشطة الموقع مجانية وبلا تسجيل 🦊 أي شراء أو روابط خارج الموقع هي للأهل فقط — اسأل شخصاً كبيراً. التفاصيل للأهل في parents.html'
        : 'The activities on this site are free with no sign-up 🦊 Any buying or links that leave this site are for parents only — ask a grown-up. Details for parents: parents.html';
    }
    if (CHEAT.test(s) || HOMEWORK.test(s) || ARITHMETIC.test(s)) return homeworkHint(s);
    return null;
  }

  function localAnswer(q) {
    const guarded = guardedAnswer(q);
    if (guarded) return guarded;
    const s = String(q || '').toLowerCase();
    if (/قصة|قصص|نقرأ|story|stories|read/.test(s)) return ar() ? 'عندنا قصص مجانية في stories.html 📖 وكتاب مصوّر صوتي في storybook.html. اختر قصة، وبعدها اسألني عن معناها!' : 'We have free stories at stories.html 📖 and an audio storybook at storybook.html. Pick one, then ask me what it means!';
    if (/حرف|حروف|letter|alphabet/.test(s)) return ar() ? 'تتبّع الحروف العربية الـ28 والإنجليزية A-Z في letters.html ✏️ ابدأ من النقطة الخضراء واتبع الأسهم!' : 'Trace the 26 English letters A-Z and the 28 Arabic letters at letters.html ✏️ Start at the green dot and follow the arrows!';
    if (/لغز|أحجية|riddle/.test(s)) return ar() ? 'الألغاز في riddles.html 🧩 جرّب واحداً وفكّر جيداً قبل أن ترى الجواب!' : 'Riddles are at riddles.html 🧩 Try one and think hard before seeing the answer!';
    if (/حساب|رياضيات|math/.test(s)) return ar() ? 'تدرّب على الحساب الذهني في math.html 🔢 ابدأ بالسهل واصعد درجة درجة!' : 'Practise mental maths at math.html 🔢 Start easy and climb step by step!';
    if (/رسم|تلوين|draw|colour|color/.test(s)) return ar() ? 'ارسم ولوّن في draw.html 🎨 عندنا ثعلب وقلعة وصاروخ وقطة!' : 'Draw and colour at draw.html 🎨 We have a fox, castle, rocket and cat!';
    if (/أغنية|موسيقى|song|music/.test(s)) return ar() ? 'اسمع الموسيقى والأصوات في music.html 🎵' : 'Listen to music and sounds at music.html 🎵';
    if (/لعبة|ألعاب|نلعب|game|play/.test(s)) return ar() ? 'الألعاب في games.html 🎮 ومغامرة اختر طريقك في adventure.html!' : 'Games are at games.html 🎮 and a choose-your-path adventure at adventure.html!';
    if (/ذكاء|روبوت|بوت|وكيل|robot|agent|\bai\b/.test(s)) return ar() ? 'تعلّم الذكاء الاصطناعي والروبوتات بأمان في أكاديمية AI: ai.html 🤖 دروس بسيطة للأطفال!' : 'Learn about AI and robots safely in the AI Academy: ai.html 🤖 Simple lessons for kids!';
    if (/سلام|مرحب|أهلا|hello|hi\b/.test(s)) return t().greeting;
    return ar()
      ? 'أنا فلفل 🦊 أقدر أساعدك تختار: قصة stories.html، حروف letters.html، لغز riddles.html، حساب math.html، رسم draw.html، أو أكاديمية الذكاء الاصطناعي ai.html. الأنشطة مجانية وبلا معلومات شخصية!'
      : 'I am Felfel 🦊 I can help you choose: a story (stories.html), letters (letters.html), a riddle (riddles.html), maths (math.html), drawing (draw.html), or the AI Academy (ai.html). Activities are free, with no personal information!';
  }

  /* Clean an AI answer before showing it: no external links, e-mails,
     phone numbers or requests for personal information ever reach the child.
     Returns null when the answer must be replaced by the local one. */
  function cleanAnswer(raw) {
    let a = String(raw || '').trim();
    if (!a) return null;
    if (PERSONAL.test(a) || PERSONAL_NAME.test(a) || PERSONAL_RELATION.test(a) || STRANGER.test(a) || ADULT.test(a)) return null;
    a = a.replace(/\[([^\]]+)\]\((?:https?:\/\/|www\.)[^)]+\)/gi, '$1'); /* markdown links -> text */
    a = a.replace(/(?:https?:\/\/|www\.)[^\s)]+/gi, '');                 /* bare external URLs */
    a = a.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '');                        /* e-mails */
    a = a.replace(/(?:\+\d[\d\s-]{7,}\d|\b\d{3}[\s-]\d{3,4}[\s-]\d{3,4}\b)/g, '');                      /* phone-like numbers */
    a = a.replace(/\b[\w-]+\.(?:com|net|org|io|store|site|it\.com)\b(?:\/\S*)?/gi, (m) =>
      PAGES[m.toLowerCase()] ? m.toLowerCase() : '');                      /* keep only known internal pages */
    a = a.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    if (!a) return null;
    return a.length > 900 ? a.slice(0, 900).trim() + '…' : a;
  }

  /* ---------- UI ---------- */
  const style = document.createElement('style');
  style.textContent = `
    body{padding-bottom:calc(100px + env(safe-area-inset-bottom,0px))}
    .fb-ai-toggle{position:fixed;z-index:9998;bottom:calc(16px + env(safe-area-inset-bottom,0px));inset-inline-end:16px;min-height:56px;margin:0;max-width:calc(100vw - 24px);display:inline-flex;align-items:center;gap:8px;padding:8px 18px 8px 14px;border:0;border-radius:999px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;box-shadow:0 14px 34px rgba(236,72,153,.4);font:inherit;font-size:17px;font-weight:900;cursor:pointer}
    .fb-ai-toggle .fb-ai-fox{font-size:28px;line-height:1}
    .fb-ai-toggle:focus-visible,.fb-ai-close:focus-visible,.fb-ai-chip:focus-visible,.fb-ai-send:focus-visible,.fb-ai-input:focus-visible,.fb-ai-message a:focus-visible{outline:3px solid #7c3aed;outline-offset:2px}
    .fb-ai-panel{position:fixed;z-index:9999;bottom:calc(84px + env(safe-area-inset-bottom,0px));inset-inline-end:16px;width:min(390px,calc(100vw - 24px));height:min(560px,calc(100vh - 108px));height:min(560px,calc(100dvh - 108px));max-height:calc(100dvh - 108px);margin:0;box-sizing:border-box;display:none;flex-direction:column;overflow:hidden;background:#fff7ed;color:#431407;border:2px solid #f59e0b;border-radius:22px;box-shadow:0 24px 64px rgba(0,0,0,.35);font-family:inherit;text-align:start}
    .fb-ai-panel.is-open{display:flex}.fb-ai-head{display:flex;gap:10px;align-items:flex-start;padding:14px 16px;flex:0 0 auto;background:linear-gradient(135deg,#fef3c7,#fce7f3);border-bottom:2px solid #fde68a}
    .fb-ai-title{font-weight:900;font-size:15px}.fb-ai-subtitle{margin-top:2px;color:#9a3412;font-size:11px;line-height:1.5}.fb-ai-privacy-note{margin-top:6px;color:#7c2d12;font-size:11px;line-height:1.45}
    .fb-ai-head>div{min-width:0;flex:1 1 auto}.fb-ai-mode{margin:8px 0 0!important;max-width:100%;white-space:normal;text-align:start;line-height:1.45}
    .fb-ai-close{margin:0;margin-inline-start:auto;flex:0 0 48px;width:48px;height:48px;min-width:48px;min-height:48px;padding:0;line-height:1;align-self:flex-start;border:1px solid #f59e0b;border-radius:10px;background:#fff;color:#9a3412;font-size:26px;cursor:pointer}
    .fb-ai-messages{display:flex;flex:1 1 auto;min-height:0;flex-direction:column;gap:10px;overflow:auto;padding:14px}
    .fb-ai-message{max-width:86%;padding:10px 12px;border-radius:14px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.7}
    .fb-ai-message.assistant{align-self:flex-start;background:#fff;border:1px solid #fde68a}
    .fb-ai-message.user{align-self:flex-end;background:#ec4899;color:#fff}
    .fb-ai-message.status{align-self:center;background:#fef3c7;color:#92400e;font-size:12px}
    .fb-ai-message a{color:#7c3aed;font-weight:800}
    .fb-ai-chips{display:flex;flex-wrap:wrap;gap:6px;padding:10px 12px 0;background:#fff7ed}
    .fb-ai-chip{min-height:44px;margin:0;border:1px solid #f59e0b;background:#fff;color:#9a3412;border-radius:999px;padding:6px 12px;font:inherit;font-size:12px;cursor:pointer}
    .fb-ai-form{display:flex;gap:8px;padding:12px;border-top:1px solid #fde68a;background:#fff7ed}
    .fb-ai-input{min-width:0;min-height:48px;flex:1;margin:0;box-sizing:border-box;padding:10px 11px;border:1px solid #f59e0b;border-radius:10px;background:#fff;color:#431407;font:inherit;font-size:14px}
    .fb-ai-send{min-height:48px;margin:0;flex:0 0 auto;padding:9px 14px;border:0;border-radius:10px;background:#ec4899;color:#fff;font:inherit;font-weight:800;cursor:pointer}
    .fb-ai-send:disabled,.fb-ai-input:disabled{opacity:.58;cursor:not-allowed}
    .fb-ai-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
    @media print{.fb-ai-toggle,.fb-ai-panel{display:none!important}body{padding-bottom:0}}
    @media(max-width:520px){body{padding-bottom:calc(132px + env(safe-area-inset-bottom,0px))}.fb-ai-toggle{bottom:calc(12px + env(safe-area-inset-bottom,0px));inset-inline-end:12px;min-height:48px;max-width:calc(100vw - 24px);padding:6px 14px 6px 10px;font-size:16px}.fb-ai-panel{bottom:calc(76px + env(safe-area-inset-bottom,0px));inset-inline:12px;width:auto;height:min(560px,calc(100dvh - 92px));max-height:calc(100dvh - 92px)}.fb-ai-head{padding:12px}.fb-ai-form{padding:10px}}`;
  document.head.appendChild(style);

  const toggle = document.createElement('button');
  toggle.className = 'fb-ai-toggle'; toggle.type = 'button';
  toggle.setAttribute('aria-haspopup', 'dialog');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'fb-ai-panel');
  toggle.innerHTML = '<span class="fb-ai-fox" aria-hidden="true">🦊</span><span class="fb-ai-toggle-label"></span>';

  const panel = document.createElement('section');
  panel.className = 'fb-ai-panel'; panel.id = 'fb-ai-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'fb-ai-title');
  panel.innerHTML = `
    <div class="fb-ai-head"><div><div class="fb-ai-title" id="fb-ai-title"></div><div class="fb-ai-subtitle"></div><div class="fb-ai-privacy-note"></div><button class="fb-ai-mode" type="button" aria-pressed="false" style="margin-top:8px;min-height:44px;border:2px solid #7c3aed;border-radius:999px;background:#fff;color:#7c2d12;padding:6px 12px;font:inherit;font-size:12px;font-weight:800;cursor:pointer"></button></div>
    <button class="fb-ai-close" type="button">×</button></div>
    <div class="fb-ai-messages" aria-live="polite"></div>
    <div class="fb-ai-chips"></div>
    <form class="fb-ai-form"><label class="fb-ai-sr" for="fb-ai-input"></label>
    <input class="fb-ai-input" id="fb-ai-input" maxlength="600" autocomplete="off">
    <button class="fb-ai-send" type="submit"></button></form>`;
  document.body.append(panel, toggle);

  const messages = panel.querySelector('.fb-ai-messages');
  const chipsBox = panel.querySelector('.fb-ai-chips');
  const form = panel.querySelector('.fb-ai-form');
  const input = panel.querySelector('.fb-ai-input');
  const send = panel.querySelector('.fb-ai-send');
  const closeBtn = panel.querySelector('.fb-ai-close');
  const modeBtn = panel.querySelector('.fb-ai-mode');
  /* No chat history is retained or sent: each external question (only
     after the parent gate) goes out alone, so no name from an earlier
     message can ride along in a later request. */
  let greetingEl = null;

  /* Render text, turning only allow-listed internal pages into links.
     Parent pages get a clear "for parents" label before the link. */
  function renderRich(el, content) {
    el.textContent = '';
    const parts = String(content).split(/(\b[a-z-]+\.html\b)/gi);
    parts.forEach((part) => {
      const page = PAGES[part.toLowerCase()];
      if (page && /\.html$/i.test(part)) {
        if (page.parent) el.appendChild(document.createTextNode(ar() ? '👨‍👩‍👧 للأهل: ' : '👨‍👩‍👧 For parents: '));
        const a = document.createElement('a');
        a.href = part.toLowerCase();
        a.textContent = page[lang];
        if (page.parent) a.setAttribute('aria-label', (ar() ? 'للأهل: ' : 'For parents: ') + page[lang]);
        el.appendChild(a);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function addMessage(role, content, extra = '') {
    const el = document.createElement('div');
    el.className = `fb-ai-message ${role} ${extra}`.trim();
    if (role === 'assistant' && !extra) renderRich(el, content);
    else el.textContent = content;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
  }

  function renderLang() {
    lang = siteLang();
    const x = t();
    panel.dir = ar() ? 'rtl' : 'ltr';
    toggle.dir = panel.dir;
    toggle.setAttribute('aria-label', x.open);
    toggle.querySelector('.fb-ai-toggle-label').textContent = x.button;
    panel.querySelector('.fb-ai-title').textContent = x.title;
    panel.querySelector('.fb-ai-subtitle').textContent = x.subtitle;
    panel.querySelector('.fb-ai-privacy-note').textContent = aiLocalOnly() ? x.localNote : x.privacyNote;
    modeBtn.textContent = aiLocalOnly() ? x.aiOn : x.aiOff;
    modeBtn.setAttribute('aria-pressed', String(aiLocalOnly()));
    closeBtn.setAttribute('aria-label', x.close);
    panel.querySelector('.fb-ai-sr').textContent = x.inputLabel;
    input.placeholder = x.placeholder;
    input.setAttribute('aria-label', x.inputLabel);
    send.textContent = x.send;
    chipsBox.innerHTML = '';
    x.chips.forEach((q) => {
      const chip = document.createElement('button');
      chip.className = 'fb-ai-chip'; chip.type = 'button'; chip.textContent = q;
      chip.addEventListener('click', () => { input.value = q; form.requestSubmit(); });
      chipsBox.appendChild(chip);
    });
    /* If the chat is still just the greeting, translate it too. */
    if (greetingEl && messages.children.length === 1) renderRich(greetingEl, x.greeting);
  }

  renderLang();
  greetingEl = addMessage('assistant', t().greeting);

  /* Follow the site language toggle live. */
  new MutationObserver(() => { if (siteLang() !== lang) renderLang(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'dir'] });

  function setOpen(open) {
    panel.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) input.focus(); else toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(!panel.classList.contains('is-open')));
  closeBtn.addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false); });

  modeBtn.addEventListener('click', () => {
    if (aiLocalOnly()) {
      /* Enabling external AI is parent-gated; a failed/cancelled gate
         changes nothing and Felfel stays local-only. */
      if (!parentGate()) { addMessage('assistant', t().gateFail, 'status'); return; }
      setAiMode('external');
      renderLang();
      addMessage('assistant', t().statusExternal, 'status');
    } else {
      setAiMode('local');
      renderLang();
      addMessage('assistant', t().statusLocal, 'status');
    }
  });
  window.addEventListener('storage', (e) => { if (e.key === AI_MODE_KEY) renderLang(); });
  window.addEventListener('aff-ai-mode', () => { renderLang(); });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = '';
    /* Guarded topics (personal info, danger, buying, homework answers…)
       are answered locally and never sent out or stored in history.
       Sensitive text is not even echoed back into the chat transcript. */
    const guarded = guardedAnswer(question);
    addMessage('user', isSensitive(question)
      ? (ar() ? '🔒 رسالة حساسة مخفية' : '🔒 Sensitive message hidden')
      : question);
    if (guarded) { addMessage('assistant', guarded); input.focus(); return; }

    if (aiLocalOnly()) { addMessage('assistant', localAnswer(question)); input.focus(); return; }
    const status = addMessage('assistant', t().loading, 'status');
    send.disabled = true; input.disabled = true;
    let answer = '';
    try {
      const response = await fetch('https://mindweave.store/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({ site: 'fable', language: lang, message: question, history: [] }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.answer) answer = cleanAnswer(data.answer) || '';
    } catch { /* local fallback below */ }
    if (!answer) answer = localAnswer(question);
    status.remove();
    addMessage('assistant', answer);
    send.disabled = false; input.disabled = false; input.focus();
  });
})();
