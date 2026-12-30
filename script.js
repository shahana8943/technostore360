/* ==========================================================================
   TECHNOSTORE360 — INTERACTIVE HERO & ECOSYSTEM CONTROLLER
   ========================================================================== */

(function () {
  'use strict';

  const BRAND_INFO = {
    google: {
      name: 'Google Workspace',
      badge: 'Email & Collaboration',
      summary: 'Enterprise cloud productivity with custom business email, shared drives, real-time docs, and HD video meetings.',
      features: [
        'Custom @company.com Gmail with 99.9% uptime SLA',
        'Shared Google Drive storage & zero-trust DLP controls',
        'Google Meet HD conferencing & Gemini AI productivity add-ons',
      ],
      priceHint: 'Starting ₹136 / user / mo',
    },
    microsoft: {
      name: 'Microsoft 365',
      badge: 'Productivity Suite',
      summary: 'Industry-standard desktop and cloud apps including Word, Excel, PowerPoint, Outlook, and Microsoft Teams.',
      features: [
        'Full desktop & web Office apps (Word, Excel, PowerPoint)',
        'Microsoft Teams chat, voice & enterprise meetings',
        '1 TB OneDrive cloud storage & Defender security',
      ],
      priceHint: 'Starting ₹145 / user / mo',
    },
    zoho: {
      name: 'Zoho',
      badge: 'Unified Business Suite',
      summary: 'Run your entire sales, finance, and workplace operations on one integrated, privacy-first SaaS platform.',
      features: [
        'Zoho CRM omnichannel pipeline & workflow automation',
        'Zoho Books GST-ready accounting & e-invoicing',
        'Zoho Workplace mail, Cliq chat & collaborative office',
      ],
      priceHint: 'Flexible per-user plans',
    },
    odoo: {
      name: 'Odoo',
      badge: 'Modular ERP Platform',
      summary: 'Open, customizable ERP connecting accounting, inventory, CRM, HR, manufacturing, and e-commerce.',
      features: [
        'Automated double-entry accounting & multi-currency ledger',
        'Real-time warehouse, barcode & procurement management',
        'Seamless CRM-to-invoice automation across departments',
      ],
      priceHint: 'Custom deployment & licensing',
    },
    wasla: {
      name: 'Wasla Soft',
      badge: 'Retail POS & Business',
      summary: 'High-speed point-of-sale and retail management engineered for multi-branch stores, restaurants, and distributors.',
      features: [
        'Fast offline-capable POS billing & thermal receipt printing',
        'Multi-branch stock sync, batch tracking & supplier control',
        'Integrated VAT/GST reporting & loyalty programs',
      ],
      priceHint: 'Single & multi-outlet licenses',
    },
    dinstar: {
      name: 'Dinstar',
      badge: 'VoIP & Enterprise Telecom',
      summary: 'Carrier-grade VoIP gateways, IP-PBX appliances, and SIP phones built for crystal-clear business communication.',
      features: [
        'FXO/FXS, GSM & E1/T1 VoIP gateways with high availability',
        'Enterprise IP phones & unified SIP trunk connectivity',
        'Centralized device management & encrypted voice routing',
      ],
      priceHint: 'Hardware + deployment bundle',
    },
  };

  let cartCount = 0;

  /* ------------------------------------------------------------------------
     1. NAVBAR DROPDOWNS & UTILITY SELECTORS
  ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.navbar');
  const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
  const utilityWraps = document.querySelectorAll('.utility-dropdown-wrap');

  function closeAllMenus(exceptEl = null) {
    dropdownItems.forEach((item) => {
      if (item !== exceptEl) {
        item.classList.remove('is-open');
        const btn = item.querySelector('.nav-dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
    utilityWraps.forEach((wrap) => {
      if (wrap !== exceptEl) {
        wrap.classList.remove('is-open');
        const btn = wrap.querySelector('.utility-select-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector('.nav-dropdown-trigger');
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllMenus(willOpen ? item : null);
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  utilityWraps.forEach((wrap) => {
    const btn = wrap.querySelector('.utility-select-btn');
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('is-open');
      closeAllMenus(willOpen ? wrap : null);
      wrap.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Country & Currency Selection
  const countryOptions = document.querySelectorAll('#countryMenu .utility-option');
  const currencyOptions = document.querySelectorAll('#currencyMenu .utility-option');
  const selectedCountryEl = document.getElementById('selectedCountry');
  const selectedCurrencyEl = document.getElementById('selectedCurrency');

  countryOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      countryOptions.forEach((o) => o.classList.remove('is-selected'));
      opt.classList.add('is-selected');
      selectedCountryEl.textContent = opt.dataset.country;
      if (opt.dataset.currency) {
        selectedCurrencyEl.textContent = opt.dataset.currency;
      }
      closeAllMenus();
    });
  });

  currencyOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      currencyOptions.forEach((o) => o.classList.remove('is-selected'));
      opt.classList.add('is-selected');
      selectedCurrencyEl.textContent = opt.dataset.currency;
      closeAllMenus();
    });
  });

  document.addEventListener('click', () => closeAllMenus());

  window.addEventListener(
    'scroll',
    () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    },
    { passive: true }
  );

  // Mobile drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });
  }

  /* ------------------------------------------------------------------------
     2. 3D ECOSYSTEM MOUSE PARALLAX (SUBTLE & GPU-ACCELERATED)
  ------------------------------------------------------------------------ */
  const heroVisual = document.querySelector('.hero-visual');
  const heroSection = document.querySelector('.hero-section');
  const ecosystemStage = document.getElementById('ecosystemStage');
  const pageBg = document.querySelector('.page-bg');
  const techSlides = document.querySelectorAll('.hero-tech-slide');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroSection && ecosystemStage && !prefersReducedMotion) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = null;

    function animateTilt() {
      currentX += (targetX - currentX) * 0.085;
      currentY += (targetY - currentY) * 0.085;

      ecosystemStage.style.transform = `rotateX(${currentY.toFixed(2)}deg) rotateY(${currentX.toFixed(2)}deg)`;

      if (pageBg) {
        pageBg.style.setProperty('--parallax-x', `${(-currentX * 1.45).toFixed(2)}px`);
        pageBg.style.setProperty('--parallax-y', `${(currentY * 1.2).toFixed(2)}px`);
      }

      if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
        rafId = requestAnimationFrame(animateTilt);
      } else {
        rafId = null;
      }
    }

    heroSection.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 1060) return;
      const rect = heroSection.getBoundingClientRect();
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = normX * 5.8;
      targetY = -normY * 4.8;
      if (!rafId) rafId = requestAnimationFrame(animateTilt);
    });

    heroSection.addEventListener('mouseleave', () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(animateTilt);
    });
  }

  /* ------------------------------------------------------------------------
     3. ECOSYSTEM CROSS-HIGHLIGHTING (BRANDS <-> HUB <-> CONNECTORS)
  ------------------------------------------------------------------------ */
  const brandCards = document.querySelectorAll('.brand-card');
  const connectorGroups = document.querySelectorAll('.connector-group');
  const hubCategories = document.querySelectorAll('.hub-category-card');
  const indicatorDots = document.querySelectorAll('.indicator-dot');

  function clearHighlights() {
    brandCards.forEach((c) => c.classList.remove('is-highlighted', 'is-dimmed'));
    connectorGroups.forEach((g) => g.classList.remove('is-highlighted', 'is-dimmed'));
    hubCategories.forEach((cat) => cat.classList.remove('is-highlighted'));
  }

  function highlightBrand(brandKey, categoriesList) {
    brandCards.forEach((c) => {
      const match = c.dataset.brand === brandKey;
      c.classList.toggle('is-highlighted', match);
      c.classList.toggle('is-dimmed', !match);
    });

    connectorGroups.forEach((g) => {
      const match = g.dataset.brand === brandKey;
      g.classList.toggle('is-highlighted', match);
      g.classList.toggle('is-dimmed', !match);
    });

    hubCategories.forEach((cat) => {
      cat.classList.toggle('is-highlighted', categoriesList.includes(cat.dataset.category));
    });
  }

  function highlightCategory(categoryKey) {
    const matchingBrands = [];
    brandCards.forEach((c) => {
      const cats = (c.dataset.categories || '').split(',');
      const match = cats.includes(categoryKey);
      if (match) matchingBrands.push(c.dataset.brand);
      c.classList.toggle('is-highlighted', match);
      c.classList.toggle('is-dimmed', !match);
    });

    connectorGroups.forEach((g) => {
      const match = matchingBrands.includes(g.dataset.brand);
      g.classList.toggle('is-highlighted', match);
      g.classList.toggle('is-dimmed', !match);
    });

    hubCategories.forEach((cat) => {
      cat.classList.toggle('is-highlighted', cat.dataset.category === categoryKey);
    });
  }

  brandCards.forEach((card) => {
    const brandKey = card.dataset.brand;
    const cats = (card.dataset.categories || '').split(',');

    card.addEventListener('mouseenter', () => highlightBrand(brandKey, cats));
    card.addEventListener('mouseleave', clearHighlights);
    card.addEventListener('focus', () => highlightBrand(brandKey, cats));
    card.addEventListener('blur', clearHighlights);

    card.addEventListener('click', () => openBrandModal(brandKey));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBrandModal(brandKey);
      }
    });
  });

  hubCategories.forEach((cat) => {
    const key = cat.dataset.category;
    cat.addEventListener('mouseenter', () => highlightCategory(key));
    cat.addEventListener('mouseleave', clearHighlights);
    cat.addEventListener('click', () => highlightCategory(key));
  });

  // Hero Indicator Dots Focus Mode & Smooth Background Slide Transitions
  const focusGroups = {
    all: null,
    cloud: ['google', 'microsoft', 'zoho'],
    business: ['odoo', 'wasla', 'dinstar'],
  };

  function setHeroSlide(focusKey) {
    if (heroSection) {
      heroSection.dataset.activeSlide = focusKey;
    }

    indicatorDots.forEach((d) => {
      const active = d.dataset.focus === focusKey;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-selected', String(active));
    });

    techSlides.forEach((slide) => {
      slide.classList.toggle('is-active', slide.dataset.slide === focusKey);
    });

    const list = focusGroups[focusKey];
    if (!list) {
      clearHighlights();
      return;
    }

    brandCards.forEach((c) => {
      const match = list.includes(c.dataset.brand);
      c.classList.toggle('is-highlighted', match);
      c.classList.toggle('is-dimmed', !match);
    });

    connectorGroups.forEach((g) => {
      const match = list.includes(g.dataset.brand);
      g.classList.toggle('is-highlighted', match);
      g.classList.toggle('is-dimmed', !match);
    });
  }

  indicatorDots.forEach((dot) => {
    if (!dot.dataset.focus) return;
    dot.addEventListener('click', () => {
      setHeroSlide(dot.dataset.focus);
    });
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE MODALS (BRAND DETAILS, QUOTE, SEARCH, SIGN IN)
  ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const cartBadge = document.getElementById('cartBadge');

  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllMenus();
      if (!modalBackdrop.hidden) closeModal();
    }
  });

  function openBrandModal(brandKey) {
    const info = BRAND_INFO[brandKey];
    if (!info) return;

    const featuresHtml = info.features.map((f) => `<li>${f}</li>`).join('');
    openModal(`
      <span class="modal-badge">${info.badge}</span>
      <h2 class="modal-title" id="modalTitle">${info.name}</h2>
      <p class="modal-sub">${info.summary}</p>
      <ul class="modal-feature-list">${featuresHtml}</ul>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <span style="font-size:13px;font-weight:700;color:#102B50;">${info.priceHint}</span>
        <button type="button" class="modal-submit" id="addToQuoteCart" style="padding:0 22px;">
          Add to Quote Cart
        </button>
      </div>
    `);

    const addBtn = document.getElementById('addToQuoteCart');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        cartCount += 1;
        cartBadge.textContent = String(cartCount);
        addBtn.textContent = 'Added to Cart ✓';
        setTimeout(closeModal, 650);
      });
    }
  }

  function openQuoteModal() {
    openModal(`
      <span class="modal-badge">Enterprise Procurement</span>
      <h2 class="modal-title" id="modalTitle">Request a Custom Quote</h2>
      <p class="modal-sub">Get volume licensing, bundled cloud + hardware pricing, and dedicated deployment support within 24 hours.</p>
      <form class="modal-form" id="quoteForm">
        <input type="text" class="modal-input" placeholder="Full Name & Company" required />
        <input type="email" class="modal-input" placeholder="Work Email Address" required />
        <select class="modal-input" required>
          <option value="">Select Primary Solution...</option>
          <option>Google Workspace / Microsoft 365</option>
          <option>Zoho / Odoo Business Suite</option>
          <option>Wasla Soft Retail POS</option>
          <option>Dinstar VoIP &amp; IT Infrastructure</option>
        </select>
        <button type="submit" class="modal-submit">Submit Quote Request</button>
      </form>
    `);

    const form = document.getElementById('quoteForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      modalBody.innerHTML = `
        <span class="modal-badge">Confirmed</span>
        <h2 class="modal-title" id="modalTitle">Quote Request Received</h2>
        <p class="modal-sub">An enterprise solutions specialist from TechnoStore360 will share your tailored proposal shortly.</p>
        <button type="button" class="modal-submit" id="doneQuoteBtn" style="width:100%;">Back to Marketplace</button>
      `;
      document.getElementById('doneQuoteBtn').addEventListener('click', closeModal);
    });
  }

  document.getElementById('quoteBtn')?.addEventListener('click', openQuoteModal);

  document.getElementById('exploreBtn')?.addEventListener('click', () => {
    const stage = document.getElementById('ecosystemStage');
    stage?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    brandCards.forEach((card, idx) => {
      setTimeout(() => card.classList.add('is-highlighted'), idx * 80);
      setTimeout(() => card.classList.remove('is-highlighted'), 1200 + idx * 80);
    });
  });

  document.getElementById('searchTrigger')?.addEventListener('click', () => {
    openModal(`
      <span class="modal-badge">Marketplace Search</span>
      <h2 class="modal-title" id="modalTitle">Find IT Solutions</h2>
      <p class="modal-sub">Search across cloud apps, ERP, cybersecurity, VoIP hardware, and enterprise licensing.</p>
      <div class="modal-form">
        <input type="search" class="modal-input" id="quickSearchInput" placeholder="Try Google Workspace, Odoo, VoIP, POS..." autofocus />
        <div id="quickSearchResults" style="display:flex;flex-direction:column;gap:8px;margin-top:4px;"></div>
      </div>
    `);

    const input = document.getElementById('quickSearchInput');
    const results = document.getElementById('quickSearchResults');

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      const entries = Object.entries(BRAND_INFO).filter(
        ([, val]) =>
          !q ||
          val.name.toLowerCase().includes(q) ||
          val.badge.toLowerCase().includes(q) ||
          val.summary.toLowerCase().includes(q)
      );

      results.innerHTML = entries.length
        ? entries
            .map(
              ([key, val]) => `
            <button type="button" class="dropdown-link" data-pick="${key}" style="border:1px solid #E5EAF2;text-align:left;">
              <span class="dropdown-title">${val.name}</span>
              <span class="dropdown-desc">${val.badge} — ${val.priceHint}</span>
            </button>`
            )
            .join('')
        : '<p style="font-size:13px;color:#526078;">No matching solutions found.</p>';

      results.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => openBrandModal(btn.dataset.pick));
      });
    }

    renderResults('');
    input.addEventListener('input', (e) => renderResults(e.target.value));
  });

  document.getElementById('cartTrigger')?.addEventListener('click', () => {
    const liveCount = Math.max(cartCount, parseInt(cartBadge?.textContent || '0', 10) || 0);
    openModal(`
      <span class="modal-badge">Quote &amp; Order Cart</span>
      <h2 class="modal-title" id="modalTitle">Selected Solutions (${liveCount})</h2>
      <p class="modal-sub">${
        liveCount === 0
          ? 'Your enterprise cart is currently empty. Click any solution card in the 3D ecosystem to add licenses or hardware.'
          : `You have ${liveCount} solution item${liveCount > 1 ? 's' : ''} staged for consolidated enterprise billing.`
      }</p>
      <button type="button" class="modal-submit" id="cartActionBtn" style="width:100%;">
        ${liveCount === 0 ? 'Browse Ecosystem' : 'Proceed to Quote'}
      </button>
    `);
    document.getElementById('cartActionBtn').addEventListener('click', () => {
      if (liveCount === 0) closeModal();
      else openQuoteModal();
    });
  });

  function openSignInModal() {
    openModal(`
      <span class="modal-badge">Client Portal</span>
      <h2 class="modal-title" id="modalTitle">Sign In to TechnoStore360</h2>
      <p class="modal-sub">Access your active subscriptions, renewal calendar, invoices, and IT procurement dashboard.</p>
      <form class="modal-form" id="signInForm">
        <input type="email" class="modal-input" placeholder="Work Email" required />
        <input type="password" class="modal-input" placeholder="Password" required />
        <button type="submit" class="modal-submit">Sign In</button>
      </form>
    `);
    document.getElementById('signInForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
    });
  }

  document.getElementById('signInTrigger')?.addEventListener('click', openSignInModal);
  document.getElementById('mobileSignInBtn')?.addEventListener('click', openSignInModal);
})();
