/* ==========================================================================
   TECHNOSTORE360 — PARTNER & RESELLER PROGRAM COMPONENT
   Reusable, isolated component: window.PartnerResellerShowcase
   ========================================================================== */

(function (global) {
  'use strict';

  class PartnerResellerShowcase {
    constructor(rootSelector) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) return;

      this.counterEl = this.root.querySelector('#prCounterNum');
      this.visualStage = this.root.querySelector('#prVisualStage');
      this.resellerBtn = this.root.querySelector('#becomeResellerBtn');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.hasCounted = false;

      this.init();
    }

    animateCounterTo25() {
      if (this.hasCounted || !this.counterEl) return;
      this.hasCounted = true;

      if (this.prefersReducedMotion) {
        this.counterEl.textContent = '25';
        return;
      }

      const duration = 1500;
      const target = 25;
      const startTime = performance.now();
      this.counterEl.textContent = '0';

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Smooth easeOutExpo curve
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.round(eased * target);
        this.counterEl.textContent = String(current);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          this.counterEl.textContent = '25';
        }
      };

      requestAnimationFrame(step);
    }

    setupParallax() {
      if (this.prefersReducedMotion || !this.visualStage) return;

      this.visualStage.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 680) return;
        const rect = this.visualStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        this.visualStage.style.transform = `rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;
      });

      this.visualStage.addEventListener('mouseleave', () => {
        this.visualStage.style.transform = '';
      });
    }

    setupResellerAction() {
      if (!this.resellerBtn) return;
      this.resellerBtn.addEventListener('click', () => {
        const quoteBtn = document.getElementById('quoteBtn');
        if (quoteBtn) {
          quoteBtn.click();
        }
      });
    }

    setupScrollReveal() {
      if (!('IntersectionObserver' in window)) {
        this.root.classList.add('is-visible');
        this.animateCounterTo25();
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.root.classList.add('is-visible');
              this.animateCounterTo25();
              observer.unobserve(this.root);
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(this.root);
    }

    init() {
      this.setupParallax();
      this.setupResellerAction();
      this.setupScrollReveal();
    }
  }

  global.PartnerResellerShowcase = PartnerResellerShowcase;

  document.addEventListener('DOMContentLoaded', () => {
    new PartnerResellerShowcase('#partner-program');
  });
})(window);
