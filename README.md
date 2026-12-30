# Diamond Game — Real-Time Multiplayer Project

A small real-time multiplayer browser game built with Node.js, Express, and Socket.IO. The server coordinates connected players, round timers, number submissions, and round results.

## Technology

- Node.js
- Express
- Socket.IO
- HTML, CSS, and browser-side JavaScript (client files are served from `public/`)

## Run locally

### Prerequisites

- Node.js 18 or later
- npm

### Install and start

```bash
npm install
npm start
```

Open the local address printed by the server (the default port is `3000`). To use a different port, set the `PORT` environment variable.

## How it works

1. Players connect to the Socket.IO server.
2. Connected players join the same game session.
3. The server starts a timed round when enough players have joined.
4. Players submit a number during the round.
5. The server calculates and broadcasts the round result.

## Project structure

- `server.js` — Express server and Socket.IO game coordination
- `package.json` — project metadata and start command
- `package-lock.json` — locked dependency versions
- `public/` — browser client assets

## Live demo

> **Live demo:** [Add the deployed application URL here after the Node.js server has been hosted and tested.]

This is a server-backed Socket.IO application. GitHub Pages alone cannot host its live multiplayer server; a Node.js-compatible hosting environment is required.

## Development notes

- Validate all client-submitted values on the server before using them.
- Add per-room game state before supporting independent matches.
- Avoid committing `node_modules`, environment files, or credentials. The repository currently contains a committed `node_modules` directory; adding a `.gitignore` does not remove files already tracked by Git.

Maintained by [Muhammad Abdullah](https://github.com/abdullahweb79).
