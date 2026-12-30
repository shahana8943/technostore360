/* ==========================================================================
   TECHNOSTORE360 — FREQUENTLY ASKED QUESTIONS CONTROLLER
   Accessible single-open accordion + View All 8 FAQs toggle
   ========================================================================== */

(function (global) {
  'use strict';

  class FaqAccordionSection {
    constructor(selector) {
      this.section = document.querySelector(selector);
      if (!this.section) return;

      this.items = Array.from(this.section.querySelectorAll('.faq-item'));
      this.triggers = Array.from(this.section.querySelectorAll('.faq-trigger'));
      this.extraItems = Array.from(this.section.querySelectorAll('.faq-item[data-faq-extra="true"]'));
      this.toggleAllBtn = this.section.querySelector('#faqToggleAllBtn');
      this.toggleAllText = this.section.querySelector('#faqToggleAllText');
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.isExpandedAll = false;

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

    setItemOpen(item, open) {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      item.classList.toggle('is-open', open);
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (panel) panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    }

    openOnly(targetItem) {
      const alreadyOpen = targetItem.classList.contains('is-open');

      this.items.forEach((item) => {
        if (item !== targetItem) {
          this.setItemOpen(item, false);
        }
      });

      this.setItemOpen(targetItem, !alreadyOpen);
    }

    getVisibleTriggers() {
      return this.triggers.filter((btn) => {
        const item = btn.closest('.faq-item');
        return item && !item.classList.contains('is-extra-collapsed');
      });
    }

    setupAccordionEvents() {
      this.triggers.forEach((trigger) => {
        trigger.addEventListener('click', () => {
          const item = trigger.closest('.faq-item');
          if (item) this.openOnly(item);
        });

        trigger.addEventListener('keydown', (e) => {
          const visible = this.getVisibleTriggers();
          const idx = visible.indexOf(trigger);
          if (idx === -1) return;

          if (e.key === 'ArrowDown') {
            e.preventDefault();
            visible[(idx + 1) % visible.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            visible[(idx - 1 + visible.length) % visible.length].focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            visible[0].focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            visible[visible.length - 1].focus();
          }
        });
      });
    }

    setupViewAllToggle() {
      if (!this.toggleAllBtn) return;

      this.toggleAllBtn.addEventListener('click', () => {
        this.isExpandedAll = !this.isExpandedAll;

        this.extraItems.forEach((item, idx) => {
          if (this.isExpandedAll) {
            item.classList.remove('is-extra-collapsed');
            item.classList.add('is-extra-entering');
            item.style.animationDelay = `${idx * 0.05}s`;
          } else {
            if (item.classList.contains('is-open')) {
              this.setItemOpen(item, false);
              if (this.items[0]) this.setItemOpen(this.items[0], true);
            }
            item.classList.add('is-extra-collapsed');
            item.classList.remove('is-extra-entering');
          }
        });

        this.toggleAllBtn.classList.toggle('is-expanded', this.isExpandedAll);
        this.toggleAllBtn.setAttribute('aria-expanded', this.isExpandedAll ? 'true' : 'false');
        if (this.toggleAllText) {
          this.toggleAllText.textContent = this.isExpandedAll ? 'Show Less' : 'View All 8 FAQs';
        }
      });
    }

    init() {
      this.setupReveal();
      this.setupAccordionEvents();
      this.setupViewAllToggle();
    }
  }

  global.FaqAccordionSection = FaqAccordionSection;

  document.addEventListener('DOMContentLoaded', () => {
    new FaqAccordionSection('#faq');
  });
})(window);
