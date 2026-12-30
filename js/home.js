/* UniPick Home & Product Listing Controller */
(function () {
  'use strict';

  const PAGE_SIZE = 12;

  const state = {
    cat: '',
    q: '',
    sort: 'newest',
    maxPrice: 0,
    page: 1,
    categories: [],
    topSold: [],
    topRated: [],
    products: [],
    total: 0,
    slideIndex: 0,
    slideTimer: null,
  };

  function readParams() {
    state.cat = globalThis.UniUtils.qs('cat') || '';
    state.q = (globalThis.UniUtils.qs('q') || '').trim();
    const s = globalThis.UniUtils.qs('sort') || 'newest';
    state.sort = ['newest', 'bestseller', 'rating', 'price_asc', 'price_desc'].includes(s)
      ? s
      : 'newest';
    state.maxPrice = Number(globalThis.UniUtils.qs('max')) || 0;
    const p = Number(globalThis.UniUtils.qs('page')) || 1;
    state.page = p > 0 ? p : 1;
  }

  function syncUrl() {
    const params = new URLSearchParams();
    if (state.cat) params.set('cat', state.cat);
    if (state.q) params.set('q', state.q);
    if (state.maxPrice > 0) params.set('max', String(state.maxPrice));
    if (state.sort && state.sort !== 'newest') params.set('sort', state.sort);
    if (state.page > 1) params.set('page', String(state.page));
    const qsStr = params.toString();
    const url = 'index.html' + (qsStr ? '?' + qsStr : '');
    window.history.replaceState(null, '', url);
  }

  function isFiltered() {
    return Boolean(state.cat || state.q || state.maxPrice > 0);
  }

  function renderHero() {
    const heroEl = document.getElementById('hero-section');
    const chipsEl = document.getElementById('cat-chips-row');
    if (!heroEl) return;

    const showHero = !isFiltered() && state.page === 1 && state.sort === 'newest';
    heroEl.hidden = !showHero;

    if (chipsEl) {
      chipsEl.hidden = !showHero;
      if (showHero && state.categories.length) {
        const i18n = globalThis.UniI18n;
        const esc = globalThis.UniUtils.escapeHTML;
        chipsEl.innerHTML = state.categories
          .map(function (c) {
            return (
              '<a class="cat-chip" href="index.html?cat=' + encodeURIComponent(c.slug) + '">' +
              '<span class="cat-chip-icon">' + esc(c.icon || '📦') + '</span>' +
              '<span>' + esc(i18n.pickField(c, 'name')) + '</span>' +
              '</a>'
            );
          })
          .join('');
      }
    }

    if (!showHero) {
      clearInterval(state.slideTimer);
      state.slideTimer = null;
      return;
    }

    const i18n = globalThis.UniI18n;
    const esc = globalThis.UniUtils.escapeHTML;
    const social = globalThis.UniLayout ? globalThis.UniLayout.SOCIAL : {
      tiktok: 'https://www.tiktok.com/@unipick06',
      facebook: 'https://www.facebook.com/share/1ABuqK3LZp/?mibextid=wwXIfr',
    };

    const slides = [
      {
        img: 'assets/brand/banner-1.jpg',
        alt: 'UniPick - Sinh Viên Mua Gì?',
        title: i18n.t('hero_title_1'),
        desc: i18n.t('hero_desc_1'),
        align: 'overlay-light',
      },
      {
        img: 'assets/brand/banner-2.jpg',
        alt: 'UniPick - Đáng từng đồng – Bền từng món',
        title: i18n.t('hero_title_2'),
        desc: i18n.t('hero_desc_2'),
        align: 'overlay-center',
      },
    ];

    heroEl.innerHTML =
      '<div class="hero-carousel" aria-label="UniPick Highlights">' +
      '  <div class="hero-track" id="hero-track">' +
      slides
        .map(function (s, idx) {
          return (
            '<div class="hero-slide ' + (idx === state.slideIndex ? 'active' : '') + ' ' + s.align + '">' +
            '  <img src="' + s.img + '" alt="' + esc(s.alt) + '" class="hero-img" />' +
            '  <div class="hero-scrim" aria-hidden="true"></div>' +
            '  <div class="hero-content">' +
            '    <span class="hero-badge">' + esc(i18n.t('hero_badge')) + '</span>' +
            '    <h1 class="hero-title">' + esc(s.title) + '</h1>' +
            '    <p class="hero-desc">' + esc(s.desc) + '</p>' +
            '    <div class="hero-ctas">' +
            '      <a href="#catalog" class="btn btn-primary">' + esc(i18n.t('hero_cta_browse')) + '</a>' +
            '      <a href="' + social.tiktok + '" target="_blank" rel="noopener" class="btn btn-teal">' + esc(i18n.t('hero_cta_tiktok')) + '</a>' +
            '      <a href="' + social.facebook + '" target="_blank" rel="noopener" class="btn btn-ghost-light">' + esc(i18n.t('hero_cta_fb')) + '</a>' +
            '    </div>' +
            '  </div>' +
            '</div>'
          );
        })
        .join('') +
      '  </div>' +
      '  <div class="hero-dots" role="tablist">' +
      slides
        .map(function (_, idx) {
          return (
            '<button type="button" class="hero-dot ' + (idx === state.slideIndex ? 'active' : '') + '" data-slide="' + idx + '" aria-label="Slide ' + (idx + 1) + '"></button>'
          );
        })
        .join('') +
      '  </div>' +
      '</div>';

    const setSlide = function (idx) {
      state.slideIndex = (idx + slides.length) % slides.length;
      heroEl.querySelectorAll('.hero-slide').forEach(function (el, i) {
        el.classList.toggle('active', i === state.slideIndex);
      });
      heroEl.querySelectorAll('.hero-dot').forEach(function (el, i) {
        el.classList.toggle('active', i === state.slideIndex);
      });
    };

    heroEl.querySelectorAll('.hero-dot').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSlide(Number(btn.getAttribute('data-slide')));
        restartTimer();
      });
    });

    function restartTimer() {
      clearInterval(state.slideTimer);
      state.slideTimer = setInterval(function () {
        setSlide(state.slideIndex + 1);
      }, 5000);
    }
    restartTimer();
  }

  function renderSidebar() {
    const sb = document.getElementById('sidebar-panel');
    if (!sb) return;
    const i18n = globalThis.UniI18n;
    const utils = globalThis.UniUtils;
    const esc = utils.escapeHTML;
    const lang = i18n.getLang();

    const totalAll = state.categories.reduce(function (sum, c) {
      return sum + Number(c.product_count || 0);
    }, 0);

    let catsHtml =
      '<a class="sb-cat-item ' + (!state.cat ? 'active' : '') + '" href="index.html">' +
      '  <span class="sb-cat-label"><span>✨</span> ' + esc(i18n.t('sidebar_all_cats')) + '</span>' +
      '  <span class="sb-cat-count">' + totalAll + '</span>' +
      '</a>';

    state.categories.forEach(function (c) {
      catsHtml +=
        '<a class="sb-cat-item ' + (state.cat === c.slug ? 'active' : '') + '" href="index.html?cat=' + encodeURIComponent(c.slug) + '">' +
        '  <span class="sb-cat-label"><span>' + esc(c.icon || '📦') + '</span> ' + esc(i18n.pickField(c, 'name')) + '</span>' +
        '  <span class="sb-cat-count">' + Number(c.product_count || 0) + '</span>' +
        '</a>';
    });

    const miniCard = function (p, extraMeta) {
      const name = i18n.pickField(p, 'name');
      return (
        '<a class="mini-card" href="product.html?id=' + encodeURIComponent(p.id) + '">' +
        '  <img src="' + esc(p.thumb || 'assets/brand/logo-mark.png') + '" alt="' + esc(name) + '" loading="lazy" />' +
        '  <div class="mini-card-info">' +
        '    <div class="mini-card-name">' + esc(name) + '</div>' +
        '    <div class="mini-card-price">' + esc(utils.formatVND(p.price)) + '</div>' +
        '    <div class="mini-card-meta">' + extraMeta + '</div>' +
        '  </div>' +
        '</a>'
      );
    };

    const hotHtml = state.topSold
      .map(function (p) {
        return miniCard(p, '🔥 ' + esc(i18n.t('sold_label', { count: utils.formatCount(p.sold_count, lang) })));
      })
      .join('');

    const ratedHtml = state.topRated
      .map(function (p) {
        return miniCard(p, '⭐ ' + Number(p.rating).toFixed(1) + ' (' + utils.formatCount(p.rating_count, lang) + ')');
      })
      .join('');

    sb.innerHTML =
      '<div class="sb-box">' +
      '  <h2 class="sb-title">' + esc(i18n.t('sidebar_categories')) + '</h2>' +
      '  <div class="sb-cat-list">' + catsHtml + '</div>' +
      '</div>' +
      '<div class="sb-box">' +
      '  <h2 class="sb-title">🔥 ' + esc(i18n.t('sidebar_hot')) + '</h2>' +
      '  <div class="mini-list">' + hotHtml + '</div>' +
      '</div>' +
      '<div class="sb-box">' +
      '  <h2 class="sb-title">⭐ ' + esc(i18n.t('sidebar_top_rated')) + '</h2>' +
      '  <div class="mini-list">' + ratedHtml + '</div>' +
      '</div>' +
      '<p class="sb-demo-note">' + esc(i18n.t('sidebar_demo_note')) + '</p>';
  }

  function productCardHTML(p) {
    const i18n = globalThis.UniI18n;
    const utils = globalThis.UniUtils;
    const esc = utils.escapeHTML;
    const lang = i18n.getLang();
    const name = i18n.pickField(p, 'name');
    const pct = utils.discountPercent(p.price, p.original_price);
    const buyHref = utils.isSafeHttpUrl(p.buy_url) ? p.buy_url : '#';

    return (
      '<article class="product-card" data-product-id="' + encodeURIComponent(p.id) + '">' +
      '  <a href="product.html?id=' + encodeURIComponent(p.id) + '" class="card-link">' +
      '    <div class="card-media">' +
      '      <img src="' + esc(p.thumb || 'assets/brand/logo-mark.png') + '" alt="' + esc(name) + '" loading="lazy" />' +
      '      <div class="card-badges">' +
      (p.is_hot ? '<span class="badge badge-hot">' + esc(i18n.t('badge_hot')) + '</span>' : '') +
      (pct > 0 ? '<span class="badge badge-sale">-' + pct + '%</span>' : '') +
      '      </div>' +
      '      <span class="badge-platform">' + esc(p.buy_platform || 'Shopee') + '</span>' +
      '    </div>' +
      '    <div class="card-body">' +
      '      <div class="card-cat">' + esc(p.category_icon || '') + ' ' + esc(i18n.pickField(p, 'category_name')) + '</div>' +
      '      <h3 class="card-title">' + esc(name) + '</h3>' +
      '      <div class="card-price-row">' +
      '        <span class="card-price">' + esc(utils.formatVND(p.price)) + '</span>' +
      (p.original_price && p.original_price > p.price
        ? '<span class="card-orig">' + esc(utils.formatVND(p.original_price)) + '</span>'
        : '') +
      '      </div>' +
      '      <div class="card-meta">' +
      '        <span class="card-rating">' + utils.starsHTML(p.rating) + ' <span>' + Number(p.rating).toFixed(1) + '</span></span>' +
      '        <span class="card-sold">' + esc(i18n.t('sold_label', { count: utils.formatCount(p.sold_count, lang) })) + '</span>' +
      '      </div>' +
      '      <div class="card-footer">' +
      '        <span class="card-date">' + esc(utils.formatDate(p.created_at, lang)) + '</span>' +
      '        <button type="button" class="btn-card-buy" data-buy-url="' + esc(buyHref) + '">' + esc(i18n.t('buy_now_short')) + ' ↗</button>' +
      '      </div>' +
      '    </div>' +
      '  </a>' +
      '</article>'
    );
  }

  function renderListingHeader() {
    const headingEl = document.getElementById('listing-title');
    const countEl = document.getElementById('listing-count');
    const clearEl = document.getElementById('clear-filter-btn');
    const i18n = globalThis.UniI18n;

    if (headingEl) {
      if (state.q) {
        headingEl.textContent = i18n.t('listing_search', { q: state.q });
      } else if (state.cat) {
        const c = state.categories.find(function (item) {
          return item.slug === state.cat;
        });
        const label = c ? (c.icon ? c.icon + ' ' : '') + i18n.pickField(c, 'name') : state.cat;
        headingEl.textContent = i18n.t('listing_category', { name: label });
      } else if (state.maxPrice === 100000) {
        headingEl.textContent = i18n.t('listing_under_100k');
      } else {
        headingEl.textContent = i18n.t('listing_default');
      }
    }

    if (countEl) {
      countEl.textContent = i18n.t('listing_results', { count: state.total });
    }

    if (clearEl) {
      clearEl.hidden = !isFiltered();
      clearEl.textContent = i18n.t('listing_clear_filter');
    }

    document.querySelectorAll('.sort-tab').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-sort') === state.sort);
    });
  }

  function renderGrid() {
    const grid = document.getElementById('product-grid');
    const pag = document.getElementById('pagination');
    if (!grid) return;

    const i18n = globalThis.UniI18n;
    const esc = globalThis.UniUtils.escapeHTML;

    if (!state.products.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '  <div class="empty-icon">🔍</div>' +
        '  <h3>' + esc(i18n.t('empty_title')) + '</h3>' +
        '  <p>' + esc(i18n.t('empty_desc')) + '</p>' +
        '  <a href="index.html" class="btn btn-primary">' + esc(i18n.t('empty_btn')) + '</a>' +
        '</div>';
      if (pag) pag.innerHTML = '';
      return;
    }

    grid.innerHTML = state.products.map(productCardHTML).join('');

    grid.querySelectorAll('.btn-card-buy').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const url = btn.getAttribute('data-buy-url');
        if (url && globalThis.UniUtils.isSafeHttpUrl(url)) {
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      });
    });

    if (pag) {
      const totalPages = Math.ceil(state.total / PAGE_SIZE);
      if (totalPages <= 1) {
        pag.innerHTML = '';
        return;
      }
      let html = '';
      html +=
        '<button type="button" class="page-btn" data-page="' + (state.page - 1) + '" ' +
        (state.page <= 1 ? 'disabled' : '') + '>' + esc(i18n.t('prev_page')) + '</button>';
      for (let i = 1; i <= totalPages; i++) {
        html +=
          '<button type="button" class="page-btn ' + (i === state.page ? 'active' : '') + '" data-page="' + i + '">' + i + '</button>';
      }
      html +=
        '<button type="button" class="page-btn" data-page="' + (state.page + 1) + '" ' +
        (state.page >= totalPages ? 'disabled' : '') + '>' + esc(i18n.t('next_page')) + '</button>';
      pag.innerHTML = html;

      pag.querySelectorAll('.page-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const next = Number(btn.getAttribute('data-page'));
          if (!next || next < 1 || next > totalPages || next === state.page) return;
          state.page = next;
          syncUrl();
          loadAndRenderProducts(true);
        });
      });
    }
  }

  function showSkeleton() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    let html = '';
    for (let i = 0; i < 8; i++) {
      html +=
        '<div class="product-card skeleton-card">' +
        '  <div class="skeleton-box skeleton-img"></div>' +
        '  <div class="card-body">' +
        '    <div class="skeleton-box skeleton-line short"></div>' +
        '    <div class="skeleton-box skeleton-line"></div>' +
        '    <div class="skeleton-box skeleton-line med"></div>' +
        '  </div>' +
        '</div>';
    }
    grid.innerHTML = html;
  }

  function showError() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const i18n = globalThis.UniI18n;
    const esc = globalThis.UniUtils.escapeHTML;
    grid.innerHTML =
      '<div class="empty-state error-state">' +
      '  <div class="empty-icon">⚠️</div>' +
      '  <h3>' + esc(i18n.t('db_error_title')) + '</h3>' +
      '  <p>' + esc(i18n.t('db_error_desc')) + '</p>' +
      '</div>';
  }

  async function loadAndRenderProducts(scrollToCatalog) {
    const offset = (state.page - 1) * PAGE_SIZE;
    const opts = {
      cat: state.cat,
      q: state.q,
      sort: state.sort,
      maxPrice: state.maxPrice,
      limit: PAGE_SIZE,
      offset,
    };
    const [products, total] = await Promise.all([
      globalThis.UniDB.getProducts(opts),
      globalThis.UniDB.countProducts(opts),
    ]);
    state.products = products;
    state.total = total;
    renderHero();
    renderListingHeader();
    renderGrid();

    if (scrollToCatalog) {
      const target = document.getElementById('catalog');
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  }

  function bindSortControls() {
    document.querySelectorAll('.sort-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const s = btn.getAttribute('data-sort');
        if (!s || s === state.sort) return;
        state.sort = s;
        state.page = 1;
        syncUrl();
        loadAndRenderProducts(false);
      });
    });
  }

  async function init() {
    readParams();
    showSkeleton();
    bindSortControls();

    document.addEventListener('langchange', function () {
      renderHero();
      renderSidebar();
      renderListingHeader();
      renderGrid();
    });

    try {
      const [categories, topSold, topRated] = await Promise.all([
        globalThis.UniDB.getCategories(),
        globalThis.UniDB.getTop('sold', 5),
        globalThis.UniDB.getTop('rating', 5),
      ]);
      state.categories = categories;
      state.topSold = topSold;
      state.topRated = topRated;
      renderSidebar();
      await loadAndRenderProducts(false);
    } catch (err) {
      console.error('Home init failed:', err);
      showError();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
