const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const bgMusic = document.getElementById("bgMusic");
const pointSound = document.getElementById("pointSound");
const siuuSound = document.getElementById("siuuSound");
const siuuText = document.getElementById("siuuText");

// 🎵 MUSIC SETTINGS
bgMusic.volume = 0.35;     // smooth background
pointSound.volume = 0.6;
siuuSound.volume = 0.8;

// ▶️ START BG MUSIC AFTER USER INTERACTION
document.addEventListener("keydown", () => {
  if (bgMusic.paused) {
    bgMusic.play();
  }
}, { once: true });

// Player name
document.getElementById("playerName").textContent =
  "Player: " + localStorage.getItem("player");

// Game objects
let car = { x: 160, y: 470, w: 40, h: 80, speed: 7 };
let enemies = [];
let score = 0;

// Controls
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && car.x > 20) car.x -= car.speed;
  if (e.key === "ArrowRight" && car.x < 300) car.x += car.speed;
});

// Enemy spawn
setInterval(() => {
  enemies.push({
    x: Math.random() * 260 + 20,
    y: -100,
    w: 40,
    h: 80,
    speed: 3 + Math.random() * 2
  });
}, 1200);

function draw(o, color) {
  ctx.shadowColor = color;
  ctx.shadowBlur = 15;
  ctx.fillStyle = color;
  ctx.fillRect(o.x, o.y, o.w, o.h);
  ctx.shadowBlur = 0;
}

function collision(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  draw(car, "#0ff");

  enemies.forEach((e, i) => {
    e.y += e.speed;
    draw(e, "#f0f");

    // 💥 GAME OVER
    if (collision(car, e)) {
      bgMusic.pause();
      alert("GAME OVER\nScore: " + score);
      location.reload();
    }

    // ⭐ SCORE EVENT
    if (e.y > canvas.height) {
      enemies.splice(i, 1);
      score++;

      document.getElementById("score").textContent = "Score: " + score;

      // 🔔 Point sound
      pointSound.currentTime = 0;
      pointSound.play();

      // 🔊 SIUU voice
      siuuSound.currentTime = 0;
      siuuSound.play();

      // 📝 SIUU text (3 sec)
      siuuText.style.opacity = "1";
      setTimeout(() => {
        siuuText.style.opacity = "0";
      }, 3000);
    }
  });

  requestAnimationFrame(gameLoop);
}

gameLoop();



