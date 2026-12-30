/* ==========================================================================
   TECHNOSTORE360 — SOFTWARE SOLUTIONS & ALL PRODUCTS CONTROLLER
   Depends on: window.TechnoStoreCatalog (products-catalog.js)
   ========================================================================== */

(function (global) {
  'use strict';

  const Catalog = global.TechnoStoreCatalog;
  if (!Catalog) return;

  const PAGE_SIZE = 12;
  const WISHLIST_KEY = 'ts360_wishlist_v1';

  const state = {
    allProducts: [],
    totalCatalogCount: 0,
    catalogSource: 'local-verified',
    activeCategoryParam: null, // { type: 'search' | 'category', value: string } | null
    freeSearch: '',
    selectedBrands: new Set(),
    brandSearchQuery: '',
    appliedMinPrice: null, // in current active currency
    appliedMaxPrice: null,
    sortBy: 'recommended',
    viewMode: 'grid', // 'grid' | 'list'
    currentPage: 1,
    currency: 'INR',
    wishlist: new Set(),
    sliderBounds: { min: 0, max: 15000 },
  };

  /* DOM references */
  const el = {
    listingHeader: document.getElementById('plListingHeader'),
    resultCount: document.getElementById('plResultCount'),
    sortSelect: document.getElementById('plSortSelect'),
    categoryTabs: document.getElementById('plCategoryTabs'),
    activeQueryBar: document.getElementById('plActiveQueryBar'),
    activeQueryText: document.getElementById('plActiveQueryText'),
    clearQueryBtn: document.getElementById('plClearQueryBtn'),
    viewGridBtn: document.getElementById('plViewGridBtn'),
    viewListBtn: document.getElementById('plViewListBtn'),
    grid: document.getElementById('plProductGrid'),
    pagination: document.getElementById('plPagination'),
    priceMinInput: document.getElementById('plPriceMinInput'),
    priceMaxInput: document.getElementById('plPriceMaxInput'),
    priceMinPrefix: document.getElementById('plPriceMinPrefix'),
    priceMaxPrefix: document.getElementById('plPriceMaxPrefix'),
    rangeMin: document.getElementById('plRangeMin'),
    rangeMax: document.getElementById('plRangeMax'),
    rangeFill: document.getElementById('plRangeFill'),
    rangeMinLabel: document.getElementById('plRangeMinLabel'),
    rangeMaxLabel: document.getElementById('plRangeMaxLabel'),
    applyPriceBtn: document.getElementById('plApplyPriceBtn'),
    brandSearch: document.getElementById('plBrandSearch'),
    brandList: document.getElementById('plBrandList'),
    resetFiltersBtn: document.getElementById('plResetFiltersBtn'),
    mobileFilterBtn: document.getElementById('plMobileFilterBtn'),
    filterCountBadge: document.getElementById('plActiveFilterCount'),
    sidebar: document.getElementById('plSidebar'),
    sidebarBackdrop: document.getElementById('plSidebarBackdrop'),
    sidebarCloseBtn: document.getElementById('plSidebarCloseBtn'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.getElementById('modalClose'),
    cartBadge: document.getElementById('cartBadge'),
  };

  function loadWishlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      if (Array.isArray(saved)) state.wishlist = new Set(saved);
    } catch (_) {
      state.wishlist = new Set();
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(Array.from(state.wishlist)));
    } catch (_) {
      /* Ignore storage quota issues */
    }
  }

  function parseCurrencyCode(text) {
    const t = String(text || '').toUpperCase();
    if (t.includes('AED')) return 'AED';
    if (t.includes('OMR')) return 'OMR';
    if (t.includes('USD')) return 'USD';
    if (t.includes('EUR')) return 'EUR';
    return 'INR';
  }

  function getConvertedPrice(product) {
    return Catalog.convertInrPrice(product.priceInr, state.currency);
  }

  function getConvertedOriginalPrice(product) {
    if (product.originalPriceInr == null) return null;
    return Catalog.convertInrPrice(product.originalPriceInr, state.currency);
  }

  function parseQueryStateFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const searchVal = params.get('search') || '';
    const categoryVal = params.get('category') || '';
    const brandVal = params.get('brand') || '';
    const sortRaw = params.get('sort') || 'recommended';
    const sortVal = sortRaw === 'default' ? 'recommended' : sortRaw;
    const viewVal = params.get('view') === 'list' ? 'list' : 'grid';
    const pageVal = Math.max(1, parseInt(params.get('page') || '1', 10) || 1);
    const curVal = params.get('currency');

    state.activeCategoryParam = null;
    state.freeSearch = '';

    if (categoryVal) {
      const matchedCat = Catalog.CATEGORIES.find(
        (c) => c.paramType === 'category' && c.paramValue.toLowerCase() === categoryVal.toLowerCase()
      );
      if (matchedCat) {
        state.activeCategoryParam = { type: 'category', value: matchedCat.paramValue };
      } else if (categoryVal.toLowerCase() !== 'software') {
        state.freeSearch = categoryVal;
      }
    } else if (searchVal) {
      const matchedSearchCat = Catalog.CATEGORIES.find(
        (c) => c.paramType === 'search' && c.paramValue.toLowerCase() === searchVal.toLowerCase()
      );
      if (matchedSearchCat) {
        state.activeCategoryParam = { type: 'search', value: matchedSearchCat.paramValue };
      } else {
        state.freeSearch = searchVal;
      }
    }

    state.selectedBrands.clear();
    if (brandVal) {
      brandVal.split(',').forEach((rawBrand) => {
        const clean = rawBrand.trim();
        const exact = Catalog.ALL_BRANDS.find((b) => b.toLowerCase() === clean.toLowerCase());
        if (exact) state.selectedBrands.add(exact);
      });
    }

    state.sortBy = sortVal;
    state.viewMode = viewVal;
    state.currentPage = pageVal;

    if (curVal && Catalog.CURRENCIES[curVal.toUpperCase()]) {
      state.currency = curVal.toUpperCase();
    } else {
      const navCurEl = document.getElementById('selectedCurrency');
      state.currency = parseCurrencyCode(navCurEl?.textContent);
    }

    const minP = params.get('minPrice');
    const maxP = params.get('maxPrice');
    state.appliedMinPrice = minP !== null && minP !== '' && !Number.isNaN(Number(minP)) ? Number(minP) : null;
    state.appliedMaxPrice = maxP !== null && maxP !== '' && !Number.isNaN(Number(maxP)) ? Number(maxP) : null;
  }

  function pushUrlState(replace = false) {
    const base = window.location.pathname.endsWith('products.html') ? 'products.html' : '/products';
    const params = new URLSearchParams();

    if (state.activeCategoryParam) {
      params.set(state.activeCategoryParam.type, state.activeCategoryParam.value);
    } else if (state.freeSearch) {
      params.set('search', state.freeSearch);
    }

    if (state.selectedBrands.size > 0) {
      params.set('brand', Array.from(state.selectedBrands).join(','));
    }
    if (state.appliedMinPrice !== null) params.set('minPrice', String(state.appliedMinPrice));
    if (state.appliedMaxPrice !== null) params.set('maxPrice', String(state.appliedMaxPrice));
    if (state.sortBy !== 'recommended') params.set('sort', state.sortBy);
    if (state.viewMode !== 'grid') params.set('view', state.viewMode);
    if (state.currentPage > 1) params.set('page', String(state.currentPage));
    if (state.currency !== 'INR') params.set('currency', state.currency);

    const qs = params.toString();
    const targetUrl = qs ? `${base}?${qs}` : base;

    try {
      if (replace) history.replaceState(null, '', targetUrl);
      else history.pushState(null, '', targetUrl);
    } catch (_) {
      /* Ignore file:// origin pushState limits */
    }
  }

  function matchesCategoryOnly(product) {
    if (!state.activeCategoryParam) return true;
    if (state.activeCategoryParam.type === 'search') {
      return (product.universalTags || []).includes(state.activeCategoryParam.value);
    }
    if (state.activeCategoryParam.type === 'category' && state.activeCategoryParam.value === 'electronics') {
      return product.department === 'electronics';
    }
    return true;
  }

  function getFilteredProducts(ignoreBrands = false) {
    const q = state.freeSearch.trim().toLowerCase();
    return state.allProducts.filter((product) => {
      if (!matchesCategoryOnly(product)) return false;
      if (q) {
        const hay = `${product.name} ${product.brand} ${product.categoryLabel} ${product.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (!ignoreBrands && state.selectedBrands.size > 0) {
        if (!state.selectedBrands.has(product.brand)) return false;
      }
      const price = getConvertedPrice(product);
      if (state.appliedMinPrice !== null && price < state.appliedMinPrice - 0.0001) return false;
      /* Unrestricted upper price when Max sits at category cap (e.g., 5,000+ or 12,000+) */
      if (
        state.appliedMaxPrice !== null &&
        state.appliedMaxPrice < state.sliderBounds.max - 0.0001 &&
        price > state.appliedMaxPrice + 0.0001
      ) {
        return false;
      }
      return true;
    });
  }

  function getSortedProducts(list) {
    const copy = list.slice();
    switch (state.sortBy) {
      case 'price_asc':
        return copy.sort((a, b) => getConvertedPrice(a) - getConvertedPrice(b));
      case 'price_desc':
        return copy.sort((a, b) => getConvertedPrice(b) - getConvertedPrice(a));
      case 'name_asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'name_desc':
        return copy.sort((a, b) => b.name.localeCompare(a.name));
      case 'newest':
        return copy.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      case 'recommended':
      default:
        if (
          state.activeCategoryParam?.value === 'Universal-Sales-CRM' &&
          Array.isArray(Catalog.SALES_CRM_PAGE_1_SLUGS)
        ) {
          return copy.sort((a, b) => {
            const idxA = Catalog.SALES_CRM_PAGE_1_SLUGS.indexOf(Catalog.getProductSlug(a));
            const idxB = Catalog.SALES_CRM_PAGE_1_SLUGS.indexOf(Catalog.getProductSlug(b));
            if (idxA !== -1 && idxB !== -1) return idxA - idxB;
            if (idxA !== -1) return -1;
            if (idxB !== -1) return 1;
            return a.popularRank - b.popularRank;
          });
        }
        return copy.sort((a, b) => a.popularRank - b.popularRank);
    }
  }

  function computeDynamicBounds() {
    const activeVal = state.activeCategoryParam?.value;
    let capInr = 5000;
    if (activeVal === 'Universal-Sales-CRM') {
      capInr = 12000;
    } else if (activeVal === 'Universal-Email-Collab') {
      capInr = 5000;
    } else {
      const categoryPool = state.allProducts.filter((p) => matchesCategoryOnly(p));
      const pricesInr = categoryPool.map((p) => Number(p.priceInr)).filter((n) => !Number.isNaN(n));
      capInr = pricesInr.length > 0 ? Math.max(5000, Math.ceil(Math.max(...pricesInr))) : 5000;
    }
    const convertedMax = Math.ceil(Catalog.convertInrPrice(capInr, state.currency));
    state.sliderBounds = { min: 0, max: Math.max(10, convertedMax), isOpenUpper: activeVal === 'Universal-Sales-CRM' || activeVal === 'Universal-Email-Collab' };
  }

  function syncPriceControlsUi() {
    const { min, max } = state.sliderBounds;
    const cfg = Catalog.CURRENCIES[state.currency] || Catalog.CURRENCIES.INR;
    const step = state.currency === 'OMR' ? '0.01' : state.currency === 'INR' ? '1' : '0.1';

    if (el.priceMinPrefix) el.priceMinPrefix.textContent = cfg.code;
    if (el.priceMaxPrefix) el.priceMaxPrefix.textContent = cfg.code;

    [el.rangeMin, el.rangeMax].forEach((input) => {
      if (!input) return;
      input.min = String(min);
      input.max = String(max);
      input.step = step;
    });

    const curMin = state.appliedMinPrice !== null ? Math.max(min, Math.min(max, state.appliedMinPrice)) : min;
    const curMax = state.appliedMaxPrice !== null ? Math.max(curMin, Math.min(max, state.appliedMaxPrice)) : max;

    if (el.rangeMin) el.rangeMin.value = String(curMin);
    if (el.rangeMax) el.rangeMax.value = String(curMax);
    if (el.priceMinInput) el.priceMinInput.value = String(curMin);
    if (el.priceMaxInput) el.priceMaxInput.value = String(curMax);
    if (el.rangeMinLabel) el.rangeMinLabel.textContent = String(min);
    if (el.rangeMaxLabel) {
      const formattedMax = Number(max).toLocaleString('en-US');
      el.rangeMaxLabel.textContent = `${formattedMax}+`;
    }

    updateSliderFill();
  }

  function updateSliderFill() {
    if (!el.rangeFill || !el.rangeMin || !el.rangeMax) return;
    const min = Number(el.rangeMin.min);
    const max = Number(el.rangeMin.max);
    const vMin = Number(el.rangeMin.value);
    const vMax = Number(el.rangeMax.value);
    const span = Math.max(1, max - min);
    const leftPct = ((vMin - min) / span) * 100;
    const rightPct = ((max - vMax) / span) * 100;
    el.rangeFill.style.left = `${Math.max(0, leftPct)}%`;
    el.rangeFill.style.right = `${Math.max(0, rightPct)}%`;
  }

  function renderCategoryTabs() {
    if (!el.categoryTabs) return;
    el.categoryTabs.innerHTML = '';
    Catalog.CATEGORIES.forEach((cat) => {
      const a = document.createElement('a');
      a.href = cat.href;
      const isActive =
        (!state.activeCategoryParam && cat.id === 'all' && !state.freeSearch) ||
        (state.activeCategoryParam &&
          state.activeCategoryParam.type === cat.paramType &&
          state.activeCategoryParam.value.toLowerCase() === String(cat.paramValue || '').toLowerCase());
      a.className = `pl-cat-tab${isActive ? ' is-active' : ''}`;
      a.textContent = cat.label;
      a.dataset.catId = cat.id;
      if (isActive) a.setAttribute('aria-current', 'page');

      a.addEventListener('click', (e) => {
        e.preventDefault();
        state.freeSearch = '';
        state.activeCategoryParam = cat.paramType ? { type: cat.paramType, value: cat.paramValue } : null;
        state.currentPage = 1;
        computeDynamicBounds();
        syncPriceControlsUi();
        pushUrlState(false);
        renderAll();
      });
      el.categoryTabs.appendChild(a);
    });
  }

  function renderBrandList() {
    if (!el.brandList) return;
    const brandPool = getFilteredProducts(true);
    const counts = new Map();
    brandPool.forEach((p) => counts.set(p.brand, (counts.get(p.brand) || 0) + 1));

    const searchQ = state.brandSearchQuery.trim().toLowerCase();
    const visibleBrands = Catalog.ALL_BRANDS.filter((b) => !searchQ || b.toLowerCase().includes(searchQ));

    el.brandList.innerHTML = '';
    if (visibleBrands.length === 0) {
      const empty = document.createElement('li');
      empty.style.cssText = 'font-size:12.5px;color:#64748B;padding:8px;';
      empty.textContent = 'No matching brands found.';
      el.brandList.appendChild(empty);
      return;
    }

    visibleBrands.forEach((brandName) => {
      const count = counts.get(brandName) || 0;
      const li = document.createElement('li');
      const label = document.createElement('label');
      label.className = `pl-brand-option${count > 0 ? ' has-items' : ''}`;

      const left = document.createElement('span');
      left.className = 'pl-brand-check-label';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'pl-brand-checkbox';
      cb.value = brandName;
      cb.checked = state.selectedBrands.has(brandName);
      cb.addEventListener('change', () => {
        if (cb.checked) state.selectedBrands.add(brandName);
        else state.selectedBrands.delete(brandName);
        state.currentPage = 1;
        pushUrlState(false);
        renderAll();
      });

      const nameSpan = document.createElement('span');
      nameSpan.className = 'pl-brand-name-text';
      nameSpan.textContent = brandName;

      left.appendChild(cb);
      left.appendChild(nameSpan);

      const countSpan = document.createElement('span');
      countSpan.className = 'pl-brand-count';
      countSpan.textContent = String(count);

      label.appendChild(left);
      label.appendChild(countSpan);
      li.appendChild(label);
      el.brandList.appendChild(li);
    });
  }

  function openProductDetailModal(product) {
    if (!el.modalBackdrop || !el.modalBody) return;
    const price = Catalog.formatMoney(getConvertedPrice(product), state.currency);
    const origVal = getConvertedOriginalPrice(product);
    const origStr = origVal !== null ? Catalog.formatMoney(origVal, state.currency) : null;
    const featuresHtml = (product.features || [])
      .map((f) => `<li>${Catalog.escapeHtml(f)}</li>`)
      .join('');

    el.modalBody.innerHTML = `
      <div class="pl-modal-logo">${Catalog.renderBrandLogoHtml(product)}</div>
      <span class="modal-badge">${Catalog.escapeHtml(product.categoryLabel)}</span>
      <h2 class="modal-title" id="modalTitle">${Catalog.escapeHtml(product.name)}</h2>
      <p class="modal-sub" style="margin-bottom:8px;">
        <strong>Brand:</strong> ${Catalog.escapeHtml(product.brand)} &middot; <strong>SKU:</strong> ${Catalog.escapeHtml(product.sku)}
      </p>
      <div class="pl-modal-price-box">
        <span class="pl-modal-price">${price}</span>
        ${product.unit ? `<span class="pl-price-unit">${Catalog.escapeHtml(product.unit)}</span>` : ''}
        ${origStr ? `<span class="pl-original-price">${origStr}</span>` : ''}
        ${product.discountLabel ? `<span class="pl-badge-discount">${Catalog.escapeHtml(product.discountLabel)}</span>` : ''}
      </div>
      ${product.billing ? `<p class="modal-sub" style="margin-bottom:12px;">${Catalog.escapeHtml(product.billing)}</p>` : ''}
      ${featuresHtml ? `<ul class="modal-feature-list">${featuresHtml}</ul>` : ''}
      <div class="pl-modal-actions">
        <button type="button" class="modal-submit" id="plModalAddCartBtn">Add to Quote Cart</button>
        ${
          product.detailUrl
            ? `<a href="${Catalog.escapeHtml(product.detailUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="height:44px;display:inline-flex;align-items:center;padding:0 18px;border-radius:12px;font-weight:700;border:1px solid #EC0078;color:#EC0078;">Open Live Product Page</a>`
            : ''
        }
      </div>
    `;

    el.modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    document.getElementById('plModalAddCartBtn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const cur = parseInt(el.cartBadge?.textContent || '0', 10) || 0;
      if (el.cartBadge) el.cartBadge.textContent = String(cur + 1);
      btn.textContent = 'Added to Quote Cart ✓';
      setTimeout(() => {
        el.modalBackdrop.hidden = true;
        document.body.style.overflow = '';
      }, 650);
    });
  }

  function saveListingReturnState() {
    try {
      sessionStorage.setItem(
        'ts360_listing_state',
        JSON.stringify({
          returnUrl: window.location.pathname + window.location.search,
          scrollY: Math.round(window.scrollY || 0),
          ts: Date.now(),
        })
      );
    } catch (_) {
      /* Ignore storage quota issues */
    }
  }

  function createProductCard(product, index) {
    const card = document.createElement('article');
    card.className = 'pl-card';
    card.style.animationDelay = `${Math.min(index * 24, 180)}ms`;
    card.style.cursor = 'pointer';

    const sellingVal = getConvertedPrice(product);
    const sellingStr = Catalog.formatMoney(sellingVal, state.currency);
    const origVal = getConvertedOriginalPrice(product);
    const origStr = origVal !== null ? Catalog.formatMoney(origVal, state.currency) : null;
    const discountBadge = Catalog.getDiscountBadge(product);
    const cardCategoryLabel = product.department === 'electronics' ? 'Hardware & Devices' : 'Software Solutions';
    const billingText = product.billing
      ? String(product.billing).toLowerCase().includes('annual')
        ? '· billed annually'
        : product.billing
      : '';
    const isLiked = state.wishlist.has(product.id);
    const detailHref = Catalog.getProductHref(product);

    card.innerHTML = `
      <div class="pl-card-top">
        <div class="pl-badges">
          ${product.popular ? '<span class="pl-badge-popular">Popular</span>' : ''}
          ${discountBadge ? `<span class="pl-badge-discount">${Catalog.escapeHtml(discountBadge)}</span>` : ''}
        </div>
        <button
          type="button"
          class="pl-wishlist-btn${isLiked ? ' is-liked' : ''}"
          aria-label="Add ${Catalog.escapeHtml(product.name)} to wishlist"
          aria-pressed="${isLiked ? 'true' : 'false'}"
          data-wishlist-id="${Catalog.escapeHtml(product.id)}"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
          </svg>
        </button>
      </div>

      <a
        href="${Catalog.escapeHtml(detailHref)}"
        class="pl-logo-link"
        aria-label="${Catalog.escapeHtml(product.name)} (${Catalog.escapeHtml(product.brand)})"
      >
        ${Catalog.renderBrandLogoHtml(product, index < 4)}
      </a>

      <div class="pl-card-body">
        <span class="pl-card-category">${Catalog.escapeHtml(cardCategoryLabel)}</span>
        <a
          href="${Catalog.escapeHtml(detailHref)}"
          class="pl-card-title-link"
        >
          <h2 class="pl-card-title">${Catalog.escapeHtml(product.name)}</h2>
        </a>
        ${
          product.features && product.features.length
            ? `<p class="pl-card-summary">${Catalog.escapeHtml(product.features[0])}</p>`
            : ''
        }

        <div class="pl-card-pricing">
          <span class="pl-starting-label">Starting at</span>
          <div class="pl-price-row">
            <span class="pl-price-value">${sellingStr}</span>
            ${product.unit ? `<span class="pl-price-unit">${Catalog.escapeHtml(product.unit)}</span>` : ''}
          </div>
          <div class="pl-price-meta-row">
            ${origStr ? `<span class="pl-original-price">${origStr}</span>` : ''}
            ${billingText ? `<span class="pl-billing-label">${Catalog.escapeHtml(billingText)}</span>` : ''}
          </div>
          <span class="pl-list-actions">View Product Details &rarr;</span>
        </div>
      </div>
    `;

    const wishBtn = card.querySelector('.pl-wishlist-btn');
    wishBtn?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (state.wishlist.has(product.id)) {
        state.wishlist.delete(product.id);
        wishBtn.classList.remove('is-liked');
        wishBtn.setAttribute('aria-pressed', 'false');
      } else {
        state.wishlist.add(product.id);
        wishBtn.classList.add('is-liked');
        wishBtn.setAttribute('aria-pressed', 'true');
      }
      saveWishlist();
    });

    card.querySelectorAll('.pl-logo-link, .pl-card-title-link').forEach((link) => {
      link.addEventListener('click', () => {
        saveListingReturnState();
      });
    });

    card.addEventListener('click', (e) => {
      if (e.target.closest('.pl-wishlist-btn') || e.target.closest('a')) return;
      saveListingReturnState();
      window.location.href = detailHref;
    });

    return card;
  }

  function renderPagination(totalItems) {
    if (!el.pagination) return;
    const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    el.pagination.innerHTML = '';
    if (totalItems === 0) return;

    const addButton = (label, pageNum, disabled = false, active = false, ariaLabel = null) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pl-page-btn${active ? ' is-active' : ''}`;
      btn.textContent = label;
      btn.disabled = disabled;
      if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
      if (active) btn.setAttribute('aria-current', 'page');
      btn.addEventListener('click', () => {
        if (disabled || pageNum === state.currentPage) return;
        state.currentPage = pageNum;
        pushUrlState(false);
        renderAll();
        el.listingHeader?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      el.pagination.appendChild(btn);
    };

    const addEllipsis = () => {
      const span = document.createElement('span');
      span.className = 'pl-page-ellipsis';
      span.textContent = '...';
      span.setAttribute('aria-hidden', 'true');
      el.pagination.appendChild(span);
    };

    addButton('Previous', Math.max(1, state.currentPage - 1), state.currentPage <= 1, false, 'Previous page');

    /* Ellipsis window: 1 2 3 4 5 ... N for large datasets */
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        addButton(String(i), i, false, i === state.currentPage, `Page ${i}`);
      }
    } else {
      addButton('1', 1, false, state.currentPage === 1, 'Page 1');
      if (state.currentPage > 4) addEllipsis();

      const start = Math.max(2, Math.min(state.currentPage - 1, totalPages - 4));
      const end = Math.min(totalPages - 1, Math.max(start + 3, state.currentPage + 1));
      for (let i = start; i <= end; i++) {
        addButton(String(i), i, false, i === state.currentPage, `Page ${i}`);
      }

      if (end < totalPages - 1) addEllipsis();
      addButton(String(totalPages), totalPages, false, state.currentPage === totalPages, `Page ${totalPages}`);
    }

    addButton('Next', Math.min(totalPages, state.currentPage + 1), state.currentPage >= totalPages, false, 'Next page');
  }

  function updateMobileFilterBadge() {
    if (!el.filterCountBadge) return;
    let count = state.selectedBrands.size;
    if (state.appliedMinPrice !== null || state.appliedMaxPrice !== null) count += 1;
    el.filterCountBadge.textContent = String(count);
    el.filterCountBadge.hidden = count === 0;
  }

  function renderAll() {
    renderCategoryTabs();
    renderBrandList();
    updateMobileFilterBadge();

    if (el.sortSelect) el.sortSelect.value = state.sortBy;
    if (el.viewGridBtn) {
      el.viewGridBtn.classList.toggle('is-active', state.viewMode === 'grid');
      el.viewGridBtn.setAttribute('aria-pressed', String(state.viewMode === 'grid'));
    }
    if (el.viewListBtn) {
      el.viewListBtn.classList.toggle('is-active', state.viewMode === 'list');
      el.viewListBtn.setAttribute('aria-pressed', String(state.viewMode === 'list'));
    }
    if (el.grid) {
      el.grid.classList.toggle('is-list-view', state.viewMode === 'list');
    }

    if (el.activeQueryBar && el.activeQueryText) {
      if (state.freeSearch) {
        el.activeQueryBar.hidden = false;
        el.activeQueryText.innerHTML = `Filtered by keyword: <strong>${Catalog.escapeHtml(state.freeSearch)}</strong>`;
      } else {
        el.activeQueryBar.hidden = true;
      }
    }

    const filtered = getSortedProducts(getFilteredProducts(false));
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    const startIdx = (state.currentPage - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    if (el.resultCount) {
      if (total === 0) {
        el.resultCount.innerHTML = 'Showing <strong>0</strong> products';
      } else {
        el.resultCount.innerHTML = `Showing <strong>${startIdx + 1}–${startIdx + pageItems.length}</strong> of <strong>${total}</strong> products`;
      }
    }

    if (!el.grid) return;
    el.grid.innerHTML = '';

    if (pageItems.length === 0) {
      const emptyDiv = document.createElement('div');
      emptyDiv.className = 'pl-empty-state';
      emptyDiv.innerHTML = `
        <div class="pl-empty-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
        </div>
        <h3 class="pl-empty-title">No matching products found</h3>
        <p class="pl-empty-desc">Try adjusting your price range, selected brands, or category filter to view available enterprise solutions.</p>
        <button type="button" class="pl-empty-reset-btn" id="plEmptyResetBtn">Reset All Filters</button>
      `;
      el.grid.appendChild(emptyDiv);
      emptyDiv.querySelector('#plEmptyResetBtn')?.addEventListener('click', resetAllFilters);
    } else {
      pageItems.forEach((p, i) => el.grid.appendChild(createProductCard(p, i)));
    }

    renderPagination(total);
  }

  function resetAllFilters() {
    state.activeCategoryParam = null;
    state.freeSearch = '';
    state.selectedBrands.clear();
    state.brandSearchQuery = '';
    if (el.brandSearch) el.brandSearch.value = '';
    state.appliedMinPrice = null;
    state.appliedMaxPrice = null;
    state.sortBy = 'recommended';
    state.currentPage = 1;
    computeDynamicBounds();
    syncPriceControlsUi();
    pushUrlState(false);
    renderAll();
  }

  function closeFilterDrawer() {
    el.sidebar?.classList.remove('is-drawer-open');
    el.sidebarBackdrop?.classList.remove('is-open');
    el.mobileFilterBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openFilterDrawer() {
    el.sidebar?.classList.add('is-drawer-open');
    el.sidebarBackdrop?.classList.add('is-open');
    el.mobileFilterBtn?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function setupEventListeners() {
    el.sortSelect?.addEventListener('change', () => {
      state.sortBy = el.sortSelect.value;
      state.currentPage = 1;
      pushUrlState(false);
      renderAll();
    });

    el.viewGridBtn?.addEventListener('click', () => {
      if (state.viewMode === 'grid') return;
      state.viewMode = 'grid';
      pushUrlState(false);
      renderAll();
    });

    el.viewListBtn?.addEventListener('click', () => {
      if (state.viewMode === 'list') return;
      state.viewMode = 'list';
      pushUrlState(false);
      renderAll();
    });

    el.rangeMin?.addEventListener('input', () => {
      if (Number(el.rangeMin.value) > Number(el.rangeMax.value)) {
        el.rangeMin.value = el.rangeMax.value;
      }
      if (el.priceMinInput) el.priceMinInput.value = el.rangeMin.value;
      updateSliderFill();
    });

    el.rangeMax?.addEventListener('input', () => {
      if (Number(el.rangeMax.value) < Number(el.rangeMin.value)) {
        el.rangeMax.value = el.rangeMin.value;
      }
      if (el.priceMaxInput) el.priceMaxInput.value = el.rangeMax.value;
      updateSliderFill();
    });

    el.priceMinInput?.addEventListener('change', () => {
      const val = Math.max(state.sliderBounds.min, Math.min(Number(el.priceMaxInput.value), Number(el.priceMinInput.value) || state.sliderBounds.min));
      el.priceMinInput.value = String(val);
      if (el.rangeMin) el.rangeMin.value = String(val);
      updateSliderFill();
    });

    el.priceMaxInput?.addEventListener('change', () => {
      const val = Math.min(state.sliderBounds.max, Math.max(Number(el.priceMinInput.value), Number(el.priceMaxInput.value) || state.sliderBounds.max));
      el.priceMaxInput.value = String(val);
      if (el.rangeMax) el.rangeMax.value = String(val);
      updateSliderFill();
    });

    el.applyPriceBtn?.addEventListener('click', () => {
      const minV = Number(el.priceMinInput?.value ?? state.sliderBounds.min);
      const maxV = Number(el.priceMaxInput?.value ?? state.sliderBounds.max);
      state.appliedMinPrice = minV <= state.sliderBounds.min ? null : minV;
      state.appliedMaxPrice = maxV >= state.sliderBounds.max ? null : maxV;
      state.currentPage = 1;
      pushUrlState(false);
      renderAll();
      if (window.innerWidth <= 1024) closeFilterDrawer();
    });

    el.brandSearch?.addEventListener('input', () => {
      state.brandSearchQuery = el.brandSearch.value;
      renderBrandList();
    });

    el.resetFiltersBtn?.addEventListener('click', () => {
      resetAllFilters();
      if (window.innerWidth <= 1024) closeFilterDrawer();
    });

    el.clearQueryBtn?.addEventListener('click', () => {
      state.freeSearch = '';
      state.currentPage = 1;
      pushUrlState(false);
      renderAll();
    });

    el.mobileFilterBtn?.addEventListener('click', openFilterDrawer);
    el.sidebarCloseBtn?.addEventListener('click', closeFilterDrawer);
    el.sidebarBackdrop?.addEventListener('click', closeFilterDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && el.sidebar?.classList.contains('is-drawer-open')) {
        closeFilterDrawer();
      }
    });

    /* Sync navbar Country & Currency changes to live regional catalog pricing */
    document.querySelectorAll('#countryMenu .utility-option, #currencyMenu .utility-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        const nextCur = parseCurrencyCode(opt.dataset.currency || opt.textContent);
        if (nextCur && nextCur !== state.currency) {
          state.currency = nextCur;
          state.appliedMinPrice = null;
          state.appliedMaxPrice = null;
          computeDynamicBounds();
          syncPriceControlsUi();
          pushUrlState(false);
          renderAll();
        }
      });
    });

    window.addEventListener('popstate', () => {
      parseQueryStateFromUrl();
      computeDynamicBounds();
      syncPriceControlsUi();
      renderAll();
    });
  }

  function showSkeletons() {
    if (!el.grid) return;
    el.grid.innerHTML = Array.from({ length: 8 })
      .map(() => '<div class="pl-skeleton-card" aria-hidden="true"></div>')
      .join('');
  }

  async function init() {
    loadWishlist();
    parseQueryStateFromUrl();
    setupEventListeners();
    showSkeletons();

    const params = new URLSearchParams(window.location.search);
    const result = await Catalog.loadCatalog({ apiUrl: params.get('cmsApi') || '' });
    state.allProducts = result.products;
    state.totalCatalogCount = result.totalCount;
    state.catalogSource = result.source;

    computeDynamicBounds();
    syncPriceControlsUi();
    renderAll();

    try {
      const savedRaw = sessionStorage.getItem('ts360_listing_state');
      if (savedRaw) {
        const saved = JSON.parse(savedRaw);
        const currentUrl = window.location.pathname + window.location.search;
        if (saved && saved.returnUrl === currentUrl && typeof saved.scrollY === 'number' && saved.scrollY > 0) {
          requestAnimationFrame(() => window.scrollTo(0, saved.scrollY));
        }
      }
    } catch (_) {
      /* Ignore storage access errors */
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
