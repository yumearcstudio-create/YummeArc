// Emit an HTML entry for each public route, with metadata readable before JS.
const fs = require('node:fs');
const path = require('node:path');
const { metadataFor, config } = require('../src/seo/metadata');
const buildDir = path.resolve(__dirname, '../build');
const escape = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function applyMetadata(html, pathname) {
  const { title, canonical, meta, schema } = metadataFor(pathname);
  const tags = Object.entries(meta).map(([key, content]) => {
    const [attribute, name] = key.split(/:(.*)/s);
    return `<meta ${attribute}="${escape(name)}" content="${escape(content)}" data-yume-seo>`;
  });
  if (canonical) tags.push(`<link rel="canonical" href="${escape(canonical)}" data-yume-seo>`);
  if (schema) tags.push(`<script type="application/ld+json" data-yume-seo>${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
  if (!/<title>[\s\S]*?<\/title>/i.test(html) || !/<\/head>/i.test(html)) throw new Error(`Missing HTML head/title for ${pathname}`);
  return html.replace(/<script\b(?=[^>]*\bdata-yume-seo\b)[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<(?:meta|link)\b(?=[^>]*\bdata-yume-seo\b)[^>]*>/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escape(title)}</title>`)
    .replace(/<meta\b(?=[^>]*\bname\s*=\s*(?:"description"|'description'|description(?=[\s/>])))[^>]*>/gi, '')
    .replace(/<link\b(?=[^>]*\brel\s*=\s*(?:"canonical"|'canonical'|canonical(?=[\s/>])))[^>]*>/gi, '')
    .replace(/<\/head>/i, () => tags.join('') + '</head>');
}

const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
for (const pathname of Object.keys(config.pages)) {
  const filename = pathname === '/' ? 'index.html' : pathname.slice(1) + '.html';
  const output = path.join(buildDir, filename);
  const html = pathname === '/privacy' ? fs.readFileSync(output, 'utf8') : template;
  fs.writeFileSync(output, applyMetadata(html, pathname));
}
fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  Object.keys(config.pages).map(route => `  <url><loc>${escape(config.origin + route)}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(buildDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.origin}/sitemap.xml\n`);
fs.copyFileSync(path.resolve(__dirname, '../src/Assets/Images/logo1.png'), path.join(buildDir, 'brand-logo.png'));
console.log(`Generated SEO metadata and sitemap for ${Object.keys(config.pages).length} public URLs.`);
