// --- 1. DIBUJO DE GALAXIA BRILLANTE EN CANVAS ---
const canvas = document.getElementById('galaxy-canvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const particles = [];
const numParticles = 2000;

for (let i = 0; i < numParticles; i++) {
  const maxRadius = Math.min(width, height) * 0.48;
  const distance = Math.random() * maxRadius;
  const angle = Math.random() * Math.PI * 2;
  const speed = (1 - distance / maxRadius) * 0.002 + 0.0005;
  const size = Math.random() * 2.3 + 0.6;
  
  const colors = ['#ffffff', '#3d2058', '#513363', '#5e1c4d', '#a64dff'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  particles.push({ distance, angle, speed, size, color });
}

function animateGalaxy() {
  ctx.fillStyle = 'rgba(11, 2, 22, 0.2)';
  ctx.fillRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height / 2;

  particles.forEach(p => {
    p.angle += p.speed;

    const currentAngle = p.angle + (p.distance * 0.0025);
    const x = centerX + Math.cos(currentAngle) * p.distance;
    const y = centerY + Math.sin(currentAngle) * (p.distance * 0.52);

    ctx.beginPath();
    ctx.arc(x, y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = p.size * 6;
    ctx.shadowColor = p.color;
    ctx.fill();
  });

  requestAnimationFrame(animateGalaxy);
}

animateGalaxy();

// --- 2. LISTA AMPLIADA DE MENSAJES Y POSICIONES ---
const mensajes = [
  "Tu sonrisa ilumina cualquier día",
  "Eres una persona increíble",
  "Te aprecio de una forma muy especial",
  "Gracias por estar en mi vida",
  "No olvides lo bonita que eres",
  "Es genial compartir tiempo contigo",
  "Me alegra mucho haberte conocido",
  "Tu presencia hace todo más bonito",
  "Eres un ser lleno de luz",
  "Tienes un corazon muy lindo",
  "Siempre logras sacarme una sonrisa",
  "Cualquier momento contigo vale la pena",
  "Nunca dudes de lo valiosa que eres",
  "Gracias por existir tal y como eres",
  "Siempre es un gusto coincidir contigo"
];

const posiciones = [
  { top: '15%', left: '20%' },
  { top: '15%', left: '75%' },
  { top: '28%', left: '48%' },
  { top: '35%', left: '15%' },
  { top: '38%', left: '82%' },
  { top: '50%', left: '30%' },
  { top: '52%', left: '68%' },
  { top: '65%', left: '12%' },
  { top: '68%', left: '85%' },
  { top: '75%', left: '48%' },
  { top: '82%', left: '25%' },
  { top: '85%', left: '70%' },
  { top: '30%', left: '35%' },
  { top: '42%', left: '58%' },
  { top: '62%', left: '40%' }
];

const starsContainer = document.getElementById('stars-container');

// Generar elementos de estrellas en el DOM
mensajes.forEach((texto, index) => {
  const item = document.createElement('div');
  item.classList.add('star-item');
  
  const pos = posiciones[index % posiciones.length];
  item.style.top = pos.top;
  item.style.left = pos.left;

  item.innerHTML = `
    <div class="star-sparkle"></div>
    <span class="star-text">${texto}</span>
  `;

  starsContainer.appendChild(item);
});

// --- 3. SECUENCIA DE ANIMACIÓN ---
const mainTitle = document.getElementById('main-title');
const galaxyCanvas = document.getElementById('galaxy-canvas');
const galaxyOverlay = document.querySelector('.galaxy-overlay');
const allStars = document.querySelectorAll('.star-item');

// Paso 1: Mostrar el texto 2 segundos, luego desaparecerlo
setTimeout(() => {
  mainTitle.classList.add('fade-out');

  // Paso 2: Transición para ocultar texto y hacer aparecer la galaxia
  setTimeout(() => {
    mainTitle.style.display = 'none';
    galaxyCanvas.classList.remove('galaxy-hidden');
    galaxyCanvas.classList.add('galaxy-visible');
    galaxyOverlay.classList.remove('galaxy-hidden');
    galaxyOverlay.classList.add('galaxy-visible');

    // Paso 3: Aparecer las estrellas una por una
    allStars.forEach((star, index) => {
      setTimeout(() => {
        star.classList.add('pop-in');
      }, index * 400); // Aparece una estrella cada 400ms
    });

  }, 1500);

}, 2000);