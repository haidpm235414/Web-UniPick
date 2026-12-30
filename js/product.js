/* UniPick Product Detail Controller */
(function () {
  'use strict';

  let currentProduct = null;
  let currentImages = [];
  let currentNotes = [];
  let currentRelated = [];
  let activeImgIdx = 0;

  function updateSEO(p) {
    const i18n = globalThis.UniI18n;
    const name = i18n.pickField(p, 'name');
    const shortDesc = i18n.pickField(p, 'short') || i18n.pickField(p, 'description');
    document.title = name + ' | UniPick';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', shortDesc);

    const oldLd = document.getElementById('product-jsonld');
    if (oldLd) oldLd.remove();

    const ld = {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name: name,
      description: i18n.pickField(p, 'description') || shortDesc,
      image: currentImages.length
        ? currentImages.map(function (img) {
            return new URL(img.url, window.location.href).href;
          })
        : [new URL(p.thumb || 'assets/brand/logo.jpg', window.location.href).href],
      category: i18n.pickField(p, 'category_name'),
      offers: {
        '@type': 'Offer',
        priceCurrency: 'VND',
        price: Number(p.price),
        url: p.buy_url,
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: Number(p.rating).toFixed(1),
        ratingCount: Number(p.rating_count) || 1,
      },
    };
    const script = document.createElement('script');
    script.id = 'product-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  function renderNotFound(isError) {
    const root = document.getElementById('product-detail-root');
    if (!root) return;
    const i18n = globalThis.UniI18n;
    const esc = globalThis.UniUtils.escapeHTML;
    const titleKey = isError ? 'db_error_title' : 'product_not_found_title';
    const descKey = isError ? 'db_error_desc' : 'product_not_found_desc';
    root.innerHTML =
      '<div class="empty-state">' +
      '  <div class="empty-icon">' + (isError ? '⚠️' : '📦') + '</div>' +
      '  <h1>' + esc(i18n.t(titleKey)) + '</h1>' +
      '  <p>' + esc(i18n.t(descKey)) + '</p>' +
      '  <a href="index.html" class="btn btn-primary">' + esc(i18n.t('notfound_btn')) + '</a>' +
      '</div>';
  }

  function render() {
    const root = document.getElementById('product-detail-root');
    if (!root || !currentProduct) return;

    const p = currentProduct;
    const i18n = globalThis.UniI18n;
    const utils = globalThis.UniUtils;
    const esc = utils.escapeHTML;
    const lang = i18n.getLang();

    const name = i18n.pickField(p, 'name');
    const shortDesc = i18n.pickField(p, 'short');
    const fullDesc = i18n.pickField(p, 'description');
    const catName = i18n.pickField(p, 'category_name');
    const pct = utils.discountPercent(p.price, p.original_price);
    const images = currentImages.length
      ? currentImages
      : [{ url: p.thumb || 'assets/brand/logo-mark.png', alt_vi: name, alt_en: name }];
    const activeImg = images[activeImgIdx] || images[0];

    const platform = p.buy_platform || 'Shopee';
    const buyHref = utils.isSafeHttpUrl(p.buy_url) ? p.buy_url : '#';
    const sourceLabel = p.source_platform === 'facebook' ? 'Facebook' : 'TikTok';
    const sourceHref = utils.isSafeHttpUrl(p.source_url)
      ? p.source_url
      : 'https://www.tiktok.com/@unipick06';

    const noteMeta = {
      pro: { icon: '✅', label: i18n.t('note_pro'), cls: 'note-pro' },
      tip: { icon: '💡', label: i18n.t('note_tip'), cls: 'note-tip' },
      warning: { icon: '⚠️', label: i18n.t('note_warning'), cls: 'note-warning' },
      con: { icon: '❌', label: i18n.t('note_con'), cls: 'note-con' },
    };

    const notesHtml = currentNotes
      .map(function (n) {
        const m = noteMeta[n.type] || noteMeta.tip;
        return (
          '<div class="note-card ' + m.cls + '">' +
          '  <div class="note-head"><span>' + m.icon + '</span> <strong>' + esc(m.label) + '</strong></div>' +
          '  <p>' + esc(i18n.pickField(n, 'content')) + '</p>' +
          '</div>'
        );
      })
      .join('');

    const thumbsHtml =
      images.length > 1
        ? '<div class="gallery-thumbs">' +
          images
            .map(function (img, idx) {
              const alt = i18n.pickField(img, 'alt') || name;
              return (
                '<button type="button" class="thumb-btn ' + (idx === activeImgIdx ? 'active' : '') + '" data-idx="' + idx + '">' +
                '  <img src="' + esc(img.url) + '" alt="' + esc(alt) + '" />' +
                '</button>'
              );
            })
            .join('') +
          '</div>'
        : '';

    const relatedHtml = currentRelated.length
      ? '<section class="related-section">' +
        '  <h2 class="section-heading">' + esc(i18n.t('product_related_title')) + '</h2>' +
        '  <div class="product-grid related-grid">' +
        currentRelated
          .map(function (r) {
            const rName = i18n.pickField(r, 'name');
            const rPct = utils.discountPercent(r.price, r.original_price);
            return (
              '<article class="product-card">' +
              '  <a href="product.html?id=' + encodeURIComponent(r.id) + '" class="card-link">' +
              '    <div class="card-media">' +
              '      <img src="' + esc(r.thumb || 'assets/brand/logo-mark.png') + '" alt="' + esc(rName) + '" loading="lazy" />' +
              '      <div class="card-badges">' +
              (r.is_hot ? '<span class="badge badge-hot">' + esc(i18n.t('badge_hot')) + '</span>' : '') +
              (rPct > 0 ? '<span class="badge badge-sale">-' + rPct + '%</span>' : '') +
              '      </div>' +
              '      <span class="badge-platform">' + esc(r.buy_platform || 'Shopee') + '</span>' +
              '    </div>' +
              '    <div class="card-body">' +
              '      <h3 class="card-title">' + esc(rName) + '</h3>' +
              '      <div class="card-price-row">' +
              '        <span class="card-price">' + esc(utils.formatVND(r.price)) + '</span>' +
              '      </div>' +
              '      <div class="card-meta">' +
              '        <span class="card-rating">' + utils.starsHTML(r.rating) + ' <span>' + Number(r.rating).toFixed(1) + '</span></span>' +
              '        <span class="card-sold">' + esc(i18n.t('sold_label', { count: utils.formatCount(r.sold_count, lang) })) + '</span>' +
              '      </div>' +
              '    </div>' +
              '  </a>' +
              '</article>'
            );
          })
          .join('') +
        '  </div>' +
        '</section>'
      : '';

    root.innerHTML =
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '  <a href="index.html">' + esc(i18n.t('breadcrumb_home')) + '</a>' +
      '  <span class="sep">›</span>' +
      '  <a href="index.html?cat=' + encodeURIComponent(p.category_slug) + '">' + esc(p.category_icon || '') + ' ' + esc(catName) + '</a>' +
      '  <span class="sep">›</span>' +
      '  <span class="current">' + esc(name) + '</span>' +
      '</nav>' +
      '<div class="detail-top">' +
      '  <div class="detail-gallery">' +
      '    <div class="gallery-main">' +
      '      <img id="main-product-img" src="' + esc(activeImg.url) + '" alt="' + esc(i18n.pickField(activeImg, 'alt') || name) + '" />' +
      (p.is_hot ? '<span class="badge badge-hot detail-hot">' + esc(i18n.t('badge_hot')) + '</span>' : '') +
      '    </div>' +
      thumbsHtml +
      '  </div>' +
      '  <div class="detail-info">' +
      '    <div class="detail-badges">' +
      '      <a class="pill-cat" href="index.html?cat=' + encodeURIComponent(p.category_slug) + '">' + esc(p.category_icon || '') + ' ' + esc(catName) + '</a>' +
      '      <span class="pill-platform">' + esc(platform) + '</span>' +
      '      <span class="pill-date">' + esc(i18n.t('posted_label', { date: utils.formatDate(p.created_at, lang) })) + '</span>' +
      '    </div>' +
      '    <h1 class="detail-title">' + esc(name) + '</h1>' +
      '    <div class="detail-stats">' +
      '      <span class="detail-rating">' + utils.starsHTML(p.rating) + ' <strong>' + Number(p.rating).toFixed(1) + '</strong></span>' +
      '      <span class="divider">•</span>' +
      '      <span>' + esc(i18n.t('product_ratings_count', { count: utils.formatCount(p.rating_count, lang) })) + '</span>' +
      '      <span class="divider">•</span>' +
      '      <span>' + esc(i18n.t('sold_label', { count: utils.formatCount(p.sold_count, lang) })) + '</span>' +
      '    </div>' +
      '    <div class="detail-price-box">' +
      '      <span class="detail-price">' + esc(utils.formatVND(p.price)) + '</span>' +
      (p.original_price && p.original_price > p.price
        ? '<span class="detail-orig">' + esc(utils.formatVND(p.original_price)) + '</span>' +
          '<span class="detail-save">' + esc(i18n.t('product_save_label', { pct: pct })) + '</span>'
        : '') +
      '    </div>' +
      '    <p class="detail-short">' + esc(shortDesc) + '</p>' +
      '    <div class="detail-actions">' +
      '      <a href="' + esc(buyHref) + '" target="_blank" rel="noopener nofollow sponsored" class="btn btn-buy-lg">🛒 ' + esc(i18n.t('buy_now_on', { platform: platform })) + ' ↗</a>' +
      '      <a href="' + esc(sourceHref) + '" target="_blank" rel="noopener" class="btn btn-outline-teal">▶ ' + esc(i18n.t('watch_review_on', { platform: sourceLabel })) + '</a>' +
      '      <button type="button" id="copy-link-btn" class="btn btn-outline-navy">🔗 ' + esc(i18n.t('copy_link')) + '</button>' +
      '    </div>' +
      '    <div class="affiliate-notice">ℹ️ ' + esc(i18n.t('product_affiliate_notice', { platform: platform })) + '</div>' +
      '    <p class="detail-demo-note">' + esc(i18n.t('sidebar_demo_note')) + '</p>' +
      '  </div>' +
      '</div>' +
      '<div class="detail-sections">' +
      '  <section class="detail-card">' +
      '    <h2 class="section-heading">' + esc(i18n.t('product_intro_title')) + '</h2>' +
      '    <p class="detail-desc">' + esc(fullDesc) + '</p>' +
      '  </section>' +
      '  <section class="detail-card">' +
      '    <h2 class="section-heading">' + esc(i18n.t('product_notes_title')) + '</h2>' +
      '    <div class="notes-grid">' + notesHtml + '</div>' +
      '  </section>' +
      '</div>' +
      relatedHtml;

    root.querySelectorAll('.thumb-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeImgIdx = Number(btn.getAttribute('data-idx')) || 0;
        const mainImg = document.getElementById('main-product-img');
        if (mainImg && images[activeImgIdx]) {
          mainImg.src = images[activeImgIdx].url;
          mainImg.alt = i18n.pickField(images[activeImgIdx], 'alt') || name;
        }
        root.querySelectorAll('.thumb-btn').forEach(function (el, idx) {
          el.classList.toggle('active', idx === activeImgIdx);
        });
      });
    });

    const copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async function () {
        try {
          await navigator.clipboard.writeText(window.location.href);
          utils.showToast(i18n.t('link_copied'));
        } catch (_) {
          utils.showToast(i18n.t('link_copy_fail'));
        }
      });
    }

    updateSEO(p);
  }

  async function init() {
    const idParam = globalThis.UniUtils.qs('id');
    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) {
      renderNotFound(false);
      return;
    }

    try {
      const p = await globalThis.UniDB.getProduct(id);
      if (!p) {
        renderNotFound(false);
        return;
      }
      const [images, notes, related] = await Promise.all([
        globalThis.UniDB.getImages(p.id),
        globalThis.UniDB.getNotes(p.id),
        globalThis.UniDB.getRelated(p.id, p.category_id, 4),
      ]);
      currentProduct = p;
      currentImages = images;
      currentNotes = notes;
      currentRelated = related;
      render();

      document.addEventListener('langchange', function () {
        if (currentProduct) render();
      });
    } catch (err) {
      console.error('Product detail load failed:', err);
      renderNotFound(true);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
