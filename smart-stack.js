/* ==========================================================================
   TECHNOSTORE360 — GET SMART STACK RECOMMENDATIONS COMPONENT
   Centered 5-step advisor preserving exact questions, validation & catalog
   ========================================================================== */

(function (global) {
  'use strict';

  const SOLUTION_STACK_MAP = {
    'Cloud Workspace & Collaboration': {
      title: 'Microsoft 365 & Google Workspace',
      detail: 'Cloud productivity, shared drive storage, and real-time team collaboration.',
      catalogIds: ['google-workspace-starter', 'microsoft-365-business-basic'],
    },
    'ERP & Business Management': {
      title: 'Odoo Standard & WaslaSoft ERP',
      detail: 'Integrated CRM, accounting, inventory, and POS retail operations.',
      catalogIds: ['odoo-standard', 'waslasoft-retail'],
    },
    'IT Security & Compliance': {
      title: 'SonicWall Firewall & Quick Heal',
      detail: 'Endpoint threat defense, gateway firewall, and compliance security.',
      catalogIds: ['microsoft-365-business-basic'],
    },
    'Hardware & Networking': {
      title: 'Enterprise Servers & Network Switches',
      detail: 'High-availability workstations, racks, and structured switching.',
      catalogIds: ['dinstar-voip-gateway'],
    },
    'Email & Communication': {
      title: 'DINSTAR VoIP & Business Email',
      detail: 'Unified VoIP gateways, SIP telephony, and enterprise messaging.',
      catalogIds: ['dinstar-voip-gateway', 'zoho-workplace-crm'],
    },
    'AI & Business Analytics': {
      title: 'AI Assistants & Workflow BI',
      detail: 'Automated analytics dashboards and intelligent team copilots.',
      catalogIds: ['zoho-workplace-crm', 'odoo-standard'],
    },
  };

  class SmartStackRecommendations {
    constructor(rootSelector) {
      this.root = document.querySelector(rootSelector);
      if (!this.root) return;

      this.state = {
        step: 0,
        businessType: '',
        solutions: new Set(),
        budget: '',
        workflow: '',
      };

      this.panels = Array.from(this.root.querySelectorAll('[data-sr-panel]'));
      this.stepNodes = Array.from(this.root.querySelectorAll('[data-sr-step]'));
      this.stepperFill = this.root.querySelector('#srStepperFill');
      this.prevBtn = this.root.querySelector('#srPrevBtn');
      this.nextBtn = this.root.querySelector('#srNextBtn');
      this.nextLabel = this.root.querySelector('#srNextLabel');
      this.restartBtn = this.root.querySelector('#srRestartBtn');

      this.init();
    }

    isStepValid(step) {
      if (step === 0) return Boolean(this.state.businessType);
      if (step === 1) return this.state.solutions.size > 0;
      if (step === 2) return Boolean(this.state.budget);
      if (step === 3) return Boolean(this.state.workflow);
      return true;
    }

    goToStep(targetStep, isBackward = false) {
      if (targetStep < 0 || targetStep > 4) return;
      this.state.step = targetStep;

      this.panels.forEach((panel, idx) => {
        const active = idx === targetStep;
        panel.classList.toggle('is-active', active);
        panel.classList.toggle('is-reverse', active && isBackward);
      });

      this.stepNodes.forEach((node, idx) => {
        const completed = idx < targetStep;
        const active = idx === targetStep;
        node.classList.toggle('is-completed', completed);
        node.classList.toggle('is-active', active);
        node.setAttribute('aria-selected', String(active));

        node.innerHTML = completed
          ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'
          : String(idx + 1);
      });

      if (this.stepperFill) {
        this.stepperFill.style.width = `${(targetStep / 4) * 100}%`;
      }

      if (this.prevBtn) {
        this.prevBtn.hidden = targetStep === 0;
      }

      if (this.restartBtn) {
        this.restartBtn.hidden = targetStep !== 4;
      }

      if (this.nextBtn && this.nextLabel) {
        if (targetStep === 3) {
          this.nextLabel.textContent = 'Get Recommendations';
          this.nextBtn.disabled = !this.isStepValid(3);
        } else if (targetStep === 4) {
          this.nextLabel.textContent = 'Request Custom Stack Quote';
          this.nextBtn.disabled = false;
        } else {
          this.nextLabel.textContent = 'Next Step';
          this.nextBtn.disabled = !this.isStepValid(targetStep);
        }
      }

      if (targetStep === 4) {
        this.renderRecommendations();
      }
    }

    renderRecommendations() {
      const tagsEl = this.root.querySelector('#srRecTags');
      const listEl = this.root.querySelector('#srRecList');
      if (!tagsEl || !listEl) return;

      const tags = [this.state.businessType, this.state.budget, this.state.workflow].filter(Boolean);
      tagsEl.innerHTML = tags.map((tag) => `<span class="sr-rec-tag">${tag}</span>`).join('');

      const catalog = global.TECHNOSTORE_CATALOG || [];
      const chosen = Array.from(this.state.solutions);
      listEl.innerHTML = '';

      chosen.forEach((key) => {
        const entry = SOLUTION_STACK_MAP[key] || {
          title: key,
          detail: 'Tailored enterprise deployment.',
          catalogIds: [],
        };
        const product = entry.catalogIds
          .map((id) => catalog.find((p) => p.id === id))
          .find(Boolean);

        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'sr-rec-item';
        item.innerHTML = `
          <div class="sr-rec-item-top">
            <span class="sr-rec-cat">${product ? product.category : key}</span>
            ${product?.logoHtml ? `<span class="sr-rec-logo" aria-hidden="true">${product.logoHtml}</span>` : ''}
          </div>
          <div class="sr-rec-title">${product ? product.name : entry.title}</div>
          <div class="sr-rec-desc">${entry.detail}</div>
          ${product ? `<div class="sr-rec-price">${product.price}${product.unit ? ` ${product.unit}` : ''}</div>` : ''}
        `;

        item.addEventListener('click', () => {
          const brandKey = product?.brandKey || 'google';
          const brandCard = document.querySelector(`.brand-card[data-brand="${brandKey}"]`);
          if (brandCard) brandCard.click();
        });

        listEl.appendChild(item);
      });
    }

    bindOptions() {
      const bindSingle = (selector, attr, stateKey) => {
        const buttons = Array.from(this.root.querySelectorAll(selector));
        buttons.forEach((btn) => {
          btn.addEventListener('click', () => {
            this.state[stateKey] = btn.getAttribute(attr);
            buttons.forEach((other) => {
              const selected = other === btn;
              other.classList.toggle('is-selected', selected);
              other.setAttribute('aria-pressed', String(selected));
            });
            if (this.nextBtn) {
              this.nextBtn.disabled = !this.isStepValid(this.state.step);
            }
          });
        });
      };

      bindSingle('[data-sr-biz]', 'data-sr-biz', 'businessType');
      bindSingle('[data-sr-budget]', 'data-sr-budget', 'budget');
      bindSingle('[data-sr-workflow]', 'data-sr-workflow', 'workflow');

      const solButtons = Array.from(this.root.querySelectorAll('[data-sr-solution]'));
      solButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.srSolution;
          const isNowSelected = !this.state.solutions.has(key);
          if (isNowSelected) this.state.solutions.add(key);
          else this.state.solutions.delete(key);

          btn.classList.toggle('is-selected', isNowSelected);
          btn.setAttribute('aria-pressed', String(isNowSelected));
          if (this.nextBtn) {
            this.nextBtn.disabled = !this.isStepValid(this.state.step);
          }
        });
      });
    }

    resetQuiz() {
      this.state.businessType = '';
      this.state.solutions.clear();
      this.state.budget = '';
      this.state.workflow = '';

      this.root.querySelectorAll('.sr-option-card').forEach((card) => {
        card.classList.remove('is-selected');
        card.setAttribute('aria-pressed', 'false');
      });

      this.goToStep(0, true);
    }

    bindNavigation() {
      this.prevBtn?.addEventListener('click', () => {
        if (this.state.step > 0) {
          this.goToStep(this.state.step - 1, true);
        }
      });

      this.nextBtn?.addEventListener('click', () => {
        if (this.state.step < 4) {
          if (this.isStepValid(this.state.step)) {
            this.goToStep(this.state.step + 1, false);
          }
        } else {
          document.getElementById('quoteBtn')?.click();
        }
      });

      this.restartBtn?.addEventListener('click', () => this.resetQuiz());

      this.stepNodes.forEach((node) => {
        node.addEventListener('click', () => {
          const target = parseInt(node.dataset.srStep || '0', 10);
          if (target <= this.state.step) {
            this.goToStep(target, target < this.state.step);
          }
        });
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
      this.bindOptions();
      this.bindNavigation();
      this.setupScrollReveal();
      this.goToStep(0, false);
    }
  }

  global.SmartStackRecommendations = SmartStackRecommendations;

  document.addEventListener('DOMContentLoaded', () => {
    new SmartStackRecommendations('#stack-recommendations');
  });
})(window);
