#!/usr/bin/env node
// Lists candidate products for a search term, to pick one per ingredient.
// Usage: node scripts/catalog/search.mjs "arroz grado 2" ["leche entera" ...]
// The SKU shown here is a hint only: the catalog takes it from the product page (verify.mjs).

import { fetchPage, parseSearchPage, sleep } from "./jumbo.mjs";

const terms = process.argv.slice(2);
if (terms.length === 0) {
  console.error('Indica al menos un término de búsqueda, por ejemplo: node scripts/catalog/search.mjs "arroz"');
  process.exit(1);
}

for (const [i, term] of terms.entries()) {
  if (i > 0) await sleep();
  const html = await fetchPage(`https://www.jumbo.cl/busqueda?ft=${encodeURIComponent(term)}`);
  const results = parseSearchPage(html).slice(0, 12);
  console.log(`\n## ${term} (${results.length})`);
  for (const r of results) {
    const unit = r.measurementUnit === "kg" ? `kg×${r.unitMultiplier}` : r.measurementUnit;
    console.log(`${r.stock ? " " : "x"} ${r.name} | ${r.brand} | ${unit} | ${r.slug}`);
  }
}
