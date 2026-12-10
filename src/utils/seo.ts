export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown>;
}

const SITE_URL = 'https://www.asthasoftindia.com';

function setMetaTag(selector: string, attribute: string, value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

export function applySeo(config: SeoConfig) {
  const url = `${SITE_URL}${config.path}`;

  document.title = config.title;
  setMetaTag('meta[name="description"]', 'content', config.description);
  setMetaTag('link[rel="canonical"]', 'href', url);
  setMetaTag('meta[property="og:title"]', 'content', config.title);
  setMetaTag('meta[property="og:description"]', 'content', config.description);
  setMetaTag('meta[property="og:url"]', 'content', url);
  setMetaTag('meta[name="twitter:title"]', 'content', config.title);
  setMetaTag('meta[name="twitter:description"]', 'content', config.description);

  const existingSchema = document.getElementById('route-schema');
  existingSchema?.remove();

  if (config.schema) {
    const script = document.createElement('script');
    script.id = 'route-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(config.schema);
    document.head.appendChild(script);
  }
}

