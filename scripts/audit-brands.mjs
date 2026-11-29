import fs from 'node:fs';
import path from 'node:path';

const brands = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/brands.json'), 'utf8'));
const errors = [];

const slugs = new Set();
for (const b of brands) {
  if (!b.slug) errors.push(`Missing slug on ${b.name}`);
  if (slugs.has(b.slug)) errors.push(`Duplicate slug: ${b.slug}`);
  slugs.add(b.slug);
  if (!b.affiliateLinks || b.affiliateLinks.length === 0) errors.push(`Missing affiliate link on ${b.slug}`);
  if (b.gameAdaptationStatus !== 'Not Tested') errors.push(`Unexpected gameAdaptationStatus on ${b.slug}: ${b.gameAdaptationStatus}`);
}

// Key mandatory checks
const gsy = brands.find((b) => b.slug === 'guangsuyun');
if (!gsy || gsy.affiliateLinks[0].url !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
  errors.push('Guangsuyun primary affiliate URL mismatch!');
}
if (!gsy?.conflicts?.some((c) => c.recordA.includes('59GB') && c.recordB.includes('69GB'))) {
  errors.push('Guangsuyun 59GB/69GB conflict record missing!');
}
const firefly = brands.find((b) => b.slug === 'firefly');
if (!firefly || firefly.affiliateLinks.length !== 2) {
  errors.push('Firefly duplicate affiliate link conflict must preserve both URLs!');
}
const yjx = brands.find((b) => b.slug === 'yunjiexian');
if (!yjx || yjx.affiliateLinks.length !== 2) {
  errors.push('Yunjiexian affiliate link conflict must preserve both URLs!');
}

if (errors.length > 0) {
  console.error('[audit-brands] FAILED:', errors);
  process.exit(1);
}
console.log(`[audit-brands] PASS — ${brands.length} unique brands verified, all required conflict records & URLs intact.`);
