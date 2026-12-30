const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');

async function main() {
  const root = path.resolve(__dirname, '..');
  const dbDir = path.join(root, 'database');
  const schemaPath = path.join(dbDir, 'schema.sql');
  const seedPath = path.join(dbDir, 'seed.sql');
  const outPath = path.join(dbDir, 'unipick.db');

  const schemaSql = fs.readFileSync(schemaPath, 'utf8');
  const seedSql = fs.readFileSync(seedPath, 'utf8');

  const SQL = await initSqlJs();
  const db = new SQL.Database();

  db.run('PRAGMA foreign_keys = ON;');
  db.exec(schemaSql);
  db.exec(seedSql);

  const tables = ['categories', 'products', 'product_images', 'product_notes'];
  console.log('=== UniPick SQLite DB Build Summary ===');
  for (const t of tables) {
    const res = db.exec(`SELECT COUNT(*) AS cnt FROM ${t};`);
    const cnt = res[0]?.values[0]?.[0] ?? 0;
    console.log(`  ${t}: ${cnt}`);
  }

  // Quick sanity check on view v_products
  const vres = db.exec('SELECT COUNT(*) FROM v_products WHERE thumb IS NOT NULL;');
  console.log(`  v_products (with thumb): ${vres[0]?.values[0]?.[0] ?? 0}`);

  const data = db.export();
  fs.writeFileSync(outPath, Buffer.from(data));
  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`Saved: ${outPath} (${kb} KB)`);

  db.close();
}

main().catch((err) => {
  console.error('Build DB failed:', err);
  process.exit(1);
});
