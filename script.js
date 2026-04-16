// ENTER BUTTON
document.getElementById("enterBtn").addEventListener("click", () => {
  document.getElementById("loader").style.display = "none";
  document.getElementById("main").classList.remove("hidden");

  // 🎵 START MUSIC AUTOMATICALLY
  music.currentTime = 0;
  music.play().then(() => {
    control.textContent = "🔊"; // show playing icon
  }).catch(() => {
    control.textContent = "🔇"; // fallback if blocked
  });

  // RUN TYPING AFTER ENTER
  setTimeout(() => {
    const elements = document.querySelectorAll(".typing");

    elements.forEach(el => {
      const text = el.getAttribute("data-text");
      typeText(el, text);
    });
  }, 300);
});


// 🎵 MUSIC CONTROL
const music = document.getElementById("bgMusic");
const control = document.getElementById("musicControl");

control.addEventListener("click", () => {
  if (music.paused) {
    music.play();
    control.textContent = "🔊";
  } else {
    music.pause();
    control.textContent = "🔇";
  }
});


// ✍️ TYPING FUNCTION
function typeText(element, text, speed = 40) {
  let i = 0;
  element.textContent = "";

  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}


// 🌸 CURSOR GLOW
const canvas = document.getElementById("cursorCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 6 + 2;
    this.life = 100;
    this.dx = (Math.random() - 0.5) * 2;
    this.dy = (Math.random() - 0.5) * 2;
  }

  update() {
    this.x += this.dx;
    this.y += this.dy;
    this.life--;
  }

  draw() {
    ctx.fillStyle = "rgba(255, 20, 147, 0.7)";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "deeppink";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

// mouse move
window.addEventListener("mousemove", (e) => {
  for (let i = 0; i < 3; i++) {
    particles.push(new Particle(e.clientX, e.clientY));
  }
});

// animation loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, index) => {
    p.update();
    p.draw();

    if (p.life <= 0) {
      particles.splice(index, 1);
    }
  });

  requestAnimationFrame(animate);
}

animate();

// resize fix
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});


// 🌸 PETALS
const petalsContainer = document.querySelector(".petals");

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  petal.style.left = Math.random() * window.innerWidth + "px";

  const size = Math.random() * 15 + 10;
  petal.style.width = size + "px";
  petal.style.height = size + "px";

  const duration = Math.random() * 5 + 5;
  petal.style.animationDuration = duration + "s";

  petalsContainer.appendChild(petal);

  setTimeout(() => petal.remove(), duration * 1000);
}

setInterval(createPetal, 300);