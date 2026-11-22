import fs from 'fs';
import path from 'path';

const DIST = 'dist';
const DOMAIN = 'https://excelcomparecolumns.com';

function walk(dir) {
  let files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

const allFiles = walk(DIST);
const htmlFiles = allFiles.filter(f => f.endsWith('.html') && !f.endsWith(path.join(DIST, 'stats.html')));
const textAssetFiles = allFiles.filter(f => /\.(html|xml|txt|json)$/i.test(f));

let errors = [];

// 1. Check for old brand "compareexcel" anywhere in dist (html, xml, txt, json)
console.log(`Checking ${textAssetFiles.length} text/xml/json files in dist for "compareexcel"...`);
for (const f of textAssetFiles) {
  const content = fs.readFileSync(f, 'utf8');
  if (/compareexcel/i.test(content)) {
    errors.push(`Found "compareexcel" in ${f}`);
  }
}

// 2. Scan every HTML file
console.log(`Scanning ${htmlFiles.length} HTML files in dist...`);
for (const f of htmlFiles) {
  const content = fs.readFileSync(f, 'utf8');
  
  // Exactly one <link rel="canonical">
  const canonicalMatches = [...content.matchAll(/<link\s+[^>]*rel=["']canonical["'][^>]*>|<link\s+[^>]*href=["'][^"']*["'][^>]*rel=["']canonical["'][^>]*>/gi)];
  if (canonicalMatches.length !== 1) {
    errors.push(`${f}: expected exactly 1 canonical link, found ${canonicalMatches.length}`);
    continue;
  }
  
  // Extract canonical href
  const hrefMatch = canonicalMatches[0][0].match(/href=["']([^"']+)["']/i);
  if (!hrefMatch) {
    errors.push(`${f}: canonical link missing href attribute: ${canonicalMatches[0][0]}`);
    continue;
  }
  const canonicalHref = hrefMatch[1];
  
  // Canonical href must start with https://excelcomparecolumns.com
  if (!canonicalHref.startsWith(DOMAIN)) {
    errors.push(`${f}: canonical href does not start with ${DOMAIN}: ${canonicalHref}`);
  }
  
  // Must match og:url value
  const ogUrlMatch = content.match(/<meta\s+[^>]*property=["']og:url["']\s+content=["']([^"']+)["'][^>]*>|<meta\s+[^>]*content=["']([^"']+)["']\s+property=["']og:url["'][^>]*>/i);
  if (!ogUrlMatch) {
    errors.push(`${f}: missing og:url meta tag`);
  } else {
    const ogUrl = ogUrlMatch[1] || ogUrlMatch[2];
    if (ogUrl !== canonicalHref) {
      errors.push(`${f}: og:url (${ogUrl}) != canonical (${canonicalHref})`);
    }
  }
  
  // og:image starts with https://
  const ogImageMatch = content.match(/<meta\s+[^>]*property=["']og:image["']\s+content=["']([^"']+)["'][^>]*>|<meta\s+[^>]*content=["']([^"']+)["']\s+property=["']og:image["'][^>]*>/i);
  if (!ogImageMatch) {
    errors.push(`${f}: missing og:image meta tag`);
  } else {
    const ogImage = ogImageMatch[1] || ogImageMatch[2];
    if (!ogImage.startsWith('https://')) {
      errors.push(`${f}: og:image does not start with https://: ${ogImage}`);
    }
  }
  
  // twitter:image starts with https://
  const twImageMatch = content.match(/<meta\s+[^>]*name=["']twitter:image["']\s+content=["']([^"']+)["'][^>]*>|<meta\s+[^>]*content=["']([^"']+)["']\s+name=["']twitter:image["'][^>]*>/i);
  if (!twImageMatch) {
    errors.push(`${f}: missing twitter:image meta tag`);
  } else {
    const twImage = twImageMatch[1] || twImageMatch[2];
    if (!twImage.startsWith('https://')) {
      errors.push(`${f}: twitter:image does not start with https://: ${twImage}`);
    }
  }
  
  // hreflang hrefs all start with https://excelcomparecolumns.com
  const hreflangMatches = [...content.matchAll(/<link\s+[^>]*hreflang=["'][^"']+["'][^>]*>/gi)];
  for (const hl of hreflangMatches) {
    const hHrefMatch = hl[0].match(/href=["']([^"']+)["']/i);
    if (hHrefMatch) {
      const hHref = hHrefMatch[1];
      if (!hHref.startsWith(DOMAIN)) {
        errors.push(`${f}: hreflang href does not start with ${DOMAIN}: ${hHref}`);
      }
    }
  }
}

// 3. Check sitemaps
const sitemapFiles = allFiles.filter(f => /sitemap.*\.xml$/i.test(f));
console.log(`Checking sitemap files: ${sitemapFiles.join(', ')}...`);
for (const sf of sitemapFiles) {
  const content = fs.readFileSync(sf, 'utf8');
  if (/compareexcel/i.test(content)) {
    errors.push(`Found "compareexcel" in sitemap: ${sf}`);
  }
  const locMatches = [...content.matchAll(/<loc>([^<]+)<\/loc>/g)];
  for (const m of locMatches) {
    const loc = m[1];
    if (!loc.startsWith(DOMAIN)) {
      errors.push(`Sitemap loc does not start with ${DOMAIN}: ${loc}`);
    }
  }
}

// 4. Check robots.txt
const robotsFile = path.join(DIST, 'robots.txt');
if (fs.existsSync(robotsFile)) {
  const robots = fs.readFileSync(robotsFile, 'utf8');
  if (/compareexcel/i.test(robots)) {
    errors.push(`Found "compareexcel" in dist/robots.txt`);
  }
  if (!robots.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
    errors.push(`dist/robots.txt missing Sitemap: ${DOMAIN}/sitemap-index.xml`);
  }
}

// Report
if (errors.length > 0) {
  console.error('\n❌ VERIFICATION FAILED:');
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
} else {
  console.log('\n✅ ALL VERIFICATION CHECKS PASSED!');
}

// Print table of path -> canonical for target paths
const targetPaths = [
  { name: '/', file: 'index.html' },
  { name: '/compare', file: 'compare.html' },
  { name: '/compare-columns', file: 'compare-columns.html' },
  { name: '/reconcile', file: 'reconcile.html' },
  { name: '/batch', file: 'batch.html' },
  { name: '/faq', file: 'faq.html' },
  { name: '/es', file: 'es.html' },
  { name: '/fr/compare', file: 'fr/compare.html' },
];

console.log('\n--- PATH TO CANONICAL TABLE ---');
console.table(targetPaths.map(t => {
  const full = path.join(DIST, t.file);
  let canonical = 'FILE NOT FOUND';
  if (fs.existsSync(full)) {
    const content = fs.readFileSync(full, 'utf8');
    const m = content.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']|<link\s+[^>]*href=["']([^"']+)["'][^>]*rel=["']canonical["']/i);
    canonical = m ? (m[1] || m[2]) : 'CANONICAL NOT FOUND';
  }
  return {
    'Path': t.name,
    'Built File': t.file,
    'Canonical URL': canonical
  };
}));
