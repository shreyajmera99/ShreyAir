# Shrey Air · Shrey Ajmera's website

A personal website with a **React** front end (Vite + TypeScript) and a **Node.js** back end (Express + TypeScript).

```
src/      React app: sections and animations
server/   Node.js server: contact API, and serves the built site in production
```

## Requirements

Node.js **22.18 or newer**. The server is written in TypeScript and runs directly on Node, with no build step.

## Run it locally

```bash
npm install
npm run dev
```

This starts both servers together:

| Server  | URL                   | What it does                                  |
| ------- | --------------------- | --------------------------------------------- |
| React   | http://localhost:5173 | The site, with hot reload. Open this one.     |
| Node.js | http://localhost:3001 | The API. Vite forwards `/api/*` calls to it.  |

## Contact API

The server has a `POST /api/contact` endpoint. No form on the site uses it right now. The endpoint:

- checks the name, email and message
- blocks bots with a hidden honeypot field
- allows 5 messages per visitor every 15 minutes
- saves each message to `server/data/messages.jsonl`
- emails the message to you, if SMTP is set up

To get messages by email, copy `.env.example` to `.env` and fill in the SMTP settings. For Gmail, use `smtp.gmail.com`, port `465`, and an [App Password](https://myaccount.google.com/apppasswords).

`.env` and `server/data/` are git-ignored, so passwords and messages are never committed.

## Hosting (Vercel)

The live site is hosted on **Vercel** as a static site. `vercel.json` holds the build settings and security headers, and every push to `main` redeploys it. The Node.js server does not run on Vercel; nothing on the live site needs it right now.

## Running the Node.js server yourself

```bash
npm run build   # type-checks the front end and back end, builds the React app into dist/
npm start       # one Node.js server serves the site and the API on PORT (default 3001)
```

This works on any platform that runs Node.js, such as Render, Railway or a VPS. If it runs behind a proxy, set `TRUST_PROXY=1`.

## Other scripts

- `npm run dev:web` starts only the React dev server.
- `npm run dev:server` starts only the Node.js server, and restarts it when a file changes.
- `npm run lint` runs oxlint.

## Previewing the welcome-screen styles

Open `/?intro=flip`, `/?intro=typewriter`, `/?intro=focus` or `/?intro=slide`. The default is set by `DEFAULT_INTRO_STYLE` in `src/data.ts`.
