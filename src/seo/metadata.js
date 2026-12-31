// Shared by the production HTML generator and React navigation.
const config = require('./config.json');

function metadataFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.prototype.hasOwnProperty.call(config.pages, path) ? config.pages[path] : null;
  if (!page) {
    return {
      title: 'Page not found | YumeArc Studio',
      meta: { 'name:robots': 'noindex', 'name:description': 'This page could not be found.' },
      canonical: null,
      schema: null
    };
  }
  const canonical = config.origin + path;
  const image = config.origin + config.image.path;
  return {
    title: page.title,
    canonical,
    meta: {
      'name:description': page.description,
      'property:og:type': 'website',
      'property:og:site_name': config.siteName,
      'property:og:title': page.title,
      'property:og:description': page.description,
      'property:og:url': canonical,
      'property:og:image': image,
      'property:og:image:alt': config.image.alt,
      'property:og:image:width': String(config.image.width),
      'property:og:image:height': String(config.image.height),
      'name:twitter:card': 'summary_large_image',
      'name:twitter:title': page.title,
      'name:twitter:description': page.description,
      'name:twitter:image': image,
      'name:twitter:image:alt': config.image.alt
    },
    schema: path === '/' ? config.schema : null
  };
}

module.exports = { metadataFor, config };
