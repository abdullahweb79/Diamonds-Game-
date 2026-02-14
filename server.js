const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let players = [];
let timerStarted = false;
let timeLeft = 30;
let roundActive = false;

io.on("connection", (socket) => {
  console.log("Player connected:", socket.id);

  /* JOIN GAME */
  socket.on("join-game", ({ name }) => {
    const existing = players.find(p => p.socketId === socket.id);
    if (existing) return;

    players.push({
      socketId: socket.id,
      name,
      number: null,
      losses: 0,
      eliminated: false
    });

    console.log(`${name} joined`);

    // send player count to frontend
    io.emit("player-count", players.filter(p => !p.eliminated).length);

    // start round automatically if ≥2 players and no active round
    if (players.filter(p => !p.eliminated).length >= 2 && !roundActive) {
      startRound();
    }
  });

  /* SUBMIT NUMBER */
  socket.on("submit-number", ({ number }) => {
    const player = players.find(p => p.socketId === socket.id);
    if (!player || player.eliminated) return;

    player.number = number;
    console.log(`${player.name} locked ${number}`);
  });

  /* DISCONNECT */
  socket.on("disconnect", () => {
    players = players.filter(p => p.socketId !== socket.id);
    io.emit("player-count", players.filter(p => !p.eliminated).length);
    console.log("Player disconnected:", socket.id);
  });
});

function startRound() {
  roundActive = true;
  timeLeft = 30;

  // reset numbers
  players.forEach(p => (p.number = null));

  console.log("New round started");

  // tell frontend to show game screen
  io.emit("start-game");

  const interval = setInterval(() => {
    timeLeft--;
    io.emit("timer-update", timeLeft);

    if (timeLeft <= 0) {
      clearInterval(interval);
      revealResults();
    }
  }, 1000);
}



function revealResults() {
  const activePlayers = players.filter(p => !p.eliminated);
  const validPlayers = activePlayers.filter(p => p.number !== null);

  if (validPlayers.length < 1) {
    console.log("Not enough players submitted.");
    roundActive = false;
    return;
  }

  const avg =
    validPlayers.reduce((sum, p) => sum + p.number, 0) / validPlayers.length;

  let winner = validPlayers[0];
  let minDiff = Math.abs(winner.number - avg);

  validPlayers.forEach(p => {
    const diff = Math.abs(p.number - avg);
    if (diff < minDiff) {
      minDiff = diff;
      winner = p;
    }
  });

  validPlayers.forEach(p => {
    if (p.socketId !== winner.socketId) {
      p.losses++;
      if (p.losses >= 3) {
        p.eliminated = true;
        console.log(`${p.name} eliminated ❌`);
      }
    }
  });

  io.emit("game-results", {
    avg,
    winner,
    players
  });

  console.log("Results revealed");

  roundActive = false;

  const remaining = players.filter(p => !p.eliminated);
  if (remaining.length >= 2) {
    setTimeout(startRound, 5000); 
  } else {
    console.log("Game over");
  }
}

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

