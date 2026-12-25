const EventEmitter = require("events");
const myFirstEmitter = new EventEmitter();

// regester a event listner
myFirstEmitter.on("greet", (name) => {
  console.log(`hello ${name}`);
});

myFirstEmitter.emit("greet", "omkumar");


const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const scoreElement = document.querySelector("#score");
const bestElement = document.querySelector("#best-score");
const overlay = document.querySelector("#game-overlay");
const stateElement = document.querySelector("#game-state");
const titleElement = document.querySelector("#overlay-title");
const kickerElement = document.querySelector("#overlay-kicker");
const descriptionElement = document.querySelector("#overlay-description");
const startButton = document.querySelector("#start-button");
const startLabel = document.querySelector("#start-label");

const width = canvas.width;
const height = canvas.height;
const player = { x: width / 2, y: height - 58, width: 34, height: 34, speed: 5.4 };
const hazards = [];
const keys = new Set();
let score = 0;
let bestScore = Number(localStorage.getItem("danger-run-best") || 0);
let running = false;
let lastFrame = 0;
let spawnTimer = 0;
let animationFrame = 0;

bestElement.textContent = formatScore(bestScore);
drawScene();

function formatScore(value) {
  return String(value).padStart(4, "0");
}

function startGame() {
  cancelAnimationFrame(animationFrame);
  hazards.length = 0;
  keys.clear();
  score = 0;
  spawnTimer = 0;
  player.x = width / 2;
  running = true;
  lastFrame = performance.now();
  scoreElement.textContent = formatScore(score);
  stateElement.textContent = "IN PLAY";
  overlay.classList.add("is-hidden");
  animationFrame = requestAnimationFrame(gameLoop);
}

function endGame() {
  running = false;
  stateElement.textContent = "RUN OVER";
  titleElement.textContent = "You got caught.";
  kickerElement.textContent = "DANGER CAUGHT UP";
  descriptionElement.textContent = `You stayed clear for ${score} points. Ready for another run?`;
  startLabel.textContent = "Run it back";
  overlay.classList.remove("is-hidden");
  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem("danger-run-best", String(bestScore));
    bestElement.textContent = formatScore(bestScore);
  }
}

function gameLoop(timestamp) {
  if (!running) return;

  const delta = Math.min((timestamp - lastFrame) / 16.67, 2);
  lastFrame = timestamp;
  update(delta);
  drawScene();
  animationFrame = requestAnimationFrame(gameLoop);
}

function update(delta) {
  if (keys.has("ArrowLeft") || keys.has("a")) player.x -= player.speed * delta;
  if (keys.has("ArrowRight") || keys.has("d")) player.x += player.speed * delta;
  player.x = Math.max(player.width / 2 + 8, Math.min(width - player.width / 2 - 8, player.x));

  score += Math.floor(delta);
  scoreElement.textContent = formatScore(score);
  spawnTimer += delta;
  const spawnInterval = Math.max(19, 42 - Math.floor(score / 180));
  if (spawnTimer >= spawnInterval) {
    spawnHazard();
    spawnTimer = 0;
  }

  const playerBox = {
    left: player.x - player.width / 2,
    right: player.x + player.width / 2,
    top: player.y - player.height / 2,
    bottom: player.y + player.height / 2,
  };

  for (let index = hazards.length - 1; index >= 0; index -= 1) {
    const hazard = hazards[index];
    hazard.y += hazard.speed * delta;
    if (
      playerBox.left < hazard.x + hazard.size - 4 &&
      playerBox.right > hazard.x + 4 &&
      playerBox.top < hazard.y + hazard.size - 4 &&
      playerBox.bottom > hazard.y + 4
    ) {
      endGame();
      return;
    }
    if (hazard.y > height + hazard.size) hazards.splice(index, 1);
  }
}

function spawnHazard() {
  const size = 25 + Math.random() * 20;
  const dangerSpeed = 2.2 + Math.min(score / 1400, 2.1);
  hazards.push({
    x: 10 + Math.random() * (width - size - 20),
    y: -size,
    size,
    speed: dangerSpeed + Math.random() * 0.8,
    rotation: (Math.random() - 0.5) * 0.25,
  });
}

function drawScene() {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#171b16";
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(197, 211, 176, 0.055)";
  context.lineWidth = 1;
  for (let x = 20; x < width; x += 40) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 20; y < height; y += 40) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  context.fillStyle = "rgba(211, 251, 79, 0.045)";
  context.fillRect(8, 0, 2, height);
  context.fillRect(width - 10, 0, 2, height);

  for (const hazard of hazards) drawHazard(hazard);
  drawPlayer();
}

function drawHazard(hazard) {
  context.save();
  context.translate(hazard.x + hazard.size / 2, hazard.y + hazard.size / 2);
  context.rotate(hazard.rotation);
  context.shadowColor = "rgba(255, 91, 61, 0.38)";
  context.shadowBlur = 17;
  context.fillStyle = "#f36a4f";
  context.fillRect(-hazard.size / 2, -hazard.size / 2, hazard.size, hazard.size);
  context.shadowBlur = 0;
  context.fillStyle = "#351e1a";
  context.font = `700 ${hazard.size * 0.58}px "Space Grotesk", sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("!", 0, 1);
  context.restore();
}

function drawPlayer() {
  const x = player.x - player.width / 2;
  const y = player.y - player.height / 2;
  context.save();
  context.shadowColor = "rgba(211, 251, 79, 0.5)";
  context.shadowBlur = 20;
  context.fillStyle = "#d3fb4f";
  context.beginPath();
  context.roundRect(x, y, player.width, player.height, 9);
  context.fill();
  context.shadowBlur = 0;
  context.fillStyle = "#1c2510";
  context.beginPath();
  context.arc(player.x - 6, player.y - 2, 2, 0, Math.PI * 2);
  context.arc(player.x + 6, player.y - 2, 2, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#1c2510";
  context.lineWidth = 2;
  context.beginPath();
  context.arc(player.x, player.y + 3, 5, 0.15, Math.PI - 0.15);
  context.stroke();
  context.restore();
}

function setKey(event, pressed) {
  const key = event.key.toLowerCase();
  if (["arrowleft", "arrowright", "a", "d", " "].includes(key)) event.preventDefault();
  if (pressed) keys.add(key);
  else keys.delete(key);
  if (pressed && key === " " && !running) startGame();
}

document.addEventListener("keydown", (event) => setKey(event, true));
document.addEventListener("keyup", (event) => setKey(event, false));
window.addEventListener("blur", () => keys.clear());
startButton.addEventListener("click", startGame);

function holdDirection(button, key) {
  const press = (event) => {
    event.preventDefault();
    keys.add(key);
  };
  const release = () => keys.delete(key);
  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
}

holdDirection(document.querySelector("#left-button"), "a");
holdDirection(document.querySelector("#right-button"), "d");
