document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
  navToggle.setAttribute('aria-expanded', !expanded);
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.classList.remove('open');
    }
  });
});

const sections = document.querySelectorAll('section[id], header[id]');
const navItems = document.querySelectorAll('.nav-link');
const observerOptions = { root: null, rootMargin: '0px 0px -40% 0px', threshold: 0 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.id;
    const navLink = document.querySelector('.nav-link[href="#' + id + '"]');
    if (entry.isIntersecting) {
      navItems.forEach(i => i.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
}, observerOptions);
sections.forEach(sec => observer.observe(sec));
window.addEventListener('resize', () => {
  if (window.innerWidth > 880) {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.classList.remove('open');
  }
});

(function(){
  const canvas = document.getElementById('background');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  let particleCount = Math.max(30, Math.floor((w*h) / 90000));
  const particles = [];

  function rand(min, max){ return Math.random() * (max - min) + min; }

  class Particle {
    constructor(){
      this.reset();
    }
    reset(){
      this.x = rand(0, w);
      this.y = rand(h * 0.2, h * 0.9);
      this.r = rand(1, 4) * (Math.min(w,h)/1200 + 0.6);
      this.vx = rand(-0.25, 0.25);
      this.vy = rand(-0.03, -0.35) * (Math.min(w,h)/800 + 0.6) * -1;
      this.alpha = rand(0.12, 0.9);
      this.t = rand(0, Math.PI*2);
      const palette = [
        'rgba(56,189,248,',
        'rgba(99,102,241,',
        'rgba(236,72,153,'
      ];
      this.color = palette[Math.floor(rand(0, palette.length))];
    }
    step(){
      this.t += 0.01 * rand(0.8,1.4);
      this.x += this.vx + Math.sin(this.t)*0.15;
      this.y += this.vy + Math.cos(this.t)*0.05;
      if (this.y < -80 || this.x < -80 || this.x > w + 80) this.reset();
    }
    draw(){
      ctx.beginPath();
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r*8);
      g.addColorStop(0, this.color + (this.alpha * 0.9) + ')');
      g.addColorStop(0.6, this.color + (this.alpha * 0.4) + ')');
      g.addColorStop(1, this.color + '0)');
      ctx.fillStyle = g;
      ctx.arc(this.x, this.y, this.r*8, 0, Math.PI*2);
      ctx.fill();
    }
  }

  function initParticles(){
    particles.length = 0;
    for (let i=0;i<particleCount;i++) particles.push(new Particle());
  }

  function resize(){
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    particleCount = Math.max(20, Math.floor((w*h) / 90000));
    initParticles();
  }

  window.addEventListener('resize', () => {
    clearTimeout(window._prtResize);
    window._prtResize = setTimeout(resize, 220);
  });

  function tick(){
    ctx.clearRect(0, 0, w, h);
    for (let p of particles){ p.step(); p.draw(); }
    requestAnimationFrame(tick);
  }

  initParticles();
  tick();
})();

(function(){
  const hero = document.querySelector('.hero') || document.body;
  if(!hero) return;
  const blobs = [
    { size: 140, left: '6%', top: '18%', color: 'linear-gradient(135deg,#60a5fa,#38bdf8)' },
    { size: 110, left: '72%', top: '8%',  color: 'linear-gradient(135deg,#f472b6,#f97316)' },
    { size: 90,  left: '82%', top: '44%', color: 'linear-gradient(135deg,#8b5cf6,#60a5fa)' }
  ];

  function randRange(a,b){ return Math.random()*(b-a)+a; }

  blobs.forEach((b, idx) => {
    const el = document.createElement('div');
    el.className = 'floating-blob';
    el.style.width = el.style.height = b.size + 'px';
    el.style.left = b.left;
    el.style.top = b.top;
    el.style.borderRadius = '50%';
    el.style.background = b.color;
    el.style.opacity = 0.9 - idx*0.12;
    el.style.transform = `translate3d(0,0,0) scale(${0.95 + idx*0.02})`;
    hero.appendChild(el);

    let ang = Math.random()*Math.PI*2;
    const amp = randRange(6, 22) * (1 + idx*0.2);
    const speed = randRange(0.002, 0.008) * (1 + idx*0.6);
    function anim(){
      ang += speed;
      const y = Math.sin(ang) * amp;
      const x = Math.cos(ang*0.6) * (amp*0.4);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(anim);
    }
    anim();
  });
})();

(function(){
  const lead = document.querySelector('.lead');
  if(!lead) return;
  const texts = [
    "Mahasiswa & Calon Fullstack Dev/Machine Learning",
    "Biar bisa jadi Bjorka bang",
    "Jangan di marahanin Kak"
  ];
  let idx = 0, char = 0, forward = true;
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  lead.appendChild(cursor);

  function step(){
    const t = texts[idx];
    if (forward) {
      char++;
      lead.childNodes[0].nodeValue = t.slice(0, char);
      if (char === t.length) {
        forward = false;
        setTimeout(step, 1100);
        return;
      }
    } else {
      char--;
      lead.childNodes[0].nodeValue = t.slice(0, char);
      if (char === 0) {
        forward = true;
        idx = (idx + 1) % texts.length;
      }
    }
    setTimeout(step, forward ? 55 : 28);
  }
  if (!lead.childNodes.length || lead.childNodes[0].nodeType !== 3) {
    lead.insertBefore(document.createTextNode(''), lead.firstChild);
  }
  step();
})();


(function(){
  const revealElems = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealElems.forEach(el => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  revealElems.forEach(el => io.observe(el));
})();

(function(){
  const canvas = document.getElementById('background');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let trail = [];
  document.addEventListener('mousemove', (e) => {
    trail.push({ x: e.clientX, y: e.clientY, life: 40 + Math.random()*30, size: 2+Math.random()*3 });
    if (trail.length > 120) trail.splice(0, 20);
  });
  function drawTrail(){
    ctx.fillStyle = 'rgba(0,0,0,0.02)';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    for (let i = trail.length-1; i >= 0; i--){
      const p = trail[i];
      p.life--;
      if (p.life <= 0) { trail.splice(i,1); continue; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
    }
    requestAnimationFrame(drawTrail);
  }
  drawTrail();
})();
