/* =========================================================
   KonnectHer — shared script (all pages)
   icons · placeholders · menu · carousels · scroll effects
   ========================================================= */

/* ---------------------------------------------------------
   CONTACT LINKS  —  yahan apne links aur ids daalein (sirf yahi ek jagah)
   Contact page + top bar + footer ke saare icons yahin se link ho jayenge.
   url khali ho to icon click par kuch nahi hoga; id khali ho to placeholder text dikhega.
   --------------------------------------------------------- */
const CONTACT = {
  whatsapp:  { url: 'https://chat.whatsapp.com/CVzzOdlNSZs1ebP9TKrVbA?s=cl&p=a&iam=2', id: 'KonnectHer WhatsApp Group' },
  gmail:     { url: 'mailto:konnecther@gmail.com', id: 'konnecther@gmail.com' },
  facebook:  { url: 'https://www.facebook.com/share/1KSEvA6vU3/', id: 'KonnectHer' },
  instagram: { url: 'https://www.instagram.com/konnect.her', id: '@konnect.her' }
};

/* ---------- Icons (simple stroke SVGs) ---------- */
const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" fill="currentColor" stroke="none"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  woman: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/><path d="M9 4c1-2 5-2 6 0"/>',
  family: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M2 20c0-3.5 2.5-6 6-6s6 2.5 6 6M14 20c0-2.5 1.5-4.5 4-4.5s4 2 4 4.5"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/><path d="M13 7l4-3 4 3" />',
  sparkle: '<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>',
  book: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v13"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  store: '<path d="M4 9l1-5h14l1 5M4 9v11h16V9M4 9c0 2 3 2 4 0 1 2 3 2 4 0 1 2 3 2 4 0 1 2 4 2 4 0"/>',
  people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6M15 14c3 0 6 2 6 6"/>',
  building: '<rect x="5" y="3" width="14" height="18"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.500 9 2.500 12 0v-5"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
  heart: '<path d="M12 20S4 15 4 9.500C4 6.500 6 5 8 5c1.800 0 3.200 1 4 2.500C12.800 6 14.200 5 16 5c2 0 4 1.500 4 4.500C20 15 12 20 12 20z"/>',
  bank: '<path d="M3 10l9-6 9 6zM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  scale: '<path d="M12 4v16M6 20h12M4 8h16M4 8l-2 6a3 3 0 0 0 6 0zM20 8l-2 6a3 3 0 0 0 6 0z"/>',
  handshake: '<path d="M2 12l5-5 4 2 4-2 7 6-6 6-3-2-2 2-4-3z"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5-6"/>',
  whatsapp: '<path d="M3 21l1.7-4.9A8.6 8.6 0 1 1 8 19.4z"/><path d="M9.2 8.6c-.3 2.4 3.4 6.4 6.3 6.2l1.2-1.5-2.3-1.2-.9.8c-.9-.4-2-1.4-2.4-2.4l.8-.9-1.2-2.2z"/>',
  gmail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.6 7l8.4 6.4L20.4 7"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

/* ---------- Image placeholders ----------
   Real photo lagane ke liye: <div class="ph" data-img="images/photo.jpg"></div> */
const personSVG = '<svg class="person" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="32" r="16" fill="#fff"/><path d="M12 100c0-24 17-40 38-40s38 16 38 40z" fill="#fff"/></svg>';
document.querySelectorAll('.ph').forEach(el => {
  const src = el.dataset.img;
  if (src) { el.style.backgroundImage = `url('${src}')`; el.classList.add('has-img'); }
  el.insertAdjacentHTML('beforeend', personSVG);
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
function setMenu(open) {
  if (!menuBtn || !nav) return;
  menuBtn.classList.toggle('open', open);
  nav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
if (menuBtn && nav) {
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.setAttribute('aria-controls', 'nav');
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1120) setMenu(false); });
}

/* ---------- Carousel arrows + drag to scroll ---------- */
document.querySelectorAll('.round-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const row = document.getElementById(btn.dataset.target);
    if (!row) return;
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 5;
    row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + row.clientWidth * 0.8, behavior: 'smooth' });
  });
});
if (canHover) {
  document.querySelectorAll('.cards-row').forEach(row => {
    let down = false, startX = 0, startLeft = 0, moved = false;
    row.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = row.scrollLeft;
    });
    window.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) { moved = true; row.classList.add('dragging'); }
      if (moved) row.scrollLeft = startLeft - dx;
    });
    const end = () => { if (!down) return; down = false; setTimeout(() => row.classList.remove('dragging'), 0); };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  });
}

