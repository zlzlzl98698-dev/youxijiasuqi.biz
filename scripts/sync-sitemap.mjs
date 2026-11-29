import fs from 'node:fs';
import path from 'node:path';

const distDir = path.join(process.cwd(), 'dist');
const srcUrlset = path.join(distDir, 'sitemap-0.xml');
const dstSitemap = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(srcUrlset)) {
  console.error('[sync-sitemap] Missing dist/sitemap-0.xml');
  process.exit(1);
}

const xml = fs.readFileSync(srcUrlset, 'utf8');
if (!xml.includes('<urlset') || !xml.includes('https://youxijiasuqi.biz/')) {
  console.error('[sync-sitemap] Invalid sitemap-0.xml content');
  process.exit(1);
}

fs.writeFileSync(dstSitemap, xml, 'utf8');
const locCount = (xml.match(/<loc>/g) || []).length;
console.log(`[sync-sitemap] Synced dist/sitemap.xml (${locCount} canonical URLs) from sitemap-0.xml.`);
