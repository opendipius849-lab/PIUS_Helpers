"use strict";

/* ---------- Lesson data ---------- */
const SUBJECTS = [
  {
    id: "maths", icon: "➗", name: "Mathematics",
    blurb: "Numbers, fractions, shapes and everyday problem-solving.",
    lessons: [
      {
        id: "fractions", title: "Fractions: the basics",
        body: `<p>A <strong>fraction</strong> shows a part of a whole. It is written as two numbers, one above the other:</p>
        <p><strong>Numerator</strong> (top) = how many parts you have.<br><strong>Denominator</strong> (bottom) = how many equal parts the whole is split into.</p>
        <h4>Example</h4>
        <p>In 3/4, the whole is split into 4 equal parts and you have 3 of them.</p>
        <h4>Adding fractions with the same denominator</h4>
        <ul><li>1/4 + 2/4 = 3/4 — just add the top numbers.</li><li>Never add the denominators.</li></ul>
        <h4>Key idea</h4>
        <p>Think of a pizza: the denominator is how many slices it was cut into; the numerator is how many slices you took.</p>`,
        quiz: [
          { q: "In the fraction 3/4, what is the denominator?", options: ["3", "4", "7", "1"], answer: 1, why: "The denominator is the bottom number — the whole is split into 4 parts." },
          { q: "What is 1/4 + 2/4?", options: ["3/8", "3/4", "1/2", "2/4"], answer: 1, why: "Add only the numerators: 1 + 2 = 3, over 4." },
          { q: "Which is the numerator in 5/8?", options: ["8", "5", "13", "3"], answer: 1, why: "The numerator is the top number: 5." }
        ]
      },
      {
        id: "percentages", title: "Percentages made simple",
        body: `<p><strong>Percent</strong> means “out of 100”. 50% means 50 out of every 100.</p>
        <h4>Useful facts</h4>
        <ul><li>100% = the whole thing.</li><li>50% = half.</li><li>25% = a quarter.</li><li>10% = one tenth.</li></ul>
        <h4>Finding a percentage of an amount</h4>
        <p>To find 20% of 50: 10% of 50 is 5, so 20% is 5 × 2 = <strong>10</strong>.</p>
        <h4>Tip</h4>
        <p>Work with 10% first — it is easy to find (move the decimal point one place left), then multiply.</p>`,
        quiz: [
          { q: "What does 50% mean?", options: ["50 out of 100", "50 out of 10", "5 out of 100", "The whole"], answer: 0, why: "Percent means out of 100, so 50% is 50 out of 100 — half." },
          { q: "What is 20% of 50?", options: ["5", "10", "20", "25"], answer: 1, why: "10% of 50 is 5, so 20% is 10." },
          { q: "25% of a whole is the same as…", options: ["A half", "A tenth", "A quarter", "All of it"], answer: 2, why: "25 out of 100 is one quarter." }
        ]
      },
      {
        id: "geometry", title: "Shapes and angles",
        body: `<p><strong>2D shapes</strong> are flat. <strong>3D shapes</strong> have depth.</p>
        <h4>Common 2D shapes</h4>
        <ul><li><strong>Triangle</strong> — 3 sides, angles add up to 180°.</li><li><strong>Square</strong> — 4 equal sides, 4 right angles (90°).</li><li><strong>Rectangle</strong> — 4 sides, opposite sides equal, 4 right angles.</li><li><strong>Circle</strong> — no straight sides; the distance from centre to edge is the <em>radius</em>.</li></ul>
        <h4>Angles</h4>
        <ul><li><strong>Acute</strong> — less than 90°.</li><li><strong>Right</strong> — exactly 90°.</li><li><strong>Obtuse</strong> — more than 90° but less than 180°.</li></ul>`,
        quiz: [
          { q: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], answer: 1, why: "A triangle has 3 sides." },
          { q: "The angles of a triangle add up to…", options: ["90°", "180°", "270°", "360°"], answer: 1, why: "Triangle angles always add up to 180°." },
          { q: "An angle of 120° is…", options: ["Acute", "Right", "Obtuse", "Straight"], answer: 2, why: "More than 90° and less than 180° is obtuse." }
        ]
      }
    ]
  },
  {
    id: "science", icon: "🔬", name: "Science",
    blurb: "How the world works — matter, energy, living things and space.",
    lessons: [
      {
        id: "states", title: "States of matter",
        body: `<p>Matter (everything that takes up space) comes in three main states:</p>
        <ul><li><strong>Solid</strong> — keeps its shape (ice, rock, wood).</li><li><strong>Liquid</strong> — takes the shape of its container (water, milk).</li><li><strong>Gas</strong> — spreads out to fill any space (air, oxygen).</li></ul>
        <h4>Changing state</h4>
        <p>Heating ice melts it into water; cooling water freezes it back. Heating water enough turns it into steam (gas). These changes are called <strong>melting</strong>, <strong>freezing</strong> and <strong>evaporation</strong>.</p>`,
        quiz: [
          { q: "Which of these is a gas?", options: ["Ice", "Water", "Air", "Wood"], answer: 2, why: "Air is a gas — it spreads out to fill space." },
          { q: "Turning ice into water is called…", options: ["Freezing", "Melting", "Evaporation", "Condensation"], answer: 1, why: "Solid → liquid is melting." },
          { q: "A liquid…", options: ["Keeps its shape", "Takes the shape of its container", "Always disappears", "Is always hot"], answer: 1, why: "Liquids flow and take the shape of their container." }
        ]
      },
      {
        id: "plants", title: "How plants grow",
        body: `<p>Plants make their own food using sunlight in a process called <strong>photosynthesis</strong>.</p>
        <h4>What a plant needs</h4>
        <ul><li><strong>Sunlight</strong> — for energy.</li><li><strong>Water</strong> — absorbed by the roots.</li><li><strong>Air (carbon dioxide)</strong> — taken in through the leaves.</li></ul>
        <h4>Parts of a plant</h4>
        <ul><li><strong>Roots</strong> — absorb water and anchor the plant.</li><li><strong>Stem</strong> — supports the plant and carries water up.</li><li><strong>Leaves</strong> — capture sunlight and make food.</li></ul>`,
        quiz: [
          { q: "Plants make food using…", options: ["Moonlight", "Sunlight", "Wind", "Sound"], answer: 1, why: "Photosynthesis uses sunlight." },
          { q: "Which part absorbs water?", options: ["Leaves", "Flower", "Roots", "Stem"], answer: 2, why: "Roots absorb water from the soil." },
          { q: "The process of plants making food is called…", options: ["Respiration", "Digestion", "Photosynthesis", "Fermentation"], answer: 2, why: "It is called photosynthesis." }
        ]
      },
      {
        id: "space", title: "Our solar system",
        body: `<p>The <strong>solar system</strong> is the Sun and everything that orbits it: 8 planets, moons, asteroids and comets.</p>
        <h4>The planets, in order from the Sun</h4>
        <p>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.</p>
        <h4>Key facts</h4>
        <ul><li>The Sun is a <strong>star</strong> — a huge ball of hot gas.</li><li>Earth is the only planet known to have life.</li><li>The Moon orbits Earth; Earth orbits the Sun.</li><li>One Earth year (orbit of the Sun) is about 365 days.</li></ul>`,
        quiz: [
          { q: "Which planet do we live on?", options: ["Mars", "Venus", "Earth", "Jupiter"], answer: 2, why: "We live on Earth." },
          { q: "What is the Sun?", options: ["A planet", "A star", "A moon", "A comet"], answer: 1, why: "The Sun is a star." },
          { q: "How long is one Earth year, roughly?", options: ["12 days", "100 days", "365 days", "1000 days"], answer: 2, why: "Earth takes about 365 days to orbit the Sun." }
        ]
      }
    ]
  },
  {
    id: "english", icon: "📖", name: "English",
    blurb: "Reading, writing, grammar and vocabulary for clear communication.",
    lessons: [
      {
        id: "sentences", title: "Building good sentences",
        body: `<p>A <strong>sentence</strong> needs a subject (who or what) and a verb (the action).</p>
        <h4>Example</h4>
        <p>“The <strong>student</strong> (subject) <strong>reads</strong> (verb) a book.”</p>
        <h4>Sentence types</h4>
        <ul><li><strong>Statement</strong> — tells something: “It is raining.”</li><li><strong>Question</strong> — asks something: “Is it raining?”</li><li><strong>Command</strong> — tells someone to do something: “Open the door.”</li><li><strong>Exclamation</strong> — shows strong feeling: “What a great day!”</li></ul>
        <h4>Tip</h4>
        <p>Every sentence starts with a capital letter and ends with a full stop, question mark or exclamation mark.</p>`,
        quiz: [
          { q: "Which of these is a complete sentence?", options: ["Running fast", "The cat sleeps", "Under the table", "Because it rained"], answer: 1, why: "“The cat sleeps” has a subject and a verb." },
          { q: "“Please sit down.” is a…", options: ["Statement", "Question", "Command", "Exclamation"], answer: 2, why: "It tells someone to do something — a command." },
          { q: "In “She writes a letter”, the verb is…", options: ["She", "writes", "letter", "a"], answer: 1, why: "“Writes” is the action word — the verb." }
        ]
      },
      {
        id: "grammar", title: "Nouns, verbs and adjectives",
        body: `<p>Words have <strong>jobs</strong> in a sentence. Three of the most important:</p>
        <ul><li><strong>Noun</strong> — a person, place, thing or idea. <em>(teacher, Kampala, book, happiness)</em></li>
        <li><strong>Verb</strong> — an action or state. <em>(run, eat, is, think)</em></li>
        <li><strong>Adjective</strong> — describes a noun. <em>(big, red, happy, quick)</em></li></ul>
        <h4>Example</h4>
        <p>“The <strong>happy</strong> (adjective) <strong>child</strong> (noun) <strong>plays</strong> (verb) outside.”</p>
        <h4>Plurals</h4>
        <p>Most nouns add <strong>-s</strong> to become plural (book → books). Words ending in -s, -x, -ch or -sh usually add <strong>-es</strong> (box → boxes).</p>`,
        quiz: [
          { q: "In “The big dog barks”, the adjective is…", options: ["dog", "barks", "big", "the"], answer: 2, why: "“Big” describes the noun “dog”." },
          { q: "Which word is a noun?", options: ["Quickly", "Happiness", "Run", "Beautiful"], answer: 1, why: "Happiness is a thing/idea — a noun." },
          { q: "The plural of “box” is…", options: ["boxs", "boxes", "boxies", "box"], answer: 1, why: "Words ending in -x add -es: boxes." }
        ]
      },
      {
        id: "reading", title: "Reading for understanding",
        body: `<p>Good readers do more than say the words — they <strong>understand</strong> them.</p>
        <h4>A simple method: SQ3R</h4>
        <ul><li><strong>Survey</strong> — look at headings and pictures first.</li><li><strong>Question</strong> — ask yourself what you want to find out.</li><li><strong>Read</strong> — read actively, looking for answers.</li><li><strong>Recite</strong> — say the main points in your own words.</li><li><strong>Review</strong> — check you can explain it without looking.</li></ul>
        <h4>Finding the main idea</h4>
        <p>Ask: “What is this paragraph mostly about?” The answer is usually in the first or last sentence.</p>`,
        quiz: [
          { q: "What does the “Q” in SQ3R stand for?", options: ["Quickly", "Question", "Quietly", "Quiz"], answer: 1, why: "SQ3R = Survey, Question, Read, Recite, Review." },
          { q: "The main idea of a paragraph is usually…", options: ["The longest sentence", "What the paragraph is mostly about", "The first word", "The hardest word"], answer: 1, why: "The main idea is what the paragraph is mostly about." },
          { q: "“Recite” means…", options: ["Read aloud loudly", "Say the points in your own words", "Copy the text", "Skip ahead"], answer: 1, why: "Recite = explain the main points from memory, in your own words." }
        ]
      }
    ]
  },
  {
    id: "computing", icon: "💻", name: "Computing",
    blurb: "Computers, the internet, and how technology works.",
    lessons: [
      {
        id: "hardware", title: "Inside a computer",
        body: `<p>A computer has <strong>hardware</strong> (the parts you can touch) and <strong>software</strong> (the programs you run).</p>
        <h4>Key hardware</h4>
        <ul><li><strong>CPU</strong> — the “brain” that does the thinking.</li><li><strong>Memory (RAM)</strong> — short-term storage while you work.</li><li><strong>Storage</strong> (hard drive / SSD) — long-term storage for files.</li><li><strong>Monitor, keyboard, mouse</strong> — how you see and control it.</li></ul>
        <h4>Software</h4>
        <p>The <strong>operating system</strong> (like Windows, macOS or Linux) manages everything. <strong>Apps</strong> are programs for specific jobs — a browser for the web, a word processor for writing.</p>`,
        quiz: [
          { q: "What does the CPU do?", options: ["Stores photos", "Does the thinking/processing", "Shows pictures", "Plays sound"], answer: 1, why: "The CPU is the computer's brain — it processes instructions." },
          { q: "Which of these is software?", options: ["Keyboard", "Mouse", "Web browser", "Monitor"], answer: 2, why: "A browser is a program — software." },
          { q: "RAM is…", options: ["Long-term storage", "Short-term memory while you work", "A type of screen", "A printer"], answer: 1, why: "RAM holds what you are working on right now." }
        ]
      },
      {
        id: "internet", title: "How the internet works",
        body: `<p>The <strong>internet</strong> is a network of networks — computers all over the world connected together.</p>
        <h4>Key ideas</h4>
        <ul><li>A <strong>website</strong> is a set of pages stored on a computer called a <strong>server</strong>.</li><li>Your <strong>browser</strong> asks the server for a page, and the server sends it to you.</li><li>A <strong>URL</strong> (like this site's address) tells your browser where to look.</li><li>Information travels as small pieces called <strong>packets</strong>.</li></ul>
        <h4>Staying safe online</h4>
        <p>Never share passwords or personal details. Use strong, unique passwords and think before you click or share.</p>`,
        quiz: [
          { q: "A website's pages are stored on a…", options: ["Printer", "Server", "Speaker", "Keyboard"], answer: 1, why: "Websites are stored on servers." },
          { q: "What does a browser do?", options: ["Prints pages", "Asks servers for pages and shows them", "Stores batteries", "Charges phones"], answer: 1, why: "Browsers request pages from servers and display them." },
          { q: "A URL is…", options: ["A type of virus", "The address of a web page", "A password", "A cable"], answer: 1, why: "A URL is the address of a web page." }
        ]
      },
      {
        id: "coding", title: "What is coding?",
        body: `<p><strong>Coding</strong> (programming) means giving a computer step-by-step instructions in a language it understands.</p>
        <h4>An everyday example</h4>
        <p>“Make tea” as instructions:</p>
        <ol><li>Boil water.</li><li>Put a tea bag in a cup.</li><li>Pour water into the cup.</li><li>Wait 3 minutes.</li><li>Remove the tea bag.</li></ol>
        <p>A computer needs instructions this clear — it does exactly what you say, in order.</p>
        <h4>Popular languages</h4>
        <ul><li><strong>Python</strong> — easy to read, great for beginners.</li><li><strong>JavaScript</strong> — runs in web browsers (like this site).</li><li><strong>HTML</strong> — the structure of web pages.</li></ul>`,
        quiz: [
          { q: "Coding means…", options: ["Typing fast", "Giving a computer step-by-step instructions", "Fixing hardware", "Using the internet"], answer: 1, why: "Coding is writing instructions a computer can follow." },
          { q: "Which language runs in web browsers?", options: ["Python", "JavaScript", "HTML", "French"], answer: 1, why: "JavaScript runs in browsers." },
          { q: "Computers follow instructions…", options: ["Exactly as written, in order", "Only sometimes", "By guessing", "Backwards"], answer: 0, why: "Computers do exactly what you say, step by step." }
        ]
      }
    ]
  },
  {
    id: "history", icon: "🏛️", name: "History & Society",
    blurb: "People, communities and the stories that shape our world.",
    lessons: [
      {
        id: "community", title: "Living in a community",
        body: `<p>A <strong>community</strong> is a group of people who live in the same area and share things — schools, markets, places of worship and more.</p>
        <h4>What makes a community strong?</h4>
        <ul><li>People help and respect each other.</li><li>Shared rules keep everyone safe.</li><li>Everyone has a voice.</li><li>People look after shared spaces.</li></ul>
        <h4>Your role</h4>
        <p>Being a good community member means being kind, honest, keeping promises and helping when you can.</p>`,
        quiz: [
          { q: "A community is…", options: ["One person alone", "A group of people living in the same area", "A type of animal", "A building"], answer: 1, why: "A community is people living together in an area." },
          { q: "Which helps a community be strong?", options: ["People ignoring each other", "People helping and respecting each other", "No rules at all", "Keeping everything secret"], answer: 1, why: "Helping and respecting each other makes communities strong." },
          { q: "A good community member…", options: ["Breaks promises", "Is honest and keeps promises", "Litters everywhere", "Only thinks of themselves"], answer: 1, why: "Honesty and keeping promises are key." }
        ]
      },
      {
        id: "geography", title: "Maps and directions",
        body: `<p><strong>Maps</strong> are drawings of places seen from above. They help us find our way and understand where things are.</p>
        <h4>Map basics</h4>
        <ul><li><strong>Compass points:</strong> North (up), South (down), East (right), West (left).</li><li>A <strong>key/legend</strong> explains what symbols mean.</li><li>A <strong>scale</strong> shows how distances on the map match real distances.</li><li><strong>Grid references</strong> use numbers to pinpoint a place.</li></ul>
        <h4>Why maps matter</h4>
        <p>Maps are used for travel, planning cities, farming, and understanding weather and the environment.</p>`,
        quiz: [
          { q: "On most maps, North points…", options: ["Down", "Left", "Up", "Right"], answer: 2, why: "North is usually at the top of a map." },
          { q: "What does a map key/legend do?", options: ["Shows the scale", "Explains what symbols mean", "Tells the time", "Lists all people"], answer: 1, why: "The key explains the symbols." },
          { q: "East is which direction?", options: ["Up", "Down", "Left", "Right"], answer: 3, why: "East is to the right on a standard map." }
        ]
      },
      {
        id: "money", title: "Money and saving",
        body: `<p><strong>Money</strong> is used to buy things we need and want. Earning, spending and saving are basic life skills.</p>
        <h4>The basics</h4>
        <ul><li><strong>Income</strong> — money you receive (e.g. wages).</li><li><strong>Spending</strong> — money you pay for things.</li><li><strong>Saving</strong> — keeping some money for later.</li></ul>
        <h4>Needs vs wants</h4>
        <p><strong>Needs</strong> are essential (food, water, shelter, school). <strong>Wants</strong> are nice to have (toys, games). A good budget puts needs first, then saves, then spends on wants.</p>
        <h4>Why save?</h4>
        <p>Saving helps with emergencies, school fees, and big goals — and stops you borrowing at high cost.</p>`,
        quiz: [
          { q: "Money you receive is called…", options: ["Spending", "Income", "Saving", "Debt"], answer: 1, why: "Money you receive is income." },
          { q: "Food and water are…", options: ["Wants", "Needs", "Luxuries", "Savings"], answer: 1, why: "Food and water are needs — essential." },
          { q: "Why is saving useful?", options: ["It helps with emergencies and goals", "It makes money disappear", "It is never useful", "Only rich people can save"], answer: 0, why: "Saving helps with emergencies and future goals." }
        ]
      }
    ]
  }
];