/* ---------- Scroll reveal (staggered inside each group) ---------- */
const revealEls = [...document.querySelectorAll('.reveal')];
const groups = new Map();
revealEls.forEach(el => {
  const p = el.parentElement;
  const i = groups.get(p) || 0;
  groups.set(p, i + 1);
  el.style.setProperty('--d', Math.min(i, 8) * 0.08 + 's');
});
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('show'));
}

/* ---------- Count-up numbers (Projects page stats) ---------- */
function countUp(el) {
  const target = parseInt(el.textContent, 10);
  if (isNaN(target) || String(target) !== el.textContent.trim() || reduceMotion) return;
  const start = performance.now(), dur = 1100;
  el.textContent = '0';
  (function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  })(start);
}
const statNums = document.querySelectorAll('.stat b');
if (statNums.length && 'IntersectionObserver' in window) {
  const so = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { countUp(e.target); so.unobserve(e.target); } });
  }, { threshold: 0.6 });
  statNums.forEach(b => so.observe(b));
}

/* ---------- Scroll progress bar, sticky header, back-to-top, active link ---------- */
const bar = document.createElement('div');
bar.className = 'progress';
bar.setAttribute('aria-hidden', 'true');
bar.innerHTML = '<span></span>';
document.body.prepend(bar);
const barFill = bar.firstChild;

const toTop = document.createElement('button');
toTop.className = 'to-top';
toTop.type = 'button';
toTop.setAttribute('aria-label', 'Back to top');
toTop.innerHTML = icon('arrow');
document.body.appendChild(toTop);
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

const header = document.getElementById('header');
const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"]:not(.btn)')];
const linkTargets = sectionLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  barFill.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  if (header) header.classList.toggle('scrolled', y > 24);
  toTop.classList.toggle('show', y > 600);
  if (linkTargets.length) {
    let cur = linkTargets[0];
    linkTargets.forEach(s => { if (s.offsetTop <= y + 120) cur = s; });
    sectionLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur.id));
  }
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

/* ---------- Mouse effects (desktop only): hero parallax + card spotlight ---------- */
if (canHover && !reduceMotion) {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => { hero.style.setProperty('--px', 0); hero.style.setProperty('--py', 0); });
  }
  document.querySelectorAll('.icard, .pcard, .prow, .phase, .stat').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      el.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

/* ---------- Social / contact links (driven by the CONTACT block at the top) ---------- */
document.querySelectorAll('[data-social]').forEach(a => {
  const c = CONTACT[a.dataset.social];
  if (c && c.url) {
    a.setAttribute('href', c.url);
    if (/^(mailto:|tel:)/i.test(c.url)) { a.removeAttribute('target'); a.removeAttribute('rel'); }
    a.classList.remove('is-empty');
  }
  if (a.getAttribute('href')) a.classList.remove('is-empty');
  a.addEventListener('click', e => { if (!a.getAttribute('href')) e.preventDefault(); });
});
document.querySelectorAll('[data-social-id]').forEach(el => {
  const c = CONTACT[el.dataset.socialId];
  if (c && c.id) el.textContent = c.id;
});

/* ---------- Typewriter heading (home hero) ----------
   Har letter pehle se layout mein hota hai (hidden), isliye typing ke dauran page hilta nahi. */
(function typewriter() {
  const h1 = document.querySelector('.hero .hero-text h1');
  if (!h1 || reduceMotion) return;
  const full = h1.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  h1.setAttribute('aria-label', full);
  const chars = [];
  (function walk(node) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); chars.push(null); return; }
          const w = document.createElement('span');
          w.className = 'tw-w';
          [...part].forEach(ch => {
            const c = document.createElement('span');
            c.className = 'tw-c';
            c.setAttribute('aria-hidden', 'true');
            c.textContent = ch;
            w.appendChild(c); chars.push(c);
          });
          frag.appendChild(w);
        });
        node.replaceChild(frag, n);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  })(h1);
  h1.classList.add('typing');
  let i = 0, prev = null;
  const speed = c => (c && /[.,]/.test(c.textContent) ? 260 : 62 + Math.random() * 38);
  function step() {
    if (i >= chars.length) {
      setTimeout(() => { if (prev) prev.classList.remove('tw-last'); h1.classList.remove('typing'); }, 2600);
      return;
    }
    const c = chars[i++];
    if (c) {
      c.classList.add('tw-on');
      if (prev) prev.classList.remove('tw-last');
      c.classList.add('tw-last'); prev = c;
    }
    setTimeout(step, c ? speed(c) : 90);
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(step, 650));
})();

