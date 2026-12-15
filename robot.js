"use strict";

/* ============================================================
   Pius Robot — a small, emotional robot that lives on the
   webpage. He walks around, follows your cursor, reacts with
   faces, dances, jumps — and opens the chat when clicked.
   ============================================================ */
(function () {
  const root = document.getElementById("piusRobot");
  if (!root) return;
  const bubble = document.getElementById("piusRobotBubble");
  const hideBtn = document.getElementById("piusRobotHide");
  const restoreBtn = document.getElementById("piusRobotRestore");
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- Emotions ---------- */
  const EMOTIONS = {
    normal:    { eyes: "eyes-normal",    mouth: "M48 62 Q60 70 72 62",  ball: "#4f46e5", fx: null },
    happy:     { eyes: "eyes-happy",     mouth: "M46 60 Q60 74 74 60",  ball: "#16a34a", fx: null },
    excited:   { eyes: "eyes-star",      mouth: "M46 60 Q60 76 74 60",  ball: "#f59e0b", fx: null },
    love:      { eyes: "eyes-heart",     mouth: "M48 62 Q60 70 72 62",  ball: "#ec4899", fx: "fxHearts" },
    sad:       { eyes: "eyes-sad",       mouth: "M48 68 Q60 60 72 68",  ball: "#64748b", fx: null },
    thinking:  { eyes: "eyes-think",     mouth: "M52 64 L68 64",        ball: "#06b6d4", fx: null },
    sleepy:    { eyes: "eyes-sleepy",    mouth: "M52 64 Q60 68 68 64",  ball: "#6366f1", fx: "fxZzz" },
    surprised: { eyes: "eyes-surprised", mouth: "M54 62 Q60 70 66 62",  ball: "#f97316", fx: null },
    wink:      { eyes: "eyes-wink",      mouth: "M46 60 Q60 72 74 60",  ball: "#8b5cf6", fx: null }
  };
  const EYE_IDS = Object.values(EMOTIONS).map((e) => e.eyes);
  let emotionTimer = null;
  let currentEmotion = "normal";

  function applyEmotion(name) {
    const e = EMOTIONS[name] || EMOTIONS.normal;
    EYE_IDS.forEach((id) => { const g = $(id); if (g) g.style.display = id === e.eyes ? "" : "none"; });
    $("mouth").setAttribute("d", e.mouth);
    $("antennaBall").setAttribute("fill", e.ball);
    $("fxHearts").style.display = e.fx === "fxHearts" ? "" : "none";
    $("fxZzz").style.display = e.fx === "fxZzz" ? "" : "none";
    currentEmotion = name;
  }
  function setEmotion(name, sticky = false) {
    applyEmotion(name);
    clearTimeout(emotionTimer);
    if (!sticky) emotionTimer = setTimeout(() => applyEmotion(isNight() ? "sleepy" : "normal"), 3500);
  }
  function isNight() { const h = new Date().getHours(); return h >= 21 || h < 6; }

  /* ---------- Speech bubble ---------- */
  let bubbleTimer = null;
  function showBubble(text, ms = 3500) {
    bubble.textContent = text;
    bubble.hidden = false;
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => { bubble.hidden = true; }, ms);
  }

  /* ---------- Movement engine ---------- */
  const W = 96, H = 128;
  let x = 30, y = window.innerHeight - H - 24;
  let tx = x, ty = y, dir = 1;
  let walking = false, pauseUntil = 0, followUntil = 0, lastFollow = 0;
  let speedMul = 1;

  function clampTarget(nx, ny) {
    return {
      x: Math.max(6, Math.min(window.innerWidth - W - 6, nx)),
      y: Math.max(50, Math.min(window.innerHeight - H - 8, ny))
    };
  }
  function wanderTarget() {
    const band = Math.min(200, window.innerHeight * 0.3);
    return clampTarget(10 + Math.random() * (window.innerWidth - W - 20),
                       window.innerHeight - H - 10 - Math.random() * band);
  }
  function render() {
    root.style.transform = `translate(${x}px, ${y}px) scaleX(${dir})`;
    root.classList.toggle("walking", walking);
  }
  function step() {
    const now = Date.now();
    const dx = tx - x, dy = ty - y;
    const dist = Math.hypot(dx, dy);
    if (dist > 2) {
      const sp = (now < followUntil ? 1.7 : 1.15) * speedMul;
      x += (dx / dist) * sp; y += (dy / dist) * sp;
      if (Math.abs(dx) > 4) dir = dx > 0 ? 1 : -1;
      walking = true;
    } else {
      walking = false;
      if (now > pauseUntil) {
        const t = wanderTarget(); tx = t.x; ty = t.y;
        pauseUntil = now + 1200 + Math.random() * 3500;
      }
    }
    render();
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);

  /* Follow the cursor sometimes — he wants to be near you */
  window.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastFollow < 500 || Math.random() > 0.45) return;
    lastFollow = now;
    const t = clampTarget(e.clientX - W / 2 + 70, e.clientY - H / 2 + 60);
    tx = t.x; ty = t.y; followUntil = now + 2500;
  });

  /* ---------- Interactions ---------- */
  root.addEventListener("click", (e) => {
    if (e.target === hideBtn) return;
    root.classList.remove("jump"); void root.offsetWidth; root.classList.add("jump");
    setEmotion("excited");
    showBubble(pick(["Hi! Let's chat! 🤖", "You found me!", "Hello friend! 💛", "Want to learn something?"]));
    const fab = document.getElementById("piusFab");
    const panel = document.getElementById("piusPanel");
    if (fab && panel && panel.hidden) fab.click();
  });
  root.addEventListener("dblclick", () => {
    root.classList.remove("dance"); void root.offsetWidth; root.classList.add("dance");
    setEmotion("excited");
    showBubble("🎵 Robot dance!");
  });

  /* Hide / restore */
  function setHidden(h) {
    root.style.display = h ? "none" : "";
    restoreBtn.hidden = !h;
    localStorage.setItem("pius-robot-hidden", h ? "1" : "0");
  }
  hideBtn.addEventListener("click", (e) => { e.stopPropagation(); setHidden(true); });
  restoreBtn.addEventListener("click", () => setHidden(false));
  if (localStorage.getItem("pius-robot-hidden") === "1") setHidden(true);

  /* ---------- Premium crown ---------- */
  function setPremium(on) {
    $("crown").style.display = on ? "" : "none";
    $("antennaBall").style.display = on ? "none" : "";
    root.classList.toggle("premium", !!on);
  }

  /* ---------- Night-time sleepiness ---------- */
  function nightCheck() {
    if (isNight()) { setEmotion("sleepy", true); speedMul = 0.45; }
    else { speedMul = 1; if (currentEmotion === "sleepy") applyEmotion("normal"); }
  }
  nightCheck();
  setInterval(nightCheck, 60000);

  /* ---------- Public API ---------- */
  window.PiusRobot = {
    setEmotion,
    showBubble,
    setPremium,
    celebrate() {
      setEmotion("excited");
      root.classList.remove("dance"); void root.offsetWidth; root.classList.add("dance");
      showBubble(pick(["🎉 Yes!", "🎉 Great job!", "🎉 Woohoo!"]));
    },
    openChat() {
      const fab = document.getElementById("piusFab");
      const panel = document.getElementById("piusPanel");
      if (fab && panel && panel.hidden) fab.click();
    }
  };

  /* Hello! */
  setTimeout(() => { setEmotion("happy"); showBubble("Hi! I'm Pius 🤖 Click me to chat!", 5000); }, 1200);
})();
