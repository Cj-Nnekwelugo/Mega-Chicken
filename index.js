/* =========================================================
   MEGA CHICKEN — Sentiment & Brand Analysis
   index.js — charts, gauges, nav, accordion
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- ghost numerals (derived from each section's eyebrow) ---------- */
  document.querySelectorAll('.section').forEach(section => {
    const eyebrow = section.querySelector('.section__eyebrow');
    if (!eyebrow) return;
    const match = eyebrow.textContent.match(/^(\d+)/);
    if (!match) return;
    const ghost = document.createElement('span');
    ghost.className = 'section__ghost';
    ghost.setAttribute('aria-hidden', 'true');
    ghost.textContent = match[1];
    section.insertBefore(ghost, section.firstChild);
  });

  /* ---------- scroll-reveal for cards, charts, tables, etc. ---------- */
  const revealTargets = document.querySelectorAll('[data-reveal]');
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      // stagger siblings that share a parent and reveal together
      const siblings = Array.from(el.parentElement.children).filter(c => c.hasAttribute && c.hasAttribute('data-reveal'));
      const idx = siblings.indexOf(el);
      el.style.transitionDelay = Math.min(idx, 4) * 90 + 'ms';
      el.classList.add('in-view');
      revealIO.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealTargets.forEach(el => revealIO.observe(el));

  /* ---------- cover cursor spotlight ---------- */
  const cover = document.getElementById('cover');
  const spotlight = document.getElementById('coverSpotlight');
  if (cover && spotlight) {
    cover.addEventListener('pointermove', (e) => {
      const rect = cover.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      cover.style.setProperty('--mx', x + '%');
      cover.style.setProperty('--my', y + '%');
    });
  }

  /* ---------- nav gets a subtle "scrolled" flag (used for style hooks) ---------- */
  const tocnav = document.getElementById('tocnav');
  window.addEventListener('scroll', () => {
    if (tocnav) tocnav.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  /* ---------- shared chart theme ---------- */
  const COLORS = {
    ivory: '#EEEAE0',
    muted: '#90939F',
    gold: '#D9A419',
    goldSoft: '#F0C55A',
    rust: '#C4472A',
    rustSoft: '#E07052',
    green: '#3E8A64',
    greenSoft: '#63B78C',
    line: '#2C2F38',
    panel2: '#20232C'
  };

  if (window.Chart) {
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = COLORS.muted;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.boxWidth = 8;
  }

  const gridOpt = { color: COLORS.line, drawBorder: false };

  /* ---------- 1. Sentiment donut ---------- */
  const donutEl = document.getElementById('sentimentDonut');
  if (donutEl) {
    new Chart(donutEl, {
      type: 'doughnut',
      data: {
        labels: ['Positive', 'Negative', 'Neutral'],
        datasets: [{
          data: [37, 32, 31],
          backgroundColor: [COLORS.green, COLORS.rust, COLORS.muted],
          borderColor: '#1B1E25',
          borderWidth: 4,
          hoverOffset: 6
        }]
      },
      options: {
        cutout: '68%',
        plugins: {
          legend: { position: 'bottom' },
          tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw}%` } }
        }
      }
    });
  }

  /* ---------- 2. Platform-wise stacked bar ---------- */
  const platformEl = document.getElementById('platformBar');
  if (platformEl) {
    new Chart(platformEl, {
      type: 'bar',
      data: {
        labels: ['TikTok', 'YouTube', 'Facebook', 'Instagram'],
        datasets: [
          { label: 'Positive', data: [11, 11, 8, 8], backgroundColor: COLORS.green },
          { label: 'Negative', data: [10, 6, 6, 11], backgroundColor: COLORS.rust },
          { label: 'Neutral', data: [4, 8, 11, 9], backgroundColor: COLORS.muted }
        ]
      },
      options: {
        responsive: true,
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, grid: gridOpt, ticks: { stepSize: 5 } }
        },
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  /* ---------- 3. Emotion bar ---------- */
  const emotionEl = document.getElementById('emotionBar');
  if (emotionEl) {
    const emoLabels = ['Trust/Loyalty', 'Frustration', 'Satisfaction', 'Anger', 'Disappointment', 'Happiness/Excitement', 'Disgust', 'Surprise'];
    const emoData = [15, 15, 12, 10, 10, 8, 6, 5];
    const emoColors = [COLORS.green, COLORS.rust, COLORS.greenSoft, COLORS.rustSoft, '#9B4A3A', COLORS.gold, '#7A4A6B', '#5B7FA6'];
    new Chart(emotionEl, {
      type: 'bar',
      data: {
        labels: emoLabels,
        datasets: [{ data: emoData, backgroundColor: emoColors, borderRadius: 6, maxBarThickness: 46 }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { autoSkip: false, maxRotation: 30, minRotation: 0 } },
          y: { grid: gridOpt, beginAtZero: true }
        }
      }
    });
  }

  /* ---------- 4. NER food-item bar (horizontal) ---------- */
  const nerEl = document.getElementById('nerBar');
  if (nerEl) {
    new Chart(nerEl, {
      type: 'bar',
      data: {
        labels: ['Jollof Rice', 'Burger', 'Chicken', 'Yamarita', 'Meat Pie', 'Pastries/Cake', 'Fried Rice', 'Cheese Burger', 'Beans', 'Egusi Soup'],
        datasets: [{
          data: [14, 13, 12, 6, 6, 5, 4, 3, 3, 2],
          backgroundColor: COLORS.gold,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: gridOpt, beginAtZero: true },
          y: { grid: { display: false } }
        }
      }
    });
  }

  /* ---------- 5. POS pie ---------- */
  const posEl = document.getElementById('posPie');
  if (posEl) {
    new Chart(posEl, {
      type: 'pie',
      data: {
        labels: ['Nouns', 'Adjectives', 'Verbs', 'Adverbs/Other'],
        datasets: [{
          data: [38, 29, 22, 11],
          backgroundColor: [COLORS.gold, COLORS.rust, COLORS.green, COLORS.muted],
          borderColor: '#1B1E25',
          borderWidth: 4
        }]
      },
      options: { plugins: { legend: { position: 'bottom' } } }
    });
  }

  /* ---------- 6. Top themes bar ---------- */
  const themesEl = document.getElementById('themesBar');
  if (themesEl) {
    new Chart(themesEl, {
      type: 'bar',
      data: {
        labels: ['Jollof Rice praise', 'Burger quality criticism', 'Brand loyalty / "the best"', 'Price/affordability', 'Food-safety incidents', 'Online ordering requests', 'Competitor comparisons', 'Facility/aesthetics', 'Pastries & cake', 'Portion-size disputes'],
        datasets: [{
          data: [14, 13, 15, 9, 9, 8, 7, 5, 5, 3],
          backgroundColor: COLORS.goldSoft,
          borderRadius: 6
        }]
      },
      options: {
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: gridOpt, beginAtZero: true },
          y: { grid: { display: false }, ticks: { autoSkip: false } }
        }
      }
    });
  }

  /* ---------- gauges (circular progress) ---------- */
  const CIRC = 2 * Math.PI * 70; // r=70
  const gauges = document.querySelectorAll('.gauge');
  const animatedGauges = new WeakSet();

  function animateGauge(gauge) {
    if (animatedGauges.has(gauge)) return;
    animatedGauges.add(gauge);
    const target = parseFloat(gauge.dataset.gauge) || 0;
    const fillCircle = gauge.querySelector('.gauge__fill');
    const numEl = gauge.querySelector('.num');
    fillCircle.style.strokeDasharray = CIRC;
    fillCircle.style.strokeDashoffset = CIRC;
    requestAnimationFrame(() => {
      const offset = CIRC - (target / 100) * CIRC;
      fillCircle.style.strokeDashoffset = offset;
    });
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      numEl.textContent = Math.round(eased * target);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- count-up numbers (dashboard mini stats) ---------- */
  const countEls = document.querySelectorAll('.num-count');
  const animatedCounts = new WeakSet();
  function animateCount(el) {
    if (animatedCounts.has(el)) return;
    animatedCounts.add(el);
    const target = parseFloat(el.dataset.count) || 0;
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(p * target);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('gauge')) animateGauge(entry.target);
        if (entry.target.classList.contains('num-count')) animateCount(entry.target);
      }
    });
  }, { threshold: 0.4 });

  gauges.forEach(g => revealObserver.observe(g));
  countEls.forEach(c => revealObserver.observe(c));

  /* ---------- scroll progress bar ---------- */
  const progressFill = document.getElementById('progressFill');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressFill) progressFill.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- nav active-section highlighting ---------- */
  const navLinks = Array.from(document.querySelectorAll('.tocnav__list a'));
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  // Inject label spans for the hover/active reveal (built from data-label)
  navLinks.forEach(link => {
    const label = link.dataset.label;
    if (label && !link.querySelector('span')) {
      const span = document.createElement('span');
      span.textContent = label;
      link.appendChild(span);
    }
  });

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = navLinks.find(l => l.getAttribute('href') === '#' + id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  sections.forEach(sec => navObserver.observe(sec));

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      navList.classList.toggle('open');
    });
    navLinks.forEach(link => {
      link.addEventListener('click', () => navList.classList.remove('open'));
    });
  }

  /* ---------- accordion ---------- */
  document.querySelectorAll('.acc-item').forEach(item => {
    const head = item.querySelector('.acc-head');
    const body = item.querySelector('.acc-body');
    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.acc-body').style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove('open');
        body.style.maxHeight = null;
      } else {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---------- back to top ---------- */
  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', () => {
      toTop.classList.toggle('visible', window.scrollY > 700);
    }, { passive: true });
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});