const music = document.getElementById("loginMusic");

// Skip login if username already exists
if (localStorage.getItem("player")) {
  window.location.href = "game.html";
}

function login() {
  const name = document.getElementById("username").value.trim();

  if (name === "") {
    document.getElementById("error").textContent = "Username required!";
    return;
  }

  localStorage.setItem("player", name);

  music.play(); // login music

  setTimeout(() => {
    window.location.href = "game.html";
  }, 800);
}