/* ---------- Progress (localStorage) ---------- */
const LS_KEY = "pius-helpers-progress-v1";
function loadProgress() {
  try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
  catch { return {}; }
}
function saveProgress(p) { localStorage.setItem(LS_KEY, JSON.stringify(p)); }
let progress = loadProgress();
progress.read = progress.read || [];
progress.quizzes = progress.quizzes || [];
progress.best = progress.best || null;

const totalLessons = SUBJECTS.reduce((n, s) => n + s.lessons.length, 0);
const $ = (id) => document.getElementById(id);

/* ---------- Render subjects ---------- */
function renderSubjects(filter = "") {
  const grid = $("subjectGrid");
  grid.innerHTML = "";
  const q = filter.trim().toLowerCase();
  let shown = 0;
  SUBJECTS.forEach((s) => {
    const lessonMatch = s.lessons.some((l) => l.title.toLowerCase().includes(q));
    if (q && !s.name.toLowerCase().includes(q) && !lessonMatch) return;
    shown++;
    const card = document.createElement("button");
    card.className = "subject-card" + (activeSubject === s.id ? " active" : "");
    card.type = "button";
    card.setAttribute("role", "listitem");
    card.innerHTML = `<span class="subject-icon" aria-hidden="true">${s.icon}</span>
      <h3>${s.name}</h3><p>${s.blurb}</p>
      <span class="subject-count">${s.lessons.length} lesson${s.lessons.length > 1 ? "s" : ""}</span>`;
    card.addEventListener("click", () => selectSubject(s.id, true));
    grid.appendChild(card);
  });
  $("noResults").hidden = shown > 0;
}

