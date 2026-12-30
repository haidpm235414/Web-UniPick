/* UniPick shared header, live search dropdown, navigation, and footer */
(function (global) {
  'use strict';

  const SOCIAL = {
    tiktok: 'https://www.tiktok.com/@unipick06',
    facebook: 'https://www.facebook.com/share/1ABuqK3LZp/?mibextid=wwXIfr',
  };

  const ICON_TIKTOK =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
    '<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z"/>' +
    '</svg>';

  const ICON_FACEBOOK =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
    '<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z"/>' +
    '</svg>';

  const ICON_SEARCH =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>' +
    '</svg>';

  const ICON_MENU =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">' +
    '<line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line>' +
    '</svg>';

  const ICON_CHEVRON =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="6 9 12 15 18 9"></polyline>' +
    '</svg>';

  const ICON_ARROW_UP =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="18 15 12 9 6 15"></polyline>' +
    '</svg>';

  let cachedCats = [];

  function headerHTML() {
    const t = global.UniI18n.t;
    const lang = global.UniI18n.getLang();
    const initialQ = global.UniUtils.qs('q') || '';
    const esc = global.UniUtils.escapeHTML;

    return (
      '<header class="site-header" id="site-header-bar">' +
      '  <div class="header-top">' +
      '    <div class="container header-top-inner">' +
      '      <a href="index.html" class="brand" aria-label="UniPick Home">' +
      '        <img src="assets/brand/logo-mark.png" alt="UniPick logo" class="brand-mark" width="42" height="42" />' +
      '        <span class="brand-text">' +
      '          <span class="brand-name">UniPick</span>' +
      '          <span class="brand-sub" data-i18n="brand_sub">' + esc(t('brand_sub')) + '</span>' +
      '        </span>' +
      '      </a>' +
      '      <form class="search-wrap" id="global-search-form" role="search" autocomplete="off">' +
      '        <div class="search-box">' +
      '          <input type="search" id="global-search-input" name="q" value="' + esc(initialQ) + '"' +
      '            placeholder="' + esc(t('search_placeholder')) + '" data-i18n-placeholder="search_placeholder"' +
      '            aria-label="' + esc(t('search_btn')) + '" aria-autocomplete="list" aria-controls="search-suggest-list" aria-expanded="false" />' +
      '          <button type="submit" class="search-submit" aria-label="' + esc(t('search_btn')) + '" data-i18n-aria="search_btn">' +
      '            ' + ICON_SEARCH +
      '            <span class="search-submit-label" data-i18n="search_btn">' + esc(t('search_btn')) + '</span>' +
      '          </button>' +
      '        </div>' +
      '        <div class="search-dropdown" id="search-suggest-list" role="listbox" hidden></div>' +
      '      </form>' +
      '      <div class="header-actions">' +
      '        <button type="button" class="lang-toggle" id="lang-toggle-btn" title="' + esc(t('lang_label')) + '" data-i18n-title="lang_label" aria-label="' + esc(t('lang_label')) + '">' +
      '          <span class="lang-opt ' + (lang === 'vi' ? 'active' : '') + '" data-lang="vi">VI</span>' +
      '          <span class="lang-sep">|</span>' +
      '          <span class="lang-opt ' + (lang === 'en' ? 'active' : '') + '" data-lang="en">EN</span>' +
      '        </button>' +
      '        <a href="' + SOCIAL.tiktok + '" target="_blank" rel="noopener" class="social-icon-btn" title="TikTok @unipick06" aria-label="TikTok UniPick">' + ICON_TIKTOK + '</a>' +
      '        <a href="' + SOCIAL.facebook + '" target="_blank" rel="noopener" class="social-icon-btn" title="Facebook UniPick" aria-label="Facebook UniPick">' + ICON_FACEBOOK + '</a>' +
      '        <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="' + esc(t('menu_toggle')) + '" aria-expanded="false">' + ICON_MENU + '</button>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <nav class="header-nav" id="header-nav" aria-label="Main navigation">' +
      '    <div class="container header-nav-inner">' +
      '      <div class="cat-menu-wrap" id="cat-menu-wrap">' +
      '        <button type="button" class="cat-menu-btn" id="cat-menu-btn" aria-expanded="false" aria-haspopup="true">' +
      '          ' + ICON_MENU +
      '          <span data-i18n="nav_categories">' + esc(t('nav_categories')) + '</span>' +
      '          ' + ICON_CHEVRON +
      '        </button>' +
      '        <div class="cat-dropdown" id="cat-dropdown" role="menu" hidden></div>' +
      '      </div>' +
      '      <ul class="nav-links">' +
      '        <li><a href="index.html" data-nav="home" data-i18n="nav_home">' + esc(t('nav_home')) + '</a></li>' +
      '        <li><a href="index.html?sort=bestseller" data-nav="hot">🔥 <span data-i18n="nav_hot">' + esc(t('nav_hot')) + '</span></a></li>' +
      '        <li><a href="index.html?sort=newest" data-nav="newest" data-i18n="nav_newest">' + esc(t('nav_newest')) + '</a></li>' +
      '        <li><a href="index.html?sort=rating" data-nav="rating">⭐ <span data-i18n="nav_top_rated">' + esc(t('nav_top_rated')) + '</span></a></li>' +
      '        <li><a href="index.html?max=100000" data-nav="under100" data-i18n="nav_under_100k">' + esc(t('nav_under_100k')) + '</a></li>' +
      '        <li><a href="about.html" data-nav="about" data-i18n="nav_about">' + esc(t('nav_about')) + '</a></li>' +
      '        <li><a href="contact.html" data-nav="contact" data-i18n="nav_contact">' + esc(t('nav_contact')) + '</a></li>' +
      '      </ul>' +
      '    </div>' +
      '  </nav>' +
      '</header>'
    );
  }

  function footerHTML() {
    const t = global.UniI18n.t;
    const esc = global.UniUtils.escapeHTML;

    return (
      '<footer class="site-footer">' +
      '  <div class="footer-stripe" aria-hidden="true"></div>' +
      '  <div class="container footer-grid">' +
      '    <div class="footer-col">' +
      '      <a href="index.html" class="footer-brand">' +
      '        <img src="assets/brand/logo-mark.png" alt="UniPick" width="44" height="44" />' +
      '        <div>' +
      '          <div class="footer-brand-name">UniPick</div>' +
      '          <div class="footer-brand-slogan" data-i18n="brand_tagline">' + esc(t('brand_tagline')) + '</div>' +
      '        </div>' +
      '      </a>' +
      '      <p class="footer-desc" data-i18n="footer_about">' + esc(t('footer_about')) + '</p>' +
      '    </div>' +
      '    <div class="footer-col">' +
      '      <h3 data-i18n="footer_links_title">' + esc(t('footer_links_title')) + '</h3>' +
      '      <ul class="footer-links">' +
      '        <li><a href="index.html" data-i18n="nav_home">' + esc(t('nav_home')) + '</a></li>' +
      '        <li><a href="index.html?sort=bestseller" data-i18n="nav_hot">' + esc(t('nav_hot')) + '</a></li>' +
      '        <li><a href="index.html?sort=rating" data-i18n="nav_top_rated">' + esc(t('nav_top_rated')) + '</a></li>' +
      '        <li><a href="about.html" data-i18n="nav_about">' + esc(t('nav_about')) + '</a></li>' +
      '        <li><a href="contact.html" data-i18n="nav_contact">' + esc(t('nav_contact')) + '</a></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div class="footer-col">' +
      '      <h3 data-i18n="footer_contact_title">' + esc(t('footer_contact_title')) + '</h3>' +
      '      <ul class="footer-contact">' +
      '        <li><strong data-i18n="footer_email_label">' + esc(t('footer_email_label')) + '</strong>: <span class="muted-placeholder" data-i18n="footer_updating">' + esc(t('footer_updating')) + '</span></li>' +
      '        <li><strong data-i18n="footer_phone_label">' + esc(t('footer_phone_label')) + '</strong>: <span class="muted-placeholder" data-i18n="footer_updating">' + esc(t('footer_updating')) + '</span></li>' +
      '        <li><strong data-i18n="footer_address_label">' + esc(t('footer_address_label')) + '</strong>: <span class="muted-placeholder" data-i18n="footer_updating">' + esc(t('footer_updating')) + '</span></li>' +
      '      </ul>' +
      '    </div>' +
      '    <div class="footer-col">' +
      '      <h3 data-i18n="footer_follow_title">' + esc(t('footer_follow_title')) + '</h3>' +
      '      <div class="footer-social">' +
      '        <a href="' + SOCIAL.tiktok + '" target="_blank" rel="noopener" class="social-pill">' + ICON_TIKTOK + ' <span>TikTok (@unipick06)</span></a>' +
      '        <a href="' + SOCIAL.facebook + '" target="_blank" rel="noopener" class="social-pill">' + ICON_FACEBOOK + ' <span>Facebook (UniPick)</span></a>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="footer-bottom">' +
      '    <div class="container footer-bottom-inner">' +
      '      <p data-i18n="footer_copyright">' + esc(t('footer_copyright')) + '</p>' +
      '      <p class="footer-disclaimer" data-i18n="footer_disclaimer">' + esc(t('footer_disclaimer')) + '</p>' +
      '    </div>' +
      '  </div>' +
      '</footer>' +
      '<button type="button" id="back-to-top" class="back-to-top" aria-label="' + esc(t('back_to_top')) + '" data-i18n-aria="back_to_top" title="' + esc(t('back_to_top')) + '">' +
      ICON_ARROW_UP +
      '</button>'
    );
  }

  function renderCatDropdown() {
    const dd = document.getElementById('cat-dropdown');
    if (!dd) return;
    const i18n = global.UniI18n;
    const esc = global.UniUtils.escapeHTML;
    if (!cachedCats.length) {
      dd.innerHTML = '<div class="cat-dd-loading">...</div>';
      return;
    }
    const currentCat = global.UniUtils.qs('cat') || '';
    let html =
      '<a role="menuitem" class="cat-dd-item ' + (!currentCat ? 'active' : '') + '" href="index.html">' +
      '<span class="cat-dd-icon">✨</span>' +
      '<span class="cat-dd-name">' + esc(i18n.t('sidebar_all_cats')) + '</span>' +
      '</a>';
    cachedCats.forEach(function (c) {
      const name = i18n.pickField(c, 'name');
      html +=
        '<a role="menuitem" class="cat-dd-item ' + (currentCat === c.slug ? 'active' : '') + '" href="index.html?cat=' + encodeURIComponent(c.slug) + '">' +
        '<span class="cat-dd-icon">' + esc(c.icon || '📦') + '</span>' +
        '<span class="cat-dd-name">' + esc(name) + '</span>' +
        '<span class="cat-dd-count">' + Number(c.product_count || 0) + '</span>' +
        '</a>';
    });
    dd.innerHTML = html;
  }

  function updateActiveNavLink() {
    const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const sort = global.UniUtils.qs('sort') || '';
    const max = global.UniUtils.qs('max') || '';
    const cat = global.UniUtils.qs('cat') || '';
    const q = global.UniUtils.qs('q') || '';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.classList.remove('active');
      const key = a.getAttribute('data-nav');
      if (page === 'about.html' && key === 'about') a.classList.add('active');
      else if (page === 'contact.html' && key === 'contact') a.classList.add('active');
      else if (page === 'index.html' || page === '') {
        if (max === '100000' && key === 'under100') a.classList.add('active');
        else if (sort === 'bestseller' && key === 'hot') a.classList.add('active');
        else if (sort === 'rating' && key === 'rating') a.classList.add('active');
        else if (sort === 'newest' && key === 'newest') a.classList.add('active');
        else if (!sort && !max && !cat && !q && key === 'home') a.classList.add('active');
      }
    });
  }

  function updateLangToggleUI() {
    const lang = global.UniI18n.getLang();
    document.querySelectorAll('#lang-toggle-btn .lang-opt').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-lang') === lang);
    });
  }

  function bindHeaderEvents() {
    const header = document.getElementById('site-header-bar');
    const langBtn = document.getElementById('lang-toggle-btn');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('header-nav');
    const catBtn = document.getElementById('cat-menu-btn');
    const catWrap = document.getElementById('cat-menu-wrap');
    const catDd = document.getElementById('cat-dropdown');
    const backBtn = document.getElementById('back-to-top');

    if (langBtn) {
      langBtn.addEventListener('click', function () {
        global.UniI18n.toggleLang();
      });
    }

    if (mobileBtn && nav) {
      mobileBtn.addEventListener('click', function () {
        const open = nav.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    function setCatOpen(open) {
      if (!catDd || !catBtn) return;
      catDd.hidden = !open;
      catBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      catWrap.classList.toggle('open', open);
    }

    if (catBtn && catDd) {
      catBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setCatOpen(catDd.hidden);
      });
    }

    document.addEventListener('click', function (e) {
      if (catWrap && !catWrap.contains(e.target)) {
        setCatOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setCatOpen(false);
      }
    });

    window.addEventListener(
      'scroll',
      function () {
        const y = window.scrollY || document.documentElement.scrollTop;
        if (header) header.classList.toggle('scrolled', y > 8);
        if (backBtn) backBtn.classList.toggle('visible', y > 320);
      },
      { passive: true }
    );

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    bindLiveSearch();
  }

  function bindLiveSearch() {
    const form = document.getElementById('global-search-form');
    const input = document.getElementById('global-search-input');
    const dd = document.getElementById('search-suggest-list');
    if (!form || !input || !dd) return;

    let activeIndex = -1;
    let currentItems = [];
    let lastQuery = '';

    function closeDropdown() {
      dd.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      activeIndex = -1;
    }

    function openDropdown() {
      dd.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    function updateHighlight() {
      const options = dd.querySelectorAll('.suggest-option');
      options.forEach(function (el, i) {
        el.classList.toggle('active', i === activeIndex);
        if (i === activeIndex) {
          el.setAttribute('aria-selected', 'true');
          el.scrollIntoView({ block: 'nearest' });
        } else {
          el.removeAttribute('aria-selected');
        }
      });
    }

    function renderDropdown(items, q) {
      const esc = global.UniUtils.escapeHTML;
      const hi = global.UniUtils.highlightMatch;
      const i18n = global.UniI18n;
      currentItems = items;
      activeIndex = -1;

      if (!items.length) {
        dd.innerHTML =
          '<div class="suggest-empty">' + esc(i18n.t('search_empty')) + '</div>';
        openDropdown();
        return;
      }

      let html = '';
      items.forEach(function (p) {
        const name = i18n.pickField(p, 'name');
        const catName = i18n.pickField(p, 'category_name');
        html +=
          '<a href="product.html?id=' + encodeURIComponent(p.id) + '" class="suggest-item suggest-option" role="option">' +
          '  <img src="' + esc(p.thumb || 'assets/brand/logo-mark.png') + '" alt="' + esc(name) + '" class="suggest-thumb" loading="lazy" />' +
          '  <div class="suggest-info">' +
          '    <div class="suggest-name">' + hi(name, q) + '</div>' +
          '    <div class="suggest-meta">' +
          '      <span class="suggest-price">' + esc(global.UniUtils.formatVND(p.price)) + '</span>' +
          '      <span class="suggest-cat">' + esc(p.category_icon || '') + ' ' + esc(catName) + '</span>' +
          '    </div>' +
          '  </div>' +
          '</a>';
      });
      html +=
        '<a href="index.html?q=' + encodeURIComponent(q) + '" class="suggest-view-all suggest-option" role="option">' +
        esc(i18n.t('search_view_all', { q: q })) + ' →' +
        '</a>';
      dd.innerHTML = html;
      openDropdown();
    }

    const doSearch = global.UniUtils.debounce(async function () {
      const q = input.value.trim();
      lastQuery = q;
      if (!q) {
        closeDropdown();
        return;
      }
      try {
        const items = await global.UniDB.searchSuggest(q, 8);
        if (input.value.trim() !== lastQuery) return;
        renderDropdown(items, q);
      } catch (err) {
        console.error('Search suggest error:', err);
        closeDropdown();
      }
    }, 120);

    input.addEventListener('input', doSearch);

    input.addEventListener('focus', function () {
      if (input.value.trim().length > 0) {
        doSearch();
      }
    });

    input.addEventListener('keydown', function (e) {
      if (dd.hidden) return;
      const options = dd.querySelectorAll('.suggest-option');
      if (!options.length) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % options.length;
        updateHighlight();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = activeIndex <= 0 ? options.length - 1 : activeIndex - 1;
        updateHighlight();
      } else if (e.key === 'Enter' && activeIndex >= 0 && options[activeIndex]) {
        e.preventDefault();
        window.location.href = options[activeIndex].getAttribute('href');
      } else if (e.key === 'Escape') {
        closeDropdown();
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = input.value.trim();
      closeDropdown();
      if (q) {
        window.location.href = 'index.html?q=' + encodeURIComponent(q);
      } else {
        window.location.href = 'index.html';
      }
    });

    document.addEventListener('click', function (e) {
      if (!form.contains(e.target)) {
        closeDropdown();
      }
    });

    document.addEventListener('langchange', function () {
      if (!dd.hidden && input.value.trim()) {
        renderDropdown(currentItems, input.value.trim());
      }
    });
  }

  async function initLayout() {
    const headerHost = document.getElementById('site-header');
    const footerHost = document.getElementById('site-footer');
    if (headerHost) headerHost.innerHTML = headerHTML();
    if (footerHost) footerHost.innerHTML = footerHTML();

    global.UniI18n.applyI18n();
    updateLangToggleUI();
    updateActiveNavLink();
    bindHeaderEvents();

    document.addEventListener('langchange', function () {
      updateLangToggleUI();
      renderCatDropdown();
    });

    try {
      cachedCats = await global.UniDB.getCategories();
      renderCatDropdown();
    } catch (err) {
      console.warn('Could not preload categories for dropdown:', err);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }

  global.UniLayout = {
    SOCIAL,
    ICON_TIKTOK,
    ICON_FACEBOOK,
    refreshCategories: renderCatDropdown,
  };
})(window);
