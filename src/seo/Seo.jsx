import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metadataFor } from './metadata';

// Keep the HTML metadata in sync after client-side navigation.
// The same metadata is also present in the original HTTP response.
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const { title, canonical, meta, schema } = metadataFor(pathname);
    document.title = title;
    document.head.querySelectorAll('[data-yume-seo], meta[name="description"], link[rel="canonical"]').forEach(node => node.remove());
    for (const [key, content] of Object.entries(meta)) {
      const [attribute, name] = key.split(/:(.*)/s);
      const node = document.createElement('meta');
      node.setAttribute(attribute, name);
      node.setAttribute('content', content);
      node.setAttribute('data-yume-seo', '');
      document.head.appendChild(node);
    }
    if (canonical) {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonical;
      link.setAttribute('data-yume-seo', '');
      document.head.appendChild(link);
    }
    if (schema) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-yume-seo', '');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [pathname]);
  return null;
}
