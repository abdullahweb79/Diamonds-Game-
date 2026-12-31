# Diamond Game — Real-Time Multiplayer Browser Game

A small real-time multiplayer browser game built with Node.js, Express, and Socket.IO. The server coordinates connected players, timed rounds, number submissions, and shared round results.

## Overview

The project demonstrates event-driven client/server communication. The browser client connects to a Socket.IO server, while the server manages the shared game flow and broadcasts updates to connected clients.

## Features

- Real-time client/server communication with Socket.IO.
- Express server for serving the browser client.
- Shared player connection and game-round coordination.
- Timed rounds and player number submissions.
- Server-broadcast round results.

## Technology

- Node.js
- Express 4
- Socket.IO 4
- HTML, CSS, and browser-side JavaScript

## Project structure

```text
Diamonds-Game-/
├── server.js          # Express server and Socket.IO game coordination
├── package.json       # Dependencies and start script
├── package-lock.json  # Locked dependency tree
└── public/            # Browser client assets
```

## Architecture

- **Client:** Files in `public/` provide the browser interface and emit/receive Socket.IO events.
- **Server:** `server.js` hosts the application and coordinates game events.
- **Transport:** Socket.IO maintains a real-time connection between clients and the server.

The repository's current package scripts define `npm start` as `node server.js`. No database dependency is declared in `package.json`.

## Prerequisites

- Node.js 18 or later
- npm

## Installation and local setup

1. Clone the repository:
   ```bash
   git clone https://github.com/abdullahweb79/Diamonds-Game-.git
   cd Diamonds-Game-
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:3000` unless a different port is configured through the `PORT` environment variable.

## Configuration

The server supports the `PORT` environment variable. If deploying to a hosting provider that assigns a port dynamically, ensure the application reads the provider's `PORT` value.

## Live demo and deployment

**Status:** No verified public demo URL is currently recorded.

This application requires a Node.js host that supports persistent WebSocket connections. GitHub Pages alone cannot run the Socket.IO server.

Deployment checklist:
1. Deploy the Node.js application to a compatible hosting provider.
2. Configure the provider's port/environment settings.
3. Confirm the server is reachable over HTTPS.
4. Test that multiple browser clients can connect and receive the same round updates.
5. Add the verified public URL here after successful testing.

## Testing checklist

- Start the server with `npm start`.
- Open the client in two or more browser sessions.
- Confirm clients can connect.
- Verify round start, submission, timer, and result events.
- Test disconnection/reconnection behavior.
- Confirm untrusted client submissions are validated server-side.

No automated test script is currently defined in `package.json`.

## Security and development considerations

- Validate all client-submitted values on the server.
- Add rate limits and clear handling for invalid or late submissions.
- Consider isolated room/game state before supporting independent matches.
- Keep environment files and credentials out of version control.
- The repository currently contains a committed `node_modules` directory according to the existing project documentation; adding `.gitignore` alone does not untrack already committed dependencies.

## Future improvements

Potential next steps include automated tests, independent game rooms, reconnect handling, improved player feedback, and production logging.

## Author

**Muhammad Abdullah** — [GitHub](https://github.com/abdullahweb79)

## Repository

[View Diamond Game on GitHub](https://github.com/abdullahweb79/Diamonds-Game-)
