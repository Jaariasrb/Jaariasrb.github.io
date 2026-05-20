/* =========================================================
   Javier Arias — Portfolio JS
   Theme toggle · scroll reveal · project filter · timeline
   ========================================================= */

(function () {
  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  const stored = localStorage.getItem('ja-theme');
  if (stored) {
    root.setAttribute('data-theme', stored);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (current === 'light') {
        root.removeAttribute('data-theme');
      } else {
        root.setAttribute('data-theme', 'dark');
      }
      localStorage.setItem('ja-theme', current);
    });
  }

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 8) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal, .tl-item, .fw-item, .stack-card');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Language bars ---------- */
  const langBars = document.querySelectorAll('.lang-bar-fill');
  if ('IntersectionObserver' in window && langBars.length) {
    const io2 = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const w = e.target.getAttribute('data-w') || 0;
          requestAnimationFrame(() => {
            e.target.style.width = w + '%';
          });
          io2.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    langBars.forEach((b) => io2.observe(b));
  } else {
    langBars.forEach((b) => (b.style.width = (b.getAttribute('data-w') || 0) + '%'));
  }

  /* ---------- Project filter ---------- */
  const chips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('[data-cat]'); // includes featured + grid cards
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chips.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      const filter = chip.getAttribute('data-filter');
      cards.forEach((card) => {
        const cats = (card.getAttribute('data-cat') || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        if (match) {
          card.classList.remove('hidden');
          // gentle re-enter
          card.style.opacity = '0';
          card.style.transform = 'translateY(8px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 300ms ease, transform 300ms ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ---------- Smooth scroll w/ nav offset ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Active section indicator in nav ---------- */
  const navMap = {};
  document.querySelectorAll('.nav-links a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href').slice(1);
    if (id) navMap[id] = a;
  });
  const sectionEls = Object.keys(navMap)
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sectionEls.length) {
    const ioSec = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          Object.values(navMap).forEach((a) => a.classList.remove('is-current'));
          const link = navMap[e.target.id];
          if (link) link.classList.add('is-current');
        }
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    sectionEls.forEach((el) => ioSec.observe(el));
  }

  /* ---------- Cursor-following glow on featured-project ---------- */
  document.querySelectorAll('.featured-project, .contact-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById('scrollProgress');
  if (progress) {
    const updateProgress = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      progress.style.width = pct + '%';
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* ---------- "in-view" class on sections (drives eyebrow + title underline) ---------- */
  if ('IntersectionObserver' in window) {
    const ioInView = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          ioInView.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.05 });
    document.querySelectorAll('section, header.hero').forEach((s) => ioInView.observe(s));
  } else {
    document.querySelectorAll('section, header.hero').forEach((s) => s.classList.add('in-view'));
  }

  /* ---------- Tweaks panel ---------- */
  const tweaks = Object.assign({
    palette: 'blue',
    density: 'standard',
    portrait: 'frame'
  }, window.__TWEAKS || {});

  const applyTweaks = (t) => {
    if (t.palette) root.setAttribute('data-palette', t.palette);
    if (t.density) root.setAttribute('data-density', t.density);
    if (t.portrait) root.setAttribute('data-portrait', t.portrait);
  };
  applyTweaks(tweaks);

  const panel = document.getElementById('tweaksPanel');
  const closeBtn = document.getElementById('tweaksClose');

  const syncActive = () => {
    document.querySelectorAll('.tweaks-radio').forEach((group) => {
      const key = group.getAttribute('data-key');
      const current = tweaks[key];
      group.querySelectorAll('button').forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-value') === current);
      });
    });
  };
  syncActive();

  document.querySelectorAll('.tweaks-radio button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.tweaks-radio');
      const key = group.getAttribute('data-key');
      const value = btn.getAttribute('data-value');
      tweaks[key] = value;
      applyTweaks(tweaks);
      syncActive();
      try {
        window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: value } }, '*');
      } catch (_) {}
    });
  });

  // Edit mode protocol — listener FIRST, then announce
  window.addEventListener('message', (ev) => {
    const data = ev.data || {};
    if (data.type === '__activate_edit_mode') {
      panel.classList.add('is-open');
    } else if (data.type === '__deactivate_edit_mode') {
      panel.classList.remove('is-open');
    }
  });
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      panel.classList.remove('is-open');
      try { window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); } catch (_) {}
    });
  }
  try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (_) {}
})();
