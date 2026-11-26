// Shared helpers to read public Jumbo pages while curating the catalog.
// Only for curation (CAT-01, AGT-05): the app never calls these. One request at a time.

const USER_AGENT = "Mozilla/5.0 (X11; Linux x86_64) catalog-curation";
const DELAY_MS = 1000;

export const sleep = (ms = DELAY_MS) => new Promise((r) => setTimeout(r, ms));

export async function fetchPage(url) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

// Next.js flight data escapes quotes inside script strings; normalize them.
const unescape = (html) => html.replaceAll('\\"', '"');

const num = (v) => (v === undefined ? undefined : Number(v));

function readItem(text, skuId) {
  const re = new RegExp(
    `"skuId":"${skuId}","cartLimit":(\\d+),"measurementUnit":"([^"]+)","unitMultiplier":([\\d.]+)`,
  );
  const m = text.match(re);
  if (!m) return null;
  return { cartLimit: num(m[1]), measurementUnit: m[2], unitMultiplier: num(m[3]) };
}

// Product page: the JSON-LD `Product` block is the trusted source for SKU, name and net content.
export function parseProductPage(html) {
  const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)];
  let product = null;
  for (const [, raw] of blocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      continue;
    }
    const list = Array.isArray(data) ? data : [data];
    product = list.find((d) => d && d["@type"] === "Product");
    if (product) break;
  }
  if (!product) return null;
  const netContent = (product.additionalProperty || []).find((p) => p.name === "Contenido Neto")?.value;
  const item = readItem(unescape(html), product.sku);
  return {
    sku: String(product.sku),
    name: product.name,
    brand: product.brand?.name,
    url: product.url,
    netContent,
    inStock: product.offers?.availability?.endsWith("InStock") ?? null,
    ...item,
  };
}

// Search page: only used to find candidate product pages. Never trust its SKU without the product page.
export function parseSearchPage(html) {
  const text = unescape(html);
  const re =
    /"product":\{"productId":"(\d+)".*?"slug":"([^"]+)".*?"brand":"([^"]*)".*?"items":\[\{"skuId":"(\d+)","cartLimit":\d+,"measurementUnit":"([^"]+)","unitMultiplier":([\d.]+).*?"name":"([^"]+)","stock":(true|false)/g;
  const seen = new Set();
  const out = [];
  for (const m of text.matchAll(re)) {
    if (seen.has(m[2])) continue;
    seen.add(m[2]);
    out.push({
      slug: m[2],
      url: `https://www.jumbo.cl/${m[2]}/p`,
      brand: JSON.parse(`"${m[3]}"`),
      sku: m[4],
      measurementUnit: m[5],
      unitMultiplier: num(m[6]),
      name: JSON.parse(`"${m[7]}"`),
      stock: m[8] === "true",
    });
  }
  return out;
}