/* ---------- Lessons ---------- */
let activeSubject = null;
let activeLesson = null;

function selectSubject(id, scroll = false) {
  activeSubject = id;
  activeLesson = null;
  renderSubjects($("searchInput").value);
  const s = SUBJECTS.find((x) => x.id === id);
  const list = $("lessonList");
  list.innerHTML = "";
  s.lessons.forEach((l) => {
    const chip = document.createElement("button");
    chip.className = "lesson-chip" + (progress.read.includes(l.id) ? " done" : "");
    chip.type = "button";
    chip.textContent = l.title;
    chip.addEventListener("click", () => openLesson(s, l));
    list.appendChild(chip);
  });
  $("lessonReader").hidden = true;
  if (scroll) $("lesson").scrollIntoView({ behavior: "smooth" });
}

function openLesson(subject, lesson) {
  activeLesson = lesson;
  document.querySelectorAll(".lesson-chip").forEach((c) =>
    c.classList.toggle("active", c.textContent === lesson.title));
  $("lessonSubject").textContent = subject.name;
  $("lessonTitle").textContent = lesson.title;
  $("lessonBody").innerHTML = lesson.body;
  $("lessonReader").hidden = false;
  const done = progress.read.includes(lesson.id);
  $("markDone").textContent = done ? "Read ✓ (tap to undo)" : "Mark as read ✓";
  $("lessonReader").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("markDone").addEventListener("click", () => {
  if (!activeLesson) return;
  const i = progress.read.indexOf(activeLesson.id);
  if (i >= 0) progress.read.splice(i, 1); else progress.read.push(activeLesson.id);
  saveProgress(progress);
  openLesson(SUBJECTS.find((s) => s.id === activeSubject), activeLesson);
  renderProgress();
});

$("goQuiz").addEventListener("click", () => {
  if (activeLesson) startQuiz(activeLesson.quiz, activeLesson.title);
});

/* ---------- Quiz ---------- */
function startQuiz(questions, title) {
  const box = $("quizBox");
  let idx = 0, score = 0;
  box.innerHTML = `<p class="lesson-kicker">Quiz: ${title}</p><div id="quizInner"></div>`;
  $("quiz").scrollIntoView({ behavior: "smooth" });

  function showQuestion() {
    const item = questions[idx];
    const inner = $("quizInner");
    inner.innerHTML = `
      <p class="quiz-q">Question ${idx + 1} of ${questions.length}: ${item.q}</p>
      <div class="quiz-options">
        ${item.options.map((o, i) => `<button class="quiz-option" type="button" data-i="${i}">${o}</button>`).join("")}
      </div>
      <p class="quiz-feedback" aria-live="polite"></p>`;
    inner.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.i);
        const correct = picked === item.answer;
        if (correct) score++;
        inner.querySelectorAll(".quiz-option").forEach((b) => {
          b.disabled = true;
          if (Number(b.dataset.i) === item.answer) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });
        const fb = inner.querySelector(".quiz-feedback");
        fb.className = "quiz-feedback " + (correct ? "good" : "bad");
        fb.textContent = (correct ? "✓ Correct! " : "✗ Not quite. ") + item.why;
        const next = document.createElement("button");
        next.className = "btn btn-primary";
        next.type = "button";
        next.textContent = idx + 1 < questions.length ? "Next question →" : "See my score";
        next.addEventListener("click", () => { idx++; idx < questions.length ? showQuestion() : showScore(); });
        inner.appendChild(next);
        next.focus();
      });
    });
  }

  function showScore() {
    const pct = Math.round((score / questions.length) * 100);
    progress.quizzes.push({ title, score, total: questions.length, pct, at: Date.now() });
    if (progress.best === null || pct > progress.best) progress.best = pct;
    saveProgress(progress);
    renderProgress();
    $("quizInner").innerHTML = `
      <p class="quiz-score">You scored ${score} / ${questions.length} (${pct}%)</p>
      <p style="text-align:center">${pct >= 70 ? "🎉 Great work — you understand this well!" : "💪 Good effort! Re-read the lesson and try again."}</p>
      <div style="display:flex;gap:.75rem;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" type="button" id="retryQuiz">Try again</button>
        <button class="btn btn-ghost" type="button" id="backLessons">Back to lessons</button>
      </div>`;
    $("retryQuiz").addEventListener("click", () => startQuiz(questions, title));
    $("backLessons").addEventListener("click", () => $("lesson").scrollIntoView({ behavior: "smooth" }));
  }
  showQuestion();
}

