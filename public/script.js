/* ========================================================
   script.js — Professional Website JavaScript
   ======================================================== */

// ── API Base URL ─────────────────────────────────────────
// Auto-detects: uses localhost in dev, Render URL in production
const API_BASE = window.location.hostname === 'localhost'
  ? 'http://localhost:3000'
  : ' https://nexux-studio.onrender.com'; // ← Replace with your actual Render URL after deploying

// ── Loader ──────────────────────────────────────────────
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 600);
});

// ── Navbar scroll effect ────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger menu ──────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '70px';
  navLinks.style.right = '4%';
  navLinks.style.background = '#0e0e1a';
  navLinks.style.border = '1px solid rgba(255,255,255,0.07)';
  navLinks.style.borderRadius = '12px';
  navLinks.style.padding = '1rem 1.5rem';
  navLinks.style.gap = '1rem';
});

// ── Typewriter Effect ───────────────────────────────────
const words = ['Digital Products', 'Web Experiences', 'Smart Solutions', 'Your Vision'];
let wordIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');

function typeWriter() {
  const current = words[wordIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeWriter, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      deleting = false;
      wordIdx = (wordIdx + 1) % words.length;
    }
  }
  setTimeout(typeWriter, deleting ? 60 : 100);
}
typeWriter();

// ── Hero Canvas (particle network) ─────────────────────
const canvas  = document.getElementById('heroCanvas');
const ctx     = canvas.getContext('2d');
let particles = [];
const COUNT   = 60;

function resizeCanvas() {
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * canvas.width;
    this.y  = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
    this.r  = Math.random() * 2 + 1;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width)  this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height)  this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(167,139,250,0.5)';
    ctx.fill();
  }
}

for (let i = 0; i < COUNT; i++) particles.push(new Particle());

function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(167,139,250,${0.15 * (1 - dist / 130)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
  requestAnimationFrame(animateCanvas);
}
animateCanvas();

// ── Scroll Reveal ───────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 100);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ── Counter Animation ───────────────────────────────────
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target.querySelector('.stat-num');
      const target = parseInt(el.dataset.target);
      let current  = 0;
      const step   = Math.ceil(target / 60);
      const timer  = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else                   { el.textContent = current; }
      }, 25);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-item').forEach(el => counterObserver.observe(el));

// ── Contact Form ────────────────────────────────────────
const form      = document.getElementById('contactForm');
const formMsg   = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  submitBtn.textContent = 'Sending...';
  submitBtn.disabled    = true;
  formMsg.textContent   = '';
  formMsg.className     = 'form-msg';

  try {
    const res  = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, message }),
    });
    const data = await res.json();

    if (data.success) {
      formMsg.textContent = '✅ ' + data.message;
      formMsg.className   = 'form-msg success';
      form.reset();
    } else {
      formMsg.textContent = '❌ ' + (data.error || 'Something went wrong.');
      formMsg.className   = 'form-msg error';
    }
  } catch {
    formMsg.textContent = '❌ Server unreachable. Please try again.';
    formMsg.className   = 'form-msg error';
  } finally {
    submitBtn.textContent = 'Send Message →';
    submitBtn.disabled    = false;
  }
});

// ── Smooth active nav highlight ─────────────────────────
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navItems.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#fff' : '';
  });
});
