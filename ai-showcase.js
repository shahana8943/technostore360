/* ==========================================================================
   TECHNOSTORE360 — AI & INNOVATIVE PRODUCTS SHOWCASE COMPONENT
   Reusable, isolated component: window.AIInnovationShowcase
   ========================================================================== */

(function (global) {
  'use strict';

  class AIInnovationShowcase {
    constructor(rootSelector) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) return;

      this.scroller = this.root.querySelector('#aiCategoriesScroller');
      this.categories = Array.from(this.root.querySelectorAll('.ai-cat-item'));
      this.markers = Array.from(this.root.querySelectorAll('.ai-rail-marker'));
      this.railFill = this.root.querySelector('#aiRailFill');
      this.wavesSvg = this.root.querySelector('.ai-waves-svg');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.activeIndex = 0;
      this.programmaticLockUntil = 0;
      this.init();
    }

    setActive(index) {
      if (index < 0 || index >= this.categories.length) return;
      this.activeIndex = index;

      this.categories.forEach((cat, idx) => {
        cat.classList.toggle('is-active', idx === index);
      });

      this.markers.forEach((marker, idx) => {
        const active = idx === index;
        marker.classList.toggle('is-active', active);
        marker.setAttribute('aria-selected', String(active));
      });

      if (this.railFill) {
        const pct = ((index + 1) / this.categories.length) * 100;
        this.railFill.style.height = `${pct}%`;
      }
    }

    scrollToCategory(index) {
      const target = this.categories[index];
      if (!target || !this.scroller) return;
      this.programmaticLockUntil = performance.now() + 650;
      this.setActive(index);
      this.scroller.scrollTo({
        top: target.offsetTop,
        behavior: this.prefersReducedMotion ? 'auto' : 'smooth',
      });
    }

    setupCategoryScrollSync() {
      if (!this.scroller || !this.categories.length) return;

      const cancelProgrammaticLock = () => {
        this.programmaticLockUntil = 0;
      };
      this.scroller.addEventListener('wheel', cancelProgrammaticLock, { passive: true });
      this.scroller.addEventListener('touchstart', cancelProgrammaticLock, { passive: true });

      // Sync active category based on scroll position inside the category scroller
      let ticking = false;
      this.scroller.addEventListener(
        'scroll',
        () => {
          if (performance.now() < this.programmaticLockUntil) return;
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const scrollTop = this.scroller.scrollTop;
            const anchorY = scrollTop + 28;

            let closestIdx = 0;
            let minDist = Infinity;
            this.categories.forEach((cat, idx) => {
              const dist = Math.abs(cat.offsetTop - anchorY);
              if (dist < minDist) {
                minDist = dist;
                closestIdx = idx;
              }
            });

            if (closestIdx !== this.activeIndex) {
              this.setActive(closestIdx);
            }
            ticking = false;
          });
        },
        { passive: true }
      );

      // Click markers (01 - 04) to jump directly
      this.markers.forEach((marker) => {
        marker.addEventListener('click', () => {
          const idx = parseInt(marker.dataset.aiIndex || '0', 10);
          this.scrollToCategory(idx);
        });
      });

      // Clicking or keyboard-activating a category focuses it smoothly
      this.categories.forEach((cat, idx) => {
        cat.addEventListener('click', () => {
          this.scrollToCategory(idx);
        });

        cat.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowDown' && idx < this.categories.length - 1) {
            e.preventDefault();
            this.scrollToCategory(idx + 1);
            this.categories[idx + 1].focus();
          } else if (e.key === 'ArrowUp' && idx > 0) {
            e.preventDefault();
            this.scrollToCategory(idx - 1);
            this.categories[idx - 1].focus();
          }
        });
      });
    }

    setupSubtleWaveParallax() {
      if (this.prefersReducedMotion || !this.wavesSvg) return;
      const card = this.root.querySelector('.ai-showcase-card');
      if (!card) return;

      card.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 960) return;
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        this.wavesSvg.style.transform = `translate3d(${(-nx * 10).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0)`;
      });

      card.addEventListener('mouseleave', () => {
        this.wavesSvg.style.transform = 'translate3d(0, 0, 0)';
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

    init() {
      this.setActive(0);
      this.setupCategoryScrollSync();
      this.setupSubtleWaveParallax();
      this.setupScrollReveal();
    }
  }

  global.AIInnovationShowcase = AIInnovationShowcase;

  document.addEventListener('DOMContentLoaded', () => {
    new AIInnovationShowcase('#ai-products');
  });
})(window);
