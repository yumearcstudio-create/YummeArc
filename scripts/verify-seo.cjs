// Run after npm run build; no network or extra dependencies required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { metadataFor, config } = require('../src/seo/metadata');
const root = path.resolve(__dirname, '../build');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const escape = value => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const titles = new Set();
const descriptions = new Set();

for (const route of Object.keys(config.pages)) {
  const { title, meta, canonical, schema } = metadataFor(route);
  const html = read(route === '/' ? 'index.html' : route.slice(1) + '.html');
  const head = html.split(/<\/head>/i)[0];
  assert.ok(head.includes(`<title>${escape(title)}</title>`), route + ' title');
  assert.equal((head.match(/<title>/gi) || []).length, 1, route + ' title count');
  assert.ok(head.includes(`<link rel="canonical" href="${canonical}" data-yume-seo>`), route + ' canonical');
  assert.equal((head.match(/rel="canonical"/g) || []).length, 1, route + ' canonical count');
  for (const [key, value] of Object.entries(meta)) {
    const [attribute, name] = key.split(/:(.*)/s);
    const marker = `<meta ${attribute}="${name}"`;
    assert.equal(head.split(marker).length, 2, route + ' ' + name + ' count');
    assert.ok(head.includes(`${marker} content="${escape(value)}" data-yume-seo>`), route + ' ' + name);
  }
  const schemaTags = [...head.matchAll(/<script type="application\/ld\+json" data-yume-seo>(.*?)<\/script>/g)];
  assert.equal(schemaTags.length, schema ? 1 : 0, route + ' schema count');
  if (schema) assert.deepEqual(JSON.parse(schemaTags[0][1]), schema);
  assert.ok(!/<meta[^>]+name="robots"[^>]+noindex/i.test(head), route + ' indexable');
  titles.add(title);
  descriptions.add(meta['name:description']);
  if (route !== '/privacy') {
    assert.ok(/<script[^>]+src="\/static\/js\//.test(html), route + ' React entry');
    if (route === '/vtuber-model-commission') {
      const body = html.split('</head>')[1];
      assert.match(body, /<div id="root"><div class="ya-page ya-model-commission ya-model-static">/);
      assert.match(body, /<h1>Custom VTuber <em>model commissions\.<\/em><\/h1>/);
      assert.equal((body.match(/<h1>/g) || []).length, 1);
      assert.match(body, /<video[^>]+controls/);
      assert.match(body, /href="\/portfolio#characters"/);
      assert.match(body, /href="mailto:studio@yumearc.com\?subject=/);
      assert.match(body, /How much does a custom VTuber model cost\?/);
      for (const asset of ['starlight-encore.webp', 'velvet-stray.webp', 'velvet-stray-rig.mp4', 'velvet-stray-rig-poster.webp'])
        assert.ok(fs.statSync(path.join(root, 'artwork', asset)).size > 0, 'Model page asset: ' + asset);
      assert.match(body, /href="\/live2d-rigging"/);
      assert.match(body, /href="\/pngtuber-commission"/);
      console.log('PASS pre-rendered model commission content, FAQ, links and assets');
    } else if (route === '/live2d-rigging') {
      const body = html.split('</head>')[1];
      assert.match(body, /<div id="root"><div class="ya-page ya-live2d-rigging ya-model-static">/);
      assert.match(body, /<h1>Live2D rigging <em>commissions\.<\/em><\/h1>/);
      assert.equal((body.match(/<h1>/g) || []).length, 1);
      assert.match(body, /<video[^>]+controls/);
      assert.match(body, /src="\/artwork\/velvet-stray-rig\.mp4"/);
      assert.match(body, /href="\/vtuber-model-commission"/);
      assert.match(body, /href="mailto:studio@yumearc.com\?subject=Live2D%20rigging%20commission"/);
      assert.match(body, /Can you rig artwork made by another artist\?/);
      assert.match(body, /layered PSD/);
      assert.ok(schema['@graph'].some(item => item['@type'] === 'Service' && item.url === canonical));
      console.log('PASS pre-rendered rigging page, video, FAQ, quote and cross-links');
    } else if (route === '/pngtuber-commission') {
      const body = html.split('</head>')[1];
      assert.match(body, /<div id="root"><div class="ya-page ya-pngtuber-commission ya-model-static">/);
      assert.match(body, /<h1>Custom PNGTuber <em>commissions\.<\/em><\/h1>/);
      assert.equal((body.match(/<h1>/g) || []).length, 1);
      assert.match(body, /href="\/vtuber-model-commission"/);
      assert.match(body, /href="mailto:studio@yumearc.com\?subject=PNGTuber%20commission"/);
      assert.match(body, /How much does a custom PNGTuber cost\?/);
      assert.match(body, /Do I need Live2D rigging for a PNGTuber\?/);
      for (const asset of ['lunari-blue-pngtuber.webp', 'riven-redtail-pngtuber-mouth-open.png']) {
        assert.ok(body.includes('src="/artwork/' + asset + '"'));
        assert.ok(fs.statSync(path.join(root, 'artwork', asset)).size > 0);
      }
      assert.ok(schema['@graph'].some(item => item['@type'] === 'Service' && item.url === canonical));
      assert.ok(schema['@graph'].some(item => item['@type'] === 'BreadcrumbList' && item.itemListElement[2].item === canonical));
      console.log('PASS pre-rendered PNGTuber page, artwork, FAQ, quote and cross-links');
    } else if (route === '/twitch-emotes-badges') {
      const body = html.split('</head>')[1];
      assert.match(body, /<div id="root"><div class="ya-page ya-twitch-emotes ya-model-static">/);
      assert.match(body, /<h1>Custom Twitch <em>emotes &amp; badges\.<\/em><\/h1>/);
      assert.equal((body.match(/<h1>/g) || []).length, 1);
      assert.match(body, /href="\/portfolio#identity"/);
      assert.match(body, /href="mailto:studio@yumearc.com\?subject=Emotes%20and%20badges%20commission"/);
      assert.match(body, /How much do custom Twitch emotes and badges cost\?/);
      assert.match(body, /Can you make matching subscriber badges\?/);
      for (const asset of ['furry-13-piece-emote-set.webp', 'error-to-entity-10-badge-set.webp']) {
        assert.ok(body.includes('src="/artwork/' + asset + '"'));
        assert.ok(fs.statSync(path.join(root, 'artwork', asset)).size > 0);
      }
      assert.ok(schema['@graph'].some(item => item['@type'] === 'Service' && item.url === canonical));
      assert.ok(schema['@graph'].some(item => item['@type'] === 'BreadcrumbList' && item.itemListElement[2].item === canonical));
      console.log('PASS pre-rendered Twitch emotes and badges page, artwork, FAQ, quote and links');
    } else {
      assert.ok(html.includes('<div id="root"></div>'), route + ' empty React root');
    }
  }
  console.log('PASS metadata:', route);
}
assert.equal(titles.size, Object.keys(config.pages).length);
assert.equal(descriptions.size, titles.size);
assert.deepEqual([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]), Object.keys(config.pages).map(route => config.origin + route));
assert.match(read('robots.txt'), /^User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/www\.yumearc\.com\/sitemap\.xml\n$/);
assert.match(read('404.html'), /name="robots" content="noindex"/);
assert.equal(read('privacy.html').split('</head>')[1], fs.readFileSync(path.resolve(__dirname, '../public/privacy.html'), 'utf8').split('</head>')[1], 'Privacy policy body unchanged');
assert.ok(fs.statSync(path.join(root, config.image.path.slice(1))).size > 0);
assert.ok(fs.statSync(path.join(root, 'brand-logo.png')).size > 0);
assert.ok(fs.readFileSync(path.join(root, 'brand-logo.png')).equals(fs.readFileSync(path.resolve(__dirname, '../src/Assets/Images/logo1.png'))));
const vercel = require('../vercel.json');
assert.equal(vercel.cleanUrls, true);
assert.equal(vercel.trailingSlash, false);
assert.equal(vercel.outputDirectory, 'build');
assert.deepEqual(vercel.redirects, ['/comission', '/com'].map(source => ({ source, destination: '/commission', permanent: true })));
assert.equal(vercel.rewrites, undefined, 'No homepage fallback rewrite');
assert.equal(metadataFor('/portfolio/').canonical, config.origin + '/portfolio');
assert.equal(metadataFor('/some-missing-page').meta['name:robots'], 'noindex');
assert.equal(metadataFor('/some-missing-page').canonical, null);
console.log('PASS sitemap, robots, 404, canonical normalization, media and Vercel redirect configuration.');
