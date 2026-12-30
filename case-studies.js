/* ==========================================================================
   TECHNOSTORE360 — CUSTOMER CASE STUDIES SHOWCASE COMPONENT
   Reusable component: window.CustomerSuccessShowcase
   ========================================================================== */

(function (global) {
  'use strict';

  const CASE_STUDIES_DATA = [
    {
      id: 'holborn-assets',
      category: 'Email & Cloud Migration',
      location: 'Dubai, UAE',
      company: 'HOLBORN ASSETS',
      title: 'How Holborn Assets Moved Its Workspace and Google Vault Records to Microsoft 365',
      metricTarget: 100,
      metricPrefix: '',
      metricSuffix: '%',
      metricLabel: 'Data integrity',
      themeClass: 'cs-theme-holborn',
      summary:
        'Holborn Assets partnered with TechnoStore360 to migrate enterprise mailboxes, shared drives, and compliance Google Vault archives to Microsoft 365 with zero downtime and verified chain-of-custody.',
      fullHighlights: [
        'Seamless migration of active business mailboxes, calendars, and shared drives to Microsoft 365',
        'Complete preservation of regulated Google Vault compliance & archival records',
        'Zero operational disruption across Dubai headquarters and international advisory teams',
      ],
      visualHtml: `
        <svg width="260" height="112" viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google Workspace to Microsoft 365 migration illustration">
          <!-- Google Workspace Node -->
          <rect x="16" y="20" width="76" height="72" rx="18" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <path fill="#4285F4" d="M65.5 56.3c0-.8-.07-1.6-.21-2.36H54v4.47h6.16c-.27 1.43-1.07 2.64-2.28 3.45v2.87h3.69c2.16-1.99 3.93-4.91 3.93-8.43Z" />
          <path fill="#34A853" d="M54 67.5c3.08 0 5.67-1.02 7.56-2.77l-3.69-2.87c-1.02.68-2.33 1.09-3.87 1.09-2.98 0-5.51-2.01-6.41-4.72h-3.8v2.95C45.68 64.94 49.55 67.5 54 67.5Z" />
          <path fill="#FBBC05" d="M47.59 58.23a6.85 6.85 0 0 1 0-4.46v-2.95h-3.8a11.42 11.42 0 0 0 0 10.36l3.8-2.95Z" />
          <path fill="#EA4335" d="M54 49.05c1.68 0 3.18.58 4.37 1.71l3.28-3.28C59.66 45.63 57.08 44.5 54 44.5c-4.45 0-8.32 2.56-10.21 6.32l3.8 2.95c.9-2.71 3.43-4.72 6.41-4.72Z" />

          <!-- Migration Transfer Path & Vault Shield -->
          <path d="M96 56H164" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 4" />
          <circle cx="130" cy="56" r="16" fill="#FFF0F6" stroke="#E50070" stroke-width="1.5" />
          <path d="M124 56h12m0 0-4-4m4 4-4 4" stroke="#E50070" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />

          <!-- Microsoft 365 Node -->
          <rect x="168" y="20" width="76" height="72" rx="18" fill="#FFFFFF" stroke="#E5EAF2" stroke-width="1.4" />
          <rect x="191" y="41" width="14" height="14" rx="1.5" fill="#F25022" />
          <rect x="207" y="41" width="14" height="14" rx="1.5" fill="#7FBA00" />
          <rect x="191" y="57" width="14" height="14" rx="1.5" fill="#00A4EF" />
          <rect x="207" y="57" width="14" height="14" rx="1.5" fill="#FFB900" />
        </svg>
      `,
    },
    {
      id: 'leotech-saudi',
      category: 'Odoo ERP Success Stories',
      location: 'Saudi Arabia',
      company: 'LEOTECH SAUDI ENERGY COMPANY',
      title: 'How Leotech Saudi Energy Connected HR, Projects, Finance and Maintenance Contracts in Odoo ERP',
      metricTarget: 8,
      metricPrefix: '',
      metricSuffix: '+',
      metricLabel: 'Odoo modules connected',
      themeClass: 'cs-theme-leotech',
      summary:
        'Leotech Saudi Energy consolidated HR, field project tracking, accounting, and recurring maintenance contracts onto a unified Odoo ERP environment tailored for multi-site energy operations.',
      fullHighlights: [
        'Unified 8+ Odoo ERP modules across HR, Finance, Field Projects, and Maintenance Contracts',
        'Real-time visibility into service contract SLAs, resource allocation, and billing milestones',
        'Automated local tax compliance and executive reporting for Saudi energy operations',
      ],
      visualHtml: `
        <svg width="248" height="94" viewBox="0 0 248 94" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leotech Saudi Energy Company logo">
          <!-- Geometric Energy Hexagon Emblem -->
          <path d="M40 16L62 28.5V53.5L40 66L18 53.5V28.5L40 16Z" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.4" />
          <path d="M43 26L31 44H41L37 57L50 39H40L43 26Z" fill="#EA580C" />
          <!-- Wordmark -->
          <text x="78" y="44" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="25" font-weight="800" letter-spacing="0.04em" fill="#102B50">LEOTECH</text>
          <text x="79" y="61" font-family="Inter, sans-serif" font-size="10.2" font-weight="700" letter-spacing="0.14em" fill="#EA580C">SAUDI ENERGY COMPANY</text>
        </svg>
      `,
    },
    {
      id: 'ramad-pay',
      category: 'Zoho Implementation Success Stories',
      location: 'Minneapolis, United States',
      company: 'RAMAD PAY',
      title: 'How Ramad Pay Digitised Agent Onboarding and Compliance on Zoho',
      metricTarget: 2000,
      metricPrefix: '',
      metricSuffix: '+',
      metricLabel: 'Agents and users supported',
      themeClass: 'cs-theme-ramad',
      summary:
        'Ramad Pay automated multi-tier agent onboarding, KYC document verification, and compliance workflows on Zoho CRM and Zoho Creator, supporting rapid expansion across North America.',
      fullHighlights: [
        'Digitized end-to-end KYC verification and compliance approvals on Zoho',
        'Supports 2,000+ active agents and platform users with automated audit trails',
        'Accelerated partner onboarding turnaround from days to streamlined digital workflows',
      ],
      visualHtml: `
        <svg width="260" height="94" viewBox="0 0 268 94" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ramad Pay logo">
          <!-- Fintech Shield & Crest -->
          <rect x="14" y="20" width="46" height="46" rx="14" fill="#059669" />
          <path d="M29 51V33h9.5c3.2 0 5.5 1.9 5.5 4.8 0 2.4-1.6 4.1-4 4.6l4.4 8.6h-4.5l-4-8h-3v8H29Zm3.9-11.2h5.1c1.3 0 2.2-.8 2.2-1.9s-.9-1.9-2.2-1.9h-5.1v3.8Z" fill="#FFFFFF" />
          <!-- Wordmark -->
          <text x="74" y="49" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="25" font-weight="800" letter-spacing="-0.02em">
            <tspan fill="#102B50">RAMAD </tspan><tspan fill="#059669">PAY</tspan>
          </text>
          <text x="75" y="65" font-family="Inter, sans-serif" font-size="9.4" font-weight="600" letter-spacing="0.1em" fill="#526078">GLOBAL REMITTANCE &amp; FINTECH</text>
        </svg>
      `,
    },
  ];

  global.TECHNOSTORE_CASE_STUDIES = CASE_STUDIES_DATA;

  class CustomerSuccessShowcase {
    constructor(rootSelector, data) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) return;

      this.cases = data || [];
      this.track = this.root.querySelector('#csTrack');
      this.viewAllBtn = this.root.querySelector('#csViewAllBtn');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.hasCounted = false;

      this.init();
    }

    renderCards() {
      if (!this.track) return;
      this.track.innerHTML = '';

      this.cases.forEach((item, idx) => {
        const card = document.createElement('article');
        card.className = 'cs-card';
        card.setAttribute('role', 'listitem');
        card.dataset.caseId = item.id;
        card.style.setProperty('--cs-card-delay', `${idx * 0.1}s`);

        const formattedTarget = item.metricTarget.toLocaleString('en-US');

        card.innerHTML = `
          <!-- 1. Customer Logo / Visual Area -->
          <div class="cs-card-visual ${item.themeClass}">
            <div class="cs-logo-stage">
              ${item.visualHtml}
            </div>
          </div>

          <div class="cs-card-body">
            <!-- 2. Category & Location -->
            <div class="cs-meta-row">
              <span class="cs-category-pill">${item.category}</span>
              <span class="cs-location">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>${item.location}</span>
              </span>
            </div>

            <!-- 3. Company Name -->
            <span class="cs-company">${item.company}</span>

            <!-- 4. Case Study Title -->
            <h3 class="cs-title">${item.title}</h3>

            <!-- 5. Highlighted Success Metric Strip -->
            <div class="cs-metric-strip">
              <span class="cs-metric-accent" aria-hidden="true"></span>
              <span
                class="cs-metric-value"
                data-target="${item.metricTarget}"
                data-suffix="${item.metricSuffix}"
              >${item.metricPrefix}${formattedTarget}${item.metricSuffix}</span>
              <span class="cs-metric-label">${item.metricLabel}</span>
            </div>

            <!-- 6. Case Study Description (3-line clamp) -->
            <p class="cs-desc">${item.summary}</p>

            <!-- 7. Read Full Case Study Button -->
            <button type="button" class="cs-read-btn" data-read-case="${item.id}">
              <span>Read Full Case Study</span>
              <svg class="cs-read-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12H19M19 12L13 6M19 12L13 18" />
              </svg>
            </button>
          </div>
        `;

        card.querySelector('.cs-read-btn')?.addEventListener('click', () => this.openCaseStudyModal(item));
        this.track.appendChild(card);
      });
    }

    animateMetrics() {
      if (this.hasCounted) return;
      this.hasCounted = true;

      const metricEls = Array.from(this.root.querySelectorAll('.cs-metric-value'));
      if (this.prefersReducedMotion) return;

      const duration = 1300;
      const startTime = performance.now();

      metricEls.forEach((el) => {
        el.textContent = `0${el.dataset.suffix || ''}`;
      });

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

        metricEls.forEach((el) => {
          const target = parseInt(el.dataset.target || '0', 10);
          const suffix = el.dataset.suffix || '';
          const val = Math.round(eased * target).toLocaleString('en-US');
          el.textContent = `${val}${suffix}`;
        });

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    }

    openCaseStudyModal(item) {
      const modalBackdrop = document.getElementById('modalBackdrop');
      const modalBody = document.getElementById('modalBody');
      if (!modalBackdrop || !modalBody) return;

      const highlightsHtml = item.fullHighlights.map((h) => `<li>${h}</li>`).join('');
      modalBody.innerHTML = `
        <span class="modal-badge">${item.category} · ${item.location}</span>
        <h2 class="modal-title" id="modalTitle">${item.title}</h2>
        <p class="modal-sub">${item.summary}</p>
        <ul class="modal-feature-list">${highlightsHtml}</ul>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:12px;background:#FFF0F6;margin-bottom:16px;">
          <span style="font-size:20px;font-weight:800;color:#E50070;">${item.metricTarget.toLocaleString('en-US')}${item.metricSuffix}</span>
          <span style="font-size:13px;font-weight:700;color:#102B50;">${item.metricLabel}</span>
        </div>
        <button type="button" class="modal-submit" id="csModalQuoteBtn" style="width:100%;">Request Similar Solution →</button>
      `;

      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';

      document.getElementById('csModalQuoteBtn')?.addEventListener('click', () => {
        document.getElementById('quoteBtn')?.click();
      });
    }

    openAllCaseStudiesModal() {
      const modalBackdrop = document.getElementById('modalBackdrop');
      const modalBody = document.getElementById('modalBody');
      if (!modalBackdrop || !modalBody) return;

      const listHtml = this.cases
        .map(
          (c) => `
          <button type="button" class="dropdown-link" data-pick-case="${c.id}" style="border:1px solid #E5EAF2;text-align:left;">
            <span class="dropdown-title">${c.company} — ${c.metricTarget.toLocaleString('en-US')}${c.metricSuffix} ${c.metricLabel}</span>
            <span class="dropdown-desc">${c.category} · ${c.location}</span>
          </button>
        `
        )
        .join('');

      modalBody.innerHTML = `
        <span class="modal-badge">Customer Success Directory</span>
        <h2 class="modal-title" id="modalTitle">All Customer Case Studies</h2>
        <p class="modal-sub">Select a customer story to read full implementation highlights and verified outcomes.</p>
        <div style="display:flex;flex-direction:column;gap:8px;">${listHtml}</div>
      `;

      modalBackdrop.hidden = false;
      document.body.style.overflow = 'hidden';

      modalBody.querySelectorAll('[data-pick-case]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const found = this.cases.find((c) => c.id === btn.dataset.pickCase);
          if (found) this.openCaseStudyModal(found);
        });
      });
    }

    setupScrollReveal() {
      if (!('IntersectionObserver' in window)) {
        this.root.classList.add('is-visible');
        this.animateMetrics();
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.root.classList.add('is-visible');
              this.animateMetrics();
              observer.unobserve(this.root);
            }
          });
        },
        { threshold: 0.16 }
      );

      observer.observe(this.root);
    }

    init() {
      this.renderCards();
      this.setupScrollReveal();
      this.viewAllBtn?.addEventListener('click', () => {
        window.location.href = 'case-studies.html';
      });
    }
  }

  global.CustomerSuccessShowcase = CustomerSuccessShowcase;

  document.addEventListener('DOMContentLoaded', () => {
    new CustomerSuccessShowcase('#case-studies', CASE_STUDIES_DATA);
  });
})(window);
