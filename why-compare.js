/* ==========================================================================
   TECHNOSTORE360 — WHY BUY THROUGH TECHNOSTORE360 COMPARISON CONTROLLER
   ========================================================================== */

(function (global) {
  'use strict';

  class WhyCompareSection {
    constructor(selector) {
      this.section = document.querySelector(selector);
      if (!this.section) return;

      this.scrollEl = this.section.querySelector('#wcScroll');
      this.thumbEl = this.section.querySelector('#wcScrollThumb');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      this.init();
    }

    setupReveal() {
      if (this.prefersReducedMotion || !('IntersectionObserver' in window)) {
        this.section.classList.add('is-visible');
        return;
      }

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.section.classList.add('is-visible');
              io.disconnect();
            }
          });
        },
        { threshold: 0.14 }
      );

      io.observe(this.section);
    }

    setupMobileScrollIndicator() {
      if (!this.scrollEl || !this.thumbEl) return;

      const updateThumb = () => {
        const maxScroll = this.scrollEl.scrollWidth - this.scrollEl.clientWidth;
        if (maxScroll <= 0) return;
        const ratio = Math.min(1, Math.max(0, this.scrollEl.scrollLeft / maxScroll));
        this.thumbEl.style.transform = `translateX(${ratio * 122}%)`;
      };

      this.scrollEl.addEventListener('scroll', updateThumb, { passive: true });
      window.addEventListener('resize', updateThumb, { passive: true });
    }

    init() {
      this.setupReveal();
      this.setupMobileScrollIndicator();
    }
  }

  global.WhyCompareSection = WhyCompareSection;

  document.addEventListener('DOMContentLoaded', () => {
    new WhyCompareSection('#why-technostore');
  });
})(window);