/* ---------- Hero photo / video carousel (inner pages) ---------- */
document.querySelectorAll('.hero-bg').forEach(bg => {
  const slides = [...bg.querySelectorAll('.hero-slide')];
  slides.forEach(s => {
    if (s === slides[0] && s.dataset.img) s.style.backgroundImage = `url('${s.dataset.img}')`;
    if (s.dataset.pos) s.style.backgroundPosition = s.dataset.pos;
    if (s.dataset.video) {
      const v = document.createElement('video');
      v.dataset.src = s.dataset.video; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.addEventListener('error', () => v.remove());
      s.appendChild(v);
    }
  });
  let i = 0, timer;
  const show = n => {
    slides[i].classList.remove('on'); const ov = slides[i].querySelector('video'); if (ov) ov.pause();
    i = (n + slides.length) % slides.length; slides[i].classList.add('on'); if (slides[i].dataset.img && !slides[i].style.backgroundImage) slides[i].style.backgroundImage = `url('${slides[i].dataset.img}')`;
    const v = slides[i].querySelector('video'); if (v) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    dots && [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
  };
  let dots = null;
  if (slides.length > 1) {
    dots = document.createElement('div'); dots.className = 'hero-dots';
    slides.forEach((_, k) => { const b = document.createElement('button'); b.setAttribute('aria-label', 'Slide ' + (k + 1)); b.onclick = () => { show(k); restart(); }; dots.appendChild(b); });
    bg.parentElement.appendChild(dots);
    const restart = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => show(i + 1), 6000); };
    restart();
  }
  slides[0].classList.add('on'); i = 0; dots && dots.children[0].classList.add('on');
  const v0 = slides[0].querySelector('video'); if (v0) { if (!v0.src) v0.src = v0.dataset.src; v0.play().catch(() => {}); }
});


/* Read more <-> Read less */
document.querySelectorAll('details.more').forEach(d => {
  const s = d.querySelector('summary'); if (!s) return; const label = s.textContent;
  d.addEventListener('toggle', () => { s.textContent = d.open ? 'Read less' : label; });
});
/* partner flip cards: tap to flip on touch devices */
document.querySelectorAll('.pflip').forEach(c => {
  c.addEventListener('click', () => c.classList.toggle('on'));
  c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('on'); } });
});

/* ---------- Lazy-load card / story background photos ---------- */
(function(){
  const els=[...document.querySelectorAll('[data-bg]')];
  const load=e=>{e.style.backgroundImage="url('"+e.dataset.bg+"')";e.removeAttribute('data-bg');};
  if(!('IntersectionObserver' in window)){els.forEach(load);return;}
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){load(en.target);io.unobserve(en.target);}}),{rootMargin:'400px 0px'});
  els.forEach(e=>io.observe(e));
})();

/* ---------- Contact cards: colour-fill on press (phones, tablets, narrow windows) ---------- */
(function(){
  const cards=[...document.querySelectorAll('.ch')]; if(!cards.length) return;
  cards.forEach(a=>{
    let t;
    const on=()=>{clearTimeout(t);a.classList.add('tap');};
    const off=d=>{clearTimeout(t);t=setTimeout(()=>a.classList.remove('tap'),d);};
    a.addEventListener('pointerdown',e=>{ if(e.pointerType!=='mouse') on(); });
    a.addEventListener('touchstart',on,{passive:true});
    ['pointerup','touchend'].forEach(ev=>a.addEventListener(ev,()=>off(1200),{passive:true}));
    ['pointercancel','touchcancel'].forEach(ev=>a.addEventListener(ev,()=>off(0),{passive:true}));
    a.addEventListener('click',e=>{
      const small=window.matchMedia('(max-width:1000px), (hover:none), (pointer:coarse)').matches;
      if(!small||a.dataset.go) return;
      const url=a.getAttribute('href'); if(!url) return;
      e.preventDefault(); on();
      setTimeout(()=>{
        if(/^mailto:|^tel:/i.test(url)){location.href=url;}
        else{const w=window.open(url,'_blank'); if(w){try{w.opener=null;}catch(_){}} else location.href=url;}
        off(1200);
      },550);
    });
  });
})();
