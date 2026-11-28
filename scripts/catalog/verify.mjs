#!/usr/bin/env node
// Verifies every catalog entry against its Jumbo product page and updates `verifiedAt`.
// Usage:
//   node scripts/catalog/verify.mjs          verify: SKU and name must match the product page
//   node scripts/catalog/verify.mjs --fill   also fill `sku` and `productName` when they are empty
//   node scripts/catalog/verify.mjs --only=arroz,leche
// Only for curation (CAT-01, AGT-05): the app never reads Jumbo pages.

import { readFile, writeFile } from "node:fs/promises";
import { fetchPage, parseProductPage, sleep } from "./jumbo.mjs";

const CATALOG = new URL("../../web/data/catalog.json", import.meta.url);
const UNITS = new Set(["g", "ml", "unit"]);
const today = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Santiago" });

const args = process.argv.slice(2);
const fill = args.includes("--fill");
const only = args.find((a) => a.startsWith("--only="))?.slice(7).split(",");

const catalog = JSON.parse(await readFile(CATALOG, "utf8"));
const failures = [];
const warnings = [];

const codes = new Set();
const skus = new Set();
for (const e of catalog) {
  if (codes.has(e.code)) failures.push(`${e.code}: código repetido`);
  codes.add(e.code);
  if (e.sku && skus.has(e.sku)) failures.push(`${e.code}: SKU ${e.sku} repetido`);
  if (e.sku) skus.add(e.sku);
  if (!UNITS.has(e.unit)) failures.push(`${e.code}: unidad "${e.unit}" no es g, ml ni unit`);
  if (!(e.packageSize > 0)) failures.push(`${e.code}: el envase debe ser mayor que 0`);
}

const targets = only ? catalog.filter((e) => only.includes(e.code)) : catalog;
for (const [i, entry] of targets.entries()) {
  if (i > 0) await sleep();
  let page;
  try {
    page = parseProductPage(await fetchPage(entry.url));
  } catch (err) {
    failures.push(`${entry.code}: no se pudo leer la ficha (${err.message})`);
    continue;
  }
  if (!page) {
    failures.push(`${entry.code}: la ficha no trae JSON-LD de producto`);
    continue;
  }

  if (fill && !entry.sku) entry.sku = page.sku;
  if (fill && !entry.productName) entry.productName = page.name;

  const problems = [];
  if (entry.sku !== page.sku) problems.push(`SKU ${entry.sku} ≠ ficha ${page.sku}`);
  if (entry.productName !== page.name) problems.push(`nombre "${entry.productName}" ≠ ficha "${page.name}"`);
  if (page.measurementUnit === "kg") {
    const step = Math.round(page.unitMultiplier * 1000);
    if (entry.unit !== "g" || entry.packageSize !== step)
      problems.push(`se vende por kg en tramos de ${step} g; el catálogo dice ${entry.packageSize} ${entry.unit}`);
  }

  if (problems.length) {
    failures.push(`${entry.code}: ${problems.join("; ")}`);
    continue;
  }
  entry.verifiedAt = today;
  if (page.inStock === false) warnings.push(`${entry.code}: agotado hoy (válido: Jumbo lo marca "no disponible")`);
  const content = page.netContent ? ` · contenido neto en ficha: ${page.netContent}` : "";
  console.log(`ok  ${entry.code.padEnd(26)} ${page.sku.padStart(7)}  ${entry.packageSize} ${entry.unit}  ${page.name}${content}`);
}

await writeFile(CATALOG, `${JSON.stringify(catalog, null, 2)}\n`);

for (const w of warnings) console.log(`aviso  ${w}`);
for (const f of failures) console.log(`ERROR  ${f}`);

const verified = catalog.filter((e) => e.sku && e.verifiedAt === today);
const link = `https://www.jumbo.cl/?sku=${verified.map((e) => e.sku).join(",")}&qty=${verified.map(() => 1).join(",")}`;
console.log(`\n${verified.length}/${catalog.length} verificadas hoy. Enlace de prueba (carrito de invitado):\n${link}`);
process.exit(failures.length ? 1 : 0);
