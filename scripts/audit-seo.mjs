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
const titles = new Map();
const descriptions = new Map();
const htmlFiles = walkHtml(DIST);

for (const f of htmlFiles) {
  const rel = path.relative(DIST, f);
  const html = fs.readFileSync(f, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const h1Matches = html.match(/<h1[\s>]/gi) || [];

  if (!titleMatch) errors.push(`Missing <title>: ${rel}`);
  else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) errors.push(`Duplicate <title> "${t}" on ${rel} and ${titles.get(t)}`);
    titles.set(t, rel);
  }

  if (!descMatch) errors.push(`Missing meta description: ${rel}`);
  else {
    const d = descMatch[1].trim();
    if (descriptions.has(d)) errors.push(`Duplicate meta description on ${rel} and ${descriptions.get(d)}`);
    descriptions.set(d, rel);
  }

  if (!canonMatch || !canonMatch[1].startsWith('https://youxijiasuqi.biz/')) {
    errors.push(`Invalid canonical on ${rel}: ${canonMatch?.[1]}`);
  }

  if (h1Matches.length !== 1) {
    errors.push(`Expected exactly 1 <h1> on ${rel}, found ${h1Matches.length}`);
  }
}

// Check robots.txt, sitemap-index.xml and sitemap.xml
const robotsPath = path.join(DIST, 'robots.txt');
const sitemapIndexPath = path.join(DIST, 'sitemap-index.xml');
const sitemapXmlPath = path.join(DIST, 'sitemap.xml');
if (!fs.existsSync(robotsPath)) errors.push('Missing dist/robots.txt');
if (!fs.existsSync(sitemapIndexPath)) errors.push('Missing dist/sitemap-index.xml');
if (!fs.existsSync(sitemapXmlPath)) errors.push('Missing dist/sitemap.xml');
if (fs.existsSync(robotsPath)) {
  const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsTxt.includes('https://youxijiasuqi.biz/sitemap-index.xml') || !robotsTxt.includes('https://youxijiasuqi.biz/sitemap.xml')) {
    errors.push('robots.txt must declare both sitemap-index.xml and sitemap.xml');
  }
}

// Check Pagefind output
if (!fs.existsSync(path.join(DIST, 'pagefind', 'pagefind-ui.js'))) {
  errors.push('Missing Pagefind index in dist/pagefind/');
}

if (errors.length > 0) {
  console.error(`[audit-seo] FAILED (${errors.length} issues):\n` + errors.slice(0, 30).join('\n'));
  process.exit(1);
}
console.log(
  `[audit-seo] PASS — ${htmlFiles.length} pages verified for unique titles, unique descriptions, single H1, canonicals, sitemap-index.xml, robots.txt & Pagefind.`
);
