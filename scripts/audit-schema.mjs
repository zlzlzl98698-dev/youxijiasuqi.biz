import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');

function walkHtml(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walkHtml(full));
    else if (e.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const errors = [];
const htmlFiles = walkHtml(DIST);
let schemaCount = 0;

for (const f of htmlFiles) {
  const rel = path.relative(DIST, f);
  const html = fs.readFileSync(f, 'utf8');
  const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (matches.length === 0) {
    errors.push(`Missing JSON-LD on ${rel}`);
    continue;
  }
  for (const m of matches) {
    try {
      const parsed = JSON.parse(m[1]);
      schemaCount++;
      if (!parsed['@context'] || !Array.isArray(parsed['@graph'])) {
        errors.push(`Invalid JSON-LD @graph on ${rel}`);
      }
      // Verify no fake AggregateRating or Review ratings
      const raw = m[1];
      if (raw.includes('AggregateRating') || raw.includes('ratingValue')) {
        errors.push(`Forbidden fabricated rating schema detected on ${rel}`);
      }
    } catch (err) {
      errors.push(`Invalid JSON-LD syntax on ${rel}: ${err.message}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`[audit-schema] FAILED (${errors.length} issues):\n` + errors.slice(0, 20).join('\n'));
  process.exit(1);
}
console.log(`[audit-schema] PASS — ${schemaCount} JSON-LD graphs across ${htmlFiles.length} pages validated with zero errors and zero fake ratings.`);
