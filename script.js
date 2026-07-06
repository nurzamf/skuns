/* =========================================================
   SUKNS Portal Prototype — Shared Interactions
   Front-end demo only. No real search, auth, or backend calls.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Toast helper ---------- */
  const toastStack = document.querySelector('.toast-stack');
  function showToast(message) {
    if (!toastStack) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="dot"></span><span>${message}</span>`;
    toastStack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
  window.SUKNS_showToast = showToast;

  /* ---------- Header icon links -> toast simulation ---------- */
  document.querySelectorAll('[data-toast]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(el.getAttribute('data-toast'));
    });
  });

  /* ---------- Search dropdown panel ---------- */
  const searchTrigger = document.querySelector('.search-trigger');
  const searchPanel = document.querySelector('.search-panel');
  if (searchTrigger && searchPanel) {
    searchTrigger.addEventListener('click', () => {
      searchPanel.classList.toggle('open');
      if (searchPanel.classList.contains('open')) {
        searchPanel.querySelector('input')?.focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (!searchPanel.contains(e.target) && !searchTrigger.contains(e.target)) {
        searchPanel.classList.remove('open');
      }
    });
    const searchForm = searchPanel.querySelector('form');
    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = searchForm.querySelector('input').value.trim();
      showToast(q ? `Carian demo: "${q}" (paparan UI sahaja)` : 'Sila masukkan kata kunci carian.');
      searchPanel.classList.remove('open');
      searchForm.reset();
    });
  }

  /* ---------- Desktop dropdown menus (click support for touch) ---------- */
  document.querySelectorAll('.nav-item.has-dropdown > .nav-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const parent = btn.closest('.nav-item');
      const isOpen = parent.classList.contains('open');
      document.querySelectorAll('.nav-item.has-dropdown.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        e.preventDefault();
        parent.classList.add('open');
      }
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item.has-dropdown')) {
      document.querySelectorAll('.nav-item.has-dropdown.open').forEach(i => i.classList.remove('open'));
    }
  });

  /* ---------- Language dropdown ---------- */
  document.querySelectorAll('.lang-switch').forEach(btn => {
    // Wrap button in relative container
    const container = document.createElement('div');
    container.className = 'lang-container';
    btn.parentNode.insertBefore(container, btn);
    container.appendChild(btn);

    // Create dropdown panel
    const dropdown = document.createElement('div');
    dropdown.className = 'lang-dropdown-panel';
    dropdown.innerHTML = `
      <button class="lang-opt active" data-lang="ms">Bahasa Malaysia</button>
      <button class="lang-opt" data-lang="en">English</button>
    `;
    container.appendChild(dropdown);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
    });

    dropdown.querySelectorAll('.lang-opt').forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const selectedLang = opt.getAttribute('data-lang');
        const langText = opt.textContent;

        // Set all lang-switch span to selectedLang
        document.querySelectorAll('.lang-switch').forEach(switchBtn => {
          const span = switchBtn.querySelector('span');
          if (span) span.textContent = langText;
        });

        // Set active class
        document.querySelectorAll('.lang-opt').forEach(o => {
          if (o.getAttribute('data-lang') === selectedLang) {
            o.classList.add('active');
          } else {
            o.classList.remove('active');
          }
        });

        dropdown.classList.remove('show');
        showToast(selectedLang === 'en' ? 'Bahasa ditukar ke English (simulasi).' : 'Bahasa ditukar ke Bahasa Malaysia (simulasi).');
      });
    });
  });

  // Close dropdowns and accessibility panel on outside click
  document.addEventListener('click', (e) => {
    document.querySelectorAll('.lang-dropdown-panel.show').forEach(d => d.classList.remove('show'));
    if (!e.target.closest('.a11y-container')) {
      closeA11y();
    }
  });

  /* ---------- Accessibility Panel Setup & Interactivity ---------- */
  // Create A11y Panel
  const a11yPanel = document.createElement('div');
  a11yPanel.className = 'a11y-panel';
  a11yPanel.addEventListener('click', (e) => {
    e.stopPropagation();
  });
  a11yPanel.innerHTML = `
    <div class="a11y-header">
      <div class="a11y-title-wrap">
        <h2>Alat Kebolehcapaian</h2>
        <button class="a11y-reset-btn" title="Set semula semua tetapan">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 3v5h-5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M3 21v-5h5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
      <button class="a11y-close-btn" title="Tutup">
        <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
    
    <div class="a11y-grid">
      <button class="a11y-opt-btn" data-a11y="invert">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z" fill="currentColor"/></svg>
        </span>
        <span class="a11y-opt-label">Warna terbalik</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="monochrome">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M6 18L18 6M10 21L21 10M3 14L14 3"/></svg>
        </span>
        <span class="a11y-opt-label">Monokrom</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="dark-contrast">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor"/></svg>
        </span>
        <span class="a11y-opt-label">Kontra gelap</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="light-contrast">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
        </span>
        <span class="a11y-opt-label">Kontra cerah</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="low-sat">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20" stroke-dasharray="2 2"/></svg>
        </span>
        <span class="a11y-opt-label">Kepekatan rendah</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="high-sat">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12a10 10 0 0 0 20 0Z" fill="currentColor"/></svg>
        </span>
        <span class="a11y-opt-label">Kepekatan tinggi</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="highlight-links">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        </span>
        <span class="a11y-opt-label">Serlah pautan</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="highlight-headings">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 9v6M15 9v6M9 12h6"/></svg>
        </span>
        <span class="a11y-opt-label">Serlah tajuk</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="screen-reader">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </span>
        <span class="a11y-opt-label">Pembaca skrin</span>
      </button>
      
      <button class="a11y-opt-btn" data-a11y="reading-mode">
        <span class="a11y-opt-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h12"/></svg>
        </span>
        <span class="a11y-opt-label">Mod baca</span>
      </button>
    </div>
    
    <div class="a11y-adjusters">
      <div class="a11y-adjuster" data-adjust="scale">
        <span class="a11y-adj-label">Skala kandungan</span>
        <div class="a11y-adj-controls">
          <input type="range" min="80" max="150" value="100" class="a11y-slider">
          <span class="a11y-adj-val">100%</span>
          <button class="a11y-adj-btn btn-minus">—</button>
          <button class="a11y-adj-btn btn-plus">+</button>
        </div>
      </div>
      
      <div class="a11y-adjuster" data-adjust="font-size">
        <span class="a11y-adj-label">Saiz huruf</span>
        <div class="a11y-adj-controls">
          <input type="range" min="80" max="150" value="100" class="a11y-slider">
          <span class="a11y-adj-val">100%</span>
          <button class="a11y-adj-btn btn-minus">—</button>
          <button class="a11y-adj-btn btn-plus">+</button>
        </div>
      </div>
      
      <div class="a11y-adjuster" data-adjust="line-height">
        <span class="a11y-adj-label">Ketinggian garisan</span>
        <div class="a11y-adj-controls">
          <input type="range" min="100" max="250" value="150" step="10" class="a11y-slider">
          <span class="a11y-adj-val">100%</span>
          <button class="a11y-adj-btn btn-minus">—</button>
          <button class="a11y-adj-btn btn-plus">+</button>
        </div>
      </div>
      
      <div class="a11y-adjuster" data-adjust="letter-spacing">
        <span class="a11y-adj-label">Jarak huruf</span>
        <div class="a11y-adj-controls">
          <input type="range" min="100" max="200" value="100" step="10" class="a11y-slider">
          <span class="a11y-adj-val">100%</span>
          <button class="a11y-adj-btn btn-minus">—</button>
          <button class="a11y-adj-btn btn-plus">+</button>
        </div>
      </div>
    </div>
  `;

  // Helper to color slide progression tracks
  function updateSliderTrack(slider) {
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value);
    const percentage = ((val - min) / (max - min)) * 100;
    slider.style.background = `linear-gradient(to right, #2563eb ${percentage}%, #e2e8f0 ${percentage}%)`;
  }

  // Toggle state map
  const toggles = {
    invert: {
      active: false,
      apply(active) {
        document.documentElement.classList.toggle('a11y-invert', active);
      }
    },
    monochrome: {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-monochrome', active);
      }
    },
    'dark-contrast': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-dark-contrast', active);
        if (active && toggles['light-contrast'].active) {
          setToggleState('light-contrast', false);
        }
      }
    },
    'light-contrast': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-light-contrast', active);
        if (active && toggles['dark-contrast'].active) {
          setToggleState('dark-contrast', false);
        }
      }
    },
    'low-sat': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-low-sat', active);
        if (active && toggles['high-sat'].active) {
          setToggleState('high-sat', false);
        }
      }
    },
    'high-sat': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-high-sat', active);
        if (active && toggles['low-sat'].active) {
          setToggleState('low-sat', false);
        }
      }
    },
    'highlight-links': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-highlight-links', active);
      }
    },
    'highlight-headings': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-highlight-headings', active);
      }
    },
    'screen-reader': {
      active: false,
      apply(active) {
        if (!active && 'speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      }
    },
    'reading-mode': {
      active: false,
      apply(active) {
        document.body.classList.toggle('a11y-reading-mode', active);
      }
    }
  };

  function setToggleState(key, active) {
    const t = toggles[key];
    t.active = active;
    const btn = a11yPanel.querySelector(`[data-a11y="${key}"]`);
    if (btn) {
      btn.classList.toggle('active', active);
    }
    t.apply(active);
  }

  // Bind toggle option clicks
  a11yPanel.querySelectorAll('.a11y-opt-btn').forEach(btn => {
    const key = btn.getAttribute('data-a11y');
    btn.addEventListener('click', () => {
      setToggleState(key, !toggles[key].active);
    });
  });

  // Screen reader voice interaction on page text element click
  document.addEventListener('click', (e) => {
    if (!toggles['screen-reader'].active) return;
    if (e.target.closest('.a11y-panel') || e.target.closest('.lang-dropdown-panel')) return;

    const readable = e.target.closest('p, h1, h2, h3, h4, a, button, td, th, li');
    if (readable) {
      const text = readable.innerText || readable.textContent;
      if (text.trim() && 'speechSynthesis' in window) {
        e.preventDefault();
        const utterance = new SpeechSynthesisUtterance(text);
        // Detect Malay keywords to select optimal speech synthesis locale
        utterance.lang = 'ms-MY';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      }
    }
  });

  // Adjusters logic
  const adjusters = {
    scale: {
      min: 80,
      max: 150,
      default: 100,
      current: 100,
      apply(val) {
        // Zoom-based page scaling fallback to CSS properties
        document.body.style.zoom = (val / 100);
      }
    },
    'font-size': {
      min: 80,
      max: 150,
      default: 100,
      current: 100,
      apply(val) {
        document.body.style.setProperty('--a11y-font-size', (15 * (val / 100)) + 'px');
      }
    },
    'line-height': {
      min: 100,
      max: 200,
      default: 100,
      current: 100,
      apply(val) {
        // Map 100% - 200% slider value to 1.5 - 2.5 line-height CSS property
        const lh = 1.5 + ((val - 100) / 100);
        document.body.style.setProperty('--a11y-line-height', lh);
      }
    },
    'letter-spacing': {
      min: 100,
      max: 200,
      default: 100,
      current: 100,
      apply(val) {
        const spacing = val === 100 ? 'normal' : ((val - 100) / 25) + 'px';
        document.body.style.setProperty('--a11y-letter-spacing', spacing);
      }
    }
  };

  function updateAdjusterUI(key) {
    const adj = adjusters[key];
    const el = a11yPanel.querySelector(`[data-adjust="${key}"]`);
    if (!el) return;
    const slider = el.querySelector('.a11y-slider');
    const valLabel = el.querySelector('.a11y-adj-val');
    
    slider.value = adj.current;
    valLabel.textContent = adj.current + '%';
    
    updateSliderTrack(slider);
    adj.apply(adj.current);
  }

  // Wire up adjusters input and plus/minus steps
  Object.keys(adjusters).forEach(key => {
    const adj = adjusters[key];
    const el = a11yPanel.querySelector(`[data-adjust="${key}"]`);
    if (!el) return;
    const slider = el.querySelector('.a11y-slider');
    const minusBtn = el.querySelector('.btn-minus');
    const plusBtn = el.querySelector('.btn-plus');

    slider.addEventListener('input', () => {
      adj.current = parseInt(slider.value);
      updateAdjusterUI(key);
    });

    minusBtn.addEventListener('click', () => {
      adj.current = Math.max(adj.min, adj.current - 10);
      updateAdjusterUI(key);
    });

    plusBtn.addEventListener('click', () => {
      adj.current = Math.min(adj.max, adj.current + 10);
      updateAdjusterUI(key);
    });

    updateAdjusterUI(key);
  });

  // Reset button logic
  a11yPanel.querySelector('.a11y-reset-btn').addEventListener('click', () => {
    Object.keys(toggles).forEach(key => {
      setToggleState(key, false);
    });
    Object.keys(adjusters).forEach(key => {
      adjusters[key].current = adjusters[key].default;
      updateAdjusterUI(key);
    });
    showToast('Semua tetapan kebolehcapaian telah ditetapkan semula.');
  });

  // Open & close interactions
  function openA11y() {
    a11yPanel.classList.add('show');
  }
  function closeA11y() {
    a11yPanel.classList.remove('show');
  }

  a11yPanel.querySelector('.a11y-close-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    closeA11y();
  });

  /* ---------- Accessibility triggers ---------- */
  document.querySelectorAll('.a11y-btn').forEach(btn => {
    // Wrap button in relative container
    const container = document.createElement('div');
    container.className = 'a11y-container';
    btn.parentNode.insertBefore(container, btn);
    container.appendChild(btn);

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const isCurrentlyOpenHere = a11yPanel.classList.contains('show') && a11yPanel.parentNode === container;
      if (isCurrentlyOpenHere) {
        closeA11y();
      } else {
        container.appendChild(a11yPanel);
        // Force layout reflow
        a11yPanel.offsetHeight;
        openA11y();
      }
    });
  });

  /* ---------- Mobile off-canvas menu ---------- */
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileClose = document.querySelector('.mobile-nav-close');
  const scrim = document.querySelector('.overlay-scrim');

  function openMobileNav() {
    mobileNav?.classList.add('open');
    scrim?.classList.add('open');
    mobileToggle?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    mobileNav?.classList.remove('open');
    scrim?.classList.remove('open');
    mobileToggle?.classList.remove('open');
    document.body.style.overflow = '';
  }
  mobileToggle?.addEventListener('click', () => {
    mobileNav?.classList.contains('open') ? closeMobileNav() : openMobileNav();
  });
  mobileClose?.addEventListener('click', closeMobileNav);
  scrim?.addEventListener('click', closeMobileNav);

  document.querySelectorAll('.mobile-nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const submenu = btn.nextElementSibling;
      submenu?.classList.toggle('open');
    });
  });

  /* ---------- Ripple effect on buttons ---------- */
  document.querySelectorAll('.btn-primary, .btn-filter, .btn-clear, .slider-btn, .chatbot-launcher').forEach(btn => {
    const computedPosition = window.getComputedStyle(btn).position;
    if (computedPosition === 'static') {
      btn.style.position = 'relative';
    }
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', function (e) {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${(e.clientX ?? rect.left + rect.width / 2) - rect.left - size / 2}px`;
      ripple.style.top = `${(e.clientY ?? rect.top + rect.height / 2) - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal, .service-card, .news-card');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('revealed'));
  }

  /* ---------- Generic image carousel/slider ---------- */
  document.querySelectorAll('[data-slider]').forEach(slider => {
    const track = slider.querySelector('.slider-slides');
    const originalSlides = Array.from(slider.querySelectorAll('.slider-slides img'));
    if (originalSlides.length === 0) return;

    // Clone last slide and prepend it, clone first slide and append it
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);
    
    // Add clones to the track
    track.appendChild(firstClone);
    track.insertBefore(lastClone, originalSlides[0]);
    
    // Get all slides including clones
    let slides = slider.querySelectorAll('.slider-slides img');
    const prevBtn = slider.querySelector('[data-slide-prev]');
    const nextBtn = slider.querySelector('[data-slide-next]');
    
    // Start with the second slide (which is index 2 in our modified array: [lastClone, A, B, C, firstClone])
    let index = 2;
    let isTransitioning = false;
    
    function update(hasTransition = true) {
      if (hasTransition) {
        track.style.transition = 'transform 600ms cubic-bezier(0.25, 1, 0.5, 1)';
      } else {
        track.style.transition = 'none';
      }
      
      // Calculate active index for visual highlighting (classes/scaling/opacity)
      let activeIdx = index;
      if (index === 0) activeIdx = slides.length - 2;
      else if (index === slides.length - 1) activeIdx = 1;
      
      // Total item width = 70% width + 2% gap = 72%
      track.style.transform = `translateX(calc(15% - ${index * 72}%))`;
      
      slides.forEach((slide, i) => {
        if (i === activeIdx) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });
    }
    
    // Transition end handler for infinite wrap-around
    track.addEventListener('transitionend', () => {
      isTransitioning = false;
      if (index === 0) {
        index = slides.length - 2;
        update(false);
      } else if (index === slides.length - 1) {
        index = 1;
        update(false);
      }
    });
    
    // Initialize positioning without transition
    update(false);

    let autoplay;
    function startAutoplay() {
      autoplay = setInterval(() => {
        if (isTransitioning) return;
        isTransitioning = true;
        index++;
        update(true);
      }, 20000); // 20 seconds loop
    }
    
    function resetAutoplay() {
      clearInterval(autoplay);
      startAutoplay();
    }

    nextBtn?.addEventListener('click', () => {
      if (isTransitioning) return;
      isTransitioning = true;
      index++;
      update(true);
      resetAutoplay();
    });
    
    prevBtn?.addEventListener('click', () => {
      if (isTransitioning) return;
      isTransitioning = true;
      index--;
      update(true);
      resetAutoplay();
    });
    
    startAutoplay();
    
    slider.addEventListener('mouseenter', () => clearInterval(autoplay));
    slider.addEventListener('mouseleave', () => startAutoplay());
  });

  /* ---------- AI Chatbot widget ---------- */
  const chatLauncher = document.querySelector('.chatbot-launcher');
  const chatPanel = document.querySelector('.chatbot-panel');
  const chatClose = document.querySelector('.chatbot-close');
  const chatForm = document.querySelector('.chatbot-foot');
  const chatBody = document.querySelector('.chatbot-body');

  chatLauncher?.addEventListener('click', () => {
    chatPanel?.classList.toggle('open');
  });
  chatClose?.addEventListener('click', () => chatPanel?.classList.remove('open'));

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = chatForm.querySelector('input');
    const value = input.value.trim();
    if (!value) return;
    const userRow = document.createElement('div');
    userRow.className = 'chatbot-msg user-row';
    userRow.innerHTML = `<div class="chatbot-bubble user">${escapeHtml(value)}</div>`;
    chatBody.appendChild(userRow);
    input.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      const botRow = document.createElement('div');
      botRow.className = 'chatbot-msg';
      botRow.innerHTML = `
        <div class="chatbot-avatar">NS</div>
        <div>
          <div class="chatbot-bubble">Ini ialah demo antara muka sahaja. Perpatih@NS sebenar belum disambungkan dalam prototaip ini.</div>
          <div class="chatbot-time">Just now</div>
        </div>`;
      chatBody.appendChild(botRow);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 500);
  });

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ---------- News listing: filter, clear, pagination (front-end demo only) ---------- */
  const newsTable = document.querySelector('.news-table tbody');
  if (newsTable) {
    const rows = Array.from(newsTable.querySelectorAll('tr'));
    const searchInput = document.querySelector('.search-filter-group input');
    const filterBtn = document.querySelector('.btn-filter');
    const clearBtn = document.querySelector('.btn-clear');
    const pageSizeBtn = document.querySelector('.page-size-select');
    const paginationControls = document.querySelector('.pagination-controls');
    const rangeLabel = document.querySelector('.pagination-range');
    let pageSize = 10;
    let currentPage = 1;

    function applyFilter() {
      const term = (searchInput?.value || '').trim().toLowerCase();
      let visibleRows = rows;
      rows.forEach(r => r.style.display = '');
      if (term) {
        visibleRows = rows.filter(r => r.textContent.toLowerCase().includes(term));
        rows.forEach(r => {
          r.style.display = visibleRows.includes(r) ? '' : 'none';
        });
      }
      renderPagination(visibleRows);
    }

    function renderPagination(filteredRows) {
      const total = filteredRows.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      if (currentPage > totalPages) currentPage = totalPages;

      filteredRows.forEach((r, i) => {
        const page = Math.floor(i / pageSize) + 1;
        r.style.display = page === currentPage ? '' : 'none';
      });

      if (paginationControls) {
        paginationControls.innerHTML = '';
        for (let p = 1; p <= totalPages; p++) {
          const b = document.createElement('button');
          b.textContent = p;
          if (p === currentPage) b.classList.add('active');
          b.addEventListener('click', () => {
            currentPage = p;
            applyFilter();
          });
          paginationControls.appendChild(b);
        }
      }
      if (rangeLabel) {
        const start = total === 0 ? 0 : (currentPage - 1) * pageSize + 1;
        const end = Math.min(currentPage * pageSize, total);
        rangeLabel.textContent = `Memaparkan ${start}-${end} daripada ${total} rekod`;
      }
    }

    filterBtn?.addEventListener('click', () => {
      currentPage = 1;
      applyFilter();
      showToast('Penapis carian digunakan (demo).');
    });
    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        currentPage = 1;
        applyFilter();
      }
    });
    clearBtn?.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentPage = 1;
      applyFilter();
      showToast('Penapis carian dikosongkan.');
    });

    pageSizeBtn?.addEventListener('click', () => {
      const sizes = [10, 25, 50];
      const currentIndex = sizes.indexOf(pageSize);
      pageSize = sizes[(currentIndex + 1) % sizes.length];
      pageSizeBtn.querySelector('.page-size-value').textContent = pageSize;
      currentPage = 1;
      applyFilter();
    });

    rows.forEach(row => {
      row.addEventListener('click', () => {
        const href = row.getAttribute('data-href');
        if (href) window.location.href = href;
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const href = row.getAttribute('data-href');
          if (href) window.location.href = href;
        }
      });
    });

    applyFilter();
  }

  /* ---------- Portal Home Search Interaction ---------- */
  const portalSearchInput = document.getElementById('portal-search-input');
  const portalSearchBtn = document.getElementById('portal-search-btn');
  const popularTags = document.querySelectorAll('.popular-tag');
  const serviceCards = document.querySelectorAll('.services-grid .service-card');
  const servicesGrid = document.querySelector('.services-grid');

  if (portalSearchInput && servicesGrid) {
    // Create a "No Results" message element
    const noResultsMsg = document.createElement('div');
    noResultsMsg.className = 'no-results-msg';
    noResultsMsg.style.cssText = 'grid-column: 1 / -1; text-align: center; padding: 40px 20px; color: var(--grey-text); font-weight: 500; font-size: 15px; display: none;';
    noResultsMsg.innerHTML = `
      <p>Tiada perkhidmatan ditemui untuk carian berkenaan.</p>
      <button class="a11y-reset-btn" id="reset-search-btn" style="margin: 12px auto 0; background: var(--red-primary); color: white; border: none; padding: 8px 16px; border-radius: 6px; font-weight: 600; display: block; cursor: pointer;">Set Semula</button>
    `;
    servicesGrid.appendChild(noResultsMsg);

    const performSearch = (query) => {
      const term = (query || '').trim().toLowerCase();
      let matchedCount = 0;

      serviceCards.forEach(card => {
        const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
        
        // Custom short matches for popular terms to make them feel 100% functional
        let match = false;
        if (term === 'cukai e-tanah') {
          match = title.includes('cukai') || desc.includes('tanah') || title.includes('digital') || desc.includes('sistem');
        } else if (term === 'rumah harapan') {
          match = title.includes('bantuan') || desc.includes('skim') || desc.includes('bantuan');
        } else if (term === 'biasiswa yayasan ns') {
          match = title.includes('bantuan') || desc.includes('skim') || desc.includes('kelayakan');
        } else if (term === 'aduan') {
          match = title.includes('aduan') || desc.includes('aduan');
        } else {
          match = !term || title.includes(term) || desc.includes(term);
        }

        if (match) {
          card.style.display = 'flex';
          card.classList.add('revealed');
          matchedCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (matchedCount === 0) {
        noResultsMsg.style.display = 'block';
      } else {
        noResultsMsg.style.display = 'none';
      }

      // Smooth scroll to Akses Pantas section
      const targetSection = document.getElementById('akses-pantas');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    portalSearchBtn?.addEventListener('click', () => {
      performSearch(portalSearchInput.value);
    });

    portalSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        performSearch(portalSearchInput.value);
      }
    });

    document.getElementById('reset-search-btn')?.addEventListener('click', () => {
      portalSearchInput.value = '';
      performSearch('');
    });

    popularTags.forEach(tag => {
      tag.addEventListener('click', () => {
        const tagText = tag.textContent.trim();
        portalSearchInput.value = tagText;
        performSearch(tagText);
      });
    });
  }

  /* ---------- Social Section Carousel Interaction ---------- */
  const socialCarousel = document.getElementById('social-carousel');
  const socialTrack = document.getElementById('social-track');
  const socialPrevBtn = document.getElementById('social-carousel-prev');
  const socialNextBtn = document.getElementById('social-carousel-next');

  if (socialCarousel && socialTrack) {
    const originalCards = Array.from(socialTrack.querySelectorAll('.social-card'));
    if (originalCards.length > 0) {
      const cloneCount = Math.min(4, originalCards.length);
      
      // Clear track and rebuild with clones
      socialTrack.innerHTML = '';
      
      // Clones to prepend (from end of array)
      const prependClones = originalCards.slice(-cloneCount).map(card => card.cloneNode(true));
      prependClones.forEach(clone => {
        clone.classList.add('social-clone');
        socialTrack.appendChild(clone);
      });
      
      // Original cards
      originalCards.forEach(card => {
        socialTrack.appendChild(card);
      });
      
      // Clones to append (from start of array)
      const appendClones = originalCards.slice(0, cloneCount).map(card => card.cloneNode(true));
      appendClones.forEach(clone => {
        clone.classList.add('social-clone');
        socialTrack.appendChild(clone);
      });
      
      let currentIndex = cloneCount;
      let isTransitioning = false;
      
      function getCardWidth() {
        const firstCard = socialTrack.querySelector('.social-card');
        return firstCard ? firstCard.getBoundingClientRect().width : 320;
      }
      
      function getGap() {
        return 16; // gap in pixels
      }
      
      function updatePosition(animate = true) {
        const width = getCardWidth();
        const gap = getGap();
        const offset = currentIndex * (width + gap);
        
        if (animate) {
          socialTrack.style.transition = 'transform 600ms cubic-bezier(0.25, 1, 0.5, 1)';
        } else {
          socialTrack.style.transition = 'none';
        }
        
        socialTrack.style.transform = `translateX(-${offset}px)`;
      }
      
      socialTrack.addEventListener('transitionend', () => {
        isTransitioning = false;
        if (currentIndex >= originalCards.length + cloneCount) {
          currentIndex = cloneCount;
          updatePosition(false);
        } else if (currentIndex < cloneCount) {
          currentIndex = originalCards.length + cloneCount - 1;
          updatePosition(false);
        }
      });
      
      socialPrevBtn?.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex--;
        updatePosition(true);
        resetAutoplay();
      });
      
      socialNextBtn?.addEventListener('click', () => {
        if (isTransitioning) return;
        isTransitioning = true;
        currentIndex++;
        updatePosition(true);
        resetAutoplay();
      });
      
      window.addEventListener('resize', () => {
        updatePosition(false);
      });
      
      // Initial positioning
      setTimeout(() => {
        updatePosition(false);
      }, 50);
      
      // Autoplay
      let autoplayInterval;
      function startAutoplay() {
        autoplayInterval = setInterval(() => {
          if (isTransitioning) return;
          isTransitioning = true;
          currentIndex++;
          updatePosition(true);
        }, 6000);
      }
      
      function resetAutoplay() {
        clearInterval(autoplayInterval);
        startAutoplay();
      }
      
      startAutoplay();
      
      socialCarousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
      socialCarousel.addEventListener('mouseleave', () => startAutoplay());
    }
  }

});
