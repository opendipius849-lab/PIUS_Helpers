# PIUS Helpers

A free website to help students and everyone acquire basic knowledge.
No sign-up, no cost — all you need is an internet connection.

## What's inside

- **6 subjects** — Mathematics, Science, English, Computing, History & Society
- **18 short lessons** with clear explanations and examples
- **Interactive quizzes** with instant feedback after every question
- **Progress tracking** saved automatically in your browser (no account needed)
- **Pius, the AI companion** 🤖 — a friendly learning robot that lives in the corner of the page:
  - Welcomes you **by name** and greets you by time of day (remembers your name and last visit)
  - **Converses like Siri** — optional voice: Pius can speak replies and listen to you (Web Speech API)
  - **Teaches and quizzes you** in chat, answers homework questions, and does maths ("what is 12 × 8")
  - **Befriends you** — a friendship level (♥) that grows as you chat
  - **Remembers things** you teach it ("remember my dog is called Rex") and your favourite subject
  - Has moods, opinions, jokes and study tips — no server or API keys needed, it runs entirely in the browser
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
| `assistant.js` | Pius — the AI companion (brain, memory, voice, chat UI) |

## Adding a lesson

In `app.js`, add an object to a subject's `lessons` array with `id`, `title`,
`body` (HTML), and a `quiz` array of `{ q, options, answer, why }` entries.
The site will pick it up automatically — including in search, progress and the general quiz.
