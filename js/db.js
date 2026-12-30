/* UniPick SQLite (sql.js) data access layer */
(function (global) {
  'use strict';

  let dbPromise = null;
  let searchIndexPromise = null;

  const SORT_SQL = {
    newest: 'created_at DESC, id DESC',
    bestseller: 'sold_count DESC, rating DESC, id DESC',
    rating: 'rating DESC, rating_count DESC, sold_count DESC',
    price_asc: 'price ASC, sold_count DESC',
    price_desc: 'price DESC, sold_count DESC',
  };

  function rowsFromStmt(stmt) {
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();
    return rows;
  }

  function queryAll(db, sql, params) {
    const stmt = db.prepare(sql);
    if (params && params.length) stmt.bind(params);
    return rowsFromStmt(stmt);
  }

  function queryOne(db, sql, params) {
    const rows = queryAll(db, sql, params);
    return rows.length ? rows[0] : null;
  }

  function getDB() {
    if (!dbPromise) {
      dbPromise = (async function () {
        if (typeof global.initSqlJs !== 'function') {
          throw new Error('sql-wasm.js not loaded');
        }
        const [SQL, resp] = await Promise.all([
          global.initSqlJs({
            locateFile: function (file) {
              return 'vendor/' + file;
            },
          }),
          fetch('database/unipick.db'),
        ]);
        if (!resp.ok) {
          throw new Error('Failed to fetch database/unipick.db: HTTP ' + resp.status);
        }
        const buf = await resp.arrayBuffer();
        return new SQL.Database(new Uint8Array(buf));
      })();
    }
    return dbPromise;
  }

  async function getSearchIndex() {
    if (!searchIndexPromise) {
      searchIndexPromise = (async function () {
        const db = await getDB();
        const norm = global.UniUtils.normalizeText;
        const rows = queryAll(
          db,
          'SELECT id, name_vi, name_en, short_vi, short_en, category_name_vi, category_name_en FROM v_products'
        );
        return rows.map(function (r) {
          return {
            id: r.id,
            blob: norm(
              [
                r.name_vi,
                r.name_en,
                r.short_vi,
                r.short_en,
                r.category_name_vi,
                r.category_name_en,
              ].join(' ')
            ),
            nameViNorm: norm(r.name_vi),
            nameEnNorm: norm(r.name_en),
          };
        });
      })();
    }
    return searchIndexPromise;
  }

  async function matchSearchIds(query) {
    const qNorm = global.UniUtils.normalizeText(query);
    if (!qNorm) return null;
    const tokens = qNorm.split(' ').filter(Boolean);
    const index = await getSearchIndex();
    const matched = [];
    for (let i = 0; i < index.length; i++) {
      const item = index[i];
      let ok = true;
      for (let j = 0; j < tokens.length; j++) {
        if (item.blob.indexOf(tokens[j]) === -1) {
          ok = false;
          break;
        }
      }
      if (ok) {
        let score = 0;
        if (item.nameViNorm.indexOf(qNorm) === 0 || item.nameEnNorm.indexOf(qNorm) === 0) score += 3;
        else if (item.nameViNorm.indexOf(qNorm) !== -1 || item.nameEnNorm.indexOf(qNorm) !== -1) score += 2;
        else score += 1;
        matched.push({ id: item.id, score });
      }
    }
    matched.sort(function (a, b) {
      return b.score - a.score;
    });
    return matched.map(function (m) {
      return m.id;
    });
  }

  async function getCategories() {
    const db = await getDB();
    return queryAll(
      db,
      `SELECT c.*, COUNT(p.id) AS product_count
       FROM categories c
       LEFT JOIN products p ON p.category_id = c.id
       GROUP BY c.id
       ORDER BY c.sort_order ASC, c.id ASC`
    );
  }

  async function buildFilterWhere(opts) {
    const clauses = [];
    const params = [];

    if (opts.cat) {
      clauses.push('category_slug = ?');
      params.push(opts.cat);
    }
    if (opts.maxPrice && Number(opts.maxPrice) > 0) {
      clauses.push('price <= ?');
      params.push(Number(opts.maxPrice));
    }
    if (opts.q && String(opts.q).trim()) {
      const ids = await matchSearchIds(opts.q);
      if (!ids || ids.length === 0) {
        return { empty: true, where: 'WHERE 1=0', params: [] };
      }
      clauses.push('id IN (' + ids.map(function () { return '?'; }).join(',') + ')');
      ids.forEach(function (id) {
        params.push(id);
      });
    }

    return {
      empty: false,
      where: clauses.length ? 'WHERE ' + clauses.join(' AND ') : '',
      params,
    };
  }

  async function getProducts(opts) {
    opts = opts || {};
    const db = await getDB();
    const filter = await buildFilterWhere(opts);
    if (filter.empty) return [];

    const sortKey = Object.prototype.hasOwnProperty.call(SORT_SQL, opts.sort)
      ? opts.sort
      : 'newest';
    const orderBy = SORT_SQL[sortKey];
    const limit = Number(opts.limit) > 0 ? Number(opts.limit) : 12;
    const offset = Number(opts.offset) >= 0 ? Number(opts.offset) : 0;

    const sql = `SELECT * FROM v_products ${filter.where} ORDER BY ${orderBy} LIMIT ? OFFSET ?`;
    return queryAll(db, sql, filter.params.concat([limit, offset]));
  }

  async function countProducts(opts) {
    opts = opts || {};
    const db = await getDB();
    const filter = await buildFilterWhere(opts);
    if (filter.empty) return 0;
    const row = queryOne(db, `SELECT COUNT(*) AS cnt FROM v_products ${filter.where}`, filter.params);
    return row ? Number(row.cnt) : 0;
  }

  async function getProduct(id) {
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0) return null;
    const db = await getDB();
    return queryOne(db, 'SELECT * FROM v_products WHERE id = ?', [numId]);
  }

  async function getImages(productId) {
    const db = await getDB();
    return queryAll(
      db,
      'SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC, id ASC',
      [Number(productId)]
    );
  }

  async function getNotes(productId) {
    const db = await getDB();
    return queryAll(
      db,
      'SELECT * FROM product_notes WHERE product_id = ? ORDER BY sort_order ASC, id ASC',
      [Number(productId)]
    );
  }

  async function getRelated(productId, categoryId, limit) {
    const db = await getDB();
    return queryAll(
      db,
      `SELECT * FROM v_products
       WHERE category_id = ? AND id != ?
       ORDER BY sold_count DESC, rating DESC
       LIMIT ?`,
      [Number(categoryId), Number(productId), Number(limit) || 4]
    );
  }

  async function getTop(mode, limit) {
    const db = await getDB();
    const n = Number(limit) || 5;
    if (mode === 'rating') {
      return queryAll(
        db,
        'SELECT * FROM v_products ORDER BY rating DESC, rating_count DESC LIMIT ?',
        [n]
      );
    }
    if (mode === 'hot') {
      return queryAll(
        db,
        'SELECT * FROM v_products WHERE is_hot = 1 ORDER BY sold_count DESC LIMIT ?',
        [n]
      );
    }
    return queryAll(
      db,
      'SELECT * FROM v_products ORDER BY sold_count DESC, is_hot DESC LIMIT ?',
      [n]
    );
  }

  async function searchSuggest(term, limit) {
    const q = String(term || '').trim();
    if (!q) return [];
    const ids = await matchSearchIds(q);
    if (!ids || ids.length === 0) return [];
    const max = Number(limit) || 8;
    const pick = ids.slice(0, max);
    const db = await getDB();
    const rows = queryAll(
      db,
      'SELECT id, name_vi, name_en, price, original_price, thumb, category_name_vi, category_name_en, category_icon FROM v_products WHERE id IN (' +
        pick.map(function () { return '?'; }).join(',') +
        ')',
      pick
    );
    const byId = {};
    rows.forEach(function (r) {
      byId[r.id] = r;
    });
    return pick.map(function (id) { return byId[id]; }).filter(Boolean);
  }

  async function getAllProductsLight() {
    const db = await getDB();
    return queryAll(db, 'SELECT id, name_vi, name_en, created_at FROM products ORDER BY id ASC');
  }

  global.UniDB = {
    getDB,
    getCategories,
    getProducts,
    countProducts,
    getProduct,
    getImages,
    getNotes,
    getRelated,
    getTop,
    searchSuggest,
    getAllProductsLight,
  };
})(window);
