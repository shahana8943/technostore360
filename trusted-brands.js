/* ==========================================================================
   TECHNOSTORE360 — TRUSTED BRANDS SHOWCASE COMPONENT
   Reusable, isolated component: window.TrustedBrandsShowcase
   ========================================================================== */

(function (global) {
  'use strict';

  const TRUSTED_BRANDS = [
    {
      key: 'microsoft',
      name: 'Microsoft 365',
      category: 'Productivity & Cloud',
      floatDelay: '0s',
      logoHtml: `
        <div class="tb-logo-ms">
          <svg width="24" height="24" viewBox="0 0 21 21" aria-hidden="true">
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
            <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
          </svg>
          <span>Microsoft 365</span>
        </div>
      `,
    },
    {
      key: 'google',
      name: 'Google Workspace',
      category: 'Cloud Collaboration',
      floatDelay: '-0.9s',
      logoHtml: `
        <div class="tb-logo-google">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46c-.28 1.5-1.12 2.77-2.39 3.62v3.01h3.87c2.26-2.08 3.58-5.15 3.58-8.84z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3.01c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.1C3.25 21.31 7.31 24 12 24z" />
            <path fill="#FBBC05" d="M5.27 14.28A7.19 7.19 0 0 1 4.89 12c0-.79.14-1.56.38-2.28v-3.1H1.27A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.27 5.38l4-3.1z" />
            <path fill="#EA4335" d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.27 6.62l4 3.1c.95-2.85 3.6-4.96 6.73-4.96z" />
          </svg>
          <span>Google Workspace</span>
        </div>
      `,
    },
    {
      key: 'zoho',
      name: 'Zoho',
      category: 'Unified Business Suite',
      floatDelay: '-1.8s',
      logoHtml: `
        <div class="tb-logo-zoho">
          <svg width="46" height="19" viewBox="0 0 48 20" fill="none" aria-hidden="true">
            <rect x="1" y="3" width="10" height="10" rx="2" transform="rotate(-7 1 3)" fill="#FFFFFF" stroke="#E42527" stroke-width="1.7" />
            <rect x="12" y="2" width="10" height="10" rx="2" transform="rotate(6 12 2)" fill="#FFFFFF" stroke="#00A651" stroke-width="1.7" />
            <rect x="23" y="3.5" width="10" height="10" rx="2" transform="rotate(-5 23 3.5)" fill="#FFFFFF" stroke="#0088CE" stroke-width="1.7" />
            <rect x="34" y="2.5" width="10" height="10" rx="2" transform="rotate(7 34 2.5)" fill="#FFFFFF" stroke="#F7B500" stroke-width="1.7" />
          </svg>
          <span class="tb-zoho-text">ZOHO</span>
        </div>
      `,
    },
    {
      key: 'odoo',
      name: 'Odoo',
      category: 'Modular ERP Platform',
      floatDelay: '-2.7s',
      logoHtml: `
        <div class="tb-logo-odoo" aria-label="Odoo">
          <span class="tb-odoo-o">o</span><span class="tb-odoo-doo">doo</span>
        </div>
      `,
    },
    {
      key: 'wasla',
      name: 'Wasla Soft',
      category: 'Retail POS & Business',
      floatDelay: '-3.6s',
      logoHtml: `
        <div class="tb-logo-wasla">
          <span class="tb-wasla-ar" lang="ar" dir="rtl">وصلة سوفت</span>
          <span class="tb-wasla-en">
            <span class="tb-wasla-navy">wasla</span><span class="tb-wasla-cyan">soft</span>
          </span>
        </div>
      `,
    },
    {
      key: 'dinstar',
      name: 'Dinstar',
      category: 'VoIP & Communication',
      floatDelay: '-4.5s',
      logoHtml: `
        <div class="tb-logo-dinstar">
          <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
            <path d="M2 14C6 7.5 11.5 4.5 19.5 4.5" stroke="#0088CE" stroke-width="2.2" stroke-linecap="round" />
            <path d="M5.5 15C8.6 10.2 13 7.8 19.5 7.8" stroke="#189AD6" stroke-width="2.1" stroke-linecap="round" />
            <path d="M9.5 15.8C11.6 12.8 14.6 11.2 19.5 11.2" stroke="#4BB5E7" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="tb-dinstar-text">DINSTAR</span>
        </div>
      `,
    },
  ];

  class TrustedBrandsShowcase {
    constructor(rootSelector) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) return;

      this.track = this.root.querySelector('#tbMarqueeTrack');
      this.viewport = this.root.querySelector('#tbMarqueeViewport');
      this.exploreAllBtn = this.root.querySelector('#tbExploreAllBtn');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.init();
    }

    buildGroup(isDuplicate) {
      const group = document.createElement('div');
      group.className = 'tb-marquee-group';
      if (isDuplicate) {
        group.setAttribute('aria-hidden', 'true');
      }

      TRUSTED_BRANDS.forEach((brand, idx) => {
        const slot = document.createElement('div');
        slot.className = 'tb-card-slot';
        slot.style.setProperty('--tb-stagger', `${0.06 * idx}s`);
        slot.style.setProperty('--tb-float-delay', brand.floatDelay);

        const floatWrap = document.createElement('div');
        floatWrap.className = 'tb-card-float';

        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'tb-card';
        card.dataset.tbBrand = brand.key;
        card.setAttribute('aria-label', `${brand.name} — ${brand.category}`);
        if (isDuplicate) {
          card.tabIndex = -1;
        }

        card.innerHTML = `
          <div class="tb-card-logo">${brand.logoHtml}</div>
          <div class="tb-card-meta">
            <span class="tb-card-cat">${brand.category}</span>
            <span class="tb-card-explore">Explore Brand <span aria-hidden="true">→</span></span>
          </div>
        `;

        this.attachCardEvents(card, brand.key);
        floatWrap.appendChild(card);
        slot.appendChild(floatWrap);
        group.appendChild(slot);
      });

      return group;
    }

    attachCardEvents(card, brandKey) {
      if (!this.prefersReducedMotion) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty('--rx', `${(-py * 11).toFixed(2)}deg`);
          card.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`);
        });

        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      }

      card.addEventListener('click', () => {
        const existingBrandCard = document.querySelector(`.brand-card[data-brand="${brandKey}"]`);
        if (existingBrandCard) {
          existingBrandCard.click();
        }
      });
    }

    setupScrollReveal() {
      if (!('IntersectionObserver' in window)) {
        this.root.classList.add('is-visible');
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.root.classList.add('is-visible');
              observer.unobserve(this.root);
            }
          });
        },
        { threshold: 0.16 }
      );

      observer.observe(this.root);
    }

    setupExploreAll() {
      if (!this.exploreAllBtn) return;
      this.exploreAllBtn.addEventListener('click', () => {
        const searchBtn = document.getElementById('searchTrigger');
        if (searchBtn) {
          searchBtn.click();
        }
      });
    }

    init() {
      if (!this.track) return;
      this.track.appendChild(this.buildGroup(false));
      if (!this.prefersReducedMotion) {
        this.track.appendChild(this.buildGroup(true));
      }

      this.setupScrollReveal();
      this.setupExploreAll();
    }
  }

  global.TrustedBrandsShowcase = TrustedBrandsShowcase;

  document.addEventListener('DOMContentLoaded', () => {
    new TrustedBrandsShowcase('#trusted-brands');
  });
})(window);
