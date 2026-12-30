/* UniPick shared utility helpers */
(function (global) {
  'use strict';

  function formatVND(amount) {
    const n = Number(amount) || 0;
    return n.toLocaleString('vi-VN') + '₫';
  }

  function formatCount(n, lang) {
    const num = Number(n) || 0;
    const decSep = lang === 'en' ? '.' : ',';
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace('.', decSep).replace(decSep + '0', '') + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace('.', decSep).replace(decSep + '0', '') + 'k';
    }
    return String(num);
  }

  function formatDate(iso, lang) {
    if (!iso) return '';
    const parts = String(iso).split('-');
    if (parts.length !== 3) return iso;
    const [y, m, d] = parts;
    return lang === 'en' ? `${y}-${m}-${d}` : `${d}/${m}/${y}`;
  }

  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function debounce(fn, delay) {
    let timer = null;
    return function () {
      const ctx = this;
      const args = arguments;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(ctx, args);
      }, delay);
    };
  }

  function qs(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function highlightMatch(text, query) {
    const safe = escapeHTML(text);
    const qNorm = normalizeText(query);
    if (!qNorm) return safe;

    // Build index map from normalized text back to original string chars
    const orig = String(text || '');
    let norm = '';
    const normToOrigStart = [];
    const normToOrigEnd = [];
    for (let i = 0; i < orig.length; i++) {
      const n = normalizeText(orig[i]);
      if (!n && orig[i] === ' ') {
        if (norm.length > 0 && norm[norm.length - 1] !== ' ') {
          norm += ' ';
          normToOrigStart.push(i);
          normToOrigEnd.push(i + 1);
        }
        continue;
      }
      for (let j = 0; j < n.length; j++) {
        norm += n[j];
        normToOrigStart.push(i);
        normToOrigEnd.push(i + 1);
      }
    }

    const idx = norm.indexOf(qNorm);
    if (idx === -1) return safe;
    const start = normToOrigStart[idx];
    const end = normToOrigEnd[idx + qNorm.length - 1];
    return (
      escapeHTML(orig.slice(0, start)) +
      '<mark>' +
      escapeHTML(orig.slice(start, end)) +
      '</mark>' +
      escapeHTML(orig.slice(end))
    );
  }

  function starsHTML(rating) {
    const r = Math.max(0, Math.min(5, Number(rating) || 0));
    const full = Math.floor(r);
    const half = r - full >= 0.3 && r - full < 0.8 ? 1 : 0;
    const extraFull = r - full >= 0.8 ? 1 : 0;
    const totalFull = full + extraFull;
    const empty = Math.max(0, 5 - totalFull - half);
    let out = '<span class="stars" aria-label="' + r.toFixed(1) + '/5">';
    for (let i = 0; i < totalFull; i++) out += '<span class="star star-full">★</span>';
    if (half) out += '<span class="star star-half">★</span>';
    for (let i = 0; i < empty; i++) out += '<span class="star star-empty">★</span>';
    out += '</span>';
    return out;
  }

  function discountPercent(price, originalPrice) {
    if (!originalPrice || originalPrice <= price) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  function showToast(message) {
    let el = document.getElementById('unipick-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'unipick-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
      el.classList.remove('show');
    }, 2600);
  }

  function isSafeHttpUrl(url) {
    if (!url) return false;
    try {
      const u = new URL(url, window.location.href);
      return u.protocol === 'https:' || u.protocol === 'http:';
    } catch (_) {
      return false;
    }
  }

  global.UniUtils = {
    formatVND,
    formatCount,
    formatDate,
    normalizeText,
    debounce,
    qs,
    escapeHTML,
    escapeRegex,
    highlightMatch,
    starsHTML,
    discountPercent,
    showToast,
    isSafeHttpUrl,
  };
})(window);
