// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = window.innerWidth/2, my = window.innerHeight/2;
let rx = mx, ry = my;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});
(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
})();

// NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// PARTICLES
const particlesEl = document.getElementById('particles');
for (let i = 0; i < 30; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.cssText = `
    left: ${Math.random()*100}%;
    animation-delay: ${Math.random()*8}s;
    animation-duration: ${6 + Math.random()*8}s;
    width: ${Math.random() > 0.7 ? 3 : 2}px;
    height: ${Math.random() > 0.7 ? 3 : 2}px;
    background: ${Math.random() > 0.5 ? 'var(--accent)' : Math.random() > 0.5 ? 'var(--accent2)' : 'var(--accent3)'};
  `;
  particlesEl.appendChild(p);
}

// MARQUEE
const items = ['Neural Intelligence', 'Spatial Awareness', 'Quantum Audio', 'Holographic Display', 'Emotional AI', 'Ceramic Shell', 'Beyond Perception', '40 TOPS Processing'];
const track = document.getElementById('marquee-track');
const content = [...items, ...items].map(t => `
  <div class="marquee-item"><div class="dot"></div><span>${t}</span></div>
`).join('');
track.innerHTML = content + content; // duplicate for seamless

// FEATURE CARD MOUSE TRACKING
document.querySelectorAll('.feature-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });
});

// INTERSECTION OBSERVER
const revealEls = document.querySelectorAll('.reveal, .story-step, .spec-card');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => {
        el.classList.add('visible');
      }, delay);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => io.observe(el));

// STATEMENT hover effect
document.querySelectorAll('.statement-line').forEach(line => {
  const lineIo = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('active'), parseInt(e.target.dataset.delay || 0));
      }
    });
  }, { threshold: 0.5 });
  lineIo.observe(line);
});

// COUNTER ANIMATION
function animateCounters() {
  document.querySelectorAll('.spec-val').forEach(el => {
    const text = el.textContent;
    const num = parseFloat(text);
    if (isNaN(num)) return;
    const suffix = text.replace(/[\d.]/g, '').trim();
    const spanEl = el.querySelector('span');
    const spanText = spanEl ? spanEl.textContent : '';
    el.innerHTML = '0' + (spanEl ? `<span>${spanText}</span>` : '');
    let start = null;
    const duration = 1200;
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    function step(ts) {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const value = num * easeOut(progress);
      const display = num % 1 !== 0 ? value.toFixed(1) : Math.floor(value);
      el.innerHTML = display + (spanEl ? `<span>${spanText}</span>` : suffix);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

const specsSection = document.getElementById('specs');
const specsIo = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    animateCounters();
    specsIo.disconnect();
  }
}, { threshold: 0.3 });
specsIo.observe(specsSection);

// PARALLAX HERO DEVICE
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  const dc = document.querySelector('.device-container');
  if (dc) {
    dc.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  }
});