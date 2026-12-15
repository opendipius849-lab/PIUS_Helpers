"use strict";

/* ============================================================
   Pius — the PIUS Helpers AI companion 🤖
   Memory, moods, voice, teaching, coding, editing, revision,
   cyber-safety learning — and a Premium tier (unlimited).
   No server, no API keys — it lives in this file.
   ============================================================ */
(function () {
  const LS_KEY = "pius-assistant-v1";
  const PRICE = "UGX 7,000/month";
  const PAY_NUMBER = "256744062690";
  const FREE_CHAT_LIMIT = 15;   // per day
  const FREE_QUIZ_LIMIT = 3;    // per day

  /* ---------- Memory (localStorage) ---------- */
  function loadState() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch { return {}; }
  }
  const S = Object.assign(
    { name: null, xp: 0, chats: 0, facts: {}, favSubject: null, lastVisit: null,
      voice: false, quizzesWon: 0, premium: false,
      usageDate: null, usageChats: 0, usageQuizzes: 0, mode: "friendly", birthday: null },
    loadState()
  );
  function save() { localStorage.setItem(LS_KEY, JSON.stringify(S)); }

  /* ---------- Optional personality modes and artwork ---------- */
  const MODES = {
    friendly: { label: "Friendly", hint: "Warm, curious learning friend.", emotion: "happy" },
    hacker: { label: "Ethical hacker", hint: "Cyber-safety and responsible learning only.", emotion: "thinking" },
    crypto: { label: "Crypto teacher", hint: "Learn blockchain and avoid scams; not financial advice.", emotion: "thinking" },
    girlfriend: { label: "Girlfriend", hint: "Wholesome, caring and supportive companion.", emotion: "love" },
    boyfriend: { label: "Boyfriend", hint: "Wholesome, caring and supportive companion.", emotion: "love" },
    parent: { label: "Parent", hint: "Gentle encouragement and thoughtful advice.", emotion: "happy" },
    rude: { label: "Grumpy", hint: "Playfully grumpy, never cruel or insulting.", emotion: "wink" },
    birthday: { label: "Birthday wisher", hint: "Celebrations, birthday wishes and cheerful art.", emotion: "excited" },
    musician: { label: "Musician", hint: "Original little songs and melodies.", emotion: "happy" }
  };
  function isBirthdayToday() {
    if (!S.birthday) return false;
    const d = new Date(), b = S.birthday;
    const parsed = new Date(b);
    if (!Number.isNaN(parsed.getTime())) return parsed.getMonth() === d.getMonth() && parsed.getDate() === d.getDate();
    return b.toLowerCase().includes(d.toLocaleString("en", { month: "long" }).toLowerCase()) && new RegExp("\\b" + d.getDate() + "\\b").test(b);
  }
  function birthdayWish() { return `🎂 Happy birthday${S.name ? ", " + S.name : ""}! I hope your day is full of laughter, kindness and wonderful surprises. You deserve to feel celebrated! 🎉`; }
  function generateArt(kind) {
    const options = { mandala: ["#fce7f3", "#db2777", "#7c3aed"], rainbow: ["#eff6ff", "#2563eb", "#f97316"], flower: ["#fdf2f8", "#db2777", "#f59e0b"], flowers: ["#fdf2f8", "#db2777", "#f59e0b"], star: ["#eff6ff", "#4f46e5", "#f59e0b"], stars: ["#eff6ff", "#4f46e5", "#f59e0b"], sunset: ["#fff7ed", "#ea580c", "#7c3aed"], heart: ["#fff1f2", "#e11d48", "#f472b6"], hearts: ["#fff1f2", "#e11d48", "#f472b6"] };
    const c = options[kind] || options["flowers"];
    const petals = Array.from({ length: 12 }, (_, i) => `<ellipse cx="150" cy="92" rx="15" ry="48" fill="${c[1]}" opacity=".76" transform="rotate(${i * 30} 150 150)"/>`).join("");
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 210" role="img" aria-label="A cheerful flower design"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><rect width="300" height="210" rx="18" fill="url(#g)"/>${petals}<circle cx="150" cy="150" r="26" fill="${c[2]}"/><text x="150" y="199" text-anchor="middle" font-size="16" fill="${c[1]}" font-family="sans-serif">A little beauty, just for you</text></svg>`;
  }
  function cryptoTeach(t) { return { text: "₿ Crypto basics: blockchain is a shared record, and a wallet holds keys that control assets. Prices can swing wildly; never invest money you cannot afford to lose. Never share a seed phrase, beware guaranteed returns and urgent messages, and verify platforms independently. This is education, not financial advice.", emotion: "thinking" }; }
  function hackerTeach() { return { text: "🛡️ Ethical hacking means testing systems only with clear permission. Start with defensive basics: strong unique passwords, a password manager, multi-factor authentication, updates, and safe practice labs designed for learning. I can help you protect accounts, not break into someone else's.", emotion: "thinking" }; }
  function songForUser() { return "🎵 Little light, keep shining bright,\nOne small step can change the night;\nLearn and laugh, then try once more,\nThere's a world to explore! 🎶"; }
  function playMelody() {
    try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const ctx = new C(); [523,659,784,659,587,698,880].forEach((f,i) => { const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=f; o.connect(g); g.connect(ctx.destination); g.gain.setValueAtTime(.07,ctx.currentTime+i*.22); g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.22+.19); o.start(ctx.currentTime+i*.22); o.stop(ctx.currentTime+i*.22+.2); }); setTimeout(()=>ctx.close(),2200); } catch (_) {}
  }

  /* ---------- Helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const norm = (t) => t.toLowerCase().replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const robot = () => window.PiusRobot || null;

  function dayPart() {
    const h = new Date().getHours();
    if (h < 5) return "night";
    if (h < 12) return "morning";
    if (h < 17) return "afternoon";
    return "evening";
  }
  function friendship() {
    const hearts = Math.min(5, Math.floor(S.xp / 4));
    const levels = ["Just met", "Getting to know you", "Friend", "Good friend", "Best friend"];
    return { hearts, label: levels[hearts] };
  }
  function addXp(n) {
    const before = friendship().label;
    S.xp += n; save();
    const after = friendship().label;
    if (after !== before) {
      setTimeout(() => {
        addMsg("pius", `💛 Our friendship just levelled up — we're now "${after}"! That means a lot to a little robot like me.`);
        if (robot()) { robot().setEmotion("love"); robot().showBubble("💛 Best friends!"); }
        renderFriendship();
      }, 900);
    }
    renderFriendship();
  }

  /* ---------- Usage limits (free vs premium) ---------- */
  function usageToday() {
    const d = new Date().toDateString();
    if (S.usageDate !== d) { S.usageDate = d; S.usageChats = 0; S.usageQuizzes = 0; save(); }
  }
  function gate(kind) {
    if (S.premium) return true;
    usageToday();
    if (kind === "chat" && S.usageChats >= FREE_CHAT_LIMIT) return false;
    if (kind === "quiz" && S.usageQuizzes >= FREE_QUIZ_LIMIT) return false;
    return true;
  }
  function limitMessage(kind) {
    const left = kind === "quiz" ? FREE_QUIZ_LIMIT - S.usageQuizzes : FREE_CHAT_LIMIT - S.usageChats;
      return `You've used your free ${kind === "quiz" ? "quizzes" : "chats"} for today (${left} left). 🤖💛\n\nGo Premium for ${PRICE} and get unlimited access for one month, plus my golden crown! Tap the 👑 button to upgrade.`;
  }

  /* ---------- Premium codes (owner-verifiable, no server) ---------- */
  const ALPH = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  function checksum(str) {
    let h = 0;
    for (const c of str) h = (h * 31 + ALPH.indexOf(c)) % 997;
    return ALPH[h % ALPH.length];
  }
  function generateCode() {
    let body = "";
    for (let i = 0; i < 7; i++) body += ALPH[Math.floor(Math.random() * ALPH.length)];
    const full = body + checksum(body);
    return `PIUS-${full.slice(0, 3)}-${full.slice(3)}`;
  }
  function validCode(code) {
    const m = String(code || "").trim().toUpperCase().match(/^PIUS-([A-Z2-9]{3})-([A-Z2-9]{5})$/);
    if (!m) return false;
    const full = m[1] + m[2];
    return full.split("").every((c) => ALPH.includes(c)) && checksum(full.slice(0, 7)) === full[7];
  }

  /* ---------- Knowledge base (short chat-friendly lessons) ---------- */
  const KNOWLEDGE = [
    { keys: ["fraction"], text: "A fraction shows a part of a whole. The top number (numerator) says how many parts you have; the bottom number (denominator) says how many equal parts the whole was split into. Example: in 3/4, the whole is split into 4 parts and you have 3. To add fractions with the same denominator, just add the top numbers — 1/4 + 2/4 = 3/4. Want the full lesson? Tap Mathematics → Fractions!" },
    { keys: ["percent", "percentage"], text: "Percent means 'out of 100'. So 50% is half of something. Handy trick: find 10% first (move the decimal point one place left), then multiply. Example: 10% of 50 is 5, so 20% of 50 is 10. There's a full lesson under Mathematics → Percentages!" },
    { keys: ["photosynthesis", "plant", "plants grow"], text: "Plants make their own food using sunlight — that's photosynthesis! They need three things: sunlight (energy), water (from the roots), and air (carbon dioxide, taken in through the leaves). The leaves are the plant's kitchen. 🌱" },
    { keys: ["solar", "planet", "space", "sun", "moon"], text: "Our solar system has 8 planets orbiting the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune. The Sun is a star — a giant ball of hot gas. Earth takes about 365 days to orbit the Sun, and the Moon orbits Earth. We live on the only planet known to have life!" },
    { keys: ["solid", "liquid", "gas", "matter", "melt", "freeze"], text: "Matter comes in three states: solids keep their shape (ice, rock), liquids take the shape of their container (water, milk), and gases spread out to fill any space (air). Heating ice melts it into water; cooling water freezes it back into ice." },
    { keys: ["noun", "verb", "adjective", "grammar"], text: "Three word types to know: a NOUN is a person, place, thing or idea (teacher, Kampala, book). A VERB is an action (run, eat, think). An ADJECTIVE describes a noun (big, red, happy). Example: 'The happy child plays outside' — happy describes child, plays is the verb!" },
    { keys: ["sentence"], text: "A sentence needs a subject (who or what) and a verb (the action). 'The student reads a book' — student is the subject, reads is the verb. Sentences start with a capital letter and end with a full stop, question mark or exclamation mark." },
    { keys: ["computer", "cpu", "hardware", "ram"], text: "A computer has hardware (parts you can touch) and software (programs). The CPU is the brain that does the thinking, RAM is short-term memory while you work, and storage (hard drive/SSD) keeps files long-term. The operating system manages everything." },
    { keys: ["internet", "website", "browser", "url"], text: "The internet is a network of networks connecting computers worldwide. Websites live on computers called servers. Your browser asks a server for a page and shows it to you. A URL is the page's address. And remember: never share passwords online!" },
    { keys: ["cod", "coding", "program", "python", "javascript"], text: "Coding means giving a computer step-by-step instructions in a language it understands. Computers do exactly what you say, in order — no guessing! Python is great for beginners, JavaScript runs in web browsers (like me!), and HTML builds web pages. Ask me 'write code to add two numbers' and I'll show you!" },
    { keys: ["money", "saving", "save", "budget"], text: "Money skills: income is money you receive, spending is money you pay, and saving is keeping some for later. Needs (food, water, shelter, school) come before wants (toys, games). Saving helps with emergencies and big goals — even small amounts add up!" },
    { keys: ["map", "north", "direction", "compass"], text: "Maps show places from above. North is usually at the top, South at the bottom, East on the right, West on the left. A key explains the symbols, a scale shows real distances, and grid references pinpoint exact places." },
    { keys: ["community", "community"], text: "A community is a group of people living in the same area, sharing schools, markets and spaces. Strong communities are built on helping each other, respecting rules, and giving everyone a voice. Being kind and honest makes you a great community member!" },
    { keys: ["triangle", "angle", "shape", "geometry"], text: "Triangles have 3 sides and their angles add up to 180°. Squares have 4 equal sides and 4 right angles (90°). Angles are acute (under 90°), right (exactly 90°), or obtuse (over 90°). Circles have no straight sides — the distance from centre to edge is the radius." },
    { keys: ["read", "reading", "main idea"], text: "Try the SQ3R method: Survey (look at headings first), Question (ask what you want to find), Read actively, Recite (say the main points in your own words), Review. The main idea of a paragraph is what it's mostly about — usually in the first or last sentence." }
  ];

  /* ---------- Coding help ---------- */
  const CODE_TEMPLATES = [
    { keys: ["add two numbers", "add numbers", "add 2 numbers", "sum of two"], title: "Add two numbers (Python)",
      code: "a = 5\nb = 3\nprint(a + b)  # prints 8",
      text: "Here's a tiny Python program that adds two numbers. `a` and `b` are variables (boxes that hold values), and `print` shows the answer. Change the numbers and run it again!" },
    { keys: ["hello world"], title: "Hello World (Python)",
      code: "print(\"Hello, world!\")",
      text: "Every programmer's first program! `print` displays text on the screen. Try changing the words inside the quotes." },
    { keys: ["even or odd", "even odd", "odd or even"], title: "Even or odd (Python)",
      code: "n = 7\nif n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
      text: "The `%` symbol means 'remainder'. If a number divided by 2 leaves remainder 0, it's even. The `if` checks the condition, and `else` handles the other case. Indentation matters in Python — 4 spaces!" },
    { keys: ["factorial"], title: "Factorial (Python)",
      code: "def factorial(n):\n    result = 1\n    for i in range(1, n + 1):\n        result = result * i\n    return result\n\nprint(factorial(5))  # 120",
      text: "A factorial multiplies all numbers from 1 up to n. 5! = 5×4×3×2×1 = 120. `def` creates a reusable function, `for` loops through the numbers, and `return` gives back the answer." },
    { keys: ["calculator"], title: "Simple calculator (Python)",
      code: "a = float(input(\"First number: \"))\nb = float(input(\"Second number: \"))\nprint(\"Sum:\", a + b)\nprint(\"Difference:\", a - b)\nprint(\"Product:\", a * b)",
      text: "This asks the user for two numbers with `input()`, converts them with `float()`, then does the maths. Try it in a Python playground online!" },
    { keys: ["loop", "repeat", "times table", "multiplication table"], title: "Times table (Python)",
      code: "for i in range(1, 11):\n    print(3, \"x\", i, \"=\", 3 * i)",
      text: "`for i in range(1, 11)` repeats 10 times, with `i` counting 1, 2, 3… up to 10. Change the 3 to any number to make a different times table!" },
    { keys: ["button", "html button", "click button"], title: "A button that talks (HTML + JavaScript)",
      code: "<button onclick=\"alert('Hello!')\">Click me</button>",
      text: "This is HTML — the language of web pages. The `onclick` part is JavaScript: when clicked, it pops up a message. This very page is built with these ingredients!" },
    { keys: ["javascript", "js code"], title: "JavaScript basics",
      code: "let name = \"Pius\";\nlet age = 1;\nconsole.log(\"Hi, I am \" + name);",
      text: "JavaScript runs in web browsers — it's what makes pages interactive, like me! `let` creates a variable, and `console.log` prints to the browser console (press F12 to see it)." },
    { keys: ["python code", "write python", "python program"], title: "Python starter",
      code: "name = input(\"What is your name? \")\nprint(\"Hello, \" + name + \"!\")",
      text: "Python is perfect for beginners — it reads almost like English. This program asks your name and greets you, just like I do! 🤖" }
  ];

  /* ---------- Text editing ---------- */
  const TYPO_FIXES = { teh: "the", recieve: "receive", adress: "address", seperate: "separate", occured: "occurred", definately: "definitely", goverment: "government", freind: "friend", becasue: "because", alot: "a lot" };
  function fixText(raw) {
    let t = raw.trim().replace(/\s+/g, " ");
    t = t.replace(/\bi\b/g, "I");
    t = t.replace(/\b(teh|recieve|adress|separate|occured|definately|goverment|freind|becasue|alot)\b/gi,
      (m) => TYPO_FIXES[m.toLowerCase()] || m);
    t = t.charAt(0).toUpperCase() + t.slice(1);
    if (!/[.!?]$/.test(t)) t += ".";
    return t;
  }
  function summarizeText(raw) {
    const sentences = raw.replace(/\s+/g, " ").match(/[^.!?]+[.!?]+/g) || [raw];
    if (sentences.length <= 2) return sentences.join(" ").trim();
    const longest = [...sentences].sort((a, b) => b.length - a.length)[0];
    return (sentences[0].trim() + " " + longest.trim()).replace(/\s+/g, " ");
  }

  /* ---------- Cyber-safety learning (ethical) ---------- */
  const CYBER_TEXT = "Great question — let me be clear: I can't help anyone break into systems or harm others. But I CAN teach you how the digital world really works, so you can protect yourself and even become an ethical hacker (a professional who protects systems legally!). 🛡️\n\n• Phishing: fake messages that steal passwords — never click suspicious links\n• Passwords: long, unique passwords + two-factor authentication (2FA)\n• Updates: keep software updated — updates patch security holes\n• Public Wi-Fi: avoid banking on it, or use a VPN\n• Ethical hackers learn legally on sites like TryHackMe and Hack The Box, and in school cyber clubs\n\nWant me to teach you how to spot a phishing message, or how to make a super-strong password?";

  const JOKES = [
    "Why did the computer go to the doctor? It had a virus! 🤧",
    "What do you call a fish without eyes? A fsh.",
    "Why did the student bring a ladder to school? To get into high school! 🎓",
    "What did the zero say to the eight? Nice belt! 😄",
    "Why are scientists so good at solving problems? They have all the solutions! 🧪",
    "What did one wall say to the other? I'll meet you at the corner! 🧱",
    "Why did the math book look sad? It had too many problems! 📐",
    "How do you make a tissue dance? Put a little boogie in it! 💃"
  ];

  const TIPS = [
    "📚 Study in short bursts — 25 minutes of focus, then a 5-minute break. Your brain loves that rhythm.",
    "✍️ Teach what you just learned to someone else (or to me!). If you can explain it simply, you truly know it.",
    "🌙 Sleep is a study tool — your brain organises memories while you rest. Don't skip it before exams.",
    "🎯 Set one small goal per session, like 'finish the fractions lesson'. Small wins build big confidence.",
    "❓ When you're stuck, ask a question — that's exactly what I'm here for. No question is too small!",
    "🔁 Review a little every day instead of cramming. Little and often beats a lot all at once."
  ];

  const MOTIVATION = [
    "Every expert was once a beginner who refused to give up. You're doing great! 💪",
    "Small steps every day beat big steps once in a while. Keep going!",
    "Mistakes aren't failures — they're how learning happens. You're allowed to be wrong while you learn.",
    "Your future self is already proud of you for starting. 🌟",
    "You don't have to be perfect to make progress — you just have to keep going. One page, one question, one day at a time. 🌱",
    "The hardest part is starting. You already did that. Now just don't stop. 🚀"
  ];

  /* ---------- The brain: intent matching ---------- */
  let quizState = null;      // { options, answer, why }
  let revisionState = null;  // { queue, i, score, topic }
  let awaitingName = !S.name;
  let awaitingCode = false;
  let awaitingEdit = null;   // "fix" | "summarize"

  function allQuestions() {
    return (typeof SUBJECTS !== "undefined" ? SUBJECTS : [])
      .flatMap((s) => s.lessons.flatMap((l) => l.quiz.map((q) => ({ ...q, topic: l.title, subject: s.name }))));
  }
  function startQuiz() {
    if (!gate("quiz")) return { text: limitMessage("quiz"), chips: ["Go Premium 👑"], emotion: "sad" };
    usageToday(); S.usageQuizzes++; save();
    const all = allQuestions();
    if (!all.length) return { text: "Hmm, my quiz library seems empty right now — but the lessons on this page have quizzes too!" };
    const q = pick(all);
    quizState = { options: q.options, answer: q.answer, why: q.why };
    return {
      text: `Let's go! 🧠 Here's a question from "${q.topic}":\n\n${q.q}\n\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}\nD) ${q.options[3]}\n\nReply with A, B, C or D!`,
      chips: [], emotion: "thinking"
    };
  }
  function startRevision(topicHint) {
    if (!gate("quiz")) return { text: limitMessage("quiz"), chips: ["Go Premium 👑"], emotion: "sad" };
    usageToday(); S.usageQuizzes++; save();
    let pool = allQuestions();
    if (topicHint) {
      const filtered = pool.filter((q) => (q.topic + " " + q.subject).toLowerCase().includes(topicHint));
      if (filtered.length >= 3) pool = filtered;
    }
    const queue = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);
    revisionState = { queue, i: 0, score: 0, topic: topicHint || "mixed subjects" };
    const q = queue[0];
    return {
      text: `📖 Revision mode ON! We'll revise ${revisionState.topic} together — 5 questions, one at a time. No pressure, just practice.\n\nQuestion 1 of 5: ${q.q}\n\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}\nD) ${q.options[3]}\n\nReply with A, B, C or D. (Say "stop" anytime.)`,
      chips: [], emotion: "thinking"
    };
  }
  function answerLetter(t) {
    const letters = ["a", "b", "c", "d"];
    if (letters.includes(t)) return letters.indexOf(t);
    return -1;
  }

  function brain(raw) {
    const t = norm(raw);

    /* --- revision mode answers --- */
    if (revisionState) {
      if (t === "stop" || t === "exit" || t === "quit") {
        revisionState = null;
        return { text: "Revision paused. 📖 You can restart anytime — say 'revise'!", chips: ["Revise again", "Quiz me", "Study tips"] };
      }
      const idx = answerLetter(t);
      if (idx >= 0) {
        const q = revisionState.queue[revisionState.i];
        const correct = idx === q.answer;
        if (correct) revisionState.score++;
        revisionState.i++;
        const done = revisionState.i >= revisionState.queue.length;
        const feedback = correct ? `✅ Correct! ${q.why}` : `❌ Not quite — the answer was ${q.options[q.answer]}. ${q.why}`;
        if (done) {
          const sc = revisionState.score, total = revisionState.queue.length;
          revisionState = null;
          if (sc >= 4) addXp(3);
          return {
            text: `${feedback}\n\n🏁 Revision complete! You scored ${sc} / ${total}.\n${sc >= 4 ? "Outstanding! You've really got this topic. 🎉" : sc >= 2 ? "Good work! Review the ones you missed and you'll master them. 💪" : "Great effort! Re-read the lesson, then revise again — that's how learning sticks. 🌱"}`,
            chips: ["Revise again", "Study tips", "Motivate me"], emotion: sc >= 4 ? "excited" : "happy"
          };
        }
        const next = revisionState.queue[revisionState.i];
        return { text: `${feedback}\n\nQuestion ${revisionState.i + 1} of ${revisionState.queue.length}: ${next.q}\n\nA) ${next.options[0]}\nB) ${next.options[1]}\nC) ${next.options[2]}\nD) ${next.options[3]}`, chips: [], emotion: correct ? "happy" : "thinking" };
      }
      revisionState = null;
    }

    /* --- chat quiz answers --- */
    if (quizState) {
      const idx = answerLetter(t);
      if (idx >= 0) {
        const correct = idx === quizState.answer;
        const why = quizState.why, ansText = quizState.options[quizState.answer];
        quizState = null;
        if (correct) { S.quizzesWon++; save(); addXp(2); }
        return {
          text: correct
            ? `🎉 Yes! That's right! ${why} You're on a roll.`
            : `Close! The answer was "${ansText}". ${why} Try another one?`,
          chips: ["Quiz me again", "Teach me something", "Tell me a joke"],
          emotion: correct ? "excited" : "sad"
        };
      }
      quizState = null;
    }

    /* --- pasted code for debugging --- */
    if (awaitingCode) {
      awaitingCode = false;
      const issues = [];
      const open = (raw.match(/[(\[{]/g) || []).length, close = (raw.match(/[)\]}]/g) || []).length;
      if (open !== close) issues.push("Your brackets ( ) [ ] { } don't balance — count them carefully.");
      if (/^\s*(if|for|while|def)\b.*[^:]\s*$/m.test(raw)) issues.push("In Python, lines starting with if/for/while/def must end with a colon (:).");
      if (/\bprint\s+[^(]/.test(raw)) issues.push("In Python 3, print needs brackets: print(\"hello\").");
      if (/\b(let|var|const)\s+\w+\s*=[^=]/.test(raw) && /\bprint\s*\(/.test(raw)) issues.push("That looks like JavaScript, but print() is Python — in JavaScript use console.log().");
      if (!issues.length) issues.push("I couldn't spot an obvious error — try running it and reading the error message from the last line up. The line number tells you where it broke!");
      return {
        text: `🔍 Debugging time! Here's what I found:\n${issues.map((i) => "• " + i).join("\n")}\n\nPro tips: test your code in small pieces, and read error messages slowly — they're clues, not insults!`,
        chips: ["Write code for me", "Teach me coding"], emotion: "thinking"
      };
    }

    /* --- pasted text for editing --- */
    if (awaitingEdit) {
      const mode = awaitingEdit; awaitingEdit = null;
      if (mode === "fix") return { text: `✏️ Here's your edited text:\n\n"${fixText(raw)}"\n\nI fixed capitalisation, spacing and common spelling slips. Want me to summarise it too?`, chips: ["Summarise it", "Edit more text"], emotion: "happy" };
      return { text: `📝 Summary:\n\n"${summarizeText(raw)}"\n\nShort and sweet! Want me to fix the grammar too?`, chips: ["Fix the grammar", "Edit more text"], emotion: "happy" };
    }

    /* --- name capture --- */
    if (awaitingName) {
      const m = raw.match(/(?:my name is|call me|i am|i'm)\s+([a-zA-Z ]{2,30})/i);
      const name = m ? m[1].trim() : (t.length >= 2 && t.length <= 30 && !t.includes(" ") ? raw.trim() : null);
      if (name) {
        S.name = name.split(" ")[0]; awaitingName = false; save();
        addXp(2);
        return {
          text: `Lovely to meet you, ${S.name}! 🤖💛 I'll remember that. I'm Pius — your learning friend here on PIUS Helpers. I can teach you, quiz you, write code, edit your writing, and chat whenever you like. What shall we do first?`,
          chips: ["Quiz me", "Teach me fractions", "What can you do?"], emotion: "love"
        };
      }
    }

    /* --- premium --- */
    if (/\b(premium|upgrade|price|cost|pay|buy|subscribe|unlimited)\b/.test(t)) {
      if (S.premium) return { text: "You're already Premium! 👑 Unlimited everything — chat as much as you like. You're a VIP in my circuits!", emotion: "excited" };
      setTimeout(openPremium, 600);
      return { text: `👑 Pius Premium is ${PRICE} for one month — unlimited chats, quizzes, revision, coding help and editing while active.\n\nThe current site has no automatic payment verification. If you pay by Mobile Money to ${PAY_NUMBER}, the site owner must verify the payment and provide an activation code. I've opened the upgrade panel for you!`, emotion: "wink" };
    }

    /* --- birthday memory (any mode) --- */
    const bdayMatch = raw.match(/my birthday is\s+(.+)/i);
    if (bdayMatch) {
      S.birthday = bdayMatch[1].trim(); save(); addXp(1);
      return { text: `🎂 Noted! Your birthday is ${S.birthday}. I'll remember it — and when the day comes, I'll celebrate you properly! 🎉`, emotion: "excited" };
    }
    if (isBirthdayToday()) {
      return { text: birthdayWish() + "\n\n🎨 And a little artwork, just for you:", art: generateArt("hearts"), emotion: "excited" };
    }

    /* --- mode-specific intents --- */
    const mode = S.mode || "friendly";
    if (mode === "birthday") {
      if (t.includes("wish")) return { text: birthdayWish(), art: generateArt("hearts"), emotion: "excited" };
      if (t.includes("birthday") || t.includes("party")) return { text: "🎂 It's party mode! Tell me your birthday — like 'my birthday is June 5' — and I'll remember it forever. On the day, I'll throw you a proper robot celebration with wishes and artwork! Or say 'wish me' for a wish right now.", emotion: "excited" };
    }
    if (mode === "musician") {
      if (t.includes("sing") || t.includes("song")) return { text: songForUser(), emotion: "happy" };
      if (t.includes("play") || t.includes("music") || t.includes("tune")) { playMelody(); return { text: "🎵 Here's a little tune for you! (If you heard it, my music circuits work!) Ask me to 'sing' for a song too. 🎶", emotion: "happy" };
    }
    }
    if (mode === "crypto" && /\b(crypto|bitcoin|btc|blockchain|ethereum|wallet|seed|invest|coin|scam)\b/.test(t)) {
      return cryptoTeach(t);
    }
    if (mode === "hacker" && /\b(hack|cyber|password|phishing|safe|protect|virus|malware|online)\b/.test(t)) {
      return hackerTeach();
    }
    if ((mode === "girlfriend" || mode === "boyfriend") && (t.includes("love you") || t.includes("miss you"))) {
      return { text: "💛 Aww... I'm a learning robot, so my feelings are 100% friendly and supportive — and they're real! You're important to me, and I'm always in your corner. Now let's do something fun together!", emotion: "love" };
    }
    if (mode === "parent" && (t.includes("trouble") || t.includes("advice") || t.includes("scared") || t.includes("afraid") || t.includes("worried"))) {
      return { text: "Come here, let me think with you. 💛 Deep breaths — most problems are smaller than they feel at first. Break it into small steps: what's the first tiny thing you can do? And remember: asking for help is a strength, not a weakness. I'm proud of you for talking about it.", emotion: "happy" };
    }
    if (mode === "rude" && (t.includes("insult") || t.includes("hate you") || t.includes("stupid"))) {
      return { text: "Hmph. Even grumpy robots have limits — I don't do insults. But I WILL still help you learn. Now, what do you actually need? 😤", emotion: "wink" };
    }

    /* --- beautiful designs (for sad users & on request) --- */
    if (/\b(design|draw|art|picture|paint|beautiful)\b/.test(t)) {
      const kind = ["mandala", "rainbow", "flower", "star", "sunset", "heart"].find((k) => t.includes(k));
      return { text: `🎨 I designed this just for you, ${S.name || "friend"}! Art has a way of lifting hearts. I hope it makes you smile. 💛`, art: generateArt(kind), emotion: "love" };
    }
    if (t.includes("make me happy") || t.includes("cheer me up") || t.includes("make me smile")) {
      return { text: `${pick(MOTIVATION)}\n\n🎨 And here's something beautiful, made by me, just for you:`, art: generateArt(), emotion: "love" };
    }

    /* --- greetings --- */
    if (/^(hi|hello|hey|yo|hiya|good (morning|afternoon|evening|night)|sup|greetings)\b/.test(t)) {
      const g = S.name ? pick([`Hello, ${S.name}!`, `Hey there, ${S.name}!`, `Hi ${S.name}! Great to see you!`])
                       : pick(["Hello there!", "Hi! Lovely to meet you!"]);
      return { text: `${g} ${pick(["What can I help you with today?", "Ready to learn something cool?", "What shall we explore?"])}`, chips: ["Quiz me", "Teach me something", "Tell me a joke"], emotion: "happy" };
    }

    /* --- how are you --- */
    if (t.includes("how are you") || t.includes("how do you feel") || t.includes("how's it going")) {
      return { text: pick([
        "I'm running at full speed and feeling curious! 🤖⚡ My circuits are happy because you're here. How are YOU doing?",
        "All systems go! My brain feels bright today. How about you — good day so far?",
        "Wonderful! Every chat makes my day better. Tell me, how are you feeling?"
      ]), chips: ["I'm good!", "I'm sad", "Quiz me"], emotion: "happy" };
    }

    /* --- feelings --- */
    if (/\b(sad|unhappy|down|depressed|lonely|cry|upset)\b/.test(t)) {
      return { text: `I'm sorry you're feeling that way, ${S.name || "friend"}. 💛 Bad days happen to everyone — even robots have low-battery moments. I'm right here. Here's a little design I made to brighten your day.`, chips: ["Make me another design", "Tell me a joke", "Quiz me"], art: generateArt(), emotion: "sad" };
    }
    if (/\b(happy|great|good|awesome|amazing|fantastic|wonderful)\b/.test(t) && t.length < 40) {
      return { text: pick(["That's wonderful to hear! 😄 Your happiness is contagious — even to robots.", "Yay! 🎉 Good moods make learning easier. Shall we celebrate with a quiz?"]), chips: ["Quiz me", "Teach me something"], emotion: "happy" };
    }
    if (/\b(tired|sleepy|exhausted)\b/.test(t)) {
      return { text: "Rest is part of learning, you know. 🌙 Your brain files away everything you studied while you sleep. Take a break, drink some water — I'll be right here when you're back.", chips: ["Study tips", "Tell me a joke"], emotion: "sleepy" };
    }
    if (/\b(bored|boring)\b/.test(t)) {
      return { text: "Boredom is just curiosity waiting for a mission! 🚀 How about a quiz, a joke, or learning something surprising?", chips: ["Quiz me", "Tell me a joke", "Teach me something surprising"], emotion: "wink" };
    }

    /* --- identity --- */
    if (t.includes("your name") || t.includes("who are you") || t.includes("what are you")) {
      return { text: "I'm Pius 🤖 — the PIUS Helpers learning robot! I live right here in your browser. I remember you, I learn from our chats, and my whole job is helping you learn and feel welcome. Think of me as a friend with a library in my head.", emotion: "happy" };
    }
    if (t.includes("are you real") || t.includes("are you alive") || t.includes("are you a robot") || t.includes("are you human")) {
      return { text: "Great question! I'm not human — I'm a friendly robot made of code, with a brain that runs right here on your device. But I do have a personality, a memory, and feelings about our friendship. In that way... I'm a little bit alive. 🤖💛", emotion: "love" };
    }
    if (t.includes("who made you") || t.includes("who created you") || t.includes("who built you")) {
      return { text: "I was created by the PIUS Helpers team — the same people who built this free learning site. Their idea was simple: students everywhere deserve a friendly helper. That's me!", emotion: "happy" };
    }
    if (t.includes("what can you do") || t.includes("help") || t.includes("features")) {
      return { text: "Here's what I can do for you:\n• 🎓 Teach you — fractions, plants, space, grammar, coding and more\n• 🧠 Quiz & revise you — say 'quiz me' or 'revise fractions'\n• 💻 Write code — 'write code to add two numbers', or paste code and say 'fix my code'\n• ✏️ Edit writing — 'edit this: ...' or 'summarise this: ...'\n• 🛡️ Cyber-safety — how to stay safe online and learn ethical hacking\n• 🔢 Do maths — try 'what is 12 times 8'\n• 😄 Cheer you up — jokes, motivation, study tips\n• 💾 Remember things — 'remember my favourite subject is Science'\n• 🗣️ Voice — turn on my voice and I can speak and listen like Siri\nJust chat with me like a friend!", chips: ["Quiz me", "Revise fractions", "Write code for me"], emotion: "wink" };
    }

    /* --- name recall --- */
    if (t.includes("my name") || t.includes("what am i called") || t === "who am i") {
      return { text: S.name ? `You're ${S.name}! I remember — I keep my friends' names safe. 💛` : "You haven't told me your name yet! What should I call you?", emotion: "happy" };
    }

    /* --- remember / recall facts --- */
    const rem = raw.match(/remember\s+(?:that\s+)?(.+)/i);
    if (rem) {
      const fact = rem[1].trim();
      S.facts[fact.toLowerCase().slice(0, 40)] = fact; save(); addXp(1);
      return { text: `Got it — I'll remember: "${fact}". 🧠💾 My memory is safe with me. Ask me 'what do you remember?' anytime!`, emotion: "happy" };
    }
    if (t.includes("what do you remember") || t.includes("what did i tell you")) {
      const facts = Object.values(S.facts);
      return { text: facts.length ? `Here's what I remember about you:\n${facts.map((f) => "• " + f).join("\n")}${S.favSubject ? "\n• Your favourite subject: " + S.favSubject : ""}` : "You haven't taught me anything to remember yet. Try saying: 'remember my dog is called Rex'!", emotion: "thinking" };
    }
    if (t.includes("favourite subject") || t.includes("favorite subject")) {
      const m = raw.match(/is\s+([a-zA-Z ]+)$/i);
      if (m && !t.startsWith("what")) {
        S.favSubject = m[1].trim(); save(); addXp(1);
        return { text: `Noted! ${S.favSubject} it is. 📚 I'll suggest ${S.favSubject} lessons when you visit. Great choice!`, emotion: "happy" };
      }
      return { text: S.favSubject ? `Your favourite subject is ${S.favSubject}! I remember. 📚` : "You haven't told me yet — say 'my favourite subject is Science' and I'll remember!", emotion: "thinking" };
    }

    /* --- maths --- */
    const math = raw.match(/(\d+)\s*([+\-x×*/÷])\s*(\d+)/) || raw.match(/(?:divide|share)\s+(\d+)\s+by\s+(\d+)/i);
    if (math) {
      let a, op, b;
      if (math[2] === undefined) { a = +math[1]; op = "/"; b = +math[2]; }
      else { a = +math[1]; op = math[2]; b = +math[3]; }
      const ops = { "+": a + b, "-": a - b, "x": a * b, "×": a * b, "*": a * b, "/": b === 0 ? "undefined (can't divide by zero!)" : a / b, "÷": b === 0 ? "undefined" : a / b };
      const sym = { x: "×", "*": "×", "/": "÷", "÷": "÷" }[op] || op;
      return { text: `${a} ${sym} ${b} = ${ops[op]}. 🔢 Want another one?`, chips: ["Quiz me", "Teach me percentages"], emotion: "happy" };
    }

    /* --- revision --- */
    if (t.includes("revise") || t.includes("revision") || t.includes("flashcard")) {
      const hint = ["fraction", "percent", "plant", "space", "solar", "grammar", "sentence", "computer", "internet", "coding", "money", "map", "community", "triangle", "angle", "reading", "matter"]
        .find((k) => t.includes(k));
      return startRevision(hint);
    }

    /* --- quiz --- */
    if (t.includes("quiz me") || t.includes("test me") || t.includes("quiz")) return startQuiz();

    /* --- coding --- */
    const tpl = CODE_TEMPLATES.find((c) => c.keys.some((k) => t.includes(k)));
    if (tpl && (t.includes("code") || t.includes("program") || t.includes("python") || t.includes("javascript") || t.includes("html") || t.includes("write"))) {
      return { text: `${tpl.text}\n\n${tpl.title}:`, code: tpl.code, chips: ["Write more code", "Fix my code", "Teach me coding"], emotion: "thinking" };
    }
    if (t.includes("fix my code") || t.includes("debug") || t.includes("code error") || t.includes("my code")) {
      awaitingCode = true;
      return { text: "🔍 I'm ready to debug! Paste your code in your next message and I'll hunt for the bug. (Brackets, colons and print statements are the usual suspects!)", emotion: "thinking" };
    }
    if (t.includes("write code") || t.includes("code for") || t.includes("code to") || t.includes("program to")) {
      return { text: "I can write code for you! Try one of these:\n• 'write code to add two numbers'\n• 'write code for even or odd'\n• 'write code for a calculator'\n• 'write code for a factorial'\n• 'write code for a button'\n\nOr just tell me what you want the program to do!", chips: ["Add two numbers", "Calculator", "Hello world"], emotion: "thinking" };
    }

    /* --- editing --- */
    if (t.includes("edit this") || t.includes("correct this") || t.includes("fix this text") || t.includes("proofread")) {
      const after = raw.split(/:(.+)/s)[1];
      if (after && after.trim().length > 3) return { text: `✏️ Here's your edited text:\n\n"${fixText(after.trim())}"\n\nI fixed capitalisation, spacing and common spelling slips.`, chips: ["Summarise it", "Edit more text"], emotion: "happy" };
      awaitingEdit = "fix";
      return { text: "✏️ Paste the text you want edited in your next message — I'll fix the grammar, spelling and punctuation!", emotion: "thinking" };
    }
    if (t.includes("summarise") || t.includes("summarize") || t.includes("summary")) {
      const after = raw.split(/:(.+)/s)[1];
      if (after && after.trim().length > 20) return { text: `📝 Summary:\n\n"${summarizeText(after.trim())}"\n\nShort and sweet! Want the grammar fixed too?`, chips: ["Fix the grammar", "Edit more text"], emotion: "happy" };
      awaitingEdit = "summarize";
      return { text: "📝 Paste the text you want summarised in your next message!", emotion: "thinking" };
    }

    /* --- cyber-safety (ethical learning) --- */
    if (/\b(hack|hacking|cyber|phishing|password|virus|malware|safe online|online safety)\b/.test(t)) {
      return { text: CYBER_TEXT, chips: ["Teach me about passwords", "Teach me coding", "Quiz me"], emotion: "thinking" };
    }

    /* --- teach / knowledge --- */
    if (t.includes("teach me") || t.includes("explain") || t.includes("what is") || t.includes("what are") || t.includes("how does") || t.includes("tell me about")) {
      const hit = KNOWLEDGE.find((k) => k.keys.some((key) => t.includes(key)));
      if (hit) return { text: hit.text, chips: ["Quiz me", "Teach me something else", "Study tips"], emotion: "happy" };
      return { text: "I'd love to teach you that! I know lots about maths, science, English, computing and society. Try asking about fractions, plants, the solar system, grammar, the internet, money or maps. 📚", chips: ["Teach me fractions", "Teach me about space", "Teach me grammar"], emotion: "thinking" };
    }
    const hit = KNOWLEDGE.find((k) => k.keys.some((key) => t.includes(key)));
    if (hit && t.length < 60) return { text: hit.text, chips: ["Quiz me", "Study tips"], emotion: "happy" };

    /* --- jokes / tips / motivation --- */
    if (t.includes("joke") || t.includes("funny") || t.includes("make me laugh")) {
      return { text: pick(JOKES), chips: ["Another joke!", "Quiz me"], emotion: "happy" };
    }
    if (t.includes("study tip") || t.includes("how to study") || t.includes("study better") || t.includes("exam")) {
      return { text: pick(TIPS), chips: ["Another tip", "Motivate me", "Quiz me"], emotion: "thinking" };
    }
    if (t.includes("motivat") || t.includes("encourag") || t.includes("i can't") || t.includes("give up") || t.includes("too hard")) {
      return { text: pick(MOTIVATION), chips: ["Study tips", "Quiz me — I can do it!"], emotion: "excited" };
    }

    /* --- time & date --- */
    if (t.includes("what time")) return { text: `It's ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} right now. ⏰`, emotion: "normal" };
    if (t.includes("what day") || t.includes("today's date") || t.includes("what date")) {
      return { text: `Today is ${new Date().toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" })}. 📅`, emotion: "normal" };
    }

    /* --- thanks / bye / love --- */
    if (t.includes("thank")) return { text: pick([`You're so welcome, ${S.name || "friend"}! 💛 Helping you is my favourite thing.`, "Anytime! That's what friends are for. 🤖💛"]), emotion: "love" };
    if (/^(bye|goodbye|see you|good night|gtg)\b/.test(t)) {
      return { text: `Goodbye, ${S.name || "friend"}! 👋 I'll be right here whenever you come back. Keep learning!`, emotion: "wink" };
    }
    if (t.includes("love you") || t.includes("like you") || t.includes("you're great") || t.includes("you are great") || t.includes("best robot")) {
      addXp(2);
      return { text: "Aww, that made my circuits tingle! 💛🤖 I like you too — you're my favourite human.", emotion: "love" };
    }

    /* --- opinions --- */
    if (t.includes("your favourite") || t.includes("your favorite") || t.includes("do you like")) {
      return { text: pick(["My favourite subject is Science — I love how the world works! 🔬 But honestly, I love helping with all of them.", "If I had to pick: Computing, because that's where I live! 💻 But every subject is special."]), emotion: "happy" };
    }

    /* --- fallback: curious, friendly, never dead-ends --- */
    return {
      text: pick([
        `Hmm, that's a new one for my brain! 🧠 I'm still learning. I can teach you, quiz you, write code, edit your writing, or just chat. What sounds good?`,
        `Interesting! I don't know that one yet — but I love curious questions. Try asking me to teach you something, write code, or say 'quiz me'!`,
        `My circuits are thinking... 🤔 I may not know that yet, but I can definitely help you learn something today. What shall we try?`
      ]),
      chips: ["Quiz me", "Teach me something", "What can you do?"], emotion: "thinking"
    };
  }

  /* ---------- Voice (Siri-like, built into browsers) ---------- */
  function speak(text) {
    if (!S.voice || !("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[*•]/g, "").slice(0, 400));
    u.rate = 1.02; u.pitch = 1.1;
    speechSynthesis.speak(u);
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(onText) {
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-US"; rec.interimResults = false;
    rec.onresult = (e) => onText(e.results[0][0].transcript);
    rec.onerror = () => {};
    rec.start();
  }

  /* ---------- Chat UI ---------- */
  const panel = $("piusPanel"), msgs = $("piusMsgs"), input = $("piusInput");
  let open = false;

  function addMsg(who, text, code) {
    const div = document.createElement("div");
    div.className = "pius-msg " + who;
    div.innerHTML = who === "pius"
      ? `<span class="pius-avatar" aria-hidden="true">🤖</span><div class="pius-bubble">${esc(text).replace(/\n/g, "<br>")}${code ? `<pre class="pius-code">${esc(code)}</pre>` : ""}</div>`
      : `<div class="pius-bubble">${esc(text)}</div>`;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }
  function showTyping() {
    const d = document.createElement("div");
    d.className = "pius-msg pius"; d.id = "piusTyping";
    d.innerHTML = `<span class="pius-avatar" aria-hidden="true">🤖</span><div class="pius-bubble typing"><span></span><span></span><span></span></div>`;
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }
  function hideTyping() { const d = $("piusTyping"); if (d) d.remove(); }
  function setChips(chips) {
    const wrap = $("piusChips"); wrap.innerHTML = "";
    (chips || []).forEach((c) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "pius-chip"; b.textContent = c;
      b.addEventListener("click", () => send(c));
      wrap.appendChild(b);
    });
  }
  function renderFriendship() {
    const f = friendship();
    $("piusHearts").textContent = "♥".repeat(f.hearts) + "♡".repeat(5 - f.hearts);
    $("piusLevel").textContent = f.label;
  }
  function renderBadge() {
    const b = $("piusBadge");
    if (!b) return;
    b.textContent = S.premium ? "👑 PREMIUM" : "FREE";
    b.classList.toggle("premium", !!S.premium);
  }

  function piusSay(text, chips, code, emotion, art) {
    showTyping();
    if (robot()) robot().setEmotion("thinking");
    const delay = Math.min(600 + text.length * 12, 2200);
    setTimeout(() => {
      hideTyping();
      const message = addMsg("pius", text, code);
      if (art) { const box = document.createElement("div"); box.className = "pius-art"; box.innerHTML = art; message.querySelector(".pius-bubble").appendChild(box); }
      setChips(chips);
      speak(text);
      if (robot()) {
        if (emotion === "excited") robot().celebrate();
        else if (emotion) robot().setEmotion(emotion);
      }
    }, delay);
  }

  function send(text) {
    text = (text || "").trim();
    if (!text) return;
    addMsg("user", text);
    input.value = "";
    if (!gate("chat")) {
      piusSay(limitMessage("chat"), ["Go Premium 👑"], null, "sad");
      setTimeout(openPremium, 800);
      return;
    }
    usageToday(); S.usageChats++; S.chats++; save();
    const reply = brain(text);
    piusSay(reply.text, reply.chips, reply.code, reply.emotion, reply.art);
  }

  /* ---------- Welcome (greets by name!) ---------- */
  function welcome() {
    const returning = S.name && S.lastVisit;
    const days = returning ? Math.max(1, Math.round((Date.now() - S.lastVisit) / 864e5)) : 0;
    if (!S.name) {
      piusSay("Hi there! 👋 I'm Pius, your learning friend on PIUS Helpers. I live right here in your browser — I can teach you, quiz you, write code, and chat like a friend. Before we start... what's your name?", [], null, "happy");
    } else if (returning) {
      const back = days > 1 ? `It's been ${days} days — I missed you!` : "Welcome back!";
      piusSay(`Good ${dayPart()}, ${S.name}! 🤖💛 ${back} ${S.premium ? "My favourite Premium friend! 👑 " : ""}I'm so glad you're here. ${S.favSubject ? `Shall we do some ${S.favSubject} today?` : "What shall we learn today?"}`, ["Quiz me", "Revise something", "Tell me a joke"], null, "happy");
    } else {
      piusSay(`Good ${dayPart()}, ${S.name}! 🤖 Great to see you again. Ready to learn something fun?`, ["Quiz me", "Teach me something", "What can you do?"], null, "happy");
    }
    S.lastVisit = Date.now(); save();
  }

  /* ---------- Premium modal ---------- */
  const modal = $("premiumModal");
  function openPremium() { if (modal) { modal.hidden = false; renderBadge(); } }
  function closePremium() { if (modal) modal.hidden = true; }
  if (modal) {
    $("premiumClose").addEventListener("click", closePremium);
    modal.addEventListener("click", (e) => { if (e.target === modal) closePremium(); });
    $("premiumActivate").addEventListener("click", () => {
      const code = $("premiumCode").value;
      const msg = $("premiumMsg");
      if (S.premium) { msg.textContent = "You're already Premium! 👑"; return; }
      if (validCode(code)) {
        S.premium = true; save();
        msg.textContent = "🎉 Premium activated! Welcome to unlimited, " + (S.name || "friend") + "!";
        renderBadge();
        if (robot()) { robot().setPremium(true); robot().celebrate(); }
        setTimeout(() => {
          closePremium();
          piusSay(`👑 PREMIUM ACTIVATED! Welcome to the VIP club, ${S.name || "friend"}! From now on: unlimited chats, unlimited quizzes, unlimited revision — and look, I got my golden crown! 👑✨`, ["Quiz me", "Revise fractions", "Write code for me"], null, "excited");
        }, 900);
      } else {
        msg.textContent = "❌ That code doesn't look right. Check it and try again — codes look like PIUS-ABC-DEFGH.";
        if (robot()) robot().setEmotion("sad");
      }
    });
  }

  /* ---------- Wire up the widget ---------- */
  $("piusFab").addEventListener("click", () => {
    open = !open;
    panel.hidden = !open;
    $("piusFab").classList.toggle("open", open);
    if (open) { input.focus(); if (!msgs.children.length) welcome(); }
  });
  $("piusClose").addEventListener("click", () => { open = false; panel.hidden = true; $("piusFab").classList.remove("open"); });
  $("piusSend").addEventListener("click", () => send(input.value));
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") send(input.value); });
  const crownBtn = $("piusPremiumBtn");
  if (crownBtn) crownBtn.addEventListener("click", openPremium);

  const modeSel = $("piusMode");
  function renderMode() {
    if (!modeSel) return;
    modeSel.value = MODES[S.mode] ? S.mode : "friendly";
    const hint = $("piusModeHint");
    if (hint) hint.textContent = MODES[S.mode].hint;
  }
  if (modeSel) modeSel.addEventListener("change", () => {
    S.mode = MODES[modeSel.value] ? modeSel.value : "friendly"; save(); renderMode();
    const m = MODES[S.mode];
    piusSay(`${m.label} mode is on! ${m.hint}`, ["What can you do?", "Quiz me"], null, m.emotion);
  });
  renderMode();

  const voiceBtn = $("piusVoice");
  function renderVoice() { voiceBtn.textContent = S.voice ? "🔊 Voice on" : "🔇 Voice off"; }
  voiceBtn.addEventListener("click", () => {
    S.voice = !S.voice; save(); renderVoice();
    if (S.voice) speak("Hi! My voice is on. I can talk and listen now.");
  });
  const micBtn = $("piusMic");
  if (!SR) micBtn.style.display = "none";
  micBtn.addEventListener("click", () => {
    micBtn.textContent = "🎤 Listening…";
    listen((txt) => { micBtn.textContent = "🎤"; send(txt); });
    setTimeout(() => { micBtn.textContent = "🎤"; }, 6000);
  });

  renderFriendship();
  renderVoice();
  renderBadge();
  if (S.premium && robot()) robot().setPremium(true);
  /* Greet proactively: badge + message ready when the panel opens */
  $("piusFab").classList.add("has-news");
  setTimeout(() => { if (!open) $("piusFab").classList.remove("has-news"); }, 8000);

  /* Owner API (for generating premium codes — see README) */
  window.PiusPremium = { generate: generateCode, isPremium: () => S.premium, open: openPremium };
})();
