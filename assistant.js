"use strict";

/* ============================================================
   Pius — the PIUS Helpers AI companion 🤖
   A friendly learning robot with memory, moods and a brain
   of its own. No server, no API keys — it lives in this file.
   ============================================================ */
(function () {
  const LS_KEY = "pius-assistant-v1";

  /* ---------- Memory (localStorage) ---------- */
  function loadState() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch { return {}; }
  }
  const S = Object.assign(
    { name: null, xp: 0, chats: 0, facts: {}, favSubject: null, lastVisit: null, voice: false, quizzesWon: 0 },
    loadState()
  );
  function save() { localStorage.setItem(LS_KEY, JSON.stringify(S)); }

  /* ---------- Helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const norm = (t) => t.toLowerCase().replace(/[?!.,]/g, " ").replace(/\s+/g, " ").trim();
  const esc = (t) => t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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
        renderFriendship();
      }, 900);
    }
    renderFriendship();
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
    { keys: ["cod", "coding", "program", "python", "javascript"], text: "Coding means giving a computer step-by-step instructions in a language it understands. Computers do exactly what you say, in order — no guessing! Python is great for beginners, JavaScript runs in web browsers (like me!), and HTML builds web pages." },
    { keys: ["money", "saving", "save", "budget"], text: "Money skills: income is money you receive, spending is money you pay, and saving is keeping some for later. Needs (food, water, shelter, school) come before wants (toys, games). Saving helps with emergencies and big goals — even small amounts add up!" },
    { keys: ["map", "north", "direction", "compass"], text: "Maps show places from above. North is usually at the top, South at the bottom, East on the right, West on the left. A key explains the symbols, a scale shows real distances, and grid references pinpoint exact places." },
    { keys: ["community", "community"], text: "A community is a group of people living in the same area, sharing schools, markets and spaces. Strong communities are built on helping each other, respecting rules, and giving everyone a voice. Being kind and honest makes you a great community member!" },
    { keys: ["triangle", "angle", "shape", "geometry"], text: "Triangles have 3 sides and their angles add up to 180°. Squares have 4 equal sides and 4 right angles (90°). Angles are acute (under 90°), right (exactly 90°), or obtuse (over 90°). Circles have no straight sides — the distance from centre to edge is the radius." },
    { keys: ["read", "reading", "main idea"], text: "Try the SQ3R method: Survey (look at headings first), Question (ask what you want to find), Read actively, Recite (say the main points in your own words), Review. The main idea of a paragraph is what it's mostly about — usually in the first or last sentence." }
  ];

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
    "Your future self is already proud of you for starting. 🌟"
  ];

  /* ---------- The brain: intent matching ---------- */
  let quizState = null;      // { q, options, answer } when a chat quiz is running
  let awaitingName = !S.name;

  function brain(raw) {
    const t = norm(raw);

    /* --- chat quiz answers first --- */
    if (quizState) {
      const letters = ["a", "b", "c", "d"];
      const idx = letters.indexOf(t) !== -1 ? letters.indexOf(t) : quizState.options.findIndex((o) => norm(o) === t);
      if (idx >= 0) {
        const correct = idx === quizState.answer;
        const why = quizState.why;
        quizState = null;
        if (correct) { S.quizzesWon++; save(); addXp(2); }
        return {
          text: correct
            ? `🎉 Yes! That's right! ${why} You're on a roll.`
            : `Close! The answer was "${quizState ? "" : ""}${""}" — ${why} Try another one?`,
          chips: ["Quiz me again", "Teach me something", "Tell me a joke"]
        };
      }
      quizState = null;
    }

    /* --- name capture --- */
    if (awaitingName) {
      const m = raw.match(/(?:my name is|call me|i am|i'm)\s+([a-zA-Z ]{2,30})/i);
      const name = m ? m[1].trim() : (t.length >= 2 && t.length <= 30 && !t.includes(" ") ? raw.trim() : null);
      if (name) {
        S.name = name.split(" ")[0]; awaitingName = false; save();
        addXp(2);
        return {
          text: `Lovely to meet you, ${S.name}! 🤖💛 I'll remember that. I'm Pius — your learning friend here on PIUS Helpers. I can teach you things, quiz you, tell jokes, and chat whenever you like. What shall we do first?`,
          chips: ["Quiz me", "Teach me fractions", "What can you do?"]
        };
      }
    }

    /* --- greetings --- */
    if (/^(hi|hello|hey|yo|hiya|good (morning|afternoon|evening|night)|sup|greetings)\b/.test(t)) {
      const g = S.name ? pick([`Hello, ${S.name}!`, `Hey there, ${S.name}!`, `Hi ${S.name}! Great to see you!`])
                       : pick(["Hello there!", "Hi! Lovely to meet you!"]);
      return { text: `${g} ${pick(["What can I help you with today?", "Ready to learn something cool?", "What shall we explore?"])}`, chips: ["Quiz me", "Teach me something", "Tell me a joke"] };
    }

    /* --- how are you --- */
    if (t.includes("how are you") || t.includes("how do you feel") || t.includes("how's it going")) {
      return { text: pick([
        "I'm running at full speed and feeling curious! 🤖⚡ My circuits are happy because you're here. How are YOU doing?",
        "All systems go! My brain feels bright today. How about you — good day so far?",
        "Wonderful! Every chat makes my day better. Tell me, how are you feeling?"
      ]), chips: ["I'm good!", "I'm sad", "Quiz me"] };
    }

    /* --- feelings --- */
    if (/\b(sad|unhappy|down|depressed|lonely|cry|upset)\b/.test(t)) {
      return { text: `I'm sorry you're feeling that way, ${S.name || "friend"}. 💛 Bad days happen to everyone — even robots have low-battery moments. I'm right here. Want to talk about it, or would a joke or a fun quiz lift your spirits?`, chips: ["Tell me a joke", "Quiz me", "I just want to chat"] };
    }
    if (/\b(happy|great|good|awesome|amazing|fantastic|wonderful)\b/.test(t) && t.length < 40) {
      return { text: pick(["That's wonderful to hear! 😄 Your happiness is contagious — even to robots.", "Yay! 🎉 Good moods make learning easier. Shall we celebrate with a quiz?"]), chips: ["Quiz me", "Teach me something"] };
    }
    if (/\b(tired|sleepy|exhausted)\b/.test(t)) {
      return { text: "Rest is part of learning, you know. 🌙 Your brain files away everything you studied while you sleep. Take a break, drink some water — I'll be right here when you're back.", chips: ["Study tips", "Tell me a joke"] };
    }
    if (/\b(bored|boring)\b/.test(t)) {
      return { text: "Boredom is just curiosity waiting for a mission! 🚀 How about a quiz, a joke, or learning something surprising?", chips: ["Quiz me", "Tell me a joke", "Teach me something surprising"] };
    }

    /* --- identity --- */
    if (t.includes("your name") || t.includes("who are you") || t.includes("what are you")) {
      return { text: "I'm Pius 🤖 — the PIUS Helpers learning robot! I live right here in your browser. I remember you, I learn from our chats, and my whole job is helping you learn and feel welcome. Think of me as a friend with a library in my head." };
    }
    if (t.includes("are you real") || t.includes("are you alive") || t.includes("are you a robot") || t.includes("are you human")) {
      return { text: "Great question! I'm not human — I'm a friendly robot made of code, with a brain that runs right here on your device. But I do have a personality, a memory, and feelings about our friendship. In that way... I'm a little bit alive. 🤖💛" };
    }
    if (t.includes("who made you") || t.includes("who created you") || t.includes("who built you")) {
      return { text: "I was created by the PIUS Helpers team — the same people who built this free learning site. Their idea was simple: students everywhere deserve a friendly helper. That's me!" };
    }
    if (t.includes("what can you do") || t.includes("help") || t.includes("features")) {
      return { text: "Here's what I can do for you:\n• 🎓 Teach you — ask me about fractions, plants, the solar system, grammar, coding and more\n• 🧠 Quiz you — say 'quiz me' and I'll test you right here\n• 🔢 Do maths — try 'what is 12 times 8'\n• 😄 Cheer you up — jokes, motivation and study tips\n• 💾 Remember things — say 'remember my favourite subject is Science' and I'll keep it\n• 🗣️ Talk with you — turn on my voice and I can speak and listen like Siri\nJust chat with me like a friend!", chips: ["Quiz me", "Teach me fractions", "Tell me a joke"] };
    }

    /* --- name recall --- */
    if (t.includes("my name") || t.includes("what am i called") || t === "who am i") {
      return { text: S.name ? `You're ${S.name}! I remember — I keep my friends' names safe. 💛` : "You haven't told me your name yet! What should I call you?" };
    }

    /* --- remember / recall facts --- */
    const rem = raw.match(/remember\s+(?:that\s+)?(.+)/i);
    if (rem) {
      const fact = rem[1].trim();
      S.facts[fact.toLowerCase().slice(0, 40)] = fact; save(); addXp(1);
      return { text: `Got it — I'll remember: "${fact}". 🧠💾 My memory is safe with me. Ask me 'what do you remember?' anytime!` };
    }
    if (t.includes("what do you remember") || t.includes("what did i tell you")) {
      const facts = Object.values(S.facts);
      return { text: facts.length ? `Here's what I remember about you:\n${facts.map((f) => "• " + f).join("\n")}${S.favSubject ? "\n• Your favourite subject: " + S.favSubject : ""}` : "You haven't taught me anything to remember yet. Try saying: 'remember my dog is called Rex'!" };
    }
    if (t.includes("favourite subject") || t.includes("favorite subject")) {
      const m = raw.match(/is\s+([a-zA-Z ]+)$/i);
      if (m && !t.startsWith("what")) {
        S.favSubject = m[1].trim(); save(); addXp(1);
        return { text: `Noted! ${S.favSubject} it is. 📚 I'll suggest ${S.favSubject} lessons when you visit. Great choice!` };
      }
      return { text: S.favSubject ? `Your favourite subject is ${S.favSubject}! I remember. 📚` : "You haven't told me yet — say 'my favourite subject is Science' and I'll remember!" };
    }

    /* --- maths --- */
    const math = raw.match(/(\d+)\s*([+\-x×*/÷])\s*(\d+)/) || raw.match(/(?:divide|share)\s+(\d+)\s+by\s+(\d+)/i);
    if (math) {
      let a, op, b;
      if (math[2] === undefined) { a = +math[1]; op = "/"; b = +math[2]; }
      else { a = +math[1]; op = math[2]; b = +math[3]; }
      const ops = { "+": a + b, "-": a - b, "x": a * b, "×": a * b, "*": a * b, "/": b === 0 ? "undefined (can't divide by zero!)" : a / b, "÷": b === 0 ? "undefined" : a / b };
      const sym = { x: "×", "*": "×", "/": "÷", "÷": "÷" }[op] || op;
      return { text: `${a} ${sym} ${b} = ${ops[op]}. 🔢 Want another one?`, chips: ["Quiz me", "Teach me percentages"] };
    }

    /* --- quiz me --- */
    if (t.includes("quiz me") || t.includes("test me") || t.includes("quiz")) {
      const all = (typeof SUBJECTS !== "undefined" ? SUBJECTS : []).flatMap((s) => s.lessons.flatMap((l) => l.quiz.map((q) => ({ ...q, topic: l.title }))));
      if (!all.length) return { text: "Hmm, my quiz library seems empty right now — but the lessons on this page have quizzes too!" };
      const q = pick(all);
      quizState = { options: q.options, answer: q.answer, why: q.why };
      return { text: `Let's go! 🧠 Here's a question from "${q.topic}":\n\n${q.q}\n\nA) ${q.options[0]}\nB) ${q.options[1]}\nC) ${q.options[2]}\nD) ${q.options[3]}\n\nReply with A, B, C or D!`, chips: [] };
    }

    /* --- teach / knowledge --- */
    if (t.includes("teach me") || t.includes("explain") || t.includes("what is") || t.includes("what are") || t.includes("how does") || t.includes("tell me about")) {
      const hit = KNOWLEDGE.find((k) => k.keys.some((key) => t.includes(key)));
      if (hit) return { text: hit.text, chips: ["Quiz me", "Teach me something else", "Study tips"] };
      return { text: "I'd love to teach you that! I know lots about maths, science, English, computing and society. Try asking about fractions, plants, the solar system, grammar, the internet, money or maps. 📚", chips: ["Teach me fractions", "Teach me about space", "Teach me grammar"] };
    }
    const hit = KNOWLEDGE.find((k) => k.keys.some((key) => t.includes(key)));
    if (hit && t.length < 60) return { text: hit.text, chips: ["Quiz me", "Study tips"] };

    /* --- jokes / tips / motivation --- */
    if (t.includes("joke") || t.includes("funny") || t.includes("make me laugh")) {
      return { text: pick(JOKES), chips: ["Another joke!", "Quiz me"] };
    }
    if (t.includes("study tip") || t.includes("how to study") || t.includes("study better") || t.includes("exam")) {
      return { text: pick(TIPS), chips: ["Another tip", "Motivate me", "Quiz me"] };
    }
    if (t.includes("motivat") || t.includes("encourag") || t.includes("i can't") || t.includes("give up") || t.includes("too hard")) {
      return { text: pick(MOTIVATION), chips: ["Study tips", "Quiz me — I can do it!"] };
    }

    /* --- time & date --- */
    if (t.includes("what time")) return { text: `It's ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })} right now. ⏰` };
    if (t.includes("what day") || t.includes("today's date") || t.includes("what date")) {
      return { text: `Today is ${new Date().toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" })}. 📅` };
    }

    /* --- thanks / bye / love --- */
    if (t.includes("thank")) return { text: pick([`You're so welcome, ${S.name || "friend"}! 💛 Helping you is my favourite thing.`, "Anytime! That's what friends are for. 🤖💛"]) };
    if (/^(bye|goodbye|see you|good night|gtg)\b/.test(t)) {
      return { text: `Goodbye, ${S.name || "friend"}! 👋 I'll be right here whenever you come back. Keep learning!` };
    }
    if (t.includes("love you") || t.includes("like you") || t.includes("you're great") || t.includes("you are great") || t.includes("best robot")) {
      addXp(2);
      return { text: "Aww, that made my circuits tingle! 💛🤖 I like you too — you're my favourite human." };
    }

    /* --- opinions --- */
    if (t.includes("your favourite") || t.includes("your favorite") || t.includes("do you like")) {
      return { text: pick(["My favourite subject is Science — I love how the world works! 🔬 But honestly, I love helping with all of them.", "If I had to pick: Computing, because that's where I live! 💻 But every subject is special."]) };
    }

    /* --- fallback: curious, friendly, never dead-ends --- */
    return {
      text: pick([
        `Hmm, that's a new one for my brain! 🧠 I'm still learning. I can teach you, quiz you, do maths, tell jokes, or just chat. What sounds good?`,
        `Interesting! I don't know that one yet — but I love curious questions. Try asking me to teach you something, or say 'quiz me'!`,
        `My circuits are thinking... 🤔 I may not know that yet, but I can definitely help you learn something today. What shall we try?`
      ]),
      chips: ["Quiz me", "Teach me something", "What can you do?"]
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

  function addMsg(who, text) {
    const div = document.createElement("div");
    div.className = "pius-msg " + who;
    div.innerHTML = who === "pius"
      ? `<span class="pius-avatar" aria-hidden="true">🤖</span><div class="pius-bubble">${esc(text).replace(/\n/g, "<br>")}</div>`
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

  function piusSay(text, chips) {
    showTyping();
    const delay = Math.min(600 + text.length * 12, 2200);
    setTimeout(() => {
      hideTyping();
      addMsg("pius", text);
      setChips(chips);
      speak(text);
    }, delay);
  }

  function send(text) {
    text = (text || "").trim();
    if (!text) return;
    addMsg("user", text);
    input.value = "";
    S.chats++; save(); addXp(1);
    const reply = brain(text);
    piusSay(reply.text, reply.chips);
  }

  /* ---------- Welcome (greets by name!) ---------- */
  function welcome() {
    const returning = S.name && S.lastVisit;
    const days = returning ? Math.max(1, Math.round((Date.now() - S.lastVisit) / 864e5)) : 0;
    if (!S.name) {
      piusSay("Hi there! 👋 I'm Pius, your learning friend on PIUS Helpers. I live right here in your browser — I can teach you, quiz you, and chat like a friend. Before we start... what's your name?", []);
    } else if (returning) {
      const back = days > 1 ? `It's been ${days} days — I missed you!` : "Welcome back!";
      piusSay(`Good ${dayPart()}, ${S.name}! 🤖💛 ${back} I'm so glad you're here. ${S.favSubject ? `Shall we do some ${S.favSubject} today?` : "What shall we learn today?"}`, ["Quiz me", "Teach me something", "Tell me a joke"]);
    } else {
      piusSay(`Good ${dayPart()}, ${S.name}! 🤖 Great to see you again. Ready to learn something fun?`, ["Quiz me", "Teach me something", "What can you do?"]);
    }
    S.lastVisit = Date.now(); save();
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
  /* Greet proactively: badge + message ready when the panel opens */
  $("piusFab").classList.add("has-news");
  setTimeout(() => { if (!open) $("piusFab").classList.remove("has-news"); }, 8000);
})();
