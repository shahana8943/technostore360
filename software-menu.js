/* ==========================================================================
   TECHNOSTORE360 — SOFTWARE SOLUTIONS MEGA MENU & MOBILE ACCORDION CONTROLLER
   Populates dynamic brand submenus from window.TECHNOSTORE_CATALOG
   ========================================================================== */

(function (global) {
  'use strict';

  const BRAND_FILTER_NAMES = {
    microsoft: 'Microsoft',
    google: 'Google Workspace',
    zoho: 'Zoho',
    odoo: 'Odoo',
    tally: 'Tally',
    wasla: 'Wasla Soft',
  };

  const BRAND_SUBMENUS = {
    microsoft: {
      title: 'Microsoft',
      tag: 'Productivity & Cloud',
      catalogKey: 'microsoft',
      items: [
        { label: 'Microsoft 365 Business Basic', meta: 'INR 153.00 / user / mo · Save 10%', href: '/products?brand=Microsoft' },
        { label: 'Exchange Online Kiosk', meta: 'INR 133.65 / user / mo · Save 10%', href: '/products?search=Universal-Email-Collab&brand=Microsoft' },
        { label: 'Defender & Cloud Security', meta: 'Endpoint, PKI & Intune', href: '/products?search=Universal-Security&brand=Microsoft' },
      ],
    },
    google: {
      title: 'Google',
      tag: 'Collaboration',
      catalogKey: 'google',
      items: [
        { label: 'Google Workspace Starter', meta: 'INR 148.50 / user / mo · Save 45%', href: '/products?brand=Google+Workspace' },
        { label: 'Gmail, Drive, Docs & Meet', meta: 'Cloud productivity suite', href: '/products?search=Universal-Email-Collab&brand=Google+Workspace' },
        { label: 'Explore Google Editions', meta: 'Compare Workspace licenses', href: '/products?brand=Google+Workspace' },
      ],
    },
    zoho: {
      title: 'Zoho',
      tag: 'Unified Suite',
      catalogKey: 'zoho',
      items: [
        { label: 'ZOHO Workplace & CRM', meta: 'INR 210.00 / user / mo · Popular', href: '/products?brand=Zoho' },
        { label: 'Zoho Campaigns & CRM', meta: 'INR 180.00 / mo · Sales & Marketing', href: '/products?search=Universal-Sales-CRM&brand=Zoho' },
        { label: 'Zoho People HRMS', meta: 'INR 47.92 / user / mo · HR & People', href: '/products?search=Universal-HR-People&brand=Zoho' },
      ],
    },
    odoo: {
      title: 'Odoo',
      tag: 'Modular ERP',
      catalogKey: 'odoo',
      items: [
        { label: 'Odoo Standard', meta: 'INR 580.00 / user / mo · Billed annually', href: '/products?brand=Odoo' },
        { label: 'Finance & ERP Modules', meta: 'Accounting, CRM & Inventory', href: '/products?search=Universal-Finance-ERP&brand=Odoo' },
        { label: 'Odoo ERP Case Studies', meta: 'Verified client deployments', href: '/case-studies.html?category=Odoo+ERP+Success+Stories' },
      ],
    },
    tally: {
      title: 'Tally',
      tag: 'Accounting',
      catalogKey: 'tally',
      items: [
        { label: 'TallyPrime Business Suite', meta: 'GST accounting, billing & audit', href: '/products?brand=Tally' },
        { label: 'All Finance & ERP Software', meta: 'Compare accounting suites', href: '/products?search=Universal-Finance-ERP' },
        { label: 'Explore All Software', meta: 'Browse complete marketplace', href: '/products' },
      ],
    },
    wasla: {
      title: 'WaslaSoft',
      tag: 'POS & Retail',
      catalogKey: 'wasla',
      items: [
        { label: 'WaslaSoft Retail', meta: 'INR 15,000.00 · Popular', href: '/products?brand=Wasla+Soft' },
        { label: 'Sales & POS Systems', meta: 'Retail, restaurant & billing', href: '/products?search=Universal-Sales-CRM&brand=Wasla+Soft' },
        { label: 'Client Automation Stories', meta: 'Multi-branch deployments', href: '/case-studies.html?category=Business+Automation' },
      ],
    },
  };

  class SoftwareMegaMenu {
    constructor() {
      this.dropdown = document.getElementById('dropdown-software');
      this.trigger = document.querySelector('.nav-dropdown-trigger[data-dropdown="software"]');
      this.navItem = this.trigger?.closest('.nav-item');
      this.submenuEl = document.getElementById('swBrandSubmenu');
      this.subTitleEl = document.getElementById('swSubTitle');
      this.subTagEl = document.getElementById('swSubTag');
      this.subListEl = document.getElementById('swSubList');
      this.brandBtns = Array.from(document.querySelectorAll('#dropdown-software .sw-brand-btn'));
      this.catLinks = Array.from(document.querySelectorAll('#dropdown-software .sw-cat-link'));
      this.exploreLink = document.getElementById('swExploreAll');

      this.mobileAcc = document.getElementById('mobileSoftwareAcc');
      this.mobileTrigger = document.getElementById('mobileSoftwareTrigger');

      if (!this.dropdown || !this.trigger) return;
      this.init();
    }

    isHomePage() {
      const path = window.location.pathname;
      return path === '/' || path.endsWith('/index.html') || path.endsWith('index.html');
    }

    closeMenu(returnFocus = false) {
      this.navItem?.classList.remove('is-open');
      this.trigger?.setAttribute('aria-expanded', 'false');
      this.hideSubmenu();
      if (returnFocus) this.trigger?.focus();
    }

    hideSubmenu() {
      this.submenuEl?.classList.remove('is-open');
      this.brandBtns.forEach((b) => {
        b.classList.remove('is-submenu-open');
        b.setAttribute('aria-expanded', 'false');
      });
    }

    resolveUrl(href) {
      if (window.location.protocol === 'file:' && href.startsWith('/products')) {
        return href.replace(/^\/products/, 'products.html');
      }
      return href;
    }

    navigateToTarget(href) {
      this.closeMenu(false);
      if (href.startsWith('index.html#') && this.isHomePage()) {
        const id = href.split('#')[1];
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      window.location.href = this.resolveUrl(href);
    }

    showSubmenu(brandKey) {
      const cfg = BRAND_SUBMENUS[brandKey];
      if (!cfg || !this.submenuEl || !this.subListEl) return;

      this.brandBtns.forEach((b) => {
        const active = b.dataset.swBrand === brandKey;
        b.classList.toggle('is-submenu-open', active);
        b.setAttribute('aria-expanded', active ? 'true' : 'false');
      });

      // Pull live price/meta from window.TECHNOSTORE_CATALOG when available
      const catalog = global.TECHNOSTORE_CATALOG || [];
      const catalogMatch = catalog.find((p) => p.brandKey === brandKey);

      if (this.subTitleEl) this.subTitleEl.textContent = cfg.title;
      if (this.subTagEl) this.subTagEl.textContent = cfg.tag;

      this.subListEl.innerHTML = '';
      cfg.items.forEach((item, idx) => {
        const li = document.createElement('li');
        li.setAttribute('role', 'none');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sw-sub-link';
        btn.setAttribute('role', 'menuitem');

        let metaText = item.meta;
        if (idx === 0 && catalogMatch) {
          const priceStr = catalogMatch.unit ? `${catalogMatch.price} ${catalogMatch.unit}` : catalogMatch.price;
          metaText = `${priceStr}${catalogMatch.discount ? ` · ${catalogMatch.discount}` : ''}`;
        }

        btn.innerHTML = `
          <span class="sw-sub-name">${idx === 0 && catalogMatch ? catalogMatch.name : item.label}</span>
          <span class="sw-sub-meta">${metaText}</span>
        `;

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (item.href) {
            this.navigateToTarget(item.href);
          }
        });

        li.appendChild(btn);
        this.subListEl.appendChild(li);
      });

      this.submenuEl.classList.add('is-open');
    }

    setupEvents() {
      let hoverCloseTimer = null;
      const openHoverMenu = () => {
        if (hoverCloseTimer) clearTimeout(hoverCloseTimer);
        this.navItem?.classList.add('is-open');
        this.trigger?.setAttribute('aria-expanded', 'true');
      };
      const scheduleCloseHoverMenu = () => {
        hoverCloseTimer = setTimeout(() => {
          this.closeMenu(false);
        }, 120);
      };

      // Clicking "Software Solutions" navigates directly to /products listing
      this.trigger.addEventListener(
        'click',
        (e) => {
          e.preventDefault();
          e.stopImmediatePropagation();
          this.navigateToTarget('/products');
        },
        true
      );

      // Hover opens the two-column Software Solutions mega menu cleanly
      this.navItem?.addEventListener('mouseenter', openHoverMenu);
      this.navItem?.addEventListener('mouseleave', scheduleCloseHoverMenu);

      // Hover or focus on a Brand reveals its dynamic submenu
      this.brandBtns.forEach((btn, idx) => {
        const brandKey = btn.dataset.swBrand;
        btn.addEventListener('mouseenter', () => this.showSubmenu(brandKey));
        btn.addEventListener('focus', () => this.showSubmenu(brandKey));

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const brandName = BRAND_FILTER_NAMES[brandKey] || '';
          this.navigateToTarget(brandName ? `/products?brand=${encodeURIComponent(brandName)}` : '/products');
        });

        btn.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            this.brandBtns[(idx + 1) % this.brandBtns.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            this.brandBtns[(idx - 1 + this.brandBtns.length) % this.brandBtns.length].focus();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.showSubmenu(brandKey);
            const firstSub = this.subListEl?.querySelector('.sw-sub-link');
            if (firstSub) firstSub.focus();
          }
        });
      });

      // Moving to Software Solutions column hides flyout neatly
      this.catLinks.forEach((link, idx) => {
        link.addEventListener('mouseenter', () => this.hideSubmenu());
        link.addEventListener('focus', () => this.hideSubmenu());
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const href = link.getAttribute('href') || 'index.html#trending';
          this.navigateToTarget(href);
        });
        link.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            this.catLinks[(idx + 1) % this.catLinks.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            this.catLinks[(idx - 1 + this.catLinks.length) % this.catLinks.length].focus();
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const targetBrand = this.brandBtns[Math.min(idx, this.brandBtns.length - 1)];
            targetBrand?.focus();
          }
        });
      });

      this.subListEl?.addEventListener('keydown', (e) => {
        const subItems = Array.from(this.subListEl.querySelectorAll('.sw-sub-link'));
        const cur = subItems.indexOf(document.activeElement);
        if (cur === -1) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          subItems[(cur + 1) % subItems.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          subItems[(cur - 1 + subItems.length) % subItems.length].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const openBtn = this.brandBtns.find((b) => b.classList.contains('is-submenu-open')) || this.brandBtns[0];
          openBtn?.focus();
        }
      });

      this.exploreLink?.addEventListener('click', (e) => {
        e.preventDefault();
        this.navigateToTarget('/products');
      });

      this.dropdown.addEventListener('mouseleave', () => this.hideSubmenu());

      // Global Escape handler (capture phase runs before script.js) closes Software Solutions dropdown + returns focus
      document.addEventListener(
        'keydown',
        (e) => {
          if (
            e.key === 'Escape' &&
            (this.navItem?.classList.contains('is-open') || this.dropdown.contains(document.activeElement))
          ) {
            e.preventDefault();
            e.stopPropagation();
            this.closeMenu(true);
          }
        },
        true
      );

      // Mobile drawer accordion toggle
      if (this.mobileAcc && this.mobileTrigger) {
        this.mobileTrigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const open = this.mobileAcc.classList.toggle('is-open');
          this.mobileTrigger.setAttribute('aria-expanded', String(open));
        });
      }
    }

    init() {
      this.setupEvents();
    }
  }

  global.SoftwareMegaMenu = SoftwareMegaMenu;

  document.addEventListener('DOMContentLoaded', () => {
    new SoftwareMegaMenu();
  });
})(window);
