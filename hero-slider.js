/* ==========================================================================
   TECHNOSTORE360 — FOUR-SLIDE HERO HORIZONTAL CAROUSEL & PERFORMANCE CONTROLLER
   4s Autoplay + 600ms Hardware-Accelerated Horizontal Slide + Image Preload
   ========================================================================== */

(function (global) {
  'use strict';

  class HeroCarousel {
    constructor(rootSelector) {
      this.hero = document.querySelector(rootSelector);
      if (!this.hero) return;

      this.slides = Array.from(this.hero.querySelectorAll('.hero-slide-pane'));
      if (this.slides.length < 2) return;

      this.dots = Array.from(this.hero.querySelectorAll('.indicator-dot[data-hero-dot]'));
      this.pauseBtns = Array.from(this.hero.querySelectorAll('[data-hero-pause]'));
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.autoplayDelay = 4000;
      this.transitionDuration = 620;

      this.currentIndex = 0;
      this.isTransitioning = false;
      this.timerId = null;
      this.interactionPaused = false;
      this.manualPaused = false;

      // Permanent Slide 1 background lock reference
      this.slide1BgImg = this.hero.querySelector('.hero-slide-1 .hero-tech-slide');

      // Stage parallax references for Slides 2, 3, 4
      this.cwBg = this.hero.querySelector('.cw-bg');
      this.cwStage = this.hero.querySelector('#cwStage');
      this.cs3Bg = this.hero.querySelector('.cs3-bg');
      this.cs3Stage = this.hero.querySelector('#cs3Stage');
      this.ws4Bg = this.hero.querySelector('.ws4-bg');
      this.ws4Stage = this.hero.querySelector('#ws4Stage');

      this.init();
    }

    get effectivelyPaused() {
      return this.manualPaused || this.interactionPaused;
    }

    ensureSlide1BackgroundMounted() {
      if (this.hero) {
        this.hero.dataset.activeSlide = 'all';
      }
      if (this.slide1BgImg) {
        this.slide1BgImg.classList.add('is-active');
      }
    }

    preloadImages() {
      const urls = [
        'assets/hero-oman-muscat.jpg',
        'assets/hero-cloud-office.jpg',
        'assets/hero-tech-business.jpg',
        'assets/hero-waslasoft-pos.jpg',
      ];
      const loaders = urls.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = resolve;
            img.onerror = resolve;
            img.src = src;
            if (img.complete) resolve();
          })
      );
      const timeout = new Promise((resolve) => setTimeout(resolve, 750));
      return Promise.race([Promise.all(loaders), timeout]);
    }

    syncDots(index) {
      this.dots.forEach((dot) => {
        const isActive = Number(dot.dataset.heroDot) === index;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });
    }

    syncPauseButtons() {
      const pausedIcon =
        '<svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M3 2l7 4-7 4V2Z"/></svg>';
      const playIcon =
        '<svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9" rx="0.8"/><rect x="7.2" y="1.5" width="2.8" height="9" rx="0.8"/></svg>';

      this.pauseBtns.forEach((btn) => {
        btn.classList.toggle('is-paused', this.manualPaused);
        btn.setAttribute('aria-pressed', this.manualPaused ? 'true' : 'false');
        btn.setAttribute(
          'aria-label',
          this.manualPaused ? 'Resume automatic slide transition' : 'Pause automatic slide transition'
        );
        btn.setAttribute('title', this.manualPaused ? 'Resume autoplay' : 'Pause autoplay');
        btn.innerHTML = this.manualPaused ? pausedIcon : playIcon;
      });
    }

    goTo(targetIndex, direction = null) {
      const total = this.slides.length;
      const nextIndex = ((targetIndex % total) + total) % total;
      if (nextIndex === this.currentIndex || this.isTransitioning) return;

      const currentSlide = this.slides[this.currentIndex];
      const nextSlide = this.slides[nextIndex];
      const dir = direction || (nextIndex > this.currentIndex ? 'next' : 'prev');

      this.ensureSlide1BackgroundMounted();
      this.isTransitioning = true;
      this.syncDots(nextIndex);

      if (this.prefersReducedMotion) {
        currentSlide.classList.remove('is-current', 'is-transitioning', 'is-off-left', 'is-off-right');
        currentSlide.classList.add('is-off-right');
        currentSlide.setAttribute('aria-hidden', 'true');
        nextSlide.classList.remove('is-off-left', 'is-off-right', 'is-transitioning');
        nextSlide.classList.add('is-current');
        nextSlide.setAttribute('aria-hidden', 'false');
        this.currentIndex = nextIndex;
        this.isTransitioning = false;
        return;
      }

      // Position incoming slide offscreen before starting 600ms GPU slide
      nextSlide.classList.remove('is-transitioning', 'is-current', 'is-off-left', 'is-off-right');
      nextSlide.classList.add(dir === 'next' ? 'is-off-right' : 'is-off-left');
      nextSlide.setAttribute('aria-hidden', 'false');

      void nextSlide.offsetWidth;

      currentSlide.classList.add('is-transitioning');
      nextSlide.classList.add('is-transitioning');

      currentSlide.classList.remove('is-current');
      currentSlide.classList.add(dir === 'next' ? 'is-off-left' : 'is-off-right');
      currentSlide.setAttribute('aria-hidden', 'true');

      nextSlide.classList.remove('is-off-left', 'is-off-right');
      nextSlide.classList.add('is-current');

      this.currentIndex = nextIndex;

      setTimeout(() => {
        currentSlide.classList.remove('is-transitioning');
        nextSlide.classList.remove('is-transitioning');
        this.ensureSlide1BackgroundMounted();
        this.isTransitioning = false;
      }, this.transitionDuration);
    }

    next() {
      const nextIdx = (this.currentIndex + 1) % this.slides.length;
      this.goTo(nextIdx, 'next');
    }

    prev() {
      const prevIdx = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
      this.goTo(prevIdx, 'prev');
    }

    startAutoplay() {
      if (this.prefersReducedMotion || this.effectivelyPaused) return;
      this.stopAutoplay();
      this.timerId = setInterval(() => {
        const modal = document.getElementById('modalBackdrop');
        if (modal && !modal.hidden) return;
        this.next();
      }, this.autoplayDelay);
    }

    stopAutoplay() {
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
    }

    setupDotsAndPause() {
      this.dots.forEach((dot) => {
        dot.addEventListener('click', () => {
          const targetIdx = Number(dot.dataset.heroDot);
          this.goTo(targetIdx);
          this.stopAutoplay();
          if (!this.effectivelyPaused) this.startAutoplay();
        });
      });

      this.pauseBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          this.manualPaused = !this.manualPaused;
          this.syncPauseButtons();
          if (this.manualPaused) {
            this.stopAutoplay();
          } else {
            this.startAutoplay();
          }
        });
      });
    }

    setupInteractivePause() {
      // Pause during interactive control hover / focus, without mutating manualPaused
      const interactiveEls = this.hero.querySelectorAll(
        'button, a, .brand-card, .hub-category-card, .cw-float-card, .cw-app-tile, .cs3-float-card, .cs3-dashboard, .ws4-float-card, .ws4-sales-widget, .indicator-dot'
      );

      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          this.interactionPaused = true;
          this.stopAutoplay();
        });
        el.addEventListener('mouseleave', () => {
          this.interactionPaused = false;
          this.startAutoplay();
        });
      });

      this.hero.addEventListener('focusin', () => {
        this.interactionPaused = true;
        this.stopAutoplay();
      });

      this.hero.addEventListener('focusout', (e) => {
        if (!this.hero.contains(e.relatedTarget)) {
          this.interactionPaused = false;
          this.startAutoplay();
        }
      });
    }

    setupSwipe() {
      let startX = 0;
      let startY = 0;

      this.hero.addEventListener(
        'touchstart',
        (e) => {
          if (!e.touches || !e.touches[0]) return;
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        },
        { passive: true }
      );

      this.hero.addEventListener(
        'touchend',
        (e) => {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - startX;
          const dy = e.changedTouches[0].clientY - startY;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) this.next();
            else this.prev();
            this.stopAutoplay();
            if (!this.effectivelyPaused) this.startAutoplay();
          }
        },
        { passive: true }
      );
    }

    setupSlideParallaxAndActions() {
      if (!this.prefersReducedMotion) {
        this.hero.addEventListener('mousemove', (e) => {
          if (window.innerWidth <= 1060) return;
          const rect = this.hero.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          if (this.currentIndex === 1 && this.cwStage) {
            if (this.cwBg) {
              this.cwBg.style.setProperty('--cw-px', `${(-nx * 10).toFixed(2)}px`);
              this.cwBg.style.setProperty('--cw-py', `${(-ny * 8).toFixed(2)}px`);
            }
            this.cwStage.style.transform = `translate3d(${(nx * 6).toFixed(2)}px, ${(ny * 5).toFixed(2)}px, 0)`;
          } else if (this.currentIndex === 2 && this.cs3Stage) {
            if (this.cs3Bg) {
              this.cs3Bg.style.setProperty('--cs3-px', `${(-nx * 10).toFixed(2)}px`);
              this.cs3Bg.style.setProperty('--cs3-py', `${(-ny * 8).toFixed(2)}px`);
            }
            this.cs3Stage.style.transform = `translate3d(${(nx * 6).toFixed(2)}px, ${(ny * 5).toFixed(2)}px, 0)`;
          } else if (this.currentIndex === 3 && this.ws4Stage) {
            if (this.ws4Bg) {
              this.ws4Bg.style.setProperty('--ws4-px', `${(-nx * 8).toFixed(2)}px`);
              this.ws4Bg.style.setProperty('--ws4-py', `${(-ny * 6).toFixed(2)}px`);
            }
            this.ws4Stage.style.transform = `translate3d(${(nx * 6).toFixed(2)}px, ${(ny * 5).toFixed(2)}px, 0)`;
          }
        });

        this.hero.addEventListener('mouseleave', () => {
          if (this.cwBg) {
            this.cwBg.style.setProperty('--cw-px', '0px');
            this.cwBg.style.setProperty('--cw-py', '0px');
          }
          if (this.cwStage) this.cwStage.style.transform = '';
          if (this.cs3Bg) {
            this.cs3Bg.style.setProperty('--cs3-px', '0px');
            this.cs3Bg.style.setProperty('--cs3-py', '0px');
          }
          if (this.cs3Stage) this.cs3Stage.style.transform = '';
          if (this.ws4Bg) {
            this.ws4Bg.style.setProperty('--ws4-px', '0px');
            this.ws4Bg.style.setProperty('--ws4-py', '0px');
          }
          if (this.ws4Stage) this.ws4Stage.style.transform = '';
        });
      }

      const openBrand = (brandKey) => {
        const card = this.hero.querySelector(`.brand-card[data-brand="${brandKey}"]`);
        if (card) card.click();
      };

      // Slide 2 Actions
      document.getElementById('cwExploreBtn')?.addEventListener('click', () => openBrand('google'));
      document.getElementById('cwQuoteBtn')?.addEventListener('click', () => {
        document.getElementById('quoteBtn')?.click();
      });
      this.hero.querySelectorAll('.cw-app-tile, .cw-float-card').forEach((el) => {
        el.addEventListener('click', () => openBrand('google'));
      });

      // Slide 3 Actions
      document.getElementById('cs3ExploreBtn')?.addEventListener('click', () => {
        document.getElementById('trending')?.scrollIntoView({ behavior: 'smooth' });
      });
      document.getElementById('cs3QuoteBtn')?.addEventListener('click', () => {
        document.getElementById('quoteBtn')?.click();
      });

      const CS3_INFO = {
        azure: {
          name: 'Microsoft Azure Infrastructure',
          badge: 'Cloud Compute & Hosting',
          summary: 'Enterprise virtual machines, scalable Kubernetes clusters, cloud backup, and hybrid networking backed by Microsoft SLAs.',
          features: [
            'High-availability VMs and automated multi-region backup',
            'Hybrid cloud identity sync and encrypted site-to-site VPNs',
            'Predictable regional billing & licensing in OMR / AED / INR',
          ],
        },
        sitelock: {
          name: 'SiteLock Cybersecurity & WAF',
          badge: 'Web & Perimeter Defense',
          summary: 'Automated vulnerability scanning, Web Application Firewall (WAF), malware removal, and DDoS protection for business workloads.',
          features: [
            'Daily automated malware scanning and instant patch alerts',
            'Enterprise Web Application Firewall & DDoS traffic scrubbing',
            'TrueShield protection for corporate portals and e-commerce stores',
          ],
        },
      };

      this.hero.querySelectorAll('.cs3-float-card[data-cs3-action]').forEach((el) => {
        el.addEventListener('click', () => {
          const info = CS3_INFO[el.dataset.cs3Action];
          const modalBackdrop = document.getElementById('modalBackdrop');
          const modalBody = document.getElementById('modalBody');
          if (!info || !modalBackdrop || !modalBody) return;

          modalBody.innerHTML = `
            <span class="modal-badge">${info.badge}</span>
            <h2 class="modal-title" id="modalTitle">${info.name}</h2>
            <p class="modal-sub">${info.summary}</p>
            <ul class="modal-feature-list">
              ${info.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <button type="button" class="modal-submit" id="cs3ModalQuoteTrigger">Request Custom Pricing &rarr;</button>
          `;
          modalBackdrop.hidden = false;
          document.body.style.overflow = 'hidden';

          document.getElementById('cs3ModalQuoteTrigger')?.addEventListener('click', () => {
            document.getElementById('quoteBtn')?.click();
          });
        });
      });

      // Slide 4 Actions
      document.getElementById('ws4ExploreBtn')?.addEventListener('click', () => openBrand('wasla'));
      document.getElementById('ws4QuoteBtn')?.addEventListener('click', () => {
        document.getElementById('quoteBtn')?.click();
      });
      this.hero.querySelectorAll('.ws4-float-card[data-brand-trigger]').forEach((el) => {
        el.addEventListener('click', () => openBrand(el.dataset.brandTrigger));
      });
    }

    init() {
      this.ensureSlide1BackgroundMounted();
      this.slides.forEach((slide, idx) => {
        slide.classList.remove('is-transitioning', 'is-off-left', 'is-off-right', 'is-current');
        if (idx === 0) {
          slide.classList.add('is-current');
          slide.setAttribute('aria-hidden', 'false');
        } else {
          slide.classList.add('is-off-right');
          slide.setAttribute('aria-hidden', 'true');
        }
      });

      this.syncDots(0);
      this.syncPauseButtons();
      this.setupDotsAndPause();
      this.setupInteractivePause();
      this.setupSwipe();
      this.setupSlideParallaxAndActions();
      this.preloadImages().then(() => this.startAutoplay());
    }
  }

  global.HeroCarousel = HeroCarousel;

  document.addEventListener('DOMContentLoaded', () => {
    global.tsHeroCarousel = new HeroCarousel('#top');
  });
})(window);
