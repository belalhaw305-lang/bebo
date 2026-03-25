// ===== Fade In Animation on Scroll =====
const faders = document.querySelectorAll("section, .box, .card");

const appearOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.classList.add("appear");
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// ===== Typing Effect for Header =====
const headerText = document.querySelector("header h1");
const text = headerText.textContent;
headerText.textContent = "";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    headerText.textContent += text.charAt(i);
    i++;
    setTimeout(typeWriter, 120);
  }
}
typeWriter();

// ===== Floating Glow Elements =====
const glow = document.createElement("div");
glow.style.position = "fixed";
glow.style.width = "500px";
glow.style.height = "500px";
glow.style.background = "#4da6ff";
glow.style.filter = "blur(200px)";
glow.style.opacity = "0.15";
glow.style.top = "-100px";
glow.style.left = "-100px";
glow.style.pointerEvents = "none";
document.body.appendChild(glow);

let posX = 0;
let posY = 0;
let directionX = 1;
let directionY = 1;

function animateGlow() {
  posX += directionX * 0.5;
  posY += directionY * 0.3;
  if (posX > 300 || posX < -100) directionX *= -1;
  if (posY > 200 || posY < -100) directionY *= -1;
  glow.style.transform = `translate(${posX}px, ${posY}px)`;
  requestAnimationFrame(animateGlow);
}
animateGlow();
// ===== Floating Multi-Glow =====
const glows = [];

for (let i = 0; i < 3; i++) {
  const g = document.createElement("div");
  g.style.position = "fixed";
  g.style.width = `${200 + i*100}px`;
  g.style.height = `${200 + i*100}px`;
  g.style.borderRadius = "50%";
  g.style.filter = "blur(200px)";
  g.style.opacity = 0.15;
  g.style.pointerEvents = "none";
  g.style.background = i%2 === 0 ? "radial-gradient(circle,#4da6ff,#66b2ff)" : "radial-gradient(circle,#ff4da6,#ff66b2)";
  document.body.appendChild(g);
  glows.push({el: g, x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight, dx: 0.3+i*0.1, dy: 0.2+i*0.1});
}

function animateGlows() {
  glows.forEach(g => {
    g.x += g.dx;
    g.y += g.dy;
    if (g.x > window.innerWidth || g.x < -300) g.dx *= -1;
    if (g.y > window.innerHeight || g.y < -300) g.dy *= -1;
    g.el.style.transform = `translate(${g.x}px,${g.y}px)`;
  });
  requestAnimationFrame(animateGlows);
}

animateGlows();
