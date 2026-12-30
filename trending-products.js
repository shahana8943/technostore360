/* ==========================================================================
   TECHNOSTORE360 — DYNAMIC PRODUCT CATALOG & TRENDING PRODUCTS SHOWCASE
   Reusable component: window.TrendingProductsShowcase
   ========================================================================== */

(function (global) {
  'use strict';

  /* Dynamic product catalog (single source of truth, preserving all prices & discounts) */
  const TECHNOSTORE_CATALOG = [
    {
      id: 'google-workspace-starter',
      brandKey: 'google',
      name: 'Google Workspace Starter',
      category: 'Software Solutions',
      badge: 'Popular',
      discount: 'Save 45%',
      price: 'INR 148.50',
      unit: '/ user / month',
      originalPrice: 'INR 270.00',
      billing: 'Billed annually',
      themeClass: 'tp-theme-google',
      logoHtml: `
        <svg width="168" height="96" viewBox="0 0 110 78" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google">
          <path d="M74.4 25.3c0-1.4-.12-2.75-.35-4.05H55v7.67h10.9c-.47 2.53-1.9 4.68-4.04 6.12v5.08h6.54c3.83-3.53 6-8.72 6-14.82Z" fill="#4285F4"/>
          <path d="M55 45c5.47 0 10.06-1.81 13.4-4.9l-6.54-5.08c-1.81 1.21-4.13 1.93-6.86 1.93-5.28 0-9.75-3.56-11.35-8.35h-6.76v5.24C40.21 40.44 47.07 45 55 45Z" fill="#34A853"/>
          <path d="M43.65 28.6a11.96 11.96 0 0 1 0-7.6V15.76h-6.76a20.17 20.17 0 0 0 0 18.08l6.76-5.24Z" fill="#FBBC05"/>
          <path d="M55 12.65c2.97 0 5.64 1.02 7.74 3.03l5.8-5.8C65.05 6.62 60.46 4.6 55 4.6c-7.93 0-14.79 4.56-18.11 11.16l6.76 5.24c1.6-4.79 6.07-8.35 11.35-8.35Z" fill="#EA4335"/>
          <text x="55" y="70" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="-0.6">
            <tspan fill="#4285F4">G</tspan><tspan fill="#EA4335">o</tspan><tspan fill="#FBBC05">o</tspan><tspan fill="#4285F4">g</tspan><tspan fill="#34A853">l</tspan><tspan fill="#EA4335">e</tspan>
          </text>
        </svg>
      `,
    },
    {
      id: 'microsoft-365-business-basic',
      brandKey: 'microsoft',
      name: 'Microsoft 365 Business Basic',
      category: 'Software Solutions',
      badge: 'Popular',
      discount: 'Save 10%',
      price: 'INR 153.00',
      unit: '/ user / month',
      originalPrice: 'INR 170.00',
      billing: 'Billed annually',
      themeClass: 'tp-theme-microsoft',
      logoHtml: `
        <svg width="176" height="96" viewBox="0 0 124 78" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Microsoft">
          <rect x="43" y="6" width="18" height="18" fill="#F25022"/>
          <rect x="63" y="6" width="18" height="18" fill="#7FBA00"/>
          <rect x="43" y="26" width="18" height="18" fill="#00A4EF"/>
          <rect x="63" y="26" width="18" height="18" fill="#FFB900"/>
          <text x="62" y="69" text-anchor="middle" fill="#526078" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="19.5" font-weight="600" letter-spacing="-0.4">Microsoft</text>
        </svg>
      `,
    },
    {
      id: 'odoo-standard',
      brandKey: 'odoo',
      name: 'Odoo Standard',
      category: 'Software Solutions',
      badge: 'Popular',
      discount: null,
      price: 'INR 580.00',
      unit: '/ user / month',
      originalPrice: null,
      billing: 'Billed annually',
      themeClass: 'tp-theme-odoo',
      logoHtml: `
        <svg width="166" height="62" viewBox="0 0 114 40" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Odoo">
          <circle cx="17" cy="22" r="9.5" stroke="#714B67" stroke-width="4"/>
          <circle cx="43" cy="22" r="9.5" stroke="#8F8F8F" stroke-width="4"/>
          <path d="M52.5 8v23" stroke="#8F8F8F" stroke-width="4" stroke-linecap="round"/>
          <circle cx="70" cy="22" r="9.5" stroke="#8F8F8F" stroke-width="4"/>
          <circle cx="96" cy="22" r="9.5" stroke="#8F8F8F" stroke-width="4"/>
        </svg>
      `,
    },
    {
      id: 'waslasoft-retail',
      brandKey: 'wasla',
      name: 'Waslasoft Retail',
      category: 'Software Solutions',
      badge: 'Popular',
      discount: null,
      price: 'INR 15,000.00',
      unit: '',
      originalPrice: null,
      billing: '',
      themeClass: 'tp-theme-wasla',
      logoHtml: `
        <svg width="188" height="86" viewBox="0 0 146 60" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Waslasoft">
          <text x="73" y="21" text-anchor="middle" fill="#1C9AD6" font-family="Segoe UI, Tahoma, sans-serif" font-size="16" font-weight="700">وصله سوفت</text>
          <text x="73" y="48" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" letter-spacing="-0.5">
            <tspan fill="#1E3A8A">wasla</tspan><tspan fill="#1C9AD6">soft</tspan>
          </text>
        </svg>
      `,
    },
    {
      id: 'zoho-workplace-crm',
      brandKey: 'zoho',
      name: 'ZOHO Workplace & CRM',
      category: 'Email & Collaboration',
      badge: 'Popular',
      discount: null,
      price: 'INR 210.00',
      unit: '/ user / month',
      originalPrice: null,
      billing: 'Billed annually',
      themeClass: 'tp-theme-zoho',
      logoHtml: `
        <div style="display:inline-flex;align-items:center;gap:10px;">
          <svg width="58" height="24" viewBox="0 0 48 20" fill="none" aria-hidden="true">
            <rect x="1" y="3" width="10" height="10" rx="2" transform="rotate(-7 1 3)" fill="#FFFFFF" stroke="#E42527" stroke-width="1.7" />
            <rect x="12" y="2" width="10" height="10" rx="2" transform="rotate(6 12 2)" fill="#FFFFFF" stroke="#00A651" stroke-width="1.7" />
            <rect x="23" y="3.5" width="10" height="10" rx="2" transform="rotate(-5 23 3.5)" fill="#FFFFFF" stroke="#0088CE" stroke-width="1.7" />
            <rect x="34" y="2.5" width="10" height="10" rx="2" transform="rotate(7 34 2.5)" fill="#FFFFFF" stroke="#F7B500" stroke-width="1.7" />
          </svg>
          <span style="font-family:var(--font-display);font-size:24px;font-weight:800;color:#102B50;letter-spacing:0.03em;">ZOHO</span>
        </div>
      `,
    },
    {
      id: 'dinstar-voip-gateway',
      brandKey: 'dinstar',
      name: 'DINSTAR VoIP Gateway',
      category: 'Hardware',
      badge: 'Popular',
      discount: null,
      price: 'INR 18,500.00',
      unit: '',
      originalPrice: null,
      billing: 'Hardware + setup',
      themeClass: 'tp-theme-dinstar',
      logoHtml: `
        <div style="display:inline-flex;align-items:center;gap:10px;">
          <svg width="32" height="24" viewBox="0 0 24 18" fill="none" aria-hidden="true">
            <path d="M2 14C6 7.5 11.5 4.5 19.5 4.5" stroke="#0088CE" stroke-width="2.2" stroke-linecap="round" />
            <path d="M5.5 15C8.6 10.2 13 7.8 19.5 7.8" stroke="#189AD6" stroke-width="2.1" stroke-linecap="round" />
            <path d="M9.5 15.8C11.6 12.8 14.6 11.2 19.5 11.2" stroke="#4BB5E7" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span style="font-family:var(--font-display);font-size:23px;font-weight:800;color:#102B50;letter-spacing:0.03em;">DINSTAR</span>
        </div>
      `,
    },
  ];

  global.TECHNOSTORE_CATALOG = TECHNOSTORE_CATALOG;

  class TrendingProductsShowcase {
    constructor(rootSelector, catalogData) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) return;

      this.catalog = catalogData || [];
      this.track = this.root.querySelector('#tpTrack');
      this.viewport = this.root.querySelector('#tpViewport');
      this.prevBtn = this.root.querySelector('#tpPrevBtn');
      this.nextBtn = this.root.querySelector('#tpNextBtn');
      this.progressFill = this.root.querySelector('#tpProgressFill');
      this.progressLabel = this.root.querySelector('#tpProgressLabel');
      this.showMoreBtn = this.root.querySelector('#tpShowMoreBtn');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.wishlist = new Set();
      this.didDrag = false;
      this.init();
    }

    renderCards() {
      if (!this.track) return;
      this.track.innerHTML = '';

      this.catalog.forEach((product, idx) => {
        const card = document.createElement('article');
        card.className = 'tp-card';
        card.setAttribute('role', 'listitem');
        card.tabIndex = 0;
        card.dataset.product = product.name;
        card.setAttribute('aria-label', `${product.name}, starting at ${product.price} ${product.unit}`);
        card.style.setProperty('--tp-card-delay', `${idx * 0.08}s`);

        const discountHtml = product.discount
          ? `<span class="tp-badge-discount">
               <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <path d="M8.5 2H3v5.5l6.5 6.5L15 8.5 8.5 2Z"/>
                 <circle cx="5.75" cy="5.25" r="0.8" fill="currentColor" stroke="none"/>
               </svg>
               ${product.discount}
             </span>`
          : '';

        const billingParts = [];
        if (product.originalPrice) {
          billingParts.push(`<span class="tp-original-price">${product.originalPrice}</span>`);
        }
        if (product.billing) {
          billingParts.push(`<span>${product.billing}</span>`);
        }

        card.innerHTML = `
          <!-- Top Visual Panel (Direct Large Logo, Soft Brand Wash -> White) -->
          <div class="tp-card-visual ${product.themeClass}">
            <div class="tp-visual-top">
              <div class="tp-badges-group">
                <span class="tp-badge-popular">${product.badge}</span>
                ${discountHtml}
              </div>
              <button
                type="button"
                class="tp-wishlist-btn"
                aria-label="Save ${product.name} to wishlist"
                aria-pressed="false"
                data-wishlist-id="${product.id}"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z"/>
                </svg>
              </button>
            </div>

            <div class="tp-logo-stage">
              ${product.logoHtml}
            </div>
          </div>

          <!-- Spacious Clean Details & Prominent Pink Pricing (Button-Free) -->
          <div class="tp-card-body">
            <span class="tp-category-tag">${product.category}</span>
            <h3 class="tp-product-name">${product.name}</h3>

            <div class="tp-pricing-block">
              <span class="tp-starting-label">Starting At</span>
              <div class="tp-price-row">
                <span class="tp-price-value">${product.price}</span>
                ${product.unit ? `<span class="tp-price-unit">${product.unit}</span>` : ''}
              </div>
              <div class="tp-billing-row">
                ${billingParts.join('<span aria-hidden="true">·</span>')}
              </div>
            </div>
          </div>
        `;

        this.bindCardEvents(card, product);
        this.track.appendChild(card);
      });
    }

    openProductDetail(brandKey) {
      const brandCard = document.querySelector(`.brand-card[data-brand="${brandKey}"]`);
      if (brandCard) brandCard.click();
    }

    bindCardEvents(card, product) {
      const wishBtn = card.querySelector('.tp-wishlist-btn');
      wishBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const saved = !this.wishlist.has(product.id);
        if (saved) this.wishlist.add(product.id);
        else this.wishlist.delete(product.id);
        wishBtn.classList.toggle('is-saved', saved);
        wishBtn.setAttribute('aria-pressed', String(saved));
      });

      if (!this.prefersReducedMotion) {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty('--tp-rx', `${(-py * 4.5).toFixed(2)}deg`);
          card.style.setProperty('--tp-ry', `${(px * 5.5).toFixed(2)}deg`);
        });

        card.addEventListener('mouseleave', () => {
          card.style.setProperty('--tp-rx', '0deg');
          card.style.setProperty('--tp-ry', '0deg');
        });
      }

      card.addEventListener('click', () => {
        if (this.didDrag) return;
        this.openProductDetail(product.brandKey);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (e.target.closest('.tp-wishlist-btn')) return;
          e.preventDefault();
          this.openProductDetail(product.brandKey);
        }
      });
    }

    updateScrollState() {
      if (!this.viewport) return;
      const maxScroll = Math.max(1, this.viewport.scrollWidth - this.viewport.clientWidth);
      const scrollLeft = this.viewport.scrollLeft;

      if (this.prevBtn) this.prevBtn.disabled = scrollLeft <= 4;
      if (this.nextBtn) this.nextBtn.disabled = scrollLeft >= maxScroll - 4;

      const visibleRatio = Math.min(1, this.viewport.clientWidth / Math.max(1, this.viewport.scrollWidth));
      const progressRatio = visibleRatio + (1 - visibleRatio) * Math.min(1, scrollLeft / maxScroll);

      if (this.progressFill) {
        this.progressFill.style.width = `${(progressRatio * 100).toFixed(1)}%`;
      }

      if (this.progressLabel) {
        const total = this.catalog.length;
        const firstCard = this.track?.querySelector('.tp-card');
        const cardW = firstCard ? firstCard.getBoundingClientRect().width : 300;
        const visibleCount = Math.max(1, Math.min(total, Math.floor((this.viewport.clientWidth + 26) / (cardW + 20))));
        const maxSteps = Math.max(0, total - visibleCount);
        const step = Math.round((scrollLeft / maxScroll) * maxSteps);
        const start = Math.min(total, 1 + step);
        const end = Math.min(total, start + visibleCount - 1);
        this.progressLabel.textContent = visibleCount === 1 ? `${start} of ${total}` : `${start}–${end} of ${total}`;
      }
    }

    setupDragScroll() {
      if (!this.viewport) return;
      let isDown = false;
      let startX = 0;
      let startScroll = 0;

      this.viewport.addEventListener('mousedown', (e) => {
        if (e.target.closest('button')) return;
        isDown = true;
        this.didDrag = false;
        startX = e.pageX;
        startScroll = this.viewport.scrollLeft;
        this.viewport.classList.add('is-dragging');
      });

      window.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 6) this.didDrag = true;
        this.viewport.scrollLeft = startScroll - dx;
      });

      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        this.viewport.classList.remove('is-dragging');
        setTimeout(() => {
          this.didDrag = false;
        }, 40);
      });
    }

    setupCarouselControls() {
      if (!this.viewport) return;

      const scrollByCard = (dir) => {
        const firstCard = this.track?.querySelector('.tp-card');
        const step = firstCard ? firstCard.getBoundingClientRect().width + 26 : 380;
        this.viewport.scrollBy({ left: dir * step, behavior: 'smooth' });
      };

      this.prevBtn?.addEventListener('click', () => scrollByCard(-1));
      this.nextBtn?.addEventListener('click', () => scrollByCard(1));
      this.viewport.addEventListener('scroll', () => this.updateScrollState(), { passive: true });
      window.addEventListener('resize', () => this.updateScrollState(), { passive: true });

      this.showMoreBtn?.addEventListener('click', () => {
        const maxScroll = this.viewport.scrollWidth - this.viewport.clientWidth;
        if (this.viewport.scrollLeft < maxScroll - 8) {
          this.viewport.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          document.getElementById('searchTrigger')?.click();
        }
      });

      this.setupDragScroll();
      this.updateScrollState();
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
        { threshold: 0.14 }
      );

      observer.observe(this.root);
    }

    init() {
      this.renderCards();
      this.setupCarouselControls();
      this.setupScrollReveal();
    }
  }

  global.TrendingProductsShowcase = TrendingProductsShowcase;

  document.addEventListener('DOMContentLoaded', () => {
    new TrendingProductsShowcase('#trending', TECHNOSTORE_CATALOG);
  });
})(window);
