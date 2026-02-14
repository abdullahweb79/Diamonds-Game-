const socket = io();


const lobby = document.getElementById("lobby");
const waiting = document.getElementById("waiting");
const game = document.getElementById("game");
const results = document.getElementById("results");

const joinBtn = document.getElementById("joinBtn");
const submitNumberBtn = document.getElementById("submitNumber");

const nameInput = document.getElementById("name");
const numberInput = document.getElementById("number");

const playerCountText = document.getElementById("playerCount");
const timerText = document.getElementById("timer");
const averageText = document.getElementById("averageText");
const tableBody = document.querySelector("tbody");

let joined = false;


joinBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();

  if (!name) {
    alert("Enter your name");
    return;
  }

  socket.emit("join-game", { name });
  joined = true;

  lobby.classList.add("hidden");
  waiting.classList.remove("hidden");
});



socket.on("player-count", (count) => {
  playerCountText.textContent = `Players: ${count}`;
});


socket.on("start-game", () => {
  waiting.classList.add("hidden");
  game.classList.remove("hidden");
});


submitNumberBtn.addEventListener("click", () => {
  const number = Number(numberInput.value);

  if (isNaN(number) || number < 0 || number > 100) {
    alert("Enter number between 0–100");
    return;
  }

  socket.emit("submit-number", { number });

  numberInput.value = "";
  alert("Number locked 🔒");
});


socket.on("timer-update", (time) => {
  timerText.textContent = `Time left: ${time}s`;
});



socket.on("game-results", ({ avg, winner, players }) => {
  game.classList.add("hidden");
  results.classList.remove("hidden");

  tableBody.innerHTML = "";
  averageText.textContent = `Average: ${avg.toFixed(2)}`;

  players.forEach((p) => {
    const row = document.createElement("tr");

    let status = "Safe";
    if (p.socketId === winner.socketId) status = "WINNER ♦";
    if (p.losses >= 3) status = "ELIMINATED ❌";

    row.innerHTML = `
      <td>${p.name}</td>
      <td>${p.number ?? "-"}</td>
      <td>${status}</td>
      <td>${p.losses}</td>
    `;

    if (status.includes("WINNER")) {
      row.style.color = "#e63946";
      row.style.fontWeight = "600";
    }

    tableBody.appendChild(row);
  });
});
