# PIUS Helpers

A free website to help students and everyone acquire basic knowledge.
No sign-up, no cost — all you need is an internet connection.

## What's inside

- **6 subjects** — Mathematics, Science, English, Computing, History & Society
- **18 short lessons** with clear explanations and examples
- **Interactive quizzes** with instant feedback after every question
- **Progress tracking** saved automatically in your browser (no account needed)
- **Pius, the AI companion** 🤖 — a friendly learning robot that lives on the page:
  - **An emotional robot that moves around the webpage** — he walks around, follows your cursor, dances, jumps, and shows feelings (happy, sad, sleepy, in love, excited…) with a changing face. Click him to chat; hide him with the ✕ on him
  - Welcomes you **by name** and greets you by time of day (remembers your name and last visit)
  - **Converses like Siri** — optional voice: Pius can speak replies and listen to you (Web Speech API)
  - **Teaches and quizzes you** in chat, answers homework questions, and does maths ("what is 12 × 8")
  - **Revision mode** — "revise fractions" runs a guided 5-question revision session with scoring
  - **Coding help** — "write code to add two numbers" gives working Python/JS/HTML examples; paste code and say "fix my code" for debugging help
  - **Text editing** — "edit this: …" fixes grammar/spelling, "summarise this: …" shortens text
  - **Cyber-safety learning** — teaches ethical hacking basics and how to stay safe online (passwords, phishing, 2FA)
  - **🎭 9 personality modes** — switch anytime with the Mode menu in the chat panel:
    Friendly 🤖, Hacker 🥷 (ethical), Crypto Teacher ₿, Girlfriend 💕, Boyfriend 💙 (wholesome & caring),
    Parent 👨‍👩‍👧, Rude 😤 (playful grumpy, never cruel), Birthday Wisher 🎂 (remembers your birthday and celebrates it!), Musician 🎵 (sings songs & plays melodies)
  - **🎨 Beautiful designs** — Pius generates artwork (mandalas, rainbows, flowers, starry skies, sunsets, hearts) in chat — automatically when you're sad, or on request ("draw a rainbow", "make me happy")
  - **Befriends you** — a friendship level (♥) that grows as you chat
  - **Remembers things** you teach it ("remember my dog is called Rex") and your favourite subject
  - Has moods, opinions, jokes and study tips — no server or API keys needed, it runs entirely in the browser
- **Pius Premium 👑 — UGX 7,000/month** — free users get 15 chats and 3 quizzes per day; Premium is **unlimited everything while active** plus a golden crown for Pius. The displayed amount is a rounded local-currency price based on the earlier USD $1.60 request. Payment activation is currently manual, not provider-verified (see "Premium codes" below).
- **Search**, **dark mode**, and a fully **responsive** layout for phones, tablets and computers

## How to run it

There is no build step and nothing to install. Just open `index.html` in any browser,
or serve the folder with any static server, e.g.:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | All styling (light + dark themes) |
| `app.js` | Lesson data, quiz engine, progress storage |
| `assistant.js` | Pius — the AI companion (brain, memory, voice, chat UI, Premium) |
| `robot.js` | The emotional robot that moves around the webpage |

## Premium codes (for the site owner)

Premium is UGX 7,000 per month. The amount is a rounded local-currency price based on the earlier USD $1.60 request. Because this is a static site
with no server or payment-provider integration, payment is not verified automatically: when someone pays, the site owner must verify it manually and send them a code. Do not treat the client-side code generator as secure payment validation.

To generate a code, open the site in a browser, open the developer console (F12),
and run:

```js
PiusPremium.generate()   // e.g. "PIUS-K7Q-3M9ZX"
```

Send that code to the paying user; they enter it in the Premium panel (👑 button)
and get unlimited access instantly. Codes include a built-in checksum, so typos
are rejected automatically.

## Adding a lesson

In `app.js`, add an object to a subject's `lessons` array with `id`, `title`,
`body` (HTML), and a `quiz` array of `{ q, options, answer, why }` entries.
The site will pick it up automatically — including in search, progress and the general quiz.
