const CONFIG = {
  message:
  "Coucou Esma,\n\n" +
  "Je suis pas très doué pour écrire alors je tente en rimes,\n" +
  "Avec des simits, des pides, des lahmacuns, c'est pas un crime.\n" +
  "On se parle pas souvent, mais pas besoin de beaucoup\n" +
  "Pour voir que t'es précieuse, ça se voit de partout.\n\n" +
  "Ces derniers temps ont été durs, je sais que t'en as bavé,\n" +
  "Mais t'es restée en or, comme un simit tout juste doré.\n" +
  "Plus chaleureuse qu'une pide qui sort du four,\n" +
  "T'as ce petit truc qui fait du bien à tout le monde autour.\n\n" +
  "Ce petit site, je l'ai fait vite, il reste simple, c'est vrai,\n" +
  "Mais s'il te fait sourire, c'était tout mon projet.\n" +
  "J'aurais pu y mettre ton visage pour des animations,\n" +
  "Mais tu préfères que non, alors je respecte ta décision.\n\n" +
  "Alors prends un lahmacun, un çay bien chaud, et souris,\n" +
  "Tu mérites tous les sourires du monde, voilà, c'est dit.\n\n",
  signature: "— Mathias",
  raisons: [
    "T'es drôle.",
    "Ta bonne humeur est contagieuse.",
    "T'as une jolie voix.",
    "T'as un gros tarpé tsais.",
    "Dégâts dégâts Madame la directrice."
  ],
  finalTitre: "MADAME LA DIRECTRICE",
  finalTexte: "Je voulais juste te faire sourire. 😊"
};


const $ = id => document.getElementById(id);

// Remplissage du contenu
if ($("prenom")) $("prenom").textContent = CONFIG.prenom;
$("message-text").textContent = CONFIG.message;
$("signature").textContent = CONFIG.signature;
$("final-title").textContent = CONFIG.finalTitre;
$("final-text").textContent = CONFIG.finalTexte;

CONFIG.raisons.forEach(r => {
  const li = document.createElement("li");
  li.textContent = r;
  $("raisons-list").appendChild(li);
});

// Confettis
const canvas = $("confetti");
const ctx = canvas.getContext("2d");
let pieces = [];
let running = false;

let W = 0, H = 0;
function resize() {
  const dpr = window.devicePixelRatio || 1;
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

// Dessine un cœur centré sur (0, 0)
function drawHeart(s) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.6, -s * 0.05, -s * 0.5, -s * 0.55, 0, -s * 0.25);
  ctx.bezierCurveTo(s * 0.5, -s * 0.55, s * 0.6, -s * 0.05, 0, s * 0.35);
  ctx.fill();
}

function launchConfetti() {
  const colors = ["#e30a17", "#e0457b", "#ff6b9d", "#ff9ebb", "#c2185b"];
  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * W,
      y: -20 - Math.random() * H * 0.5,
      size: 14 + Math.random() * 16,
      c: colors[Math.floor(Math.random() * colors.length)],
      vx: -1.5 + Math.random() * 3,
      vy: 2 + Math.random() * 3,
      rot: -0.4 + Math.random() * 0.8,
      vr: -0.03 + Math.random() * 0.06
    });
  }
  if (!running) { running = true; requestAnimationFrame(tick); }
}

function tick() {
  ctx.clearRect(0, 0, W, H);
  pieces.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.c;
    drawHeart(p.size);
    ctx.restore();
  });
  pieces = pieces.filter(p => p.y < H + 30);
  if (pieces.length) {
    requestAnimationFrame(tick);
  } else {
    running = false;
    ctx.clearRect(0, 0, W, H);
  }
}

// Ouverture de la surprise
$("open-btn").addEventListener("click", () => {
  document.body.classList.add("open");
  launchConfetti();
  setTimeout(() => $("message").scrollIntoView({ behavior: "smooth" }), 400);
});
$("again-btn").addEventListener("click", launchConfetti);