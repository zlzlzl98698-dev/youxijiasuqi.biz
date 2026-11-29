import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const CONTENT = path.join(process.cwd(), 'src/content');
const brands = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'src/data/brands.json'), 'utf8'));
const affiliateUrls = new Set(brands.flatMap((b) => b.affiliateLinks.map((l) => l.url)));

function walk(dir, ext) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(walk(full, ext));
    else if (!ext || entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

const errors = [];

// 1. Ensure zero hardcoded affiliate URLs in Markdown content
for (const mdFile of walk(CONTENT, '.md')) {
  const txt = fs.readFileSync(mdFile, 'utf8');
  for (const url of affiliateUrls) {
    if (txt.includes(url)) {
      errors.push(`Hardcoded affiliate URL in Markdown: ${mdFile} -> ${url}`);
    }
  }
}

// 2. Scan all built HTML files for broken internal links, missing images, and affiliate rel attributes
const htmlFiles = walk(DIST, '.html');
let internalChecked = 0;
let affiliateChecked = 0;
let imagesChecked = 0;

for (const htmlFile of htmlFiles) {
  const html = fs.readFileSync(htmlFile, 'utf8');

  // Check <a ...>
  const aRegex = /<a\b[^>]*href="([^"]+)"[^>]*>/gi;
  let m;
  while ((m = aRegex.exec(html)) !== null) {
    const tag = m[0];
    const href = m[1];
    if (href.startsWith('/') && !href.startsWith('//')) {
      const cleanPath = href.split('#')[0].split('?')[0];
      if (!cleanPath || cleanPath === '/sitemap-index.xml' || cleanPath === '/robots.txt') continue;
      internalChecked++;
      const asFile = path.join(DIST, cleanPath.replace(/^\//, ''));
      const asIndex = path.join(DIST, cleanPath.replace(/^\//, ''), 'index.html');
      if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
        errors.push(`Broken internal link in ${path.relative(DIST, htmlFile)}: ${href}`);
      }
    } else if (affiliateUrls.has(href)) {
      affiliateChecked++;
      if (!tag.includes('rel="nofollow sponsored noopener"')) {
        errors.push(`Affiliate link missing exact rel in ${path.relative(DIST, htmlFile)}: ${href}`);
      }
      if (!tag.includes('target="_blank"')) {
        errors.push(`Affiliate link missing target="_blank" in ${path.relative(DIST, htmlFile)}: ${href}`);
      }
    }
  }

  // Check <img src="/...">
  const imgRegex = /<img\b[^>]*src="([^"]+)"[^>]*>/gi;
  while ((m = imgRegex.exec(html)) !== null) {
    const src = m[1];
    if (src.startsWith('/')) {
      imagesChecked++;
      const imgFile = path.join(DIST, src.replace(/^\//, ''));
      if (!fs.existsSync(imgFile)) {
        errors.push(`Missing image in ${path.relative(DIST, htmlFile)}: ${src}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`[audit-links] FAILED (${errors.length} issues):\n` + errors.slice(0, 30).join('\n'));
  process.exit(1);
}
console.log(
  `[audit-links] PASS — ${htmlFiles.length} HTML pages scanned, ${internalChecked} internal links, ${affiliateChecked} affiliate links, ${imagesChecked} images verified.`
);
