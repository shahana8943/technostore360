/* ==========================================================================
   TECHNOSTORE360 — DYNAMIC PRODUCT DETAILS PAGE CONTROLLER
   Depends on: window.TechnoStoreCatalog (products-catalog.js)
   ========================================================================== */

(function (global) {
  'use strict';

  const Catalog = global.TechnoStoreCatalog;
  if (!Catalog) return;

  const WISHLIST_KEY = 'ts360_wishlist_v1';
  const WHATSAPP_NUMBER = '919633706212';

  const state = {
    detail: null,
    activePlanIdx: 0,
    activeThumbIdx: 0,
    qty: 1,
    wishlist: new Set(),
    showAllCountries: false,
  };

  const el = {
    breadcrumbCategory: document.getElementById('pdBreadcrumbCategory'),
    breadcrumbCurrent: document.getElementById('pdBreadcrumbCurrent'),
    allProductsLink: document.getElementById('pdAllProductsLink'),
    brandName: document.getElementById('pdBrandName'),
    title: document.getElementById('pdTitle'),
    mainStage: document.getElementById('pdMainStage'),
    thumbs: document.getElementById('pdThumbs'),
    topShareBtn: document.getElementById('pdTopShareBtn'),
    wishlistBtn: document.getElementById('pdWishlistBtn'),
    currentPrice: document.getElementById('pdCurrentPrice'),
    priceUnit: document.getElementById('pdPriceUnit'),
    discountBadge: document.getElementById('pdDiscountBadge'),
    originalPrice: document.getElementById('pdOriginalPrice'),
    annualInfo: document.getElementById('pdAnnualInfo'),
    shortDesc: document.getElementById('pdShortDesc'),
    billingToggle: document.getElementById('pdBillingToggle'),
    planList: document.getElementById('pdPlanList'),
    qtyMinHint: document.getElementById('pdQtyMinHint'),
    qtyMinus: document.getElementById('pdQtyMinus'),
    qtyInput: document.getElementById('pdQtyInput'),
    qtyPlus: document.getElementById('pdQtyPlus'),
    monthlyTotalLabel: document.getElementById('pdMonthlyTotalLabel'),
    monthlyTotalValue: document.getElementById('pdMonthlyTotalValue'),
    annualTotalRow: document.getElementById('pdAnnualTotalRow'),
    annualTotalValue: document.getElementById('pdAnnualTotalValue'),
    requestQuoteBtn: document.getElementById('pdRequestQuoteBtn'),
    shareConfigBtn: document.getElementById('pdShareConfigBtn'),
    shareConfigText: document.getElementById('pdShareConfigText'),
    whatsappBtn: document.getElementById('pdWhatsAppBtn'),
    trustList: document.getElementById('pdTrustList'),
    countryGrid: document.getElementById('pdCountryGrid'),
    compareAllBtn: document.getElementById('pdCompareAllBtn'),
    tabOverview: document.getElementById('pdTabOverview'),
    tabReviews: document.getElementById('pdTabReviews'),
    panelOverview: document.getElementById('pdPanelOverview'),
    panelReviews: document.getElementById('pdPanelReviews'),
    reviewsCount: document.getElementById('pdReviewsCount'),
    summaryCopy: document.getElementById('pdSummaryCopy'),
    specsBody: document.getElementById('pdSpecsBody'),
    faqList: document.getElementById('pdFaqList'),
    relatedGrid: document.getElementById('pdRelatedGrid'),
    stickyBar: document.getElementById('pdStickyBar'),
    stickyThumb: document.getElementById('pdStickyThumb'),
    stickyName: document.getElementById('pdStickyName'),
    stickyPrice: document.getElementById('pdStickyPrice'),
    stickyOrig: document.getElementById('pdStickyOrig'),
    stickyBilling: document.getElementById('pdStickyBilling'),
    stickyQuoteBtn: document.getElementById('pdStickyQuoteBtn'),
    heroSection: document.getElementById('pdHeroSection'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalBody: document.getElementById('modalBody'),
  };

  function getSlugFromLocation() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('slug')) return params.get('slug');
    const path = window.location.pathname.replace(/\/+$/, '');
    const match = path.match(/\/products\/([^/]+)$/i);
    if (match && match[1] && !match[1].endsWith('.html')) return match[1];
    return 'exchange-online-kiosk-cfq7ttc0lh0l-0001';
  }

  function loadWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      if (Array.isArray(saved)) state.wishlist = new Set(saved);
    } catch (_) {
      state.wishlist = new Set();
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(Array.from(state.wishlist)));
    } catch (_) {
      /* Ignore storage quota errors */
    }
  }

  function restoreListingBackLinks() {
    let returnUrl = '/products';
    try {
      const raw = sessionStorage.getItem('ts360_listing_state');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.returnUrl) returnUrl = parsed.returnUrl;
      }
    } catch (_) {
      /* Fallback to /products */
    }
    if (el.breadcrumbCategory) el.breadcrumbCategory.href = returnUrl;
    if (el.allProductsLink) el.allProductsLink.href = '/products';
  }

  function getActivePlan() {
    if (!state.detail || !state.detail.plans.length) return null;
    return state.detail.plans[state.activePlanIdx] || state.detail.plans[0];
  }

  function getQtyBounds() {
    const plan = getActivePlan();
    const min = Math.max(1, Number(plan?.minQty || state.detail?.product?.minQty || 1));
    const maxRaw = plan?.maxQty ?? state.detail?.product?.maxQty ?? null;
    const max = maxRaw != null ? Math.max(min, Number(maxRaw)) : null;
    return { min, max };
  }

  function updateWishlistUi() {
    if (!el.wishlistBtn || !state.detail) return;
    const liked = state.wishlist.has(state.detail.product.id);
    el.wishlistBtn.classList.toggle('is-liked', liked);
    el.wishlistBtn.setAttribute('aria-pressed', String(liked));
  }

  function renderMainStageAndThumbs() {
    if (!el.mainStage || !el.thumbs || !state.detail) return;
    const { product, shortDescription, specs } = state.detail;
    const plan = getActivePlan();

    const frames = [
      {
        id: 'brand',
        label: 'Logo',
        renderStage: () => Catalog.renderBrandLogoHtml(product, true),
        renderThumb: () => Catalog.renderBrandLogoHtml(product, true),
      },
      {
        id: 'license',
        label: 'License',
        renderStage: () => `
          <div class="pd-stage-card-view">
            <span class="pd-stage-badge">${Catalog.escapeHtml(product.categoryLabel)}</span>
            <p class="pd-stage-caption">${Catalog.escapeHtml(state.detail.displayTitle)}</p>
            <p class="pd-stage-sub">${Catalog.escapeHtml(shortDescription)}</p>
          </div>
        `,
        renderThumb: () => `<span class="pd-thumb-mini-label">${Catalog.escapeHtml(plan?.label || 'Cloud')}<br/>License</span>`,
      },
      {
        id: 'specs',
        label: 'Details',
        renderStage: () => `
          <div class="pd-stage-card-view">
            <span class="pd-stage-badge">SKU: ${Catalog.escapeHtml(product.sku || state.detail.slug.toUpperCase())}</span>
            <p class="pd-stage-caption">${Catalog.escapeHtml(product.brand)} Provisioning</p>
            <p class="pd-stage-sub">${specs.slice(0, 4).map((s) => `${Catalog.escapeHtml(s.label)}: ${Catalog.escapeHtml(s.value)}`).join(' · ')}</p>
          </div>
        `,
        renderThumb: () => `<span class="pd-thumb-mini-label">Specs &amp;<br/>Billing</span>`,
      },
    ];

    const activeFrame = frames[state.activeThumbIdx] || frames[0];
    el.mainStage.innerHTML = activeFrame.renderStage();

    el.thumbs.innerHTML = '';
    frames.forEach((f, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pd-thumb-btn${idx === state.activeThumbIdx ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === state.activeThumbIdx));
      btn.setAttribute('aria-label', `View ${f.label}`);
      btn.innerHTML = f.renderThumb();
      btn.addEventListener('click', () => {
        state.activeThumbIdx = idx;
        renderMainStageAndThumbs();
      });
      el.thumbs.appendChild(btn);
    });
  }

  function renderPlans() {
    if (!el.planList || !state.detail) return;
    const plans = state.detail.plans;

    /* Show billing toggle ONLY when multiple billing options exist */
    if (el.billingToggle) {
      if (plans.length > 1) {
        el.billingToggle.hidden = false;
        el.billingToggle.innerHTML = '';
        plans.forEach((p, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = `pd-billing-pill${idx === state.activePlanIdx ? ' is-active' : ''}`;
          b.textContent = p.label;
          b.addEventListener('click', () => {
            state.activePlanIdx = idx;
            renderPlans();
            updatePricingAndTotals();
          });
          el.billingToggle.appendChild(b);
        });
      } else {
        el.billingToggle.hidden = true;
        el.billingToggle.innerHTML = '';
      }
    }

    el.planList.innerHTML = '';
    plans.forEach((plan, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pd-plan-option${idx === state.activePlanIdx ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(idx === state.activePlanIdx));
      const priceDisplay = `${Catalog.formatMoney(plan.priceInr, 'INR')}${plan.unit ? ` ${plan.unit}` : ''}`;
      btn.innerHTML = `
        <span class="pd-plan-left">
          <span class="pd-plan-dot" aria-hidden="true"></span>
          <span class="pd-plan-name">${Catalog.escapeHtml(plan.label)}</span>
        </span>
        <span class="pd-plan-price">${Catalog.escapeHtml(priceDisplay)}</span>
      `;
      btn.addEventListener('click', () => {
        state.activePlanIdx = idx;
        renderPlans();
        updatePricingAndTotals();
      });
      el.planList.appendChild(btn);
    });
  }

  function updatePricingAndTotals() {
    const plan = getActivePlan();
    if (!plan || !state.detail) return;
    const { min, max } = getQtyBounds();
    state.qty = Math.max(min, max !== null ? Math.min(max, state.qty) : state.qty);

    if (el.qtyInput) {
      el.qtyInput.value = String(state.qty);
      el.qtyInput.min = String(min);
      if (max !== null) el.qtyInput.max = String(max);
    }
    if (el.qtyMinus) el.qtyMinus.disabled = state.qty <= min;
    if (el.qtyPlus) el.qtyPlus.disabled = max !== null && state.qty >= max;
    if (el.qtyMinHint) {
      el.qtyMinHint.textContent = max !== null ? `Minimum: ${min} · Maximum: ${max}` : `Minimum quantity: ${min}`;
    }

    const perUnitStr = Catalog.formatMoney(plan.priceInr, 'INR');
    if (el.currentPrice) el.currentPrice.textContent = perUnitStr;
    if (el.priceUnit) el.priceUnit.textContent = plan.unit || '';

    if (plan.originalPriceInr && plan.originalPriceInr > plan.priceInr) {
      const origStr = Catalog.formatMoney(plan.originalPriceInr, 'INR');
      if (el.originalPrice) {
        el.originalPrice.textContent = origStr;
        el.originalPrice.hidden = false;
      }
      if (el.discountBadge && plan.discountPct) {
        el.discountBadge.textContent = `${plan.discountPct}% OFF`;
        el.discountBadge.hidden = false;
      }
      if (el.stickyOrig) {
        el.stickyOrig.textContent = origStr;
        el.stickyOrig.hidden = false;
      }
    } else {
      if (el.originalPrice) el.originalPrice.hidden = true;
      if (el.discountBadge) el.discountBadge.hidden = true;
      if (el.stickyOrig) el.stickyOrig.hidden = true;
    }

    if (el.annualInfo) el.annualInfo.textContent = plan.billingSummary || '';

    const unitNoun = String(plan.unit || '').includes('device') ? 'device' : 'user';
    const qtyLabel = `${state.qty} ${unitNoun}${state.qty > 1 ? 's' : ''}`;
    const periodTotal = Number((plan.priceInr * state.qty).toFixed(2));
    const isMonthlyRate = String(plan.unit || '').includes('/ month');

    if (el.monthlyTotalLabel) {
      el.monthlyTotalLabel.textContent = isMonthlyRate
        ? `Estimated Monthly Total (${qtyLabel})`
        : `Estimated Total (${qtyLabel})`;
    }
    if (el.monthlyTotalValue) {
      el.monthlyTotalValue.textContent = isMonthlyRate
        ? `${Catalog.formatMoney(periodTotal, 'INR')}/month`
        : Catalog.formatMoney(periodTotal, 'INR');
    }

    if (el.annualTotalRow && el.annualTotalValue) {
      if (plan.annualTotalPerUnitInr != null) {
        const annualTotal = Number((plan.annualTotalPerUnitInr * state.qty).toFixed(2));
        el.annualTotalValue.textContent = Catalog.formatMoney(annualTotal, 'INR');
        el.annualTotalRow.hidden = false;
      } else {
        el.annualTotalRow.hidden = true;
      }
    }

    /* Update Sticky Bar */
    if (el.stickyPrice) el.stickyPrice.textContent = `${perUnitStr}${plan.unit ? ` ${plan.unit}` : ''}`;
    if (el.stickyBilling) el.stickyBilling.textContent = plan.billingSummary || '';

    /* Update pre-filled WhatsApp contact link */
    if (el.whatsappBtn) {
      const annualLine =
        plan.annualTotalPerUnitInr != null
          ? ` (Annual total: ${Catalog.formatMoney(plan.annualTotalPerUnitInr * state.qty, 'INR')})`
          : '';
      const msg = `Hello TechnoStore360, I would like a quote for ${state.detail.displayTitle} | Plan: ${plan.label} | Quantity: ${state.qty} | Estimated: ${Catalog.formatMoney(periodTotal, 'INR')}${isMonthlyRate ? '/month' : ''}${annualLine}.`;
      el.whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  function renderCountryComparison() {
    if (!el.countryGrid || !state.detail) return;
    const plan = getActivePlan();
    const regional = state.detail.product.regionalPrices || null;

    const primaryEntities = [
      {
        country: 'India',
        code: 'INR',
        value: `${Catalog.formatMoney(plan.priceInr, 'INR')}${plan.unit ? ` ${plan.unit}` : ''}`,
        note: 'Verified catalog price · GST invoice',
        isPrimary: true,
      },
      {
        country: 'United Arab Emirates',
        code: 'AED',
        value: regional?.AED ? Catalog.formatMoney(regional.AED, 'AED') : null,
        note: 'UAE VAT compliant billing',
      },
      {
        country: 'Oman',
        code: 'OMR',
        value: regional?.OMR ? Catalog.formatMoney(regional.OMR, 'OMR') : null,
        note: 'Muscat regional entity fulfillment',
      },
      {
        country: 'Other supported countries',
        code: 'Global',
        value: regional?.USD ? Catalog.formatMoney(regional.USD, 'USD') : null,
        note: 'UK, GCC & multi-region corporate entities',
      },
    ];

    const extendedEntities = state.showAllCountries
      ? [
          { country: 'Saudi Arabia', code: 'SAR', value: regional?.SAR || null, note: 'ZATCA compliant enterprise quote' },
          { country: 'Qatar', code: 'QAR', value: regional?.QAR || null, note: 'Direct cloud CSP fulfillment' },
          { country: 'United Kingdom', code: 'GBP', value: regional?.GBP || null, note: 'London entity corporate invoicing' },
          { country: 'United States', code: 'USD', value: regional?.USD || null, note: 'Volume CSP enterprise agreement' },
        ]
      : [];

    const rows = [...primaryEntities, ...extendedEntities];
    el.countryGrid.innerHTML = '';
    rows.forEach((row) => {
      const tile = document.createElement('div');
      tile.className = `pd-country-tile${row.isPrimary ? ' is-primary' : ''}`;
      tile.innerHTML = `
        <span class="pd-country-name">${Catalog.escapeHtml(row.country)} &ndash; ${Catalog.escapeHtml(row.code)}</span>
        ${
          row.value
            ? `<strong class="pd-country-price">${Catalog.escapeHtml(row.value)}</strong>`
            : `<span class="pd-country-quote-text">Request regional quote</span>`
        }
        <span class="pd-country-note">${Catalog.escapeHtml(row.note)}</span>
      `;
      el.countryGrid.appendChild(tile);
    });
  }

  function renderFaqs() {
    if (!el.faqList || !state.detail) return;
    el.faqList.innerHTML = '';
    state.detail.faqs.forEach((item, idx) => {
      const isOpen = idx === 0;
      const card = document.createElement('article');
      card.className = `pd-faq-card${isOpen ? ' is-open' : ''}`;

      const btnId = `pdFaqBtn-${idx}`;
      const panelId = `pdFaqPanel-${idx}`;
      card.innerHTML = `
        <button
          type="button"
          class="pd-faq-trigger"
          id="${btnId}"
          aria-expanded="${isOpen ? 'true' : 'false'}"
          aria-controls="${panelId}"
        >
          <span>${Catalog.escapeHtml(item.q)}</span>
          <span class="pd-faq-chevron" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </button>
        <div class="pd-faq-panel" id="${panelId}" role="region" aria-labelledby="${btnId}">
          <div class="pd-faq-panel-inner">
            <p class="pd-faq-answer">${Catalog.escapeHtml(item.a)}</p>
          </div>
        </div>
      `;

      const trigger = card.querySelector('.pd-faq-trigger');
      trigger?.addEventListener('click', () => {
        const nextOpen = !card.classList.contains('is-open');
        el.faqList.querySelectorAll('.pd-faq-card').forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.pd-faq-trigger')?.setAttribute('aria-expanded', 'false');
        });
        card.classList.toggle('is-open', nextOpen);
        trigger.setAttribute('aria-expanded', String(nextOpen));
      });

      el.faqList.appendChild(card);
    });
  }

  function renderRelatedProducts() {
    if (!el.relatedGrid || !state.detail) return;
    el.relatedGrid.innerHTML = '';
    state.detail.relatedProducts.slice(0, 4).forEach((rel) => {
      const a = document.createElement('a');
      a.href = Catalog.getProductHref(rel);
      a.className = 'pd-related-card';
      a.innerHTML = `
        <div class="pd-related-logo">${Catalog.renderBrandLogoHtml(rel, false)}</div>
        <span class="pd-related-brand">${Catalog.escapeHtml(rel.brand)}</span>
        <h3 class="pd-related-name">${Catalog.escapeHtml(rel.name)}</h3>
        <span class="pd-related-price">${Catalog.formatMoney(rel.priceInr, 'INR')}${rel.unit ? ` <small style="font-size:12px;font-weight:500;color:#64748B;">${Catalog.escapeHtml(rel.unit)}</small>` : ''}</span>
      `;
      el.relatedGrid.appendChild(a);
    });
  }

  function getShareUrl() {
    const plan = getActivePlan();
    const url = new URL(window.location.href);
    if (plan) url.searchParams.set('plan', plan.id);
    url.searchParams.set('qty', String(state.qty));
    return url.toString();
  }

  async function copyShareConfiguration(feedbackEl) {
    const shareUrl = getShareUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      if (feedbackEl) {
        const prev = feedbackEl.textContent;
        feedbackEl.textContent = 'Configuration Link Copied ✓';
        setTimeout(() => {
          feedbackEl.textContent = prev;
        }, 2000);
      }
    } catch (_) {
      window.prompt('Copy shareable configuration link:', shareUrl);
    }
  }

  function openRequestQuoteModal() {
    if (!el.modalBackdrop || !el.modalBody || !state.detail) return;
    const plan = getActivePlan();
    const isMonthly = String(plan?.unit || '').includes('/ month');
    const monthlyTotal = Catalog.formatMoney(plan.priceInr * state.qty, 'INR') + (isMonthly ? '/month' : '');
    const annualTotal =
      plan.annualTotalPerUnitInr != null
        ? Catalog.formatMoney(plan.annualTotalPerUnitInr * state.qty, 'INR')
        : null;
    const estimatedTotalText = annualTotal ? `${monthlyTotal} (Annual: ${annualTotal})` : monthlyTotal;

    el.modalBody.innerHTML = `
      <span class="modal-badge">Enterprise Quotation</span>
      <h2 class="modal-title" id="modalTitle">Request Quote</h2>
      <div class="pd-quote-summary-pill">
        <strong>${Catalog.escapeHtml(state.detail.displayTitle)}</strong>
        <span>Plan: ${Catalog.escapeHtml(plan.label)} &middot; Quantity: ${state.qty} &middot; Total: ${Catalog.escapeHtml(estimatedTotalText)}</span>
      </div>
      <form class="modal-form" id="pdQuoteModalForm">
        <div class="pd-quote-grid">
          <input type="text" class="modal-input" id="pqFullName" placeholder="Full Name" required />
          <input type="text" class="modal-input" id="pqCompany" placeholder="Company Name" required />
        </div>
        <div class="pd-quote-grid">
          <input type="email" class="modal-input" id="pqEmail" placeholder="Business Email" required />
          <input type="tel" class="modal-input" id="pqPhone" placeholder="Phone Number" required />
        </div>
        <div class="pd-quote-grid">
          <select class="modal-input" id="pqCountry" aria-label="Country">
            <option value="India" selected>India</option>
            <option value="United Arab Emirates">United Arab Emirates</option>
            <option value="Oman">Oman</option>
            <option value="Saudi Arabia">Saudi Arabia</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Other">Other</option>
          </select>
          <input type="text" class="modal-input" id="pqProductReadonly" value="${Catalog.escapeHtml(state.detail.displayTitle)}" readonly aria-label="Product Name" />
        </div>
        <div class="pd-quote-grid">
          <input type="text" class="modal-input" id="pqPlanReadonly" value="${Catalog.escapeHtml(plan.label)} · Qty: ${state.qty}" readonly aria-label="Selected Plan and Quantity" />
          <input type="text" class="modal-input" id="pqTotalReadonly" value="${Catalog.escapeHtml(estimatedTotalText)}" readonly aria-label="Estimated Total" />
        </div>
        <textarea class="modal-input" id="pqNotes" rows="3" placeholder="Additional Requirements (e.g. existing Microsoft tenant, GST/VAT billing entity, deployment timeline)" style="height:auto;padding:10px 14px;"></textarea>
        <button type="submit" class="modal-submit">Submit Quote Request</button>
      </form>
    `;

    el.modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    document.getElementById('pdQuoteModalForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('pqCompany')?.value || 'your organization';
      el.modalBody.innerHTML = `
        <span class="modal-badge">Quote Request Submitted</span>
        <h2 class="modal-title" id="modalTitle">Thank You</h2>
        <p class="modal-sub">
          Your quotation request for <strong>${Catalog.escapeHtml(state.detail.displayTitle)}</strong> (${state.qty} seat${state.qty > 1 ? 's' : ''}) has been logged for <strong>${Catalog.escapeHtml(company)}</strong>. Our enterprise licensing team will respond within 24 hours.
        </p>
        <button type="button" class="modal-submit" id="pqDoneCloseBtn" style="width:100%;">Done</button>
      `;
      document.getElementById('pqDoneCloseBtn')?.addEventListener('click', () => {
        el.modalBackdrop.hidden = true;
        document.body.style.overflow = '';
      });
    });
  }

  function setupTabs() {
    if (!el.tabOverview || !el.tabReviews) return;
    el.tabOverview.addEventListener('click', () => {
      el.tabOverview.classList.add('is-active');
      el.tabOverview.setAttribute('aria-selected', 'true');
      el.tabReviews.classList.remove('is-active');
      el.tabReviews.setAttribute('aria-selected', 'false');
      el.panelOverview.hidden = false;
      el.panelReviews.hidden = true;
    });
    el.tabReviews.addEventListener('click', () => {
      el.tabReviews.classList.add('is-active');
      el.tabReviews.setAttribute('aria-selected', 'true');
      el.tabOverview.classList.remove('is-active');
      el.tabOverview.setAttribute('aria-selected', 'false');
      el.panelReviews.hidden = false;
      el.panelOverview.hidden = true;
    });
  }

  function setupStickyObserver() {
    if (!el.stickyBar || !el.heroSection || !('IntersectionObserver' in window)) return;
    const footer = document.querySelector('.tsf-footer');
    let pastHero = false;
    let footerInView = false;

    const syncVisibility = () => {
      const visible = pastHero && !footerInView;
      el.stickyBar.classList.toggle('is-visible', visible);
      el.stickyBar.setAttribute('aria-hidden', String(!visible));
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        pastHero = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
        syncVisibility();
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(el.heroSection);

    if (footer) {
      const footerObserver = new IntersectionObserver(
        (entries) => {
          footerInView = entries[0].isIntersecting;
          syncVisibility();
        },
        { threshold: 0.05 }
      );
      footerObserver.observe(footer);
    }
  }

  function setupEventListeners() {
    el.wishlistBtn?.addEventListener('click', () => {
      if (!state.detail) return;
      const id = state.detail.product.id;
      if (state.wishlist.has(id)) state.wishlist.delete(id);
      else state.wishlist.add(id);
      saveWishlist();
      updateWishlistUi();
    });

    el.qtyMinus?.addEventListener('click', () => {
      const { min } = getQtyBounds();
      if (state.qty > min) {
        state.qty -= 1;
        updatePricingAndTotals();
      }
    });

    el.qtyPlus?.addEventListener('click', () => {
      const { max } = getQtyBounds();
      if (max === null || state.qty < max) {
        state.qty += 1;
        updatePricingAndTotals();
      }
    });

    el.qtyInput?.addEventListener('change', () => {
      const { min, max } = getQtyBounds();
      const parsed = parseInt(el.qtyInput.value, 10);
      state.qty = Number.isNaN(parsed) ? min : Math.max(min, max !== null ? Math.min(max, parsed) : parsed);
      updatePricingAndTotals();
    });

    el.requestQuoteBtn?.addEventListener('click', openRequestQuoteModal);
    el.stickyQuoteBtn?.addEventListener('click', openRequestQuoteModal);
    el.shareConfigBtn?.addEventListener('click', () => copyShareConfiguration(el.shareConfigText));
    el.topShareBtn?.addEventListener('click', () => copyShareConfiguration(el.shareConfigText));

    el.compareAllBtn?.addEventListener('click', () => {
      state.showAllCountries = !state.showAllCountries;
      el.compareAllBtn.setAttribute('aria-expanded', String(state.showAllCountries));
      const span = el.compareAllBtn.querySelector('span');
      if (span) span.textContent = state.showAllCountries ? 'Show Primary' : 'Compare All';
      renderCountryComparison();
    });

    setupTabs();
    setupStickyObserver();
  }

  async function init() {
    loadWishlist();
    restoreListingBackLinks();
    setupEventListeners();

    const slug = getSlugFromLocation();
    const params = new URLSearchParams(window.location.search);
    const { detail } = await Catalog.loadProductBySlug(slug);
    state.detail = detail;

    const paramPlan = params.get('plan');
    if (paramPlan) {
      const idx = detail.plans.findIndex((p) => p.id === paramPlan);
      if (idx >= 0) state.activePlanIdx = idx;
    }

    const paramQty = parseInt(params.get('qty') || '1', 10);
    if (!Number.isNaN(paramQty) && paramQty >= 1) state.qty = paramQty;

    document.title = `${detail.displayTitle} — TechnoStore360`;
    if (el.breadcrumbCurrent) el.breadcrumbCurrent.textContent = detail.product.name;
    if (el.brandName) el.brandName.textContent = detail.product.brand;
    if (el.title) el.title.textContent = detail.displayTitle;
    if (el.shortDesc) el.shortDesc.textContent = detail.shortDescription;
    if (el.stickyThumb) el.stickyThumb.innerHTML = Catalog.renderBrandLogoHtml(detail.product, true);
    if (el.stickyName) el.stickyName.textContent = detail.displayTitle;

    /* Trust indicators */
    if (el.trustList) {
      el.trustList.innerHTML = detail.trustIndicators
        .map(
          (text) => `
          <li class="pd-trust-item">
            <span class="pd-trust-ico" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
              </svg>
            </span>
            <span>${Catalog.escapeHtml(text)}</span>
          </li>`
        )
        .join('');
    }

    /* Product summary paragraphs + optional Febno link */
    if (el.summaryCopy) {
      el.summaryCopy.innerHTML = detail.summaryParagraphs
        .map((p) => `<p>${Catalog.escapeHtml(p)}</p>`)
        .join('');
      if (detail.partnerLink) {
        const a = document.createElement('a');
        a.href = detail.partnerLink.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'pd-partner-link';
        a.textContent = `${detail.partnerLink.label} →`;
        el.summaryCopy.appendChild(a);
      }
    }

    /* Dynamic Specifications Table */
    if (el.specsBody) {
      el.specsBody.innerHTML = detail.specs
        .map(
          (row) => `
          <tr>
            <th scope="row">${Catalog.escapeHtml(row.label)}</th>
            <td>${Catalog.escapeHtml(row.value)}</td>
          </tr>`
        )
        .join('');
    }

    updateWishlistUi();
    renderMainStageAndThumbs();
    renderPlans();
    updatePricingAndTotals();
    renderCountryComparison();
    renderFaqs();
    renderRelatedProducts();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
