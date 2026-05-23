// ============================================
//  AdsBoost — Main JS
// ============================================

// ── Counter animation ──
const counters = document.querySelectorAll('.stat-num');
const speed = 2000;

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const step = Math.ceil(target / (speed / 16));
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString('pt-BR');
  }, 16);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });

counters.forEach(c => observer.observe(c));

// ── Custom slider ──
const slider = document.getElementById('custom-slider');
const sliderVal = document.getElementById('slider-val');
const reachVal = document.getElementById('reach-val');
const customBtn = document.getElementById('custom-btn');

function calcReach(val) {
  if (val <= 9) return 2000;
  if (val <= 29) return Math.round(2000 + ((val - 9) / 20) * 6000);
  if (val <= 79) return Math.round(8000 + ((val - 29) / 50) * 17000);
  if (val <= 199) return Math.round(25000 + ((val - 79) / 120) * 55000);
  return Math.round(80000 + ((val - 199) / 301) * 200000);
}

if (slider) {
  slider.addEventListener('input', () => {
    const val = parseInt(slider.value);
    sliderVal.textContent = 'R$ ' + val;
    reachVal.textContent = calcReach(val).toLocaleString('pt-BR');
    customBtn.textContent = `Anunciar com R$ ${val}`;
    customBtn.href = `pages/anunciar.html?valor=${val}`;
    // Update slider background
    const pct = ((val - 9) / (500 - 9)) * 100;
    slider.style.background = `linear-gradient(to right, var(--accent) ${pct}%, var(--surface2) ${pct}%)`;
  });
}

// ── Mobile menu ──
const burger = document.getElementById('burger');
if (burger) {
  burger.addEventListener('click', () => {
    const nav = document.querySelector('.nav-links');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '68px';
    nav.style.right = '24px';
    nav.style.background = 'var(--surface)';
    nav.style.padding = '20px';
    nav.style.borderRadius = 'var(--radius)';
    nav.style.border = '1px solid var(--border)';
    nav.style.gap = '16px';
  });
}

// ── Navbar scroll shadow ──
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 20) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    nav.style.boxShadow = 'none';
  }
});