$("generalQuiz").addEventListener("click", () => {
  const all = SUBJECTS.flatMap((s) => s.lessons.flatMap((l) => l.quiz));
  const shuffled = [...all].sort(() => Math.random() - 0.5).slice(0, 6);
  startQuiz(shuffled, "General knowledge");
});

/* ---------- Progress UI ---------- */
function renderProgress() {
  $("statRead").textContent = progress.read.length + " / " + totalLessons;
  $("statQuizzes").textContent = progress.quizzes.length;
  $("statBest").textContent = progress.best === null ? "—" : progress.best + "%";
  const pct = totalLessons ? Math.round((progress.read.length / totalLessons) * 100) : 0;
  $("progressBar").style.width = pct + "%";
  $("progressText").textContent = pct + "% of lessons read";
}

$("resetProgress").addEventListener("click", () => {
  if (!confirm("Reset all your progress?")) return;
  progress = { read: [], quizzes: [], best: null };
  saveProgress(progress);
  renderProgress();
  if (activeSubject) selectSubject(activeSubject);
});

/* ---------- Search & theme ---------- */
$("searchInput").addEventListener("input", (e) => renderSubjects(e.target.value));

const themeBtn = $("themeToggle");
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  localStorage.setItem("pius-theme", t);
}
applyTheme(localStorage.getItem("pius-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

/* ---------- Init ---------- */
renderSubjects();
renderProgress();
