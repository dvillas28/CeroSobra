#!/usr/bin/env node
// Checks that docs/catalogo/platos-base.md and web/data/catalog.json cover each other,
// and counts how many base dishes fit each restriction of the closed list (SPEC.md §5.2).
// Usage: node scripts/catalog/coverage.mjs

import { readFile } from "node:fs/promises";

const root = new URL("../../", import.meta.url);
const catalog = JSON.parse(await readFile(new URL("web/data/catalog.json", root), "utf8"));
const md = await readFile(new URL("docs/catalogo/platos-base.md", root), "utf8");

const byCode = new Map(catalog.map((e) => [e.code, e]));
const dishes = md
  .split("\n")
  .filter((l) => /^\| \d+ \|/.test(l))
  .map((l) => {
    const cells = l.split("|").map((c) => c.trim());
    return { name: cells[2], claims: cells[4], codes: [...cells[5].matchAll(/`([^`]+)`/g)].map((m) => m[1]) };
  });

// Restriction → tags that break it.
const RESTRICTIONS = {
  vegetariano: ["meat", "pork", "fish", "shellfish"],
  vegano: ["meat", "pork", "fish", "shellfish", "egg", "lactose", "animal"],
  "sin gluten": ["gluten"],
  "sin lactosa": ["lactose"],
  "sin cerdo": ["pork"],
  "alergia al maní": ["peanut"],
  "alergia a frutos secos": ["tree_nuts"],
  "alergia a mariscos": ["shellfish"],
  "alergia al pescado": ["fish"],
  "alergia al huevo": ["egg"],
  "alergia a la soya": ["soy"],
};

const errors = [];
const used = new Set();
const counts = Object.fromEntries(Object.keys(RESTRICTIONS).map((r) => [r, 0]));

for (const d of dishes) {
  const tags = new Set();
  for (const code of d.codes) {
    const entry = byCode.get(code);
    if (!entry) {
      errors.push(`"${d.name}": el ingrediente \`${code}\` no está en el catálogo`);
      continue;
    }
    used.add(code);
    entry.tags.forEach((t) => tags.add(t));
  }
  for (const [r, banned] of Object.entries(RESTRICTIONS)) {
    const fits = banned.every((t) => !tags.has(t));
    if (fits) counts[r]++;
    if (d.claims.includes(r) && !fits) errors.push(`"${d.name}" dice ser apto para ${r}, pero sus etiquetas no lo permiten`);
  }
}

for (const e of catalog) if (!used.has(e.code)) errors.push(`\`${e.code}\` no lo usa ningún plato base`);

console.log(`${dishes.length} platos, ${catalog.length} entradas en el catálogo, ${used.size} usadas.\n`);
console.log("| Restricción | Platos aptos |\n|---|---|");
for (const [r, n] of Object.entries(counts)) console.log(`| ${r} | ${n} |`);
if (errors.length) {
  console.log("");
  errors.forEach((e) => console.log(`ERROR  ${e}`));
  process.exit(1);
}
