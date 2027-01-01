// Emit an HTML entry for each public route, with metadata readable before JS.
const fs = require('node:fs');
const path = require('node:path');
const { metadataFor, config } = require('../src/seo/metadata');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const ModelCommissionContent = require('../src/Pages/ModelCommission/ModelCommissionContent');
const Live2DRiggingContent = require('../src/Pages/Live2DRigging/Live2DRiggingContent');
const PNGTuberCommissionContent = require('../src/Pages/PNGTuberCommission/PNGTuberCommissionContent');
const TwitchEmotesBadgesContent = require('../src/Pages/TwitchEmotesBadges/TwitchEmotesBadgesContent');
const prerenderRoutes = {
  '/vtuber-model-commission': [ModelCommissionContent, 'ya-model-commission'],
  '/live2d-rigging': [Live2DRiggingContent, 'ya-live2d-rigging'],
  '/pngtuber-commission': [PNGTuberCommissionContent, 'ya-pngtuber-commission'],
  '/twitch-emotes-badges': [TwitchEmotesBadgesContent, 'ya-twitch-emotes']
};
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

function prerenderServicePage(html, Component, pageClass) {
  const main = renderToStaticMarkup(React.createElement(Component));
  const header = '<header class="ya-wrap ya-model-static-nav"><a href="/" aria-label="YumeArc home"><img src="/brand-logo.png" width="120" alt="YumeArc"></a><nav aria-label="Site navigation"><a href="/portfolio">Portfolio</a> · <a href="/service">Services</a> · <a href="/commission">How to commission</a> · <a href="/about">About</a></nav></header>';
  const footer = '<footer class="ya-footer"><div class="ya-wrap ya-model-static-nav"><a href="mailto:studio@yumearc.com">studio@yumearc.com</a><a href="/privacy">Privacy Policy</a></div></footer>';
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error('Missing React root for service page prerender');
  return html.replace(root, () => '<div id="root"><div class="ya-page ' + pageClass + ' ya-model-static">' + header + main + footer + '</div></div>');
}

const template = fs.readFileSync(path.join(buildDir, 'index.html'), 'utf8');
for (const pathname of Object.keys(config.pages)) {
  const filename = pathname === '/' ? 'index.html' : pathname.slice(1) + '.html';
  const output = path.join(buildDir, filename);
  const html = pathname === '/privacy' ? fs.readFileSync(output, 'utf8') : template;
  const withMetadata = applyMetadata(html, pathname);
  fs.writeFileSync(output, prerenderRoutes[pathname] ? prerenderServicePage(withMetadata, ...prerenderRoutes[pathname]) : withMetadata);
}
fs.writeFileSync(path.join(buildDir, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  Object.keys(config.pages).map(route => `  <url><loc>${escape(config.origin + route)}</loc></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(buildDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.origin}/sitemap.xml\n`);
fs.copyFileSync(path.resolve(__dirname, '../src/Assets/Images/logo1.png'), path.join(buildDir, 'brand-logo.png'));
console.log(`Generated SEO metadata and sitemap for ${Object.keys(config.pages).length} public URLs.`);
